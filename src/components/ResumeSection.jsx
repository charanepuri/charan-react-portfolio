import React from "react";

export default function ResumeSection() {
  return (
    <section id="resume" className="section resume">
      <h2>Resume</h2>
      <p className="section-lead">Open or download my latest resume.</p>

      <div className="resume-actions">
        <a className="btn" href="https://drive.google.com/file/d/1m4MOZmFWJcsDuI28Dz1vpPeOmIzx5pZV/view?usp=sharing" target="_blank" rel="noopener noreferrer">
          Open Resume
        </a>
        <a
          className="btn outline" href="https://drive.google.com/file/d/1m4MOZmFWJcsDuI28Dz1vpPeOmIzx5pZV/view?usp=sharing" download="Charan-Teja-Epuri-Resume.pdf" target="_blank" rel="noopener noreferrer">
          Download Resume
        </a>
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