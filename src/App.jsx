import React, { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import RegisterSection from './components/RegisterSection/RegisterSection';
import LoginModal from './components/LoginModal/LoginModal';
import StudentRegisterModal from './components/StudentRegisterModal/StudentRegisterModal';
import TrainerSignup from './components/TrainerSignup/TrainerSignup';
import CompanyRegisterModal from './components/CompanyRegisterModal/CompanyRegisterModal';
import './App.css';

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isStudentRegisterOpen, setIsStudentRegisterOpen] = useState(false);
  const [isTrainerSignupOpen, setIsTrainerSignupOpen] = useState(false);
  const [isCompanyRegisterOpen, setIsCompanyRegisterOpen] = useState(false);

  const openLogin = () => {
    setIsStudentRegisterOpen(false);
    setIsTrainerSignupOpen(false);
    setIsCompanyRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const openStudentRegister = () => {
    setIsLoginOpen(false);
    setIsTrainerSignupOpen(false);
    setIsCompanyRegisterOpen(false);
    setIsStudentRegisterOpen(true);
  };

  const openTrainerSignup = () => {
    setIsLoginOpen(false);
    setIsStudentRegisterOpen(false);
    setIsCompanyRegisterOpen(false);
    setIsTrainerSignupOpen(true);
  };

  const openCompanyRegister = () => {
    setIsLoginOpen(false);
    setIsStudentRegisterOpen(false);
    setIsTrainerSignupOpen(false);
    setIsCompanyRegisterOpen(true);
  };

  return (
    <>
      <Navbar onLoginClick={openLogin} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <StudentRegisterModal 
        isOpen={isStudentRegisterOpen} 
        onClose={() => setIsStudentRegisterOpen(false)} 
        onSignInClick={openLogin}
      />
      <TrainerSignup 
        isOpen={isTrainerSignupOpen} 
        onClose={() => setIsTrainerSignupOpen(false)} 
      />
      <CompanyRegisterModal 
        isOpen={isCompanyRegisterOpen}
        onClose={() => setIsCompanyRegisterOpen(false)}
        onSignInClick={openLogin}
        onStudentTabClick={openStudentRegister}
      />
      {/* Hero Section */}
      <main className="main-content">
        <section className="hero-section" id="home">
          <div className="hero-bg-glow" />
          <div className="hero-container">
            <span className="hero-badge">🚀 Knowledge to Success</span>
            <h1 className="hero-title">
              Welcome to <span className="hero-title-accent">MBK CARRIERZ</span>
            </h1>
            <p className="hero-subtitle">
              Empowering learners with cutting‑edge courses in technology,
              programming, and digital skills. Start your journey today.
            </p>
            <div className="hero-actions">
              <a href="#courses" className="hero-btn hero-btn--primary">
                Explore Courses
                <span className="hero-btn-arrow">→</span>
              </a>
              <a href="#about" className="hero-btn hero-btn--ghost">
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* Register Section */}
        <RegisterSection 
          onStudentRegisterClick={openStudentRegister} 
          onTrainerRegisterClick={openTrainerSignup}
          onCompanyRegisterClick={openCompanyRegister}
        />

        {/* Placeholder sections for nav scroll targets */}
        <section className="section-placeholder" id="courses">
          <h2>Courses</h2>
          <p>Our course catalog will appear here.</p>
        </section>

        <section className="section-placeholder" id="about">
          <h2>About Us</h2>
          <p>Learn about MBK Technology's mission and vision.</p>
        </section>

        <section className="section-placeholder" id="contact">
          <h2>Contact</h2>
          <p>Get in touch with our team.</p>
        </section>
      </main>
    </>
  );
}

export default App;
