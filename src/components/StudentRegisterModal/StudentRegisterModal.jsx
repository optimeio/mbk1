import React, { useState } from 'react';
import { FaTimes, FaRegEye, FaRegEyeSlash, FaCheck } from 'react-icons/fa';
import './StudentRegisterModal.css';

const StudentRegisterModal = ({ isOpen, onClose, onSignInClick }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="register-modal-overlay">
      <div className="register-modal-container">
        
        {/* Left Side - Branding */}
        <div className="register-modal-left">
          <h2 className="register-hero-title">Start Your Career Journey</h2>
          <p className="register-hero-desc">
            Join thousands of students and leading business partners connecting through MBK Carrierz. Discover training programs, internships, and placement opportunities.
          </p>
          
          <ul className="register-benefits">
            <li>
              <span className="check-icon"><FaCheck /></span>
              <span>Verified Employers & Corporate Partners</span>
            </li>
            <li>
              <span className="check-icon"><FaCheck /></span>
              <span>Industry Standard Training & Certification</span>
            </li>
            <li>
              <span className="check-icon"><FaCheck /></span>
              <span>Placement Pipelines & Career Mentorship</span>
            </li>
          </ul>
        </div>

        {/* Right Side - Form */}
        <div className="register-modal-right">
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>

          <div className="register-header">
            <h2 className="register-title">Student Registration</h2>
            <p className="register-subtitle">Create your account to access training and career support</p>
          </div>

          <form className="register-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row full-width">
              <input type="text" placeholder="Full Name *" required />
            </div>

            <div className="form-row split">
              <input type="email" placeholder="Email Address *" required />
              <input type="tel" placeholder="Phone Number (10 digits) *" pattern="[0-9]{10}" required />
            </div>

            <div className="form-row full-width">
              <input type="text" placeholder="College / Institute Name *" required />
            </div>

            <div className="form-row full-width">
              <select required defaultValue="">
                <option value="" disabled>Select a Course</option>
                <option value="frontend">Frontend Development</option>
                <option value="backend">Backend Development</option>
                <option value="fullstack">Fullstack Development</option>
                <option value="data">Data Science</option>
              </select>
            </div>

            <div className="form-row split">
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password (min 8 chars)"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                </button>
              </div>
              
              <div className="password-input-wrapper">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm Password *"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                </button>
              </div>
            </div>

            <button type="submit" className="register-submit-btn">
              Sign Up
            </button>
          </form>

          <div className="signin-link">
            Already have an account? <a href="#login" onClick={(e) => { e.preventDefault(); onSignInClick(); }}>Sign In</a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentRegisterModal;
