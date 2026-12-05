import titusPhoto from "./images/titus.jpeg";
import titohPhoto from "./images/titoh.jpeg";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Mail,
  Code2,
  Palette,
  Database,
  Smartphone,
  Menu,
  X,
  MessageCircle,
  Workflow,
  
} from "lucide-react";

import WelcomeIntro from "./WelcomeIntro";
import "./App.css";
import {Server, Gauge, Wrench, Monitor, Zap, Image } from "lucide-react";
const roles = [
  "Graphic Designer",
  "Software Developer",
  "Next.js Developer",
  "PHP Developer",
  "Full-Stack Developer",
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "PHP",
  "MySQL",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Git & GitHub",
  "Branding",
  "Graphic Design",
  "C",
  "C++",
];



<section className="content-section services-section" id="services">
  <div className="section-heading">
    <p className="section-kicker">WHAT I DO</p>
    <h2>My <span>Services.</span></h2>
    <p>
      Digital solutions engineered for performance,
      functionality and growth.
    </p>
  </div>

  <div className="services-grid">

    {/* 01 — FULL-STACK DEVELOPMENT */}
    <motion.article className="service-card" whileHover={{ y: -8 }}>
      <div className="service-card-top">
        <Code2 size={38} />
        <span>01</span>
      </div>

      <h3>Full-Stack Development</h3>
      <p className="service-intro">
        Complete web solutions, from beautiful interfaces
        to powerful backend systems.
      </p>

      <div className="service-list">
        <div>
          <h4>Full-Stack Web Development</h4>
          <p>Building complete, responsive and functional web applications.</p>
        </div>

        <div>
          <h4>Front-End & UI/UX Design</h4>
          <p>Crafting intuitive interfaces and engaging digital experiences.</p>
        </div>

        <div>
          <h4>Backend & API Development</h4>
          <p>Creating secure server-side systems and reliable APIs.</p>
        </div>
      </div>
    </motion.article>

    {/* 02 — SYSTEMS & TECHNOLOGY */}
    <motion.article className="service-card" whileHover={{ y: -8 }}>
      <div className="service-card-top">
        <Database size={38} />
        <span>02</span>
      </div>

      <h3>Systems & Technology</h3>
      <p className="service-intro">
        Smart systems and technology solutions that
        improve business operations.
      </p>

      <div className="service-list">
        <div>
          <h4>Database Management</h4>
          <p>Organizing and optimizing data for secure and efficient access.</p>
        </div>

        <div>
          <h4>Custom System Development</h4>
          <p>Developing tailored applications that solve real-world challenges.</p>
        </div>

        <div>
          <h4>CRM, AI & Automation</h4>
          <p>Building smarter workflows and automated business processes.</p>
        </div>
      </div>
    </motion.article>

    {/* 03 — CREATIVE & DIGITAL SERVICES */}
    <motion.article className="service-card" whileHover={{ y: -8 }}>
      <div className="service-card-top">
        <Palette size={38} />
        <span>03</span>
      </div>

      <h3>Creative & Digital Services</h3>
      <p className="service-intro">
        Combining creativity and technology to build
        stronger digital brands.
      </p>

      <div className="service-list">
        <div>
          <h4>Graphic Design & Branding</h4>
          <p>Creating logos, visual identities and professional marketing graphics.</p>
        </div>

        <div>
          <h4>SEO & Performance Optimization</h4>
          <p>Improving website speed, visibility and technical performance.</p>
        </div>

        <div>
          <h4>Maintenance & Technical Support</h4>
          <p>Keeping websites and digital systems secure, updated and reliable.</p>
        </div>
      </div>
    </motion.article>

  </div>
</section>

