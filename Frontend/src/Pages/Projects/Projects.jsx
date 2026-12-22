import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiPostgresql,
  SiSocketdotio,
  SiFramer,
  SiTypescript,
  SiPython,
  SiNextdotjs,
  SiTailwindcss,
  SiWordpress,
  SiWoocommerce,
  SiPhp,
  SiPhonepe,
} from 'react-icons/si';
import {
  FaExternalLinkAlt,
  FaEye,
  FaCode,
  FaTruck,
  FaListUl,
  FaTimes,
  FaCheckCircle,
} from 'react-icons/fa';
import signatureBeltImg from '../../assets/signature-belt-shop.svg';
import './Projects.css';

const techIcons = {
  JavaScript: SiJavascript,
  'JavaScript (ES6+)': SiJavascript,
  HTML5: SiHtml5,
  CSS3: SiCss3,
  React: SiReact,
  'Node.js': SiNodedotjs,
  MongoDB: SiMongodb,
  Express: SiExpress,
  PostgreSQL: SiPostgresql,
  'Socket.io': SiSocketdotio,
  'Framer Motion': SiFramer,
  TypeScript: SiTypescript,
  Python: SiPython,
  'Python (Pillow)': SiPython,
  'Next.js': SiNextdotjs,
  TailwindCSS: SiTailwindcss,
  WordPress: SiWordpress,
  'WooCommerce REST & Store API': SiWoocommerce,
  PHP: SiPhp,
  'Shiprocket API': FaTruck,
  'PhonePe UPI': SiPhonepe,
};

