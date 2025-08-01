import React from 'react';
import { Link } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <header className="header">
        <div className="hamburger-menu">
          <button className="hamburger-button">&#9776;</button>
        </div>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/register">Register</Link>
          <Link to="/logout">Logout</Link>
        </nav>
      </header>
      <main className="content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
