import React from 'react';
import './ErrorMessage.css';

export default function ErrorMessage({ error }) {
  if (!error) return null;
  return (
    <div className="error-message" role="alert" aria-live="polite">
      {error}
    </div>
  );
}