function SocialLinks() {
  return (
    <div className="social-links" aria-label="Social media links">
      {/* Facebook */}
      <a
        href="https://www.facebook.com/titohgraphics"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        title="Facebook"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.6-1.56h1.7V3.14A22.2 22.2 0 0 0 14.32 3C11.86 3 10.18 4.5 10.18 7.26V9.6H7.4v3.2h2.78V21h3.32Z" />
        </svg>
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/titus-mutinda-387b35326/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.8V9.5h2.5ZM7.05 8.35a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9ZM18.2 18h-2.5v-4.15c0-.99-.02-2.26-1.38-2.26-1.38 0-1.59 1.08-1.59 2.19V18h-2.5V9.5h2.4v1.16h.04a2.63 2.63 0 0 1 2.37-1.3c2.54 0 3.01 1.67 3.01 3.84Z" />
        </svg>
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/254703671229?text=Hello%20Titoh!%20I%20visited%20your%20portfolio%20and%20I'm%20interested%20in%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle />
      </a>

      {/* Email */}
      <a
        href="mailto:masilatitus911@gmail.com"
        aria-label="Email"
        title="Email"
      >
        <Mail />
      </a>

      {/* GitHub */}
      <a
        href="https://github.com/TitoDev254"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="GitHub"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.28-2.61 5.23-5.1 5.5.4.35.75 1.02.75 2.06V22c0 .29.2.63.76.52A11.1 11.1 0 0 0 12 .9Z" />
</svg>
      </a>
    </div>
  );
}

const services = [
  {
    title: "Full-Stack Web Development",
    description: "Building complete web applications with responsive frontends, powerful backends and seamless functionality.",
    icon: Code2,
    tags: ["React", "PHP", "JavaScript"],
  },
  {
    title: "Front-End & UI/UX Crafting",
    description: "Designing modern, intuitive and responsive interfaces that create engaging experiences across devices.",
    icon: Palette,
    tags: ["UI Design", "UX", "Responsive"],
  },
  {
    title: "Backend & API Architecture",
    description: "Developing secure server-side applications and reliable APIs that connect systems and handle data.",
    icon: Server,
    tags: ["Node.js", "PHP", "REST APIs"],
  },
  {
    title: "Database Optimization",
    description: "Structuring and optimizing databases for efficient storage, faster queries and reliable data management.",
    icon: Database,
    tags: ["MySQL", "MongoDB", "SQL"],
  },
  {
    title: "Performance & SEO",
    description: "Improving loading speeds, technical performance, accessibility and search engine visibility.",
    icon: Gauge,
    tags: ["SEO", "Speed", "Optimization"],
  },
  {
    title: "Maintenance & Support",
    description: "Keeping websites and applications reliable through updates, troubleshooting, bug fixes and technical support.",
    icon: Wrench,
    tags: ["Updates", "Debugging", "Support"],
  },
  {
    title: "CRM, AI & Automation",
    description: "Creating customer management solutions and integrating AI tools, automated workflows and smarter processes.",
    icon: Workflow,
    tags: ["CRM", "AI", "Automation"],
  },
  {
    title: "Custom System Development",
    description: "Building tailored digital systems that solve business challenges and streamline everyday operations.",
    icon: Monitor,
    tags: ["Web Systems", "PHP", "Databases"],
  },
  {
    title: "Graphic Design & Branding",
    description: "Creating professional logos, visual identities and marketing graphics that give brands a distinctive presence.",
    icon: Image,
    tags: ["Branding", "Logos", "Graphics"],
  },
];


