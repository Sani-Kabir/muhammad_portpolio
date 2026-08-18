import { useState } from "react";
import "./App.css";

import myPhoto from "./assets/my-photo.png";
import stockflowImg from "./assets/stockflow-dashboard.png";
import logo from "./assets/logo.png";

const whatsappLink = `https://wa.me/2347035718207?text=${encodeURIComponent(
  "Hello Sani, I found your portfolio and I'm interested in your software services."
)}`;

const socialLinks = {
  instagram: "https://instagram.com/_being_skg",
  tiktok: "https://tiktok.com/@being_skg_",
  x: "https://x.com/sanikabirgambo2",
  github: "https://github.com/Sani-Kabir",
};

const technologies = [
  "React",
  "JavaScript",
  "Python",
  "Flask",
  "Supabase",
  "PostgreSQL",
  "Tailwind CSS",
  "Git & GitHub",
  "Vite",
  "Machine Learning",
];

const services = [
  {
    number: "01",
    title: "Business Software",
    description:
      "Inventory, POS, customer management and other software solutions designed around real business operations.",
  },
  {
    number: "02",
    title: "Web Applications",
    description:
      "Modern, responsive web applications built with practical technologies and a focus on usability.",
  },
  {
    number: "03",
    title: "Custom Solutions",
    description:
      "Software designed specifically for organizations and businesses that need something beyond off-the-shelf tools.",
  },
];

