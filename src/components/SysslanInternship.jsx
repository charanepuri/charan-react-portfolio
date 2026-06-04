import React from "react";

const SysslanInternship = ({ data }) => {
  if (!data) return null;

  return (
    <>
      <div className="resume-header">
        <h3>{data.role}</h3>
        <p className="subtitle">{data.company}</p>
        <p className="contact-info">{data.duration} | Mode: {data.mode}</p>
      </div>

      <div className="resume-section">
        <h4>Summary</h4>
        <p>{data.summary}</p>
      </div>

      <div className="resume-section">
        <h4>💻 What I Actually Did</h4>
        <ul>
          {data.tasksAndImplementations?.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
      
      <div className="resume-section">
        <h4>🧩 Problems Solved</h4>
        <ul>
          {data.problemsSolved?.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="resume-section">
        <h4>🛠 Technologies Used</h4>
        <p>{data.technologies?.join(", ")}</p>
      </div>

      <div className="resume-section">
        <h4>Projects Built During Internship</h4>
        {data.projects?.map((project, idx) => (
          <div className="project-item" key={idx}>
            <h5>{project.name}</h5>
            <p><strong>What it does:</strong> {project.description}</p>
            <p><strong>Role:</strong> {project.role}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 14 }}>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
                🔗 GitHub Repository
              </a>
              {project.linkedin && (
                <a href={project.linkedin} target="_blank" rel="noopener noreferrer" className="btn outline">
                  💼 LinkedIn Post
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="resume-section">
        <h4>📈 What I Learned</h4>
        <ul>
          {data.learnings?.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="resume-section">
        <h4>🏆 Achievements / Highlights</h4>
        <ul>
          {data.achievements?.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="resume-section">
        <h4>Offer Letter</h4>
        <a className="btn outline" href={data.documents?.offerLetter} target="_blank" rel="noopener noreferrer">
          Open Offer Letter
        </a>
      </div>

      <div className="resume-section">
        <h4>Certificate</h4>
        <a href={data.documents?.certificate} target="_blank" rel="noopener noreferrer" className="btn">
          View Certificate
        </a>
      </div>
    </>
  );
};

export default SysslanInternship;