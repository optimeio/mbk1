import React, { useState } from 'react';
import { FaTimes, FaRegUser, FaLock, FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import './LoginModal.css';

const LoginModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('Trainer');
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="login-modal-overlay">
      <div className="login-modal-container">
        
        {/* Left Side - Branding */}
        <div className="login-modal-left">
          <div className="logo-container">
             {/* Using a placeholder for the logo since we don't have the image file, but styled similarly */}
             <div className="logo-placeholder">
               <span className="logo-text-large">Carrier<span className="text-red">Z</span></span>
               <span className="logo-text-small">Skills to Success</span>
             </div>
          </div>
          <h2 className="login-title">Login to MBK CarrierZ</h2>
          <p className="login-roles">Student • Trainer • Company • Super Admin</p>
        </div>

        {/* Right Side - Form */}
        <div className="login-modal-right">
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>

          {/* Role Tabs */}
          <div className="role-tabs">
            {['Trainer', 'Student', 'Company'].map((role) => (
              <button
                key={role}
                className={`role-tab ${activeTab === role ? 'active' : ''}`}
                onClick={() => setActiveTab(role)}
              >
                {role}
              </button>
            ))}
          </div>

          <form className="login-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <FaRegUser className="input-icon" />
                <input type="email" placeholder="Enter your email" />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-wrapper">
                <FaLock className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                </button>
              </div>
            </div>

            <div className="forgot-password">
              <a href="#forgot">Forgot Password?</a>
            </div>

            <button type="submit" className="login-submit-btn">
              Login
            </button>
          </form>

          <div className="register-link">
            New user? <a href="#register" onClick={onClose}>Register here</a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginModal;
