import React, { useState } from 'react';
import { FaRegEye, FaRegEyeSlash, FaCheck, FaTimes } from 'react-icons/fa';
import './CompanyRegisterModal.css';

const CompanyRegisterModal = ({ isOpen, onClose, onSignInClick, onStudentTabClick }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="company-modal-overlay">
      <div className="company-modal-container">
        {/* Left Panel */}
        <div className="company-left-panel">
          <div className="company-left-content">
            <h1 className="company-hero-title">Start Your Career Journey</h1>
            <p className="company-hero-desc">
              Join thousands of students and leading business partners connecting through MBK Carrierz. Discover training programs, internships, and placement opportunities.
            </p>
            
            <ul className="company-benefits">
              <li>
                <div className="benefit-icon"><FaCheck /></div>
                <span>Verified Employers & Corporate Partners</span>
              </li>
              <li>
                <div className="benefit-icon"><FaCheck /></div>
                <span>Industry Standard Training & Certification</span>
              </li>
              <li>
                <div className="benefit-icon"><FaCheck /></div>
                <span>Placement Pipelines & Career Mentorship</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Panel */}
        <div className="company-right-panel">
          <button 
            className="company-close-btn" 
            onClick={onClose}
            aria-label="Close modal"
          >
            <FaTimes />
          </button>

          <div className="company-form-container">
            {/* Top Tabs */}
            <div className="company-top-tabs">
              <button 
                className="company-tab inactive" 
                onClick={(e) => { e.preventDefault(); onStudentTabClick(); }}
              >
                Student Register
              </button>
              <button className="company-tab active" type="button">
                Company Register
              </button>
            </div>

            <div className="company-form-header">
              <h2 className="company-form-title">Company Registration</h2>
              <p className="company-form-subtitle">Register your company profile to access our recruitment pipelines</p>
            </div>

            <form className="company-form" onSubmit={(e) => e.preventDefault()}>
              <div className="c-form-row full-width">
                <input type="text" placeholder="Company Name *" required />
              </div>

              <div className="c-form-row split">
                <input type="email" placeholder="Official Mail Address *" required />
                <input type="tel" placeholder="Phone Number (10 digits) *" pattern="[0-9]{10}" required />
              </div>

              <div className="c-form-row full-width">
                <input type="text" placeholder="Address *" required />
              </div>

              <div className="c-form-row full-width">
                <input type="url" placeholder="Website URL (optional)" />
              </div>

              <div className="c-form-row split">
                <div className="c-password-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password (min 8 chars)"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    className="c-eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                  </button>
                </div>
                
                <div className="c-password-wrapper">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm Password *"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    className="c-eye-btn"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                  </button>
                </div>
              </div>

              <button type="submit" className="company-submit-btn">
                Sign Up
              </button>
            </form>

            <div className="company-signin-link">
              Already have an account?{' '}
              <a 
                href="#login" 
                onClick={(e) => { e.preventDefault(); onSignInClick(); }}
              >
                Sign In
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyRegisterModal;
