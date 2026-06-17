import React, { useState } from 'react';
import './RegisterForms.css';

const RegisterForms = () => {
  const [activeTab, setActiveTab] = useState('student');

  const renderForm = () => {
    switch (activeTab) {
      case 'student':
        return (
          <form className="register-form">
            <h3>Student Registration</h3>
            <label>Name</label>
            <input type="text" name="name" required />
            <label>Email</label>
            <input type="email" name="email" required />
            <label>Password</label>
            <input type="password" name="password" required />
            <label>Course ID</label>
            <input type="text" name="courseId" required />
            <button type="submit" className="register-btn">Register</button>
          </form>
        );
      case 'trainer':
        return (
          <form className="register-form">
            <h3>Trainer Registration</h3>
            <label>Name</label>
            <input type="text" name="name" required />
            <label>Email</label>
            <input type="email" name="email" required />
            <label>Password</label>
            <input type="password" name="password" required />
            <label>Expertise</label>
            <input type="text" name="expertise" required />
            <button type="submit" className="register-btn">Register</button>
          </form>
        );
      case 'company':
        return (
          <form className="register-form">
            <h3>Company Registration</h3>
            <label>Company Name</label>
            <input type="text" name="companyName" required />
            <label>Contact Person</label>
            <input type="text" name="contactPerson" required />
            <label>Email</label>
            <input type="email" name="email" required />
            <label>Password</label>
            <input type="password" name="password" required />
            <button type="submit" className="register-btn">Register</button>
          </form>
        );
      default:
        return null;
    }
  };

  return (
    <section className="register-section" id="register">
      <div className="register-tabs">
        <button onClick={() => setActiveTab('student')} className={activeTab === 'student' ? 'active' : ''}>Student</button>
        <button onClick={() => setActiveTab('trainer')} className={activeTab === 'trainer' ? 'active' : ''}>Trainer</button>
        <button onClick={() => setActiveTab('company')} className={activeTab === 'company' ? 'active' : ''}>Company</button>
      </div>
      {renderForm()}
    </section>
  );
};

export default RegisterForms;
