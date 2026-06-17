import React from 'react';
import { FaUsers, FaGraduationCap, FaBuilding, FaExternalLinkAlt } from 'react-icons/fa';
import './RegisterSection.css';

const Card = ({ icon: Icon, title, description, buttonText, onClick }) => (
  <div className="register-card">
    <div className="icon-box">
      <Icon className="card-icon" />
    </div>
    <h3 className="card-title">{title}</h3>
    <p className="card-description">{description}</p>
    <button className="cta-btn" onClick={onClick}>
      {buttonText}
      <FaExternalLinkAlt className="external-icon" />
    </button>
  </div>
);

const RegisterSection = ({ onStudentRegisterClick, onTrainerRegisterClick, onCompanyRegisterClick }) => (
  <section className="register-section" id="register">
    <div className="section-header">
      <FaUsers className="header-icon" />
      <div className="header-text">
        <h2 className="section-title">Register Section</h2>
        <p className="section-subtitle">
          Choose your registration type: Student Register, Trainer Register, or Job Register.
        </p>
      </div>
    </div>
    <div className="cards-container">
      <Card
        icon={FaUsers}
        title="Student Register"
        description="Create your student profile for training batches, certification flow, and placement pipeline."
        buttonText="Student Register"
        onClick={onStudentRegisterClick}
      />
      <Card
        icon={FaGraduationCap}
        title="Trainer Register"
        description="Join as a trainer and manage sessions, attendance, and skill development delivery."
        buttonText="Trainer Register"
        onClick={onTrainerRegisterClick}
      />
      <Card
        icon={FaBuilding}
        title="Company Register"
        description="Register your company to manage hiring pipelines and business partner access."
        buttonText="Company Register"
        onClick={onCompanyRegisterClick}
      />
    </div>
  </section>
);

export default RegisterSection;
