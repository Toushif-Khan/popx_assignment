import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateAccount.css';

function CreateAccount() {
  const navigate = useNavigate();

  // One state object to hold all form field values
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes', // default radio selection
  });

  // Generic change handler — updates only the field that changed
  // e.target.name matches the "name" attribute on the input
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Called when Create Account button is clicked
  function handleSubmit() {
    navigate('/account-settings');
  }

  return (
    <div className="create-page">
      <h1 className="create-title">Create your PopX account</h1>

      {/* Full Name */}
      <div className="input-group">
        <label className="input-label">Full Name<span className="required">*</span></label>
        <input
          type="text"
          name="fullName"
          className="input-field"
          placeholder="Marry Doe"
          value={form.fullName}
          onChange={handleChange}
        />
      </div>

      {/* Phone Number */}
      <div className="input-group">
        <label className="input-label">Phone number<span className="required">*</span></label>
        <input
          type="tel"
          name="phone"
          className="input-field"
          placeholder="Marry Doe"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

      {/* Email */}
      <div className="input-group">
        <label className="input-label">Email address<span className="required">*</span></label>
        <input
          type="email"
          name="email"
          className="input-field"
          placeholder="Marry Doe"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      {/* Password */}
      <div className="input-group">
        <label className="input-label">Password <span className="required">*</span></label>
        <input
          type="password"
          name="password"
          className="input-field"
          placeholder="Marry Doe"
          value={form.password}
          onChange={handleChange}
        />
      </div>

      {/* Company Name (optional — no asterisk) */}
      <div className="input-group">
        <label className="input-label">Company name</label>
        <input
          type="text"
          name="company"
          className="input-field"
          placeholder="Marry Doe"
          value={form.company}
          onChange={handleChange}
        />
      </div>

      {/* Radio buttons for Agency question */}
      <div className="input-group">
        <label className="input-label radio-question">
          Are you an Agency?<span className="required">*</span>
        </label>
        <div className="radio-group">
          <label className="radio-option">
            <input
              type="radio"
              name="isAgency"
              value="yes"
              checked={form.isAgency === 'yes'}
              onChange={handleChange}
            />
            <span>Yes</span>
          </label>
          <label className="radio-option">
            <input
              type="radio"
              name="isAgency"
              value="no"
              checked={form.isAgency === 'no'}
              onChange={handleChange}
            />
            <span>No</span>
          </label>
        </div>
      </div>

      {/* Submit button */}
      <button className="create-btn" onClick={handleSubmit}>
        Create Account
      </button>
    </div>
  );
}

export default CreateAccount;