const projectsData = [
  {
    id: 1,
    title: 'Signature Belt Shop – Production E-Commerce Store',
    badge: 'Freelance Client Project | Live Production',
    shortBadge: 'Client · Live',
    description:
      'Built and deployed a live mobile-first production e-commerce storefront for an Ahmedabad-based leather accessories brand (Signature & Sons), featuring PhonePe/UPI & COD checkout, a real-time Store API Cart Drawer, automated GST invoicing, and Shiprocket logistics sync.',
    highlights: [
      'Custom AJAX Slide-Out Cart Drawer powered by the WooCommerce Store API for real-time quantity synchronization and tax-inclusive subtotals.',
      'Mobile-first storefront UX with PhonePe/UPI & COD checkout flows and dynamic variable color-swatch image switching.',
      'Self-serve Order Tracking and 3–4 Day Exchange request portals integrated directly into store workflows.',
      'Automated GST HSN code classification (4202/4203) and branded tax-invoice generation synced across Shiprocket (139 SKUs).',
      'Python + WooCommerce REST API catalog pipeline for batch image processing, 1000×1000 JPEG compression, and multi-variant product publishing.',
    ],
    technologies: [
      'WordPress',
      'WooCommerce REST & Store API',
      'PHP',
      'JavaScript (ES6+)',
      'CSS3',
      'Python (Pillow)',
      'Shiprocket API',
      'PhonePe UPI',
    ],
    category: 'Fullstack',
    image: signatureBeltImg,
    demoLink: 'https://signaturebeltshop.com',
    demoLabel: 'Visit Site',
    codeLink: null,
  },
  {
    id: 2,
    title: 'EventTracker',
    description:
      'Full-stack event management platform with user authentication, real-time updates, and interactive dashboards. Built with the MERN stack and Framer Motion for smooth transitions.',
    technologies: ['React', 'MongoDB', 'Express', 'Node.js', 'Framer Motion'],
    category: 'Fullstack',
    image:
      'https://ik.imagekit.io/sbu0mupu9/Screenshot%202025-09-04%20114750.png?updatedAt=1756966964616',
    demoLink: 'https://event-tracker-frontend-l8ve.onrender.com',
    codeLink: 'https://github.com/RijansPatoliya/event_tracker',
  },
  {
    id: 3,
    title: 'Meal Recipe App',
    description:
      'Responsive meal recipe discovery app with live search, category filtering, and detailed cooking instructions powered by a public meals API.',
    technologies: ['React'],
    category: 'Frontend',
    image:
      'https://ik.imagekit.io/sbu0mupu9/Screenshot%202025-09-04%20112303.png?updatedAt=1756965210798',
    demoLink: 'https://meals-react.onrender.com',
    codeLink: 'https://github.com/RijansPatoliya/React-Project/tree/main/Meals',
  },
  {
    id: 4,
    title: 'SmartReq AI',
    description:
      'AI-based requirement automation tool using NLP and LLMs to generate user stories and structured workflows from stakeholder inputs.',
    technologies: ['Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Python', 'TailwindCSS'],
    category: 'Fullstack',
    image: 'https://ik.imagekit.io/sbu0mupu9/Screenshot%202026-05-11%20093203.png',
    demoLink: 'https://smart-req-ai-wnj9.vercel.app/',
    codeLink: 'https://github.com/RijansPatoliya/SmartReq-AI',
  },
  {
    id: 5,
    title: 'ExMan',
    description:
      'Enterprise-grade expense management system with AI-powered receipt scanning, multi-step approval workflows, and automated reporting for complete auditability.',
    technologies: ['Next.js', 'React', 'Node.js', 'Express', 'PostgreSQL'],
    category: 'Fullstack',
    image: 'https://ik.imagekit.io/sbu0mupu9/Screenshot%202026-05-11%20094650.png',
    demoLink: null,
    codeLink: 'https://github.com/RijansPatoliya/expense-management-system',
  },
  {
    id: 6,
    title: 'YouTube Clone',
    description:
      'Clean video streaming interface built with React featuring channel browsing, real-time search, and adaptive mobile-first playback layouts.',
    technologies: ['React'],
    category: 'Frontend',
    image:
      'https://ik.imagekit.io/sbu0mupu9/Screenshot%202025-09-04%20113602.png?updatedAt=1756967033518',
    demoLink: 'https://react-project-7jxc.onrender.com/',
    codeLink: 'https://github.com/RijansPatoliya/React-Project/tree/main/Youtube',
  },
  {
    id: 7,
    title: 'Calculator App',
    description:
      'Full-featured calculator application with scientific mathematical functions, calculation history tracking, and keyboard-friendly ergonomics.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Frontend',
    image:
      'https://ik.imagekit.io/sbu0mupu9/Screenshot%202025-09-04%20115922.png?updatedAt=1756967383601',
    demoLink: 'https://calculator-react-gq6r.onrender.com',
    codeLink: 'https://github.com/RijansPatoliya/React-Project/tree/main/Calculator',
  },
];

const normalizeCategory = (categoryParam) => {
  if (!categoryParam) return 'All';
  const lower = categoryParam.toLowerCase();
  if (lower === 'frontend') return 'Frontend';
  if (lower === 'fullstack') return 'Fullstack';
  return 'All';
};

const tabs = [
  { label: 'All', count: projectsData.length },
  {
    label: 'Fullstack',
    count: projectsData.filter((p) => p.category === 'Fullstack').length,
  },
  {
    label: 'Frontend',
    count: projectsData.filter((p) => p.category === 'Frontend').length,
  },
];

const Projects = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(() => normalizeCategory(category));
  const [activeProjectId, setActiveProjectId] = useState(projectsData[0].id);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const normalized = normalizeCategory(category);
    setActiveTab(normalized);
    const nextList =
      normalized === 'All'
        ? projectsData
        : projectsData.filter((p) => p.category === normalized);
    if (nextList.length > 0) {
      setActiveProjectId((prevId) =>
        nextList.some((p) => p.id === prevId) ? prevId : nextList[0].id
      );
    }
  }, [category]);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const handleTabChange = (tabLabel) => {
    setActiveTab(tabLabel);
    const nextList =
      tabLabel === 'All'
        ? projectsData
        : projectsData.filter((p) => p.category === tabLabel);
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeProjectId)) {
      setActiveProjectId(nextList[0].id);
    }
    if (tabLabel === 'All') {
      navigate('/project');
    } else {
      navigate(`/project/${tabLabel.toLowerCase()}`);
    }
  };

  const filteredProjects =
    activeTab === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === activeTab);

  const activeProject =
    filteredProjects.find((p) => p.id === activeProjectId) || filteredProjects[0];

  const activeIndex = filteredProjects.findIndex((p) => p.id === activeProject?.id);

  const renderProjectActions = (project) => {
    const liveActionLabel = project.demoLabel || 'Live Demo';
    return (
      <div className="project-actions">
        {project.demoLink && (
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent"
          >
            <FaEye aria-hidden="true" />
            <span>{liveActionLabel}</span>
          </a>
        )}
        {project.codeLink && (
          <a
            href={project.codeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <FaCode aria-hidden="true" />
            <span>Source Code</span>
          </a>
        )}
        {project.highlights && project.highlights.length > 0 && (
          <button
            type="button"
            className="btn-outline"
            onClick={() => setSelectedProject(project)}
          >
            <FaListUl aria-hidden="true" />
            <span>Key Highlights</span>
          </button>
        )}
      </div>
    );
  };

  const renderTechChips = (technologies) => (
    <div className="project-tech-list" aria-label="Technologies used">
      {technologies.map((tech) => {
        const IconComponent = techIcons[tech];
        return (
          <span key={tech} className="project-tech-chip">
            {IconComponent && <IconComponent className="project-tech-icon" aria-hidden="true" />}
            <span>{tech}</span>
          </span>
        );
      })}
    </div>
  );

  const renderMediaFrame = (project) => {
    const previewUrl = project.demoLink || project.codeLink;
    const liveActionLabel = project.demoLabel || 'Live Demo';

    if (!previewUrl) {
      return (
        <div className="project-media-frame">
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="project-media-img"
            loading="lazy"
          />
        </div>
      );
    }

    return (
      <a
        href={previewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="project-media-link"
        aria-label={`Open ${project.title}`}
      >
        <div className="project-media-frame">
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="project-media-img"
            loading="lazy"
          />
          <div className="project-media-overlay">
            <span className="project-overlay-pill">
              <FaExternalLinkAlt aria-hidden="true" />
              <span>{project.demoLink ? `Open ${liveActionLabel}` : 'View Repository'}</span>
            </span>
          </div>
        </div>
      </a>
    );
  };

  return (
    <section className="projects-section">
      <div className="container">
        <div className="projects-header-bar">
          <div className="projects-heading-group">
            <span className="editorial-index">01 / SELECTED WORK</span>
            <h1 className="editorial-bar-title">
              Featured <em className="editorial-serif">Projects</em>
            </h1>
          </div>

          <div className="projects-tabs" role="tablist" aria-label="Filter projects by category">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.label}
                className={`project-tab-btn ${activeTab === tab.label ? 'active' : ''}`}
                onClick={() => handleTabChange(tab.label)}
              >
                <span>{tab.label}</span>
                <span className="project-tab-count">{tab.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-editorial-split">
          {/* Left Sticky Spotlight Preview Panel (Desktop) */}
          <div className="projects-spotlight-col">
            {activeProject && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  className="project-spotlight-card"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="project-spotlight-meta">
                    <span className="project-spotlight-num">
                      {activeIndex + 1 < 10 ? `0${activeIndex + 1}` : activeIndex + 1} /{' '}
                      {filteredProjects.length < 10
                        ? `0${filteredProjects.length}`
                        : filteredProjects.length}
                    </span>
                    <div className="project-spotlight-tags">
                      <span className="project-category-pill">
                        {activeProject.category === 'Fullstack' ? 'Full-Stack' : 'Frontend'}
                      </span>
                      {activeProject.badge && (
                        <span className="project-status-badge">{activeProject.badge}</span>
                      )}
                    </div>
                  </div>

                  {renderMediaFrame(activeProject)}

                  <div className="project-spotlight-body">
                    <h2 className="project-spotlight-title">{activeProject.title}</h2>
                    <p className="project-spotlight-desc">{activeProject.description}</p>
                    {renderTechChips(activeProject.technologies)}
                    {renderProjectActions(activeProject)}
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
            <p className="projects-hint">
              Select or hover any project row in the index to inspect preview &amp; links.
            </p>
          </div>

          {/* Right Interactive Project Ledger */}
          <div className="projects-ledger-col" role="list">
            {filteredProjects.map((project, index) => {
              const isSelected = activeProject?.id === project.id;
              const rowNumber = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;
              const stackPreview = project.technologies.slice(0, 3).join(' · ');

              return (
                <div
                  key={project.id}
                  className={`project-ledger-item ${isSelected ? 'is-active' : ''}`}
                  role="listitem"
                >
                  <button
                    type="button"
                    className="project-ledger-btn"
                    onClick={() => setActiveProjectId(project.id)}
                    onMouseEnter={() => setActiveProjectId(project.id)}
                    aria-expanded={isSelected}
                  >
                    <div className="project-ledger-left">
                      <span className="project-ledger-index">{rowNumber}</span>
                      <div className="project-ledger-text">
                        <div className="project-ledger-title-row">
                          <span className="project-ledger-title">{project.title}</span>
                          {project.shortBadge && (
                            <span className="project-ledger-client-tag">
                              {project.shortBadge}
                            </span>
                          )}
                        </div>
                        <span className="project-ledger-stack">{stackPreview}</span>
                      </div>
                    </div>

                    <div className="project-ledger-right">
                      <span className="project-ledger-cat">
                        {project.category === 'Fullstack' ? 'Full-Stack' : 'Frontend'}
                      </span>
                      <span className="project-ledger-arrow" aria-hidden="true">
                        {isSelected ? '●' : '↗'}
                      </span>
                    </div>
                  </button>

                  {isSelected && (
                    <div className="project-ledger-mobile-detail">
                      {project.badge && (
                        <span className="project-status-badge">{project.badge}</span>
                      )}
                      {renderMediaFrame(project)}
                      <p className="project-ledger-mobile-desc">{project.description}</p>
                      {renderTechChips(project.technologies)}
                      {renderProjectActions(project)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Highlights Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-modal-header">
                <div className="project-modal-meta">
                  <span className="project-category-pill">
                    {selectedProject.category === 'Fullstack' ? 'Full-Stack' : 'Frontend'}
                  </span>
                  {selectedProject.badge && (
                    <span className="project-status-badge">{selectedProject.badge}</span>
                  )}
                </div>

                <button
                  type="button"
                  className="project-modal-close"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                >
                  <FaTimes aria-hidden="true" />
                </button>
              </div>

              <h2 id="project-modal-title" className="project-modal-title">
                {selectedProject.title}
              </h2>
              <p className="project-modal-summary">{selectedProject.description}</p>

              <div className="project-modal-section">
                <h3 className="project-modal-subtitle">Production Highlights &amp; Architecture</h3>
                <ul className="project-highlights-list">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="project-highlight-item">
                      <FaCheckCircle className="project-highlight-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-modal-section">
                <h3 className="project-modal-subtitle">Tech Stack</h3>
                {renderTechChips(selectedProject.technologies)}
              </div>

              <div className="project-modal-footer">
                {selectedProject.demoLink && (
                  <a
                    href={selectedProject.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent"
                  >
                    <FaExternalLinkAlt aria-hidden="true" />
                    <span>{selectedProject.demoLabel || 'Live Demo'}</span>
                  </a>
                )}
                {selectedProject.codeLink ? (
                  <a
                    href={selectedProject.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <FaCode aria-hidden="true" />
                    <span>Source Code</span>
                  </a>
                ) : (
                  <span className="project-private-note">Private Client Repository</span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
