import React from 'react';
import './Profile.css';

export default function Profile() {
  return (
    <section className="profile-section">
      <div className="profile-card">
        <h2 className="profile-title">User Profile</h2>
        <div className="profile-details">
          <p><b>Name:</b> John Doe</p>
          <p><b>Email:</b> johndoe@example.com</p>
          <p><b>Age:</b> 28</p>
        </div>
      </div>
    </section>
  );
}
