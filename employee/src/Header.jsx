import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h1>Employee Portal</h1>
      </div>
      <nav className="nav-links">
        <div className="auth-buttons">
          <Link to="/login" className="auth-btn login">Login</Link>
          <Link to="/register" className="auth-btn register">Register</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;