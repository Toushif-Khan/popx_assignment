import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Welcome from './pages/Welcome';
import Login from './pages/Login';
import CreateAccount from './pages/CreateAccount';
import AccountSettings from './pages/AccountSettings';

function App() {
  return (
    // BrowserRouter enables navigation between pages
    <BrowserRouter>
      {/* This wrapper centers the mobile-sized app on the screen */}
      <div className="app-wrapper">
        <div className="mobile-container">
          <Routes>
            {/* Each Route maps a URL path to a page component */}
            <Route path="/" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/create-account" element={<CreateAccount />} />
            <Route path="/account-settings" element={<AccountSettings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