function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroImageReady, setHeroImageReady] = useState(true);
  const [aboutImageReady, setAboutImageReady] = useState(true);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let delay = deleting ? 55 : 105;

    if (!deleting && typedRole === currentRole) delay = 1450;
    if (deleting && typedRole === "") delay = 300;

    const timer = window.setTimeout(() => {
      if (!deleting && typedRole === currentRole) {
        setDeleting(true);
      } else if (deleting && typedRole === "") {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
      } else if (deleting) {
        setTypedRole(currentRole.slice(0, typedRole.length - 1));
      } else {
        setTypedRole(currentRole.slice(0, typedRole.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedRole, deleting, roleIndex]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <WelcomeIntro />

      <main className="portfolio" id="home">
        <header className="navbar">
          <a
            href="#home"
            className="brand-logo"
            onClick={closeMenu}
            aria-label="TITOH TECH home"
          >
            <span className="brand-symbol">T</span>
            <span className="brand-word">
              TITOH<span>TECH.</span>
            </span>
          </a>

          <button
            className="mobile-menu"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
          </nav>

          <a
            href="#contact"
            className="nav-contact"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={18} />
          </a>
        </header>

        <section className="hero section-shell">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="eyebrow">
              <span className="live-dot" />
              AVAILABLE FOR CREATIVE PROJECTS
            </p>

            <p className="intro-label">Hi, I am</p>
            <h1 className="hero-name">Titus Mutinda</h1>
            <p className="nickname">(Titoh)</p>

            <div className="typing-line" aria-live="polite">
              <span className="typing-role">{typedRole}</span>
              <span className="typing-cursor">|</span>
            </div>

            <p className="hero-description">
              I create digital experiences, build smart software solutions
              and transform ideas into powerful visual identities.
            </p>

            <SocialLinks />

            <div className="hero-buttons">
              <a href="#connect" className="hire-button">
                Hire Me <ArrowUpRight size={19} />
              </a>

             <a
  href="/Titoh-Professional-CV.pdf"
  download="Titoh-Professional-CV.pdf"
  className="cv-button"
>
  Download CV <Download size={18} />
</a>
            </div>
          </motion.div>

          <motion.div
            className="hero-image-area"
            initial={{ opacity: 0, x: 35, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.15 }}
          >
            <motion.div
              className="portrait-orbit orbit-a"
              animate={{ rotate: 360 }}
              transition={{
                duration: 32,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="portrait-orbit orbit-b"
              animate={{ rotate: -360 }}
              transition={{
                duration: 42,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="portrait-orbit orbit-c"
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.div
              className="portrait-card"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {heroImageReady ? (
<img src={titohPhoto} alt="Titus Mutinda" className="hero-profile-image" />
              ) : (
                <div className="portrait-placeholder">
                  <span className="portrait-plus">+</span>
                  <strong>YOUR PORTRAIT</strong>
                  <small>ADD YOUR IMAGE HERE</small>
                </div>
              )}

              <div className="profession-tag">
                <Code2 size={20} />
                Full-Stack Developer
              </div>
            </motion.div>

            <span className="floating-label label-top">
              ✦ CREATIVE MIND
            </span>

            <span className="floating-label label-bottom">
              DIGITAL ✦ BUILDER
            </span>

            <span className="portrait-index">01 / 05</span>
          </motion.div>

          <div className="hero-bottom-note">
            <span>SCROLL TO DISCOVER</span>
            <i />
            <span>KENYA · EAST AFRICA</span>
          </div>
        </section>

        <section className="content-section about-section" id="about">
          <motion.div
            className="about-image-column"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-image-frame">
              {aboutImageReady ? (
              <img src={titusPhoto} alt="Titus Mutinda" className="about-profile-image" />
              ) : (
                <div className="about-image-placeholder">
                  <span>+</span>
                  <strong>ABOUT ME PHOTO</strong>
                  <small>ADD ANOTHER IMAGE HERE</small>
                </div>
              )}
            </div>

            <span className="image-caption">
              THE PERSON BEHIND THE WORK
            </span>
          </motion.div>

          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
           <p className="section-kicker">WHO I AM</p>
<h2 className="about-title">
  <span>ABOUT ME.</span>
</h2>

            <p>
              I'm Titus Mutinda, also known as Titoh. I'm passionate about
              software development, digital systems and graphic design.
              I enjoy solving problems through code while bringing ideas
              to life through visual creativity.
            </p>

            <p>
              My interests span web development, database-driven
              applications, user experiences, branding and digital design.
              I'm always learning, experimenting and building.
            </p>

            <a href="#projects" className="text-link">
              Explore my work <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </section>

        <section className="content-section services-section" id="services">
          <div className="section-heading">
            <p className="section-kicker">WHAT I DO</p>
            <h2>My <span>Services.</span></h2>
            <p>Technology and creativity working together.</p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                  }}
                >
                  <span className="card-number">
                    0{index + 1}
                  </span>

                  <div className="service-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

      <section className="content-section skills-section" id="skills">
  <div className="section-heading">
    <p className="section-kicker">MY TOOLKIT</p>
    <h2>Skills & <span>Technologies.</span></h2>
    <p>Tools and technologies I work with and continue to explore.</p>
  </div>

  <div className="skills-cloud">
    {skills.map((skill, index) => {
      const icons = {
        HTML: { type: "logo", name: "html5" },
        CSS: { type: "logo", name: "css" },
        JavaScript: { type: "logo", name: "javascript" },
        React: { type: "logo", name: "react" },
        "Next.js": { type: "logo", name: "nextdotjs" },
        PHP: { type: "logo", name: "php" },
        MySQL: { type: "logo", name: "mysql" },
        "Node.js": { type: "logo", name: "nodedotjs" },
        "Express.js": { type: "logo", name: "express" },
        MongoDB: { type: "logo", name: "mongodb" },
        "Git & GitHub": { type: "logo", name: "github" },
        Branding: { type: "lucide", icon: Palette },
        C: { type: "logo", name: "c" },
        "C++": { type: "logo", name: "cplusplus" },
      };

      const item = icons[skill];
      const SkillIcon = item?.icon;

      return (
        <motion.div
          className="skill-pill"
          key={skill}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.035 }}
        >
          {item?.type === "logo" ? (
            <img
              src={`https://cdn.simpleicons.org/${item.name}`}
              alt={`${skill} logo`}
              className="skill-icon"
              loading="lazy"
            />
          ) : SkillIcon ? (
            <SkillIcon className="skill-icon lucide-skill-icon" />
          ) : null}

          <span>{skill}</span>
        </motion.div>
      );
    })}
  </div>
</section>
<section className="content-section projects-section" id="projects">
  <div className="section-heading">
    <p className="section-kicker">MY SELECTED WORK</p>
    <h2>Projects I've <span>Built.</span></h2>
    <p>Real-world ideas transformed into digital solutions.</p>
  </div>

  <div className="project-showcases">

    {/* PROJECT 01 */}
    <motion.article className="project-showcase"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}>
      <div className="project-showcase-visual it-visual">
        <span className="project-number">01 / IT MANAGEMENT</span>
        <Code2 size={65}/>
        <h3>IT SUPPORT SYSTEM</h3>
        <p>SUPPORT · ASSET MANAGEMENT</p>
      </div>
      <div className="project-showcase-info">
        <p className="section-kicker">WEB APPLICATION</p>
        <h3>IT Support & Asset Management System</h3>
        <p>
          A web-based system designed to simplify IT support operations
          and asset management. It provides a structured way to manage
          IT assets and support-related activities.
        </p>
        <div className="project-tags">
          <span>PHP</span><span>MySQL</span>
          <span>HTML</span><span>CSS</span>
        </div>
        <a href="https://github.com/TitoDev254/it-support-system"
          target="_blank" rel="noreferrer" className="project-link">
          View Source Code <ArrowUpRight size={18}/>
        </a>
      </div>
    </motion.article>

    {/* PROJECT 02 */}
    <motion.article className="project-showcase reverse"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}>
      <div className="project-showcase-visual poll-visual">
        <span className="project-number">02 / COMMUNITY PLATFORM</span>
        <Database size={65}/>
        <h3>MBIUNI OPINION POLL</h3>
        <p>COMMUNITY VOICE · DIGITAL ENGAGEMENT</p>
      </div>
      <div className="project-showcase-info">
        <p className="section-kicker">LIVE WEB PLATFORM</p>
        <h3>Mbiuni Ward Opinion Poll</h3>
        <p>
          A digital public opinion platform developed for Mbiuni Ward,
          providing a convenient way for community members to participate
          in opinion polling and share their views.
        </p>
        <div className="project-tags">
          <span>Web Development</span>
          <span>Public Opinion</span>
          <span>Digital Platform</span>
        </div>
        <a href="https://mbiuni-opinion-poll.vercel.app/"
          target="_blank" rel="noreferrer" className="project-link">
          Explore Live Platform <ArrowUpRight size={18}/>
        </a>
      </div>
    </motion.article>

    {/* PROJECT 03 */}
    <motion.article className="project-showcase"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}>
      <div className="project-showcase-visual ticket-visual">
        <span className="project-number">03 / EVENT TECHNOLOGY</span>
        <Smartphone size={65}/>
        <h3>BIGMATCH TICKETS</h3>
        <p>ONLINE TICKETING · EVENT BOOKINGS</p>
      </div>
      <div className="project-showcase-info">
        <p className="section-kicker">LIVE WEB PLATFORM</p>
        <h3>BigMatch Ticketing System</h3>
        <p>
          An online ticketing platform developed to make event ticket
          sales and customer bookings easier through a digital experience.
        </p>
        <div className="project-tags">
          <span>Ticketing</span>
          <span>Web Development</span>
          <span>Online Payments</span>
        </div>
        <a href="https://www.bigmatch.co.ke"
          target="_blank" rel="noreferrer" className="project-link">
          Visit Website <ArrowUpRight size={18}/>
        </a>
      </div>
    </motion.article>

    {/* PROJECT 04 */}
    <motion.article className="project-showcase reverse"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}>
      <div className="project-showcase-visual crm-visual">
        <div className="crm-dashboard">

          <div className="crm-topbar">
            <strong>CRM DASHBOARD</strong>
            <span className="crm-online">
              <i></i> ONLINE
            </span>
          </div>

          <div className="crm-stats">
            <div><small>USERS</small><strong>1,678</strong></div>
            <div><small>LEADS</small><strong>564</strong></div>
            <div><small>CONVERSION</small><strong>91%</strong></div>
          </div>

          <div className="crm-chart-heading">
            <strong>Customer Activity</strong>
            <span>Real-time data</span>
          </div>

          <svg viewBox="0 0 420 155" className="crm-growth-chart">
            <defs>
              <linearGradient id="crmFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff7900" stopOpacity=".3"/>
                <stop offset="100%" stopColor="#ff7900" stopOpacity="0"/>
              </linearGradient>
            </defs>
            {[25, 60, 95, 130].map(y => (
              <line key={y} x1="5" y1={y} x2="415" y2={y}
                stroke="white" opacity=".12" strokeDasharray="4 5"/>
            ))}
            <path d="M5 125 L60 108 L115 115 L170 78 L225 88 L280 52 L335 43 L415 10 L415 145 L5 145 Z"
              fill="url(#crmFill)"/>
            <path d="M5 125 L60 108 L115 115 L170 78 L225 88 L280 52 L335 43 L415 10"
              fill="none" stroke="#ff7900" strokeWidth="4"
              strokeLinecap="round" strokeLinejoin="round"/>
            {[[5,125],[60,108],[115,115],[170,78],[225,88],[280,52],[335,43],[415,10]].map(([x,y]) => (
              <circle key={x} cx={x} cy={y} r="5"
                fill="#ff7900" stroke="#fff" strokeWidth="1.5"/>
            ))}
          </svg>

          <div className="crm-automation">
            <Workflow size={19}/>
            <strong>Automated Workflow</strong>
            <span>ACTIVE</span>
          </div>
        </div>
      </div>

      <div className="project-showcase-info">
        <p className="section-kicker">MANAGEMENT & ANALYTICS</p>
        <h3>CRM Management System</h3>
        <p>
          A customer relationship management dashboard concept designed
          to present user statistics, monitor leads, visualise customer
          activity and demonstrate automated workflow management.
        </p>
        <div className="project-tags">
          <span>CRM</span><span>Analytics</span>
          <span>Dashboard</span><span>Automation</span>
        </div>
        <span className="project-link project-coming-soon">
          Project Showcase
        </span>
      </div>
    </motion.article>

  </div>

