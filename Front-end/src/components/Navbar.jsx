import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>MediVault</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/add-record">Add Record</Link>
        <Link to="/view-records">View Records</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
}
