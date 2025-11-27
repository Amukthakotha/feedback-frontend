import React, { useState } from 'react';
import { FaUser, FaLock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok && data.authorized) {
        onLogin({
          username: data.username,
          role: data.role,
        });

        // Redirect according to role
        if (data.role === "ADMIN") {
          navigate("/");
        } else {
          navigate("/");
        }

      } else {
        alert(data.message || "Invalid username or password");
      }
    } catch (error) {
      alert('Login failed. Backend not responding.');
    }
  };

  return (
    <div className="login-bg">
      <div className="login-glass-card">
        <h1>Login</h1>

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
            Login
          </button>
        </form>

        <p>
          Don’t have an account?{" "}
          <a href="/signup" className="register-link">Register</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
