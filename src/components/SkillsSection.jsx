import React from "react";

export default function SkillsSection({ skillsData }) {
  return (
    <section id="skills" className="section skills">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skillsData.map((group) => (
          <div className="skill-group" key={group.category}>
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.name}>
                  <span className="skill-icon">{item.icon}</span> {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}