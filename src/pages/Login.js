import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();

  // useState stores the values the user types into the inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Called when Login button is clicked
  function handleLogin() {
    // For now, any input leads to account settings (no real auth)
    navigate('/account-settings');
  }

  // Button is active only when both fields have text
  const isActive = email.trim() !== '' && password.trim() !== '';

  return (
    <div className="login-page">
      <h1 className="login-title">Signin to your PopX account</h1>
      <p className="login-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      {/* Email input */}
      <div className="input-group">
        <label className="input-label">Email Address</label>
        <input
          type="email"
          className="input-field"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Password input */}
      <div className="input-group">
        <label className="input-label">Password</label>
        <input
          type="password"
          className="input-field"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {/* Login button — grey when empty, purple when filled */}
      <button
        className={`login-btn ${isActive ? 'active' : ''}`}
        onClick={handleLogin}
        disabled={!isActive}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
