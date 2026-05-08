import React from "react";

export default function ProfileSection({ profileData }) {
  return (
    <section id="professional-profile" className="section professional-profile">
      <h2>Professional Profile</h2>

      <div className="resume-content">
        <div className="resume-header">
          <h3>{profileData.header.name}</h3>
          <p className="subtitle">{profileData.header.subtitle}</p>
          <p className="contact-info">{profileData.header.contact}</p>
          {profileData.header.social_media && (
            <p className="social-media">{profileData.header.social_media}</p>
          )}
        </div>

        <div className="resume-section">
          <h4>Professional Profile</h4>
          <p>{profileData.summary}</p>
        </div>

        {profileData.professionalExperiences?.map((exp) => (
          <div className="resume-section" key={`${exp.company}-${exp.role}`}>
            <h4>Professional Experience</h4>
            <p>
              <strong>{exp.role1} - {exp.company}</strong>
            </p>
            <p>
              <b>{exp.duration}</b>
            </p>
            <ul>
              {exp.points?.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="resume-section">
          <h4>Technical Expertise</h4>
          <div className="table-responsive">
            <table className="expertise-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Skills</th>
                </tr>
              </thead>
              <tbody>
                {profileData.expertise.map((item) => (
                  <tr key={item.category}>
                    <td>
                      <strong>{item.category}</strong>
                    </td>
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
              <ul>
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="resume-section">
          <h4>Professional Certifications</h4>
          <ul>
            {profileData.certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="resume-section">
          <h4>Core Competencies</h4>
          <ul>
            {profileData.competencies.map((item) => (
              <li key={item.name}>
                <strong>{item.name}:</strong> {item.desc}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}