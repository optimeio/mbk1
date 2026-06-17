import React, { useState } from 'react';
import { 
  FaRegEnvelope, 
  FaRegUser, 
  FaFileAlt, 
  FaPen, 
  FaLock, 
  FaRegEye, 
  FaRegEyeSlash,
  FaArrowRight,
  FaTimes
} from 'react-icons/fa';
import './TrainerSignup.css';

const STEPS = [
  { id: 1, label: 'Email Verify', short: 'Email Verify', icon: <FaRegEnvelope /> },
  { id: 2, label: 'Your Details', short: 'Details', icon: <FaRegUser /> },
  { id: 3, label: 'Upload Docs', short: 'Documents', icon: <FaFileAlt /> },
  { id: 4, label: 'Sign Agreement', short: 'Agreement', icon: <FaPen /> },
  { id: 5, label: 'Set Password', short: 'Password', icon: <FaLock /> },
];

const TrainerSignup = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  if (!isOpen) return null;

  const handleNextStep = (e) => {
    e.preventDefault();
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  return (
    <div className="trainer-modal-overlay">
      <div className="trainer-modal-container">
        <button className="trainer-close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        {/* --- Left Sidebar --- */}
        <div className="trainer-sidebar">
          <div className="trainer-logo-box">
             <span className="logo-text-large">Carrier<span className="text-red">Z</span></span>
          </div>
          
          <h2 className="trainer-sidebar-heading">Trainer Registration</h2>
          <p className="trainer-sidebar-sub">Join our expert network of trainers and make a lasting impact.</p>

          <div className="trainer-step-nav">
            {STEPS.map((step) => (
              <div 
                key={step.id} 
                className={`trainer-nav-item ${currentStep === step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}
                onClick={() => currentStep > step.id && setCurrentStep(step.id)}
              >
                <div className="nav-item-icon">{step.icon}</div>
                <span className="nav-item-label">{step.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* --- Right Content Area --- */}
        <div className="trainer-content-area">
          
          {/* Top Progress Stepper */}
          <div className="trainer-stepper">
            {STEPS.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className={`stepper-circle-container ${currentStep >= step.id ? 'active' : ''}`}>
                  <div className="stepper-circle">{step.id}</div>
                  <span className="stepper-label">{step.short}</span>
                </div>
                {index < STEPS.length - 1 && (
                  <div className={`stepper-line ${currentStep > step.id ? 'active' : ''}`} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Step Content */}
          <div className="trainer-step-content">
            {currentStep === 1 && (
              <div className="step-1-verify">
                <div className="verify-icon-wrapper">
                  <FaRegEnvelope className="verify-icon-large" />
                </div>
                <h2 className="step-heading">Verify Your Email</h2>
                <p className="step-desc">
                  Enter your email and password. We will send a verification code only to that email address before you continue.
                </p>

                <form className="trainer-form" onSubmit={handleNextStep}>
                  <div className="input-group">
                    <label>EMAIL ADDRESS <span className="req">*</span></label>
                    <input type="email" placeholder="Enter your email" required />
                  </div>

                  <div className="input-group">
                    <label>PASSWORD <span className="req">*</span></label>
                    <div className="password-wrapper">
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="Enter password" 
                        required 
                        minLength={8}
                      />
                      <button 
                        type="button" 
                        className="eye-btn" 
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                      </button>
                    </div>
                  </div>

                  <div className="input-group">
                    <label>CONFIRM PASSWORD <span className="req">*</span></label>
                    <div className="password-wrapper">
                      <input 
                        type={showConfirmPassword ? "text" : "password"} 
                        placeholder="Confirm password" 
                        required 
                        minLength={8}
                      />
                      <button 
                        type="button" 
                        className="eye-btn" 
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                      </button>
                    </div>
                  </div>

                  <button type="submit" className="trainer-submit-btn">
                    Send Verification Code <FaArrowRight className="btn-arrow" />
                  </button>
                </form>
              </div>
            )}

            {currentStep > 1 && (
              <div className="step-placeholder">
                <h2 className="step-heading">Step {currentStep}: {STEPS[currentStep - 1].label}</h2>
                <p className="step-desc">This step is a placeholder for the onboarding wizard progression.</p>
                <button className="trainer-submit-btn" onClick={handleNextStep} style={{ marginTop: '30px' }}>
                  {currentStep === 5 ? "Complete Registration" : "Continue to Next Step"} <FaArrowRight className="btn-arrow" />
                </button>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default TrainerSignup;
