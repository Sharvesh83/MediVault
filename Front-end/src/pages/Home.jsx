import React from 'react';
import './Home.css';

export default function Home() {
  return (
    <main className="home-main">
      <section className="home-hero">
        <div className="home-hero-text">
          <h1>Welcome to MediVault</h1>
          <p>Your lifetime medical records, secure and accessible anytime.</p>
        </div>
        <div className="home-hero-cta">
          <a href="/auth" className="btn-primary">Get Started</a>
          <a href="/about" className="btn-secondary">Learn More</a>
        </div>
      </section>

      <section className="home-features">
        <h2>Why Choose MediVault?</h2>
        <div className="feature-cards">
          <div className="feature-card feature-secure">
            <h3>🔒 Secure Storage</h3>
            <p>All your medical history is encrypted and safely stored.</p>
          </div>
          <div className="feature-card feature-accessible">
            <h3>📱 Accessible Anywhere</h3>
            <p>View your records anytime from any device.</p>
          </div>
          <div className="feature-card feature-organized">
            <h3>🗂️ Organized Records</h3>
            <p>Easily manage personal, doctor, and hospital info.</p>
          </div>
        </div>
      </section>

      <section className="home-testimonial">
        <h2>What Users Say</h2>
        <p>"MediVault made it simple to keep all my medical history in one secure place. Highly recommended!"</p>
        <span>- Jane D., Patient</span>
      </section>
    </main>
  );
}
