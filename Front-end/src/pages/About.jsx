import React from 'react';
import './About.css';

export default function About() {
  return (
    <section className="about-section">
      <div className="about-header">
        <h1>About MediVault</h1>
        <p>We provide a trusted digital home for your medical history.</p>
      </div>

      <div className="about-content">
        <div className="about-point">
          <h3>Our Mission</h3>
          <p>To make your medical records secure, organized, and accessible whenever you need them.</p>
        </div>
        <div className="about-point">
          <h3>Our Vision</h3>
          <p>Empowering patients and healthcare providers through seamless digital health management.</p>
        </div>
        <div className="about-point">
          <h3>Our Values</h3>
          <p>Privacy, reliability, and ease of use are at the core of everything we do.</p>
        </div>
      </div>
    </section>
  );
}
