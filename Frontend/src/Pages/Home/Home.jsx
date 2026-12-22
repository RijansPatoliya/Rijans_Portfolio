import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiCplusplus,
  SiNextdotjs,
  SiCss3,
  SiNodedotjs,
  SiC,
  SiFirebase,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiTypescript,
  SiDocker,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import myPhoto from '../../assets/myPhoto.jpg';
import './Home.css';
import About from '../../Component/About/About';
import Skill from '../../Component/Skills/Skill';

const roles = ['Full-Stack Developer', 'Problem Solver', 'Tech Innovator'];

const firstRowLogos = [
  { name: 'React', icon: SiReact },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'CSS3', icon: SiCss3 },
  { name: 'C++', icon: SiCplusplus },
];

const secondRowLogos = [
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'MySQL', icon: SiMysql },
  { name: 'Firebase', icon: SiFirebase },
  { name: 'Docker', icon: SiDocker },
  { name: 'Java', icon: FaJava },
  { name: 'C', icon: SiC },
];

const heroCapabilities = [
  {
    index: '01',
    title: 'Frontend Systems',
    detail: 'React, Next.js & responsive UI architecture',
  },
  {
    index: '02',
    title: 'Backend & APIs',
    detail: 'Node.js, Express & RESTful integration',
  },
  {
    index: '03',
    title: 'Data & Delivery',
    detail: 'PostgreSQL, MongoDB & containerized deploys',
  },
];

const Home = () => {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const renderMarqueeGroup = (items, groupKey) => (
    <div
      className="marquee-group"
      key={groupKey}
      aria-hidden={groupKey === 'copy' ? 'true' : undefined}
    >
      {items.map((item) => {
        const IconComponent = item.icon;
        return (
          <div className="marquee-item" key={`${groupKey}-${item.name}`}>
            <IconComponent className="marquee-item-icon" aria-hidden="true" />
            <span>{item.name}</span>
          </div>
        );
      })}
    </div>
  );

  const renderMarqueeTrack = (items, direction) => {
    const doubled = [...items, ...items];
    return (
      <div className="marquee-row">
        <div className={`marquee-track ${direction}`}>
          {renderMarqueeGroup(doubled, 'primary')}
          {renderMarqueeGroup(doubled, 'copy')}
        </div>
      </div>
    );
  };

  return (
    <div className="home-page">
      {/* Editorial Hero with Portrait in Left Frame */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-frame">
            <div className="hero-meta-strip">
              <span>INDEX 00 / PORTFOLIO</span>
              <span className="hero-meta-center">AHMEDABAD, INDIA</span>
              <span>FULL-STACK ENGINEER</span>
            </div>

            <div className="hero-split">
              <div className="hero-portrait-col">
                <div className="hero-portrait-box">
                  <img
                    src={myPhoto}
                    alt="Portrait of Rijans Patoliya"
                    className="hero-portrait-img"
                  />
                </div>
                <div className="hero-portrait-caption">
                  <span>RIJANS PATOLIYA</span>
                  <span className="hero-portrait-sub">AHMEDABAD, IN</span>
                </div>
              </div>

              <div className="hero-editorial-col">
                <div className="hero-editorial-main">
                  <p className="hero-kicker">RIJANS PATOLIYA — WEB DEVELOPER</p>

                  <h1 className="hero-title">
                    Engineering <em className="hero-serif-accent">scalable</em> full-stack web
                    products.
                  </h1>

                  <div className="hero-role-bar" aria-live="polite">
                    <span className="hero-role-label">FOCUS</span>
                    <span className="hero-role-sep" aria-hidden="true">
                      /
                    </span>
                    <div className="hero-role-slot">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={roles[currentRole]}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.28, ease: 'easeOut' }}
                          className="hero-role-dynamic"
                        >
                          {roles[currentRole]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>

                  <p className="hero-description">
                    Designing responsive interfaces, resilient backend APIs, and production-ready
                    data workflows with clean code and deliberate UX.
                  </p>

                  <div className="hero-actions">
                    <Link to="/project" className="btn-accent">
                      <span>Explore Work</span>
                      <FaArrowRight aria-hidden="true" />
                    </Link>
                    <Link to="/contact" className="btn-outline">
                      <span>Get in Touch</span>
                    </Link>
                    <div className="hero-inline-links">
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

                <div className="hero-capabilities">
                  {heroCapabilities.map((item) => (
                    <div className="hero-cap-cell" key={item.index}>
                      <span className="hero-cap-index">{item.index}</span>
                      <h2 className="hero-cap-title">{item.title}</h2>
                      <p className="hero-cap-detail">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monochrome Stack Marquee */}
      <section className="marquee-section" aria-label="Technologies">
        <div className="marquee-stack">
          {renderMarqueeTrack(firstRowLogos, 'marquee-ltr')}
          {renderMarqueeTrack(secondRowLogos, 'marquee-rtl')}
        </div>
      </section>

      {/* Editorial About & Skills */}
      <About />
      <Skill />

      {/* Dusty Rose & Blush Closing CTA */}
      <section className="home-cta-section">
        <div className="container">
          <div className="home-cta-card">
            <div className="home-cta-copy">
              <span className="home-cta-kicker">03 / COLLABORATE</span>
              <h2 className="home-cta-title">
                Have a product or engineering role in mind?
              </h2>
              <p className="home-cta-subtitle">
                Available for freelance client builds, full-stack internships, and software
                engineering collaborations.
              </p>
            </div>
            <div className="home-cta-actions">
              <Link to="/contact" className="btn-cta-dark">
                <span>Start a Conversation</span>
                <FaArrowRight aria-hidden="true" />
              </Link>
              <Link to="/project" className="btn-cta-light-outline">
                <span>Browse Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
