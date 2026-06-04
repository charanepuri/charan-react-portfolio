import React from "react";

import profilePic from "../assets/PROFILE_PIC.jpg";
import CodeAsireInternship from "./CodeAsireInternship";
import SysslanInternship from "./SysslanInternship";
import { codeAsireInternship, sysslanInternship } from "../data/portfolioData";

export function AboutSection({ typedText }) {
  return (
    <section id="about" className="section about">
      <div className="about-inner">
        <div className="photo-wrap">
          <img src={profilePic} alt="Charan Teja Epuri" className="profile-photo" loading="lazy" />
        </div>
        <div className="about-text">
          {/* <p className="eyebrow">Portfolio Website</p> */}
          <h1 className="name">Charan Teja Epuri</h1>
          <p className="typewriter" aria-live="polite">{typedText}</p>
          <p className="profile-summary">
            Motivated Artificial Intelligence and Data Science graduate aiming to launch a career as a Python Full Stack Developer. I am committed to leveraging my expertise in Django for robust backend architecture and React.js for creating dynamic, responsive frontends. My objective is to bridge the gap between intelligent data processing and high-performance web development within a professional IT environment.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ResumeSection({ profileData }) {
  return (
    <section id="resume" className="section resume">
      <h2>Resume</h2>
      <p className="section-lead">Open or download my latest resume.</p>
      <div className="resume-actions">
        <a className="btn" href="https://drive.google.com/file/d/1m4MOZmFWJcsDuI28Dz1vpPeOmIzx5pZV/view?usp=sharing" target="_blank" rel="noopener noreferrer">Open Resume</a>
        <a className="btn outline" href="https://drive.google.com/file/d/1m4MOZmFWJcsDuI28Dz1vpPeOmIzx5pZV/view?usp=sharing" download="Charan-Teja-Epuri-Resume.pdf" target="_blank" rel="noopener noreferrer">Download Resume</a>
      </div>
      <h3>Education</h3>
      <ul className="education-list">
        <li><strong>Artificial Intelligence and Data Science</strong> — SRKR Engineering College (A), 2025</li>
        <li><strong>Intermediate (M.P.C)</strong> — Sri Chaitanya Junior College, 2021</li>
        <li><strong>SSC</strong> — T.V.N.R.M National High School, 2019</li>
      </ul>
    </section>
  );
}

export function InternshipsSection({ experience, onViewCertificate }) {
  return (
    <section id="internships" className="section internships">
      <h2>Internships</h2>
      <div className="resume-content">
        <div className="resume-header">
          <h3>{experience.role}</h3>
          <p className="subtitle">{experience.company}</p>
          <p className="contact-info">{experience.duration} | Mode: {experience.mode}</p>
        </div>

        <div className="resume-section">
          <h4>Summary</h4>
          <p>{experience.overview}</p>
        </div>

        <div className="resume-section">
          <h4>💻 What I Actually Did</h4>
          <ul>{experience.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
        </div>

        <div className="resume-section">
          <h4>🛠 Technologies Used</h4>
          <p>{experience.tech.join(", ")}</p>
        </div>

        <div className="resume-section">
          <h4>Projects You Built During Internship</h4>
          {experience.projects.map((project) => (
            <div className="project-item" key={project.title}>
              <h5>{project.title}</h5>
              <p><strong>What it does:</strong> {project.desc}</p>
              <p><strong>Your role:</strong> {project.role}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 14 }}>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">🔗 GitHub Repository</a>
                {project.linkedin ? <a href={project.linkedin} target="_blank" rel="noopener noreferrer" className="btn outline">💼 LinkedIn Post</a> : null}
              </div>
            </div>
          ))}
        </div>

        <div className="resume-section">
          <h4>📈 What I Learned</h4>
          <ul>{experience.learned.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>

        <div className="resume-section">
          <h4>🏆 Achievements / Highlights</h4>
          <ul>{experience.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>

        <div className="resume-section">
          <h4>Offer Letter Link</h4>
          <a className="btn outline" href={experience.offerLetter} target="_blank" rel="noopener noreferrer">Open Offer Letter</a>
        </div>

        <div className="resume-section">
          <h4>Certificate Link</h4>
          <button className="btn" type="button" onClick={() => onViewCertificate(experience.certificate)}>View Certificate</button>
        </div>
      </div>

      {/* New CodeAsire Internship */}
      <div className="resume-content" style={{ marginTop: "2rem" }}>
        <CodeAsireInternship data={codeAsireInternship} />
      </div>

      {/* New Sysslan IT Solutions Internship */}
      <div className="resume-content" style={{ marginTop: "2rem" }}>
        <SysslanInternship data={sysslanInternship} />
      </div>
    </section>
  );
}

export function ProfileSection({ profileData }) {
  return (
    <section id="professional-profile" className="section professional-profile">
      <h2>Professional Profile</h2>
      <div className="resume-content">
        <div className="resume-header">
          <h3>{profileData.header.name}</h3>
          <p className="subtitle">{profileData.header.subtitle}</p>
          <p className="contact-info">{profileData.header.contact}</p>
        </div>

        <div className="resume-section">
          <h4>Professional Profile</h4>
          <p>{profileData.summary}</p>
        </div>

        <div className="resume-section">
          <h4>Technical Expertise</h4>
          <div className="table-responsive">
            <table className="expertise-table">
              <thead><tr><th>Category</th><th>Skills</th></tr></thead>
              <tbody>
                {profileData.expertise.map((item) => (
                  <tr key={item.category}>
                    <td><strong>{item.category}</strong></td>
                    <td>{item.skills}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="resume-section">
          <h4>Academic Background</h4>
          <div className="academic-item">
            <p><strong>{profileData.academic.college}</strong></p>
            <p>{profileData.academic.degree}</p>
            <p>{profileData.academic.year}</p>
            <p>{profileData.academic.grade}</p>
          </div>
        </div>

        <div className="resume-section">
          <h4>Development Projects</h4>
          {profileData.projects.map((project) => (
            <div className="project-item" key={project.title}>
              <h5>{project.title}</h5>
              <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </div>
          ))}
        </div>

        <div className="resume-section">
          <h4>Professional Certifications</h4>
          <ul>{profileData.certifications.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>

        <div className="resume-section">
          <h4>Core Competencies</h4>
          <ul>{profileData.competencies.map((item) => <li key={item.name}><strong>{item.name}:</strong> {item.desc}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection({ skillsData }) {
  return (
    <section id="skills" className="section skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skillsData.map((group) => (
          <div className="skill-group" key={group.category}>
            <h3>{group.category}</h3>
            <ul>{group.items.map((item) => <li key={item.name}><span className="skill-icon">{item.icon}</span> {item.name}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProjectsSection({ projectsData, filter, setFilter }) {
  const allTechs = ["All", ...new Set(projectsData.flatMap((project) => project.tech))];
  const filtered = filter === "All" ? projectsData : projectsData.filter((project) => project.tech.includes(filter));

  return (
    <section id="projects" className="section projects-section">
      <h2>Projects</h2>
      <div className="filter-container">
        {allTechs.map((tech) => (
          <button key={tech} className={`filter-btn ${filter === tech ? "active" : ""}`} onClick={() => setFilter(tech)} type="button">
            {tech}
          </button>
        ))}
      </div>
      <div className="projects">
        {filtered.map((project) => (
          <div className="project-card" key={project.title}>
            <h3><b>{project.title}</b></h3>
            <p className="project-desc">{project.desc}</p>
            <ul className="project-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <div className="project-actions">
              {project.links.map((link) => (
                <a key={link.label} className={`btn ${link.outline ? "outline" : ""}`} href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CertificationsSection({ certsData, onViewCertificate }) {
  return (
    <section id="certifications" className="section certifications">
      <h2>Certifications</h2>
      <div className="cert-list">
        {certsData.map((cert) => {
          const src = `https://drive.google.com/file/d/${cert.fileId}/preview`;
          const download = `https://drive.google.com/uc?export=download&id=${cert.fileId}`;
          return (
            <div className="cert-item" key={cert.fileId}>
              <p className="cert-name">{cert.name}</p>
              <div className="cert-actions">
                <button className="btn" type="button" onClick={() => onViewCertificate(src)}>View</button>
                <a className="btn outline" href={download} target="_blank" rel="noopener noreferrer">Download</a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="section contact">
      <h2>Contact</h2>
      <div className="contact-grid">
        <a className="contact-item" href="mailto:charanepuri26@gmail.com"><i className="fa-solid fa-envelope" aria-hidden="true" /><span>charanepuri26@gmail.com</span></a>
        <a className="contact-item phone" href="tel:+919573640326"><i className="fa-solid fa-phone" aria-hidden="true" /><span>Phone</span></a>
        <a className="contact-item whatsapp" href="https://wa.me/919573640326" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" aria-hidden="true" /><span>WhatsApp</span></a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <strong>Charan Teja Epuri</strong>
          <div className="muted">Python Full Stack Developer</div>
        </div>
        <div className="footer-right social">
          <a href="https://www.linkedin.com/in/charan-teja-972aa9231" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
          <a href="https://github.com/charanepuri" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg></a>
          <a href="https://www.instagram.com/_just_call_me_charan_tej?igsh=M3c1ZHhsbjloZXcw" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069-3.204 0-3.584-.012-4.849-.069-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/></svg></a>
          <a href="https://www.snapchat.com/add/justcalltej2003?share_id=KhLsClk_8wM&locale=en-IN" target="_blank" rel="noopener noreferrer" aria-label="Snapchat"><i className="fa-brands fa-snapchat" style={{ fontSize: 22 }} /></a>
        </div>
      </div>
    </footer>
  );
}

export function CertificateModal({ open, src, onClose }) {
  if (!open) return null;
  return (
    <div className="modal" aria-hidden={!open} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close" type="button" onClick={onClose}>✕</button>
        <iframe src={src} title="Certificate preview" frameBorder="0" />
      </div>
    </div>
  );
} 