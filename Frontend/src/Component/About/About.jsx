import React from 'react';
import './About.css';
import { FaDownload } from 'react-icons/fa';
import { motion } from 'framer-motion';

const aboutCells = [
  {
    index: '01',
    label: 'FOCUS',
    value: 'Frontend & Backend Architecture',
  },
  {
    index: '02',
    label: 'CORE STACK',
    value: 'React, Next.js, Node.js & SQL',
  },
  {
    index: '03',
    label: 'LOCATION',
    value: 'Ahmedabad, Gujarat, India',
  },
  {
    index: '04',
    label: 'EMAIL',
    value: 'rijans.patoliya.cg@gmail.com',
    href: 'mailto:rijans.patoliya.cg@gmail.com',
  },
];

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="editorial-section-bar">
          <span className="editorial-index">01 / ABOUT</span>
          <h2 className="editorial-bar-title">
            Engineering with <em className="editorial-serif">clarity</em> &amp; precision.
          </h2>
        </div>

        <div className="about-frame">
          <motion.div
            className="about-summary-col"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
          >
            <div className="about-blush-header">
              <span className="about-blush-kicker">PROFILE / WHO I AM</span>
              <h3 className="about-blush-title">
                Rijans Patoliya — Full-Stack Web Developer
              </h3>
              <p className="about-blush-meta">
                B.Tech Undergraduate · Ahmedabad, Gujarat, India
              </p>
            </div>

            <div className="about-blush-highlights">
              <div className="about-highlight-row">
                <span className="about-hl-num">07</span>
                <span className="about-hl-label">Shipped Web Projects</span>
              </div>
              <div className="about-highlight-row">
                <span className="about-hl-num">01</span>
                <span className="about-hl-label">Live Production Client Store</span>
              </div>
              <div className="about-highlight-row">
                <span className="about-hl-num">06</span>
                <span className="about-hl-label">Cloud &amp; Web Certifications</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-editorial-col"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="about-bio-zone">
              <h3 className="about-lead">
                Building <em className="editorial-serif">fast, dependable</em> software from
                interface to database.
              </h3>
              <p className="about-bio">
                I&apos;m a B.Tech student based in Ahmedabad, Gujarat, focused on crafting responsive
                React and Next.js interfaces backed by Node.js, Express, PostgreSQL, and MongoDB. I
                care about clean architecture, reliable APIs, and shipping polished production work.
              </p>
            </div>

            <div className="about-spec-grid">
              {aboutCells.map((cell) => (
                <div className="about-spec-cell" key={cell.index}>
                  <div className="about-spec-head">
                    <span className="about-spec-index">{cell.index}</span>
                    <span className="about-spec-label">{cell.label}</span>
                  </div>
                  {cell.href ? (
                    <a href={cell.href} className="about-spec-link">
                      {cell.value}
                    </a>
                  ) : (
                    <span className="about-spec-value">{cell.value}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="about-actions-bar">
              <a
                href="https://drive.google.com/drive/folders/1zdPuWq96ijZxpByOiUjStc1ZczAsliGM"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                <FaDownload aria-hidden="true" />
                <span>View Resume</span>
              </a>

              <div className="about-secondary-links">
                <a
                  href="https://www.linkedin.com/in/rijans-patoliya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <span>LinkedIn ↗</span>
                </a>

                <a
                  href="https://github.com/RijansPatoliya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <span>GitHub ↗</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
