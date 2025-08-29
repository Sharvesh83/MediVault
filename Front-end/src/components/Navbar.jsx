import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <div className="brand">MediVault</div>
        <div className="nav-links">
          <NavLink to="/" end className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
          <NavLink to="/view-records" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>View Records</NavLink>
          <NavLink to="/add-record" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Add Record</NavLink>
          <NavLink to="/about" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>About</NavLink>
          <NavLink to="/profile" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Profile</NavLink>
        </div>
        <div className="nav-auth">
          <NavLink to="/auth" className="btn">Login / Sign Up</NavLink>
        </div>
      </div>
    </nav>
  );
}
