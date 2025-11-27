import React from 'react';

function Navbar() {
  return (
    <nav>
      <span>Home</span>
      <span>
        <a href="/login">Login</a>
        <a href="/signup">Sign Up</a>
      </span>
      <button>Profile</button>
    </nav>
  );
}

export default Navbar;
