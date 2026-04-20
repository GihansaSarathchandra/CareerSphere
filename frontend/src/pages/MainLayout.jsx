import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import UserMenu from './UserMenu';

const NAV_LINKS = [
  { href: '/home', label: 'Home' },
  { href: '/job-search', label: 'Job Search' },
  { href: '/cv-analysis', label: 'CV Evaluator' },
  { href: '/mock-interview', label: 'Mock Interview' },
  { href: '/resources', label: 'Resources' },
  { href: '/blogs', label: 'Blog' },
];

const MainLayout = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="login-header">
        {/* Logo */}
        <img 
          src="/Logo.png" 
          alt="CareerSphere Logo" 
          style={{ height: '120px', width: 'auto' }}
        />

        {/* Desktop nav */}
        <nav className="header-nav">
          {NAV_LINKS.map(({ href, label }) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right side: user menu + hamburger */}
        <div className="navbar-right">
          <UserMenu />
          {/* Hamburger — mobile only */}
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle navigation"
          >
            <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile nav drawer */}
      {menuOpen && (
        <>
          {/* Backdrop */}
          <div className="mobile-nav-backdrop" onClick={() => setMenuOpen(false)} />
          {/* Drawer */}
          <nav className="mobile-nav-drawer">
            <div className="mobile-nav-header">
              <span className="mobile-nav-title">Menu</span>
              <button className="mobile-nav-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">✕</button>
            </div>
            {NAV_LINKS.map(({ href, label }) => (
              <NavLink
                key={href}
                to={href}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </>
      )}

      <main className="container bg-white mx-auto px-4 sm:px- lg:px-8">
        {children}
      </main>

      <footer className="login-footer">
        <div className="footer-left">
          <img src="/Logo.png" alt="CareerSphere" style={{ height: '40px', width: 'auto' }} />
        </div>
        <div className="footer-links">
          <a href="#" className="footer-link">About Us</a>
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="/terms" className="footer-link">Terms of Service</a>
        </div>
        <p className="footer-copyright">© 2026 CareerSphere. All rights reserved.</p>
      </footer>
    </>
  );
};

export default MainLayout;