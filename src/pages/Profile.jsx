import React from 'react';

export default function Profile() {
  return (
    <div>
      <div className="records">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>User Profile</h2>
        <p><b>Name:</b> John Doe</p>
        <p><b>Email:</b> johndoe@example.com</p>
        <p><b>Age:</b> 28</p>
      </div>
    </div>
  );
}
