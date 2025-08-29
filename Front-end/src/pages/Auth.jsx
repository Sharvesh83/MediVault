import React, { useState } from 'react';
import ErrorMessage from '../components/ErrorMessage';
import './Auth.css';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    // Confirm password validation for signup
    if (mode === 'signup' && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/signup';
      const payload = mode === 'login'
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(mode === 'login' ? 'Login failed' : 'Signup failed');
      alert(mode === 'login' ? 'Login successful!' : 'Signup successful! You can now log in.');
      setForm({ name: '', email: '', password: '', confirmPassword: '' });
      if (mode === 'signup') setMode('login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-section container">
      <div className="auth-card">
        <h2 className="auth-title">{mode === 'login' ? 'Login' : 'Sign Up'}</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <>
              <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required className="auth-input" />
              <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required className="auth-input" />
              <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required className="auth-input" />
              {/* Confirm password field */}
              <input type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} required className="auth-input" />
            </>
          )}
          {mode === 'login' && (
            <>
              <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required className="auth-input" />
              <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required className="auth-input" />
            </>
          )}
          <button type="submit" disabled={loading} className="auth-btn">
            {loading ? (mode === 'login' ? 'Logging in...' : 'Signing up...') : (mode === 'login' ? 'Login' : 'Sign Up')}
          </button>
          <ErrorMessage error={error} />
        </form>
        <div className="auth-switch">
          {mode === 'login' ? (
            <>
              <span>Don't have an account?</span>
              <button type="button" onClick={() => { setMode('signup'); setError(null); }} className="auth-link-btn">Sign Up</button>
            </>
          ) : (
            <>
              <span>Already have an account?</span>
              <button type="button" onClick={() => { setMode('login'); setError(null); }} className="auth-link-btn">Login</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
