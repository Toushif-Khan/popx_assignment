import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Welcome.css';

function Welcome() {
  // useNavigate lets us move to another page on button click
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      {/* Empty top area — matches the design's large blank space */}
      <div className="welcome-spacer"></div>

      {/* Bottom section with text and buttons */}
      <div className="welcome-bottom">
        <h1 className="welcome-title">Welcome to PopX</h1>
        <p className="welcome-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        {/* Primary button — goes to Create Account page */}
        <button
          className="btn-primary"
          onClick={() => navigate('/create-account')}
        >
          Create Account
        </button>

        {/* Secondary button — goes to Login page */}
        <button
          className="btn-secondary"
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;
