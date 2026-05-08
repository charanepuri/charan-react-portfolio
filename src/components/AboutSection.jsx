import React from "react";
import profilePic from "../assets/Charan_Teja_PP.png";


export default function AboutSection({ typedText }) {
  return (
    <section id="about" className="section about">
      <div className="about-inner">
        <div className="photo-wrap">
          <img src={profilePic} alt="Charan Teja Epuri" className="profile-photo" loading="lazy" />
        </div>

        <div className="about-text">
          <p className="eyebrow">Portfolio Website</p>
          <h1 className="name">Charan Teja Epuri</h1>
          <p className="typewriter" aria-live="polite">{typedText}</p>
          <p className="profile-summary">
            Motivated Artificial Intelligence and Data Science graduate aiming to launch a career as a Python Full Stack Developer. I am committed to leveraging my expertise in Django for robust backend architecture and React.js for creating dynamic, responsive frontends.My objective is to bridge the gap between intelligent data processing and high-performance web development within a professional IT environment.
          </p>
        </div>
      </div>
    </section>
  );
}