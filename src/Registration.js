import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "STUDENT",
    studentRegNo: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.text();
      alert(result);

      // If successful registration
      if (response.ok && !result.toLowerCase().startsWith("error")) {
        setForm({
          username: "",
          email: "",
          password: "",
          role: "STUDENT",
          studentRegNo: "",
        });

        // Go to login automatically
        window.location.href = "/login";
      }
    } catch (error) {
      alert("Signup failed. Backend not responding.");
    }
  };

  return (
    <div className="login-bg">
      <div className="login-glass-card">
        <h1>Sign Up</h1>

        <form onSubmit={handleSubmit}>
          <label className="input-label">
            <FaUser className="input-icon" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
              className="input-field"
            />
          </label>

          <label className="input-label">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="input-field"
            />
          </label>

          <label className="input-label">
            Role:
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="STUDENT">Student</option>
              <option value="ADMIN">Admin</option>
            </select>
          </label>

          {form.role === "STUDENT" && (
            <label className="input-label">
              Student Registration Number (12 digits):
              <input
                type="text"
                name="studentRegNo"
                placeholder="Student Registration No"
                value={form.studentRegNo}
                onChange={handleChange}
                className="input-field"
                pattern="\d{12}"
                
                required
              />
            </label>
          )}
           
          <label className="input-label">
            <FaLock className="input-icon" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="input-field"
            />
          </label>

          <button type="submit" className="login-button">
            Sign Up
          </button>
        </form>

        <p>
          Already have an account?{" "}
          <a href="/login" className="register-link">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
