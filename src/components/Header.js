import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header({ totalRaised }) {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>💰 Live Cash Link</h1>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">Donate</Link>
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/pricing" className="nav-link">Pricing</Link>
          <span className="total-raised">Total: ${totalRaised.toFixed(2)}</span>
        </nav>
      </div>
    </header>
  );
}

export default Header;
