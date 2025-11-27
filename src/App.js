import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";

import Home from "./Home";
import Login from "./Login";
import Registration from "./Registration";
import StudentHome from "./StudentHome";
import StudentFeedback from "./StudentFeedback";
import AdminHome from "./AdminHome";
import AdminFeedbackList from "./AdminFeedbackList";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  const handleSignup = (formData) => {
    console.log("Signup data:", formData);
  };

  // ======================= BEFORE LOGIN NAVBAR =======================
  if (!user) {
    return (
      <Router>
        <nav
          style={{
            padding: "10px 20px",
            backgroundColor: "#0d6efd",
            color: "white",
          }}
        >
          <Link
            to="/"
            style={{ marginRight: 10, color: "white", textDecoration: "none" }}
          >
            Home
          </Link>

          <Link to="/login" style={{ marginRight: 10, color: "white" }}>
            Login
          </Link>

          <Link to="/signup" style={{ color: "white" }}>
            Sign Up
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route
            path="/signup"
            element={<Registration onSignup={handleSignup} />}
          />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </Router>
    );
  }

  // ======================= AFTER LOGIN NAVBAR =======================
  const logout = () => setUser(null);

  return (
    <Router>
      <nav
        style={{
          padding: "10px 20px",
          backgroundColor: "#0d6efd",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>Welcome {user.role}, {user.username}</span>

        <button
          onClick={logout}
          style={{
            backgroundColor: "#ffc107",
            border: "none",
            padding: "6px 14px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </nav>

      <Routes>

        {/* ====================== STUDENT ROUTES ====================== */}
        {user.role === "STUDENT" && (
          <>
            <Route path="/" element={<StudentHome />} />
            <Route
              path="/feedback"
              element={<StudentFeedback student={user} />}
            />
            <Route path="*" element={<Navigate replace to="/" />} />
          </>
        )}

        {/* ====================== ADMIN ROUTES ======================== */}
        {user.role === "ADMIN" && (
          <>
            <Route path="/" element={<AdminHome />} />

            {/* THIS IS WHERE FEEDBACK LIST LOADS */}
            <Route path="/feedbacks" element={<AdminFeedbackList />} />

            <Route path="*" element={<Navigate replace to="/" />} />
          </>
        )}

      </Routes>
    </Router>
  );
}

export default App;
