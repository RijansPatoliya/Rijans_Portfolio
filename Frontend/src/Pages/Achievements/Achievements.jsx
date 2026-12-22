import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaCertificate } from 'react-icons/fa';
import './Achievements.css';

const achievementsData = [
  {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg',
    title: 'Azure Data Explorer In-A-Day',
    description:
      'Hands-on training on analyzing high-volume telemetry and log data in near real time using Microsoft Azure Data Explorer.',
  },
  {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg',
    title: 'From Data to Insights with Google Cloud Platform Specialization',
    description:
      'Deriving actionable insights through large-scale data analysis, querying, and visualization on Google Cloud Platform.',
  },
  {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    title: 'Front-End Web Development with React',
    description:
      'Building component-driven single-page applications using modern JavaScript and the React ecosystem.',
  },
  {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Bootstrap_logo.svg',
    title: 'Front-End Web UI Frameworks and Tools: Bootstrap 4',
    description:
      'Designing responsive grid layouts, reusable UI components, and mobile-first web interfaces with Bootstrap 4.',
  },
  {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg',
    title: 'Advanced JavaScript Concepts',
    description:
      'Deep dive into JavaScript internals including closures, prototypal inheritance, execution contexts, and async patterns.',
  },
  {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg',
    title: 'TypeScript for Professional Developers',
    description:
      'Architecting type-safe, maintainable applications with TypeScript static typing, generics, and strict compiler tooling.',
  },
];

const Achievements = () => {
  return (
    <section className="achievements-section" id="achievements">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FaAward aria-hidden="true" />
            <span>Credentials</span>
          </span>
          <h1 className="section-heading">Achievements &amp; Certifications</h1>
          <p className="section-subtitle">
            Verified technical coursework and specialized training across cloud platforms and modern
            web engineering.
          </p>
        </div>

        <div className="achievements-grid">
          {achievementsData.map((item, index) => (
            <motion.article
              key={item.title}
              className="achievement-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <div className="achievement-logo-container">
                <img
                  src={item.logo}
                  alt={`${item.title} emblem`}
                  className="achievement-logo"
                  loading="lazy"
                />
              </div>

              <div className="achievement-body">
                <h2 className="achievement-card-title">{item.title}</h2>
                <p className="achievement-card-description">{item.description}</p>
              </div>

              <div className="achievement-footer">
                <span className="certification-badge">
                  <FaCertificate aria-hidden="true" />
                  <span>Certification</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
