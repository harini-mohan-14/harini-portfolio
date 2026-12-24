
import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Link,
  Mail,
  MapPin,
  Menu,
  Phone,
  Server,
  X,
} from 'lucide-react'

import {
  education,
  personalInfo,
  projects,
  skillGroups,
} from './data/portfolioData'

import Hero from './components/Hero'
import './App.css'

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact'],
]

const skillIcons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Layers3,
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#home">
        <span className="wordmark-mark">H<span>.</span></span>
        <span>HARINI M</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <nav
        className={`main-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Main navigation"
      >
        {navigation.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}

        <a
          className="nav-contact"
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          Let's talk <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function About() {
  return (
    <section className="section section-wrap about-section" id="about">
      <SectionHeading
        eyebrow="ABOUT ME"
        title="A little about my journey."
        description="Aspiring Full Stack Developer passionate about creating useful web applications."
      />

      <div className="about-grid">
        <p className="about-lead">
          {personalInfo.about}
        </p>

        <div className="about-note">
          <span className="note-number">01 / ABOUT</span>

          <p>
            I enjoy working across the frontend and backend,
            developing responsive interfaces, building RESTful APIs
            and integrating databases through practical projects.
          </p>

          <a href="#skills">
            Explore my skills <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section section-wrap skills-section" id="skills">
      <SectionHeading
        eyebrow="TECHNICAL SKILLS"
        title="My skills and technologies."
        description="Technologies and tools I use to build web applications."
      />

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = skillIcons[group.icon]

          return (
            <article className="skill-card" key={group.name}>
              <div className="skill-card-heading">
                <span className="skill-icon">
                  <Icon size={18} />
                </span>

                <h3>{group.name}</h3>
              </div>

              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>

        <span className="completion-label">
          <Check size={13} /> Project
        </span>
      </div>

      <span className="project-category">{project.category}</span>

      <h3>{project.name}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <ul className="project-tags" aria-label="Project technologies">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="project-links">
        <a href={project.github} target="_blank" rel="noreferrer">
          <Code2 size={16} /> GitHub <ArrowUpRight size={14} />
        </a>

        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer">
            Live Demo <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section className="section section-wrap projects-section" id="projects">
      <SectionHeading
        eyebrow="MY PROJECTS"
        title="Projects built with practice."
        description="Milestone and academic projects demonstrating my development skills."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="section section-wrap education-section" id="education">
      <SectionHeading
        eyebrow="EDUCATION"
        title="My academic background."
      />

      <article className="education-card">
        <div className="education-icon">
          <GraduationCap size={23} />
        </div>

        <div className="education-copy">
          <span className="card-kicker">BACHELOR'S DEGREE</span>

          <h3>{education.degree}</h3>

          <p>{education.specialization}</p>

          <span className="education-school">
            {education.institution}
          </span>
        </div>

        <span className="education-mark">B.E.</span>
      </article>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner section-wrap">
        <div className="contact-copy">
          <span className="eyebrow">GET IN TOUCH</span>

          <h2>
            Let's connect and<br />
            <span>build something.</span>
          </h2>

          <p>
            Interested in connecting or discussing an opportunity?
            Feel free to reach out.
          </p>

          <a
            className="button button-light"
            href={`mailto:${personalInfo.email}`}
          >
            <Mail size={17} /> Say hello <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="contact-links">
          <a href={`mailto:${personalInfo.email}`}>
            <span className="contact-link-icon">
              <Mail size={17} />
            </span>

            <span>
              <small>EMAIL</small>
              {personalInfo.email}
            </span>

            <ArrowUpRight size={16} />
          </a>

          <a href={`tel:${personalInfo.phone}`}>
            <span className="contact-link-icon">
              <Phone size={17} />
            </span>

            <span>
              <small>PHONE</small>
              {personalInfo.phone}
            </span>

            <ArrowUpRight size={16} />
          </a>

          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
            <span className="contact-link-icon">
              <Link size={17} />
            </span>

            <span>
              <small>LINKEDIN</small>
              Connect with me
            </span>

            <ArrowUpRight size={16} />
          </a>

          <a href={personalInfo.github} target="_blank" rel="noreferrer">
            <span className="contact-link-icon">
              <Code2 size={17} />
            </span>

            <span>
              <small>GITHUB</small>
              Explore my repositories
            </span>

            <ArrowUpRight size={16} />
          </a>

          <div className="contact-location">
            <MapPin size={15} />
            {personalInfo.location}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark footer-wordmark" href="#home">
        <span className="wordmark-mark">H<span>.</span></span>
        <span>HARINI M</span>
      </a>

      <p>© 2026 Harini M. All rights reserved.</p>

      <a className="back-to-top" href="#home">
        Back to top <ArrowUpRight size={14} />
      </a>
    </footer>
  )
}

function App() {
  return (
    <div className="page-shell">
      <Header />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
