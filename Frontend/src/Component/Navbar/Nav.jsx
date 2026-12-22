import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import BrandLogo from '../BrandLogo/BrandLogo';
import './Nav.css';

const navItems = [
  { index: '01', label: 'Home', meta: 'Overview & Bio', to: '/' },
  { index: '02', label: 'Projects', meta: '07 Shipped Builds', to: '/project' },
  { index: '03', label: 'Achievements', meta: '06 Certifications', to: '/achievements' },
  { index: '04', label: 'Contact', meta: 'Start a Brief', to: '/contact' },
];

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="container nav-inner">
          <div className="nav-left">
            <BrandLogo size="md" />
            <span className="nav-divider" aria-hidden="true" />
            <span className="nav-meta-tag">DEV / 2026</span>
          </div>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                <span className="nav-link-num">{item.index}</span>
                <span className="nav-link-label">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href="https://drive.google.com/drive/folders/1zdPuWq96ijZxpByOiUjStc1ZczAsliGM"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume-link"
            >
              <span>Resume</span>
              <FaExternalLinkAlt aria-hidden="true" className="nav-ext-icon" />
            </a>

            <Link to="/contact" className="nav-cta">
              Let&apos;s Talk
            </Link>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="mobile-toggle-text">{menuOpen ? 'Close' : 'Menu'}</span>
              <span className={`mobile-toggle-lines ${menuOpen ? 'is-open' : ''}`} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="mobile-overlay-container">
              <div className="mobile-sheet-topbar">
                <span>NAVIGATION / MENU</span>
                <span>AHMEDABAD, IN</span>
              </div>

              <nav className="mobile-nav-card" aria-label="Mobile Links">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `mobile-nav-item ${isActive ? 'active' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="mobile-nav-left">
                          <span className="mobile-nav-index">{item.index}</span>
                          <div className="mobile-nav-copy">
                            <span className="mobile-nav-title">{item.label}</span>
                            <span className="mobile-nav-meta">{item.meta}</span>
                          </div>
                        </div>
                        <span className="mobile-nav-indicator" aria-hidden="true">
                          {isActive ? '●' : '→'}
                        </span>
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="mobile-blush-card">
                <div className="mobile-blush-head">
                  <span className="mobile-blush-kicker">DIRECT CONTACT</span>
                  <a href="mailto:rijans.patoliya.cg@gmail.com" className="mobile-blush-email">
                    rijans.patoliya.cg@gmail.com
                  </a>
                </div>

                <div className="mobile-blush-ctas">
                  <Link
                    to="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="mobile-cta-dark"
                  >
                    <span>Let&apos;s Talk</span>
                    <FaArrowRight aria-hidden="true" />
                  </Link>
                  <a
                    href="https://drive.google.com/drive/folders/1zdPuWq96ijZxpByOiUjStc1ZczAsliGM"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-cta-outline"
                  >
                    <span>Resume ↗</span>
                  </a>
                </div>

                <div className="mobile-blush-socials">
                  <a
                    href="https://github.com/RijansPatoliya"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/rijans-patoliya/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