const projects = [
  {
    title: "Intelligent Event Management System",
    category: "Web Application",
    description:
      "A full-stack event management platform with authentication, event browsing, registration, dashboards and notifications.",
    technologies: ["Flask", "JavaScript", "SQLite"],
  },
  {
    title: "Machine Learning Projects",
    category: "AI & Data",
    description:
      "Practical machine learning projects exploring data analysis, prediction and intelligent data-driven systems.",
    technologies: ["Python", "Machine Learning", "Data Analysis"],
  },
  {
    title: "Inventory & POS Applications",
    category: "Business Software",
    description:
      "Inventory and point-of-sale applications designed to help businesses manage products, customers, stock and sales.",
    technologies: ["React", "Supabase", "PostgreSQL"],
  },
];

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 3h7v7" />
      <path d="M10 14 21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      {/* =====================================================
          NAVIGATION
      ====================================================== */}

      <header className="site-header">
        <div className="container nav-container">
          <a
            href="#home"
            className="brand"
            onClick={closeMenu}
          >
            <div className="brand-logo">
              <img
                src={logo}
                alt="Mairoba Tech Solutions"
              />
            </div>

            <div className="brand-text">
              <span className="brand-name">
                Mairoba Tech Solutions
              </span>

              <span className="brand-role">
                Software & Technology
              </span>
            </div>
          </a>

          <nav
            className={`desktop-nav ${
              menuOpen ? "mobile-nav-open" : ""
            }`}
            aria-label="Main navigation"
          >
            <a href="#work" onClick={closeMenu}>
              Work
            </a>

            <a href="#services" onClick={closeMenu}>
              Services
            </a>

            <a href="#about" onClick={closeMenu}>
              About
            </a>

            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
              onClick={closeMenu}
            >
              Let's talk
              <ArrowIcon />
            </a>
          </nav>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={
              menuOpen ? "Close navigation" : "Open navigation"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <main>
        {/* =====================================================
            HERO
        ====================================================== */}

        <section id="home" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="status-dot" />
                Available for software projects
              </div>

              <h1>
                I build software that solves{" "}
                <span>real business problems.</span>
              </h1>

              <p className="hero-description">
                I'm Sani Kabir, a software engineer and
                computer scientist focused on building
                practical web applications, business
                management systems and intelligent
                software solutions.
              </p>

              <div className="hero-actions">
                <a href="#work" className="button button-primary">
                  Explore my work
                  <ArrowIcon />
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-secondary"
                >
                  Start a project
                </a>
              </div>

              <div className="hero-trust">
                <div className="trust-item">
                  <strong>Software</strong>
                  <span>Built for real users</span>
                </div>

                <div className="trust-divider" />

                <div className="trust-item">
                  <strong>Business</strong>
                  <span>Focused on practical results</span>
                </div>

                <div className="trust-divider" />

                <div className="trust-item">
                  <strong>Technology</strong>
                  <span>Modern & scalable</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-card">
                <div className="hero-card-top">
                  <span>Software Engineer</span>
                  <span className="hero-card-dot" />
                </div>

                <div className="portrait-frame">
                  <img
                    src={myPhoto}
                    alt="Sani Kabir"
                  />
                </div>

                <div className="hero-card-bottom">
                  <div>
                    <strong>Sani Kabir</strong>
                    <span>Computer Scientist</span>
                  </div>

                  <div className="hero-card-mark">
                    SK
                  </div>
                </div>
              </div>

              <div className="floating-card floating-card-one">
                <span className="floating-icon">◈</span>
                <div>
                  <strong>Business Software</strong>
                  <span>Built to solve problems</span>
                </div>
              </div>

              <div className="floating-card floating-card-two">
                <span className="floating-check">
                  <CheckIcon />
                </span>
                <div>
                  <strong>StockFlow 360</strong>
                  <span>Multi-tenant SaaS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            WHAT I BUILD
        ====================================================== */}

        <section className="capabilities-section">
          <div className="container">
            <div className="capabilities-grid">
              <div className="capability-intro">
                <span className="section-kicker">
                  WHAT I BUILD
                </span>

                <h2>
                  Technology should make work easier.
                </h2>
              </div>

              <div className="capability-list">
                <div className="capability-row">
                  <span>01</span>
                  <strong>Business Software</strong>
                  <p>
                    Inventory, POS, customer and business
                    management systems.
                  </p>
                </div>

                <div className="capability-row">
                  <span>02</span>
                  <strong>Web Applications</strong>
                  <p>
                    Modern applications designed for
                    customers, teams and organizations.
                  </p>
                </div>

                <div className="capability-row">
                  <span>03</span>
                  <strong>AI & Data</strong>
                  <p>
                    Intelligent and data-driven solutions
                    built around useful information.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            FEATURED PROJECT
        ====================================================== */}

        <section id="work" className="featured-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">
                  FEATURED PROJECT
                </span>

                <h2>
                  StockFlow 360
                </h2>
              </div>

              <p>
                A complete multi-tenant inventory and
                sales management platform built for
                real businesses.
              </p>
            </div>

            <div className="featured-project">
              <div className="featured-image">
                <div className="browser-window">
                  <div className="browser-bar">
                    <div className="browser-dots">
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className="browser-address">
                      stockflow 360
                    </div>
                  </div>

                  <img
                    src={stockflowImg}
                    alt="StockFlow 360 inventory management system"
                  />
                </div>
              </div>

              <div className="featured-content">
                <span className="project-label">
                  SaaS / BUSINESS SOFTWARE
                </span>

                <h3>
                  One platform for running
                  a retail business.
                </h3>

                <p>
                  StockFlow 360 brings inventory,
                  sales, customers, staff and
                  business management together in
                  one modern platform.
                </p>

                <div className="feature-list">
                  <div>
                    <CheckIcon />
                    Multi-shop architecture
                  </div>

                  <div>
                    <CheckIcon />
                    Inventory & stock management
                  </div>

                  <div>
                    <CheckIcon />
                    Point of Sale & sales history
                  </div>

                  <div>
                    <CheckIcon />
                    Customer management
                  </div>

                  <div>
                    <CheckIcon />
                    Staff roles & permissions
                  </div>

                  <div>
                    <CheckIcon />
                    Platform administration
                  </div>
                </div>

                <div className="technology-tags">
                  <span>React</span>
                  <span>Vite</span>
                  <span>Supabase</span>
                  <span>PostgreSQL</span>
                  <span>Tailwind CSS</span>
                </div>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  Discuss StockFlow 360
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            SERVICES
        ====================================================== */}

        <section
          id="services"
          className="services-section"
        >
          <div className="container">
            <div className="section-heading narrow-heading">
              <div>
                <span className="section-kicker">
                  SERVICES
                </span>

                <h2>
                  Software built around your needs.
                </h2>
              </div>

              <p>
                I help businesses turn everyday
                problems into practical software
                solutions.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article
                  className="service-card"
                  key={service.number}
                >
                  <span className="service-number">
                    {service.number}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="card-link"
                  >
                    Discuss a project
                    <ArrowIcon />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            OTHER PROJECTS
        ====================================================== */}

        <section className="projects-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">
                  SELECTED WORK
                </span>

                <h2>
                  More things I've built.
                </h2>
              </div>

              <p>
                A selection of software and technical
                projects from my development journey.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article
                  className="project-card"
                  key={project.title}
                >
                  <div className="project-card-top">
                    <span>{project.category}</span>

                    <div className="project-arrow">
                      <ArrowIcon />
                    </div>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.technologies.map(
                      (technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      )
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            ABOUT
        ====================================================== */}

        <section id="about" className="about-section">
          <div className="container about-grid">
            <div>
              <span className="section-kicker">
                ABOUT ME
              </span>

              <h2>
                I care about building software
                that is actually useful.
              </h2>
            </div>

            <div className="about-content">
              <p className="about-lead">
                I'm a Computer Science graduate and
                software developer interested in the
                intersection of technology, business
                and intelligent systems.
              </p>

              <p>
                My work ranges from full-stack web
                applications and business management
                systems to machine learning projects.
                I enjoy taking an idea, understanding
                the problem behind it and turning it
                into a working product.
              </p>

              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                View my GitHub
                <ExternalIcon />
              </a>
            </div>
          </div>
        </section>

        {/* =====================================================
            TECHNOLOGIES
        ====================================================== */}

        <section className="technology-section">
          <div className="container">
            <div className="technology-header">
              <span className="section-kicker">
                TECHNOLOGIES
              </span>

              <h2>
                Tools I use to turn ideas into software.
              </h2>
            </div>

            <div className="technology-cloud">
              {technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            CONTACT
        ====================================================== */}

        <section id="contact" className="contact-section">
          <div className="container">
            <div className="contact-card">
              <div>
                <span className="section-kicker">
                  HAVE A PROJECT?
                </span>

                <h2>
                  Let's build something useful.
                </h2>

                <p>
                  Have a business problem that
                  software could solve? Let's talk
                  about it.
                </p>
              </div>

              <div className="contact-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-light"
                >
                  WhatsApp me
                  <ArrowIcon />
                </a>

                <a
                  href="mailto:sanikabirgambo@gmail.com"
                  className="button button-outline-light"
                >
                  Send an email
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>
              Mairoba Tech Solutions
            </strong>

            <span>
              Software • Business • Technology
            </span>
          </div>

          <div className="social-links">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              href={socialLinks.tiktok}
              target="_blank"
              rel="noreferrer"
            >
              TikTok
            </a>

            <a
              href={socialLinks.x}
              target="_blank"
              rel="noreferrer"
            >
              X
            </a>
          </div>

          <span>
            © {new Date().getFullYear()} Sani Kabir
          </span>
        </div>
      </footer>
    </div>
  );
}