import React from 'react';
import './AccountSettings.css';

// Static profile photo — using a placeholder avatar image
const PROFILE_PHOTO = 'https://i.pravatar.cc/150?img=47';

function AccountSettings() {
  return (
    <div className="settings-page">
      <h2 className="settings-heading">Account Settings</h2>

      {/* Profile card section */}
      <div className="profile-card">
        {/* Avatar with camera icon overlay */}
        <div className="avatar-wrapper">
          <img
            src={PROFILE_PHOTO}
            alt="Profile"
            className="avatar-img"
          />
          {/* Camera icon badge — just visual, not functional */}
          <div className="camera-badge">
            <span className="camera-icon">📷</span>
          </div>
        </div>

        {/* Name and email */}
        <div className="profile-info">
          <p className="profile-name">Marry Doe</p>
          <p className="profile-email">Marry@Gmail.Com</p>
        </div>
      </div>

      {/* Bio / description text */}
      <p className="profile-bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
        Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
        Erat, Sed Diam
      </p>

      {/* Dashed divider */}
      <div className="divider"></div>
    </div>
  );
}

export default AccountSettings;
