import React from "react";
import CodeAsireInternship from "./CodeAsireInternship";
import SysslanInternship from "./SysslanInternship";
import { codeAsireInternship, sysslanInternship } from "../data/portfolioData";

export default function InternshipsSection({ experience, onViewCertificate }) {
  const previewUrl = `https://drive.google.com/file/d/${experience.certificateFileId}/preview`;
  const downloadUrl = `https://drive.google.com/uc?export=download&id=${experience.certificateFileId}`;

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
              <p><strong>Role:</strong> {project.role}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 14 }}>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
                  🔗 GitHub Repository
                </a>
                {project.linkedin ? (
                  <a href={project.linkedin} target="_blank" rel="noopener noreferrer" className="btn outline">
                    💼 LinkedIn Post
                  </a>
                ) : null}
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
          <h4>Offer Letter</h4>
          <a className="btn outline" href={experience.offerLetter} target="_blank" rel="noopener noreferrer">
            Open Offer Letter
          </a>
        </div>

        <div className="resume-section">
          <h4>Certificate</h4>
          <button className="btn" type="button" onClick={() => onViewCertificate(previewUrl, downloadUrl)}>
            View Certificate
          </button>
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