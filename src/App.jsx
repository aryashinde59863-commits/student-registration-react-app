import React, { useState } from "react";
import "./App.css";

const initialStudents = [
  {
    id: 1,
    name: "Ananya Deshmukh",
    email: "ananya.d@campus.edu",
    course: "B.Sc Computer Science",
    year: "2nd Year",
  },
  {
    id: 2,
    name: "Rohan Kulkarni",
    email: "rohan.k@campus.edu",
    course: "B.Tech IT",
    year: "3rd Year",
  },
  {
    id: 3,
    name: "Neha Patil",
    email: "neha.patil@campus.edu",
    course: "BCA",
    year: "1st Year",
  },
];

const emptyForm = {
  name: "",
  email: "",
  course: "B.Sc Computer Science",
  year: "1st Year",
};

export default function App() {
  const [students, setStudents] = useState(initialStudents);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (feedback.message) {
      setFeedback({ type: "", message: "" });
    }
  };

  const validateForm = () => {
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();

    if (!trimmedName || !trimmedEmail) {
      setFeedback({
        type: "error",
        message: "Please enter both student name and email address!",
      });
      return false;
    }

    if (trimmedName.length < 2) {
      setFeedback({
        type: "error",
        message: "Student name must be at least 2 characters long!",
      });
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFeedback({
        type: "error",
        message: "Please enter a valid email address (e.g. name@campus.edu)!",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const cleanStudent = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      course: form.course,
      year: form.year,
    };

    if (editId !== null) {
      setStudents((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...cleanStudent, id: editId } : item
        )
      );
      setFeedback({
        type: "success",
        message: `Updated ${cleanStudent.name}'s profile! ✨`,
      });
      setEditId(null);
    } else {
      setStudents((prev) => [{ ...cleanStudent, id: Date.now() }, ...prev]);
      setFeedback({
        type: "success",
        message: `Welcome ${cleanStudent.name}! Student registered 🎉`,
      });
    }

    setForm(emptyForm);
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      year: student.year,
    });
    setEditId(student.id);
    setFeedback({
      type: "info",
      message: `Editing ${student.name}'s details...`,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setForm(emptyForm);
    setFeedback({ type: "", message: "" });
  };

  const handleDelete = (student) => {
    setStudents((prev) => prev.filter((item) => item.id !== student.id));
    if (editId === student.id) {
      setEditId(null);
      setForm(emptyForm);
    }
    setFeedback({
      type: "info",
      message: `Removed ${student.name} from the list.`,
    });
  };

  const filteredStudents = students.filter((s) => {
    const matchesCourse =
      selectedCourse === "All" || s.course === selectedCourse;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.email.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query) ||
      s.year.toLowerCase().includes(query);
    return matchesCourse && matchesSearch;
  });

  const getInitials = (name) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

  return (
    <div className="app-shell">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />

      <header className="hero">
        <div className="hero-pill">🎓 Week 2 • React Student Portal</div>
        <h1 className="hero-title">Student Registration &amp; Management</h1>
        <p className="hero-subtitle">
          Register students, filter by course, search in real time, and edit or
          manage profiles with a sleek glassmorphic interface.
        </p>

        <div className="stats-strip">
          <div className="stat-box">
            <span className="stat-num">{students.length}</span>
            <span className="stat-label">Total Students</span>
          </div>
          <div className="stat-box">
            <span className="stat-num">{filteredStudents.length}</span>
            <span className="stat-label">Showing Now</span>
          </div>
          <div className="stat-box">
            <span className="stat-num">{editId ? "Edit Mode" : "Active"}</span>
            <span className="stat-label">Portal Status</span>
          </div>
        </div>
      </header>

      <main className="workspace">
        <section className="glass-card form-panel">
          <div className="panel-header">
            <h2>{editId ? "✏️ Edit Student" : "➕ New Registration"}</h2>
            <span className="tag-pill">
              {editId ? "Updating Record" : "Instant Add"}
            </span>
          </div>

          {feedback.message && (
            <div className={`alert alert-${feedback.type}`}>
              {feedback.message}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="e.g. Arya Shinde"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="e.g. arya@campus.edu"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="course">Course</label>
                <select
                  id="course"
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                >
                  <option value="B.Sc Computer Science">
                    B.Sc Computer Science
                  </option>
                  <option value="B.Tech IT">B.Tech IT</option>
                  <option value="BCA">BCA</option>
                  <option value="MCA">MCA</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="year">Year</label>
                <select
                  id="year"
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-gradient">
                {editId ? "💾 Save Changes" : "🚀 Register Student"}
              </button>

              {editId && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="glass-card directory-panel">
          <div className="directory-top">
            <div>
              <h2>📋 Student Directory</h2>
              <p className="panel-sub">
                Search by name, email, course, or academic year
              </p>
            </div>

            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className="clear-btn"
                  onClick={() => setSearch("")}
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <div className="filter-pills">
            {["All", "B.Sc Computer Science", "B.Tech IT", "BCA", "MCA"].map(
              (courseName) => (
                <button
                  key={courseName}
                  type="button"
                  className={`filter-chip ${
                    selectedCourse === courseName ? "active" : ""
                  }`}
                  onClick={() => setSelectedCourse(courseName)}
                >
                  {courseName}
                </button>
              )
            )}
          </div>

          {filteredStudents.length === 0 ? (
            <div className="empty-state">
              <div className="empty-emoji">🎒</div>
              <h3>No matching students found!</h3>
              <p>
                Try changing your search keyword or switch the course filter.
              </p>
            </div>
          ) : (
            <div className="student-grid">
              {filteredStudents.map((student) => (
                <article key={student.id} className="student-card">
                  <div className="student-main">
                    <div className="avatar">{getInitials(student.name)}</div>
                    <div className="student-meta">
                      <h3>{student.name}</h3>
                      <p className="student-email">{student.email}</p>
                      <div className="badges">
                        <span className="badge-course">{student.course}</span>
                        <span className="badge-year">{student.year}</span>
                      </div>
                    </div>
                  </div>

                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-edit"
                      onClick={() => handleEdit(student)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      type="button"
                      className="btn-delete"
                      onClick={() => handleDelete(student)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}