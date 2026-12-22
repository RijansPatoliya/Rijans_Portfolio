import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUp } from 'react-icons/fa';
import BrandLogo from '../BrandLogo/BrandLogo';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-frame">
          <div className="footer-top-band">
            <div className="footer-identity">
              <div className="footer-logo-wrap">
                <BrandLogo size="lg" />
              </div>
              <p className="footer-tagline">
                Rijans Patoliya — Full-Stack Web Developer building reliable, responsive web
                applications from interface to database.
              </p>
            </div>

            <div className="footer-direct-block">
              <span className="footer-block-label">DIRECT CONTACT</span>
              <a href="mailto:rijans.patoliya.cg@gmail.com" className="footer-email-display">
                rijans.patoliya.cg@gmail.com ↗
              </a>
              <button
                type="button"
                onClick={handleScrollTop}
                className="footer-top-btn"
                aria-label="Scroll back to top"
              >
                <span>Back to top</span>
                <FaArrowUp aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="footer-grid-band">
            <div className="footer-cell">
              <span className="footer-cell-index">01 / PAGES</span>
              <ul className="footer-cell-list">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/project">Projects</Link>
                </li>
                <li>
                  <Link to="/achievements">Achievements</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div className="footer-cell">
              <span className="footer-cell-index">02 / PROFILES</span>
              <ul className="footer-cell-list">
                <li>
                  <a
                    href="https://github.com/RijansPatoliya"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/rijans-patoliya/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://drive.google.com/drive/folders/1zdPuWq96ijZxpByOiUjStc1ZczAsliGM"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Resume ↗
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-cell">
              <span className="footer-cell-index">03 / BASE</span>
              <p className="footer-base-text">Ahmedabad, Gujarat, India</p>
              <p className="footer-base-sub">IST (UTC +5:30) · Open to Collaborations</p>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>© {year} Rijans Patoliya. All rights reserved.</span>
            <span>BUILT WITH REACT &amp; VITE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
