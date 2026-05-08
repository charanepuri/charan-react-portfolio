import React from "react";
import titlePic from "../assets/title-pic.jpg";

export default function Header({ theme, navOpen, setNavOpen, toggleTheme }) {
  const navItems = [
    ["About", "#about"],
    ["Resume", "#resume"],
    ["Internships", "#internships"],
    ["Profile", "#professional-profile"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Certifications", "#certifications"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary">
        <a className="brand" href="#about" aria-label="Go to top" onClick={() => setNavOpen(false)}>
          <img src={titlePic} alt="Charan Teja Epuri" className="brand-photo" loading="lazy" />
          <span className="brand-name">Charan Teja Epuri</span>
        </a>

        <div className="nav-tools">
          <ul className={`nav-links ${navOpen ? "show" : ""}`}>
            {navItems.map(([label, href]) => (
              <li key={label}>
                <a href={href} onClick={() => setNavOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <button className="icon-btn theme-toggle" aria-label="Toggle theme" type="button" onClick={toggleTheme}>
            <i className={theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun"} aria-hidden="true" />
          </button>

          <button className="icon-btn nav-toggle" aria-label="Toggle navigation" type="button" onClick={() => setNavOpen((v) => !v)}>
            ☰
          </button>
        </div>
      </nav>
    </header>
  );
}