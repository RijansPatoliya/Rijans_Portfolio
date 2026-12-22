import React, { useState } from 'react';
import './Skill.css';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiCplusplus,
  SiGit,
  SiDocker,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';

const skillsData = [
  {
    name: 'JavaScript (ES6+)',
    category: 'Frontend',
    percentage: 85,
    description: 'Core language for building interactive interfaces, async state flows, and browser applications.',
    focus: 'DOM, Async/Await, Modular Architecture',
    icon: SiJavascript,
  },
  {
    name: 'React.js',
    category: 'Frontend',
    percentage: 85,
    description: 'Component-driven UI engineering with hooks, custom abstractions, and predictable state.',
    focus: 'SPA Routing, Reusable Systems, Performance',
    icon: SiReact,
  },
  {
    name: 'Next.js',
    category: 'Frontend',
    percentage: 80,
    description: 'Production React framework for server-rendered routes, SEO structure, and fast delivery.',
    focus: 'App Router, SSR/SSG, Full-Stack Builds',
    icon: SiNextdotjs,
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    percentage: 80,
    description: 'Utility-first styling system for rapid responsive layouts and consistent spacing tokens.',
    focus: 'Responsive Breakpoints, Custom Tokens',
    icon: SiTailwindcss,
  },
  {
    name: 'Node.js + Express.js',
    category: 'Backend & DB',
    percentage: 85,
    description: 'Server-side runtime and middleware framework for REST APIs, auth flows, and webhooks.',
    focus: 'REST APIs, JWT Auth, Middleware Pipelines',
    icon: SiNodedotjs,
  },
  {
    name: 'MongoDB',
    category: 'Backend & DB',
    percentage: 80,
    description: 'Document database for flexible schemas, aggregation queries, and rapid product iteration.',
    focus: 'Mongoose Modeling, Indexing, Aggregations',
    icon: SiMongodb,
  },
  {
    name: 'PostgreSQL + MySQL',
    category: 'Backend & DB',
    percentage: 75,
    description: 'Relational databases for normalized data models, multi-table joins, and ACID integrity.',
    focus: 'Relational Schemas, Joins, Transactions',
    icon: SiPostgresql,
  },
  {
    name: 'Java',
    category: 'Languages & Tools',
    percentage: 70,
    description: 'Object-oriented language used for structured backend foundations and algorithmic problem solving.',
    focus: 'OOP Design, Collections, Core Logic',
    icon: FaJava,
  },
  {
    name: 'C++',
    category: 'Languages & Tools',
    percentage: 70,
    description: 'High-performance systems language used for data structures, algorithms, and competitive coding.',
    focus: 'STL, Complexity Analysis, Memory Control',
    icon: SiCplusplus,
  },
  {
    name: 'Git + GitHub',
    category: 'Languages & Tools',
    percentage: 85,
    description: 'Distributed version control for clean commit history, branching strategies, and collaboration.',
    focus: 'Branch Workflows, PR Reviews, Releases',
    icon: SiGit,
  },
  {
    name: 'Docker',
    category: 'Languages & Tools',
    percentage: 70,
    description: 'Containerization workflow for reproducible local services and reliable production packaging.',
    focus: 'Dockerfiles, Compose, Environment Parity',
    icon: SiDocker,
  },
];

const categories = ['All', 'Frontend', 'Backend & DB', 'Languages & Tools'];

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSkillName, setActiveSkillName] = useState(skillsData[0].name);

  const filteredSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  const activeSkill =
    filteredSkills.find((skill) => skill.name === activeSkillName) || filteredSkills[0];

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    const nextList =
      category === 'All'
        ? skillsData
        : skillsData.filter((skill) => skill.category === category);
    if (nextList.length > 0 && !nextList.some((item) => item.name === activeSkillName)) {
      setActiveSkillName(nextList[0].name);
    }
  };

  const ActiveIcon = activeSkill?.icon;

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="skills-header-bar">
          <div className="skills-heading-group">
            <span className="editorial-index">02 / TECHNICAL STACK</span>
            <h2 className="editorial-bar-title">
              Tools &amp; <em className="editorial-serif">Capabilities</em>
            </h2>
          </div>

          <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`skill-filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategorySelect(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="skills-editorial-split">
          {/* Left: Inverted Light-Contrast Spotlight Panel */}
          <div className="skills-spotlight-col">
            {activeSkill && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.name}
                  className="skills-spotlight-card"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="spotlight-top-meta">
                    <span className="spotlight-kicker">{activeSkill.category}</span>
                    <span className="spotlight-level">{activeSkill.percentage}%</span>
                  </div>

                  <div className="spotlight-icon-row">
                    <div className="spotlight-icon-badge">
                      {ActiveIcon && <ActiveIcon aria-hidden="true" />}
                    </div>
                    <h3 className="spotlight-title">{activeSkill.name}</h3>
                  </div>

                  <p className="spotlight-desc">{activeSkill.description}</p>

                  <div className="spotlight-focus-block">
                    <span className="spotlight-focus-label">KEY AREAS</span>
                    <span className="spotlight-focus-value">{activeSkill.focus}</span>
                  </div>

                  <div
                    className="spotlight-meter"
                    role="progressbar"
                    aria-valuenow={activeSkill.percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${activeSkill.name} proficiency`}
                  >
                    <div
                      className="spotlight-meter-fill"
                      style={{ width: `${activeSkill.percentage}%` }}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            )}

            <p className="skills-hint">
              Select or hover any item in the index to inspect focus areas.
            </p>
          </div>

          {/* Right: Editorial Hairline Index List (No Grid Boxes) */}
          <div className="skills-ledger-col" role="list">
            {filteredSkills.map((skill, index) => {
              const IconComponent = skill.icon;
              const isSelected = activeSkill?.name === skill.name;
              const rowNumber = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

              return (
                <div
                  key={skill.name}
                  className={`ledger-item ${isSelected ? 'is-active' : ''}`}
                  role="listitem"
                >
                  <button
                    type="button"
                    className="ledger-row-btn"
                    onClick={() => setActiveSkillName(skill.name)}
                    onMouseEnter={() => setActiveSkillName(skill.name)}
                    aria-expanded={isSelected}
                  >
                    <div className="ledger-row-left">
                      <span className="ledger-index">{rowNumber}</span>
                      <span className="ledger-icon">
                        <IconComponent aria-hidden="true" />
                      </span>
                      <span className="ledger-name">{skill.name}</span>
                    </div>

                    <div className="ledger-row-right">
                      <span className="ledger-cat">{skill.category}</span>
                      <span className="ledger-pct">{skill.percentage}%</span>
                      <span className="ledger-arrow" aria-hidden="true">
                        {isSelected ? '●' : '↗'}
                      </span>
                    </div>
                  </button>

                  {isSelected && (
                    <div className="ledger-mobile-detail">
                      <p className="ledger-mobile-desc">{skill.description}</p>
                      <span className="ledger-mobile-focus">{skill.focus}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
