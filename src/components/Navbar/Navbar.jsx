import { useState } from 'react';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function Navbar({ onLoginClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const toggleMenu = () => setMobileOpen((prev) => !prev);

  return (
    <nav className="navbar" id="navbar">
      {/* ── Logo ── */}
      {/* Logo removed */}

      {/* ── Center Nav Links ── */}
      <ul className={`navbar__links${mobileOpen ? ' navbar__links--open' : ''}`} id="navbar-links">
        {navLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className={`navbar__link${activeLink === link.label ? ' navbar__link--active' : ''}`}
              id={`nav-link-${link.label.toLowerCase()}`}
              onClick={() => {
                setActiveLink(link.label);
                setMobileOpen(false);
              }}
            >
              {link.label}
              <span className="navbar__link-indicator" />
            </a>
          </li>
        ))}

        {/* Mobile-only auth buttons */}
        <li className="navbar__mobile-auth">
          <button 
            className="navbar__btn navbar__btn--login" 
            onClick={() => { onLoginClick(); setMobileOpen(false); }}
          >
            Login
          </button>
          <a href="#register" className="navbar__btn navbar__btn--signup" onClick={() => setMobileOpen(false)}>
              Register
            </a>
        </li>
      </ul>

      {/* ── Right-side Auth Buttons (Desktop) ── */}
      <div className="navbar__auth" id="navbar-auth">
        <button 
          className="navbar__btn navbar__btn--login" 
          id="btn-login"
          onClick={onLoginClick}
        >
          Login
        </button>
        <a href="#register" className="navbar__btn navbar__btn--signup" id="btn-register">
              Register
            </a>
      </div>

      {/* ── Mobile Hamburger ── */}
      <button
        className={`navbar__hamburger${mobileOpen ? ' navbar__hamburger--active' : ''}`}
        id="navbar-hamburger"
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileOpen}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

export default Navbar;
