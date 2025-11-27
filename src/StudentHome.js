import React from 'react';
import { Link } from 'react-router-dom';

function StudentHome() {
  return (
    <div style={{ padding: 40 }}>
      <h2>Student Home Dashboard</h2>
      <Link to="/feedback">
        <button style={{ marginTop: 30, padding: '12px 22px' }}>Give Feedback</button>
      </Link>
    </div>
  );
}

export default StudentHome;
