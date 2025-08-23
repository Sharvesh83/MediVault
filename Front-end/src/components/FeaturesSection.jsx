import React from 'react';
import './FeaturesSection.css';

export default function FeaturesSection() {
  return (
    <section className="features">
      <div className="feature-card">
        <h3>Safe & Secure</h3>
        <p>Your medical data is stored digitally and privately.</p>
      </div>
      <div className="feature-card">
        <h3>Easy Access</h3>
        <p>Find your medical history anytime, anywhere.</p>
      </div>
      <div className="feature-card">
        <h3>Paperless</h3>
        <p>No more fragile paper records. Everything is digital.</p>
      </div>
    </section>
  );
}