</section>

<section className="connect-section" id="connect">
  <div className="connect-content">
    <p className="section-kicker">HAVE A PROJECT IN MIND?</p>

    <h2>
      LET'S CONNECT & <span>CREATE.</span>
    </h2>

    <p className="connect-description">
      Great ideas deserve great execution. Whether you need a
      website, a creative design, or a complete digital solution,
      let's work together to bring your vision to life.
    </p>

    <h3 className="connect-quote">
      "Great things happen when creativity meets technology."
    </h3>
    <div className="connect-socials">
  <a href="https://wa.me/254703671229?text=Hello%20Titoh!%20I%20visited%20your%20portfolio%20and%20I'm%20interested%20in%20your%20services.%20I'd%20like%20to%20discuss%20a%20project.">
    WhatsApp
  </a>

  <a
  href="https://www.facebook.com/titohgraphics"
  target="_blank"
  rel="noreferrer"
>
  Facebook
</a>

  <a href="https://www.linkedin.com/in/titus-mutinda-387b35326/" target="_blank" rel="noreferrer">
    LinkedIn
  </a>

  <a href="https://github.com/TitoDev254" target="_blank" rel="noreferrer">
    GitHub
  </a>

  <a href="mailto:masilatitus911@gmail.com">
    Email Me
  </a>
</div>

<a
  href="https://wa.me/254703671229?text=Hello%20Titoh!%20I'd%20like%20to%20discuss%20a%20project."
  target="_blank"
  rel="noopener noreferrer"
  className="connect-button"
>
  Let's Talk <ArrowUpRight size={19} />
</a>
  </div>
</section>

<footer className="site-footer">

          <a href="#home" className="footer-brand">
            TITOH<span>TECH.</span>
          </a>

          <p>
            © 2026 TITOH TECH. Designed & developed by Titus Mutinda.
          </p>

          <a href="#home" className="back-top">
            BACK TO TOP ↑
          </a>
        </footer>
      </main>
    </>
  );
}

export default App;
