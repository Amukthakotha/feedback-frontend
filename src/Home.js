import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="login-bg">
      <div className="login-glass-card" style={{ maxWidth: 400, margin: '100px auto', textAlign: 'center' }}>
        <h1>Welcome to University Feedback System</h1>
        <Link to="/login" className="register-link" style={{ display: 'block', margin: '20px 0', fontSize: '1.4rem' }}>
          Login
        </Link>
        <Link to="/signup" className="register-link" style={{ display: 'block', margin: '20px 0', fontSize: '1.4rem' }}>
          Sign Up
        </Link>
      </div>
    </div>
  );
}

export default Home;
