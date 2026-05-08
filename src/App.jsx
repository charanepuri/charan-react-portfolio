import React, { useEffect, useRef, useState } from "react";
import "./index.css";

import Header from "./components/Header";
import AboutSection from "./components/AboutSection";
import ResumeSection from "./components/ResumeSection";
import InternshipsSection from "./components/InternshipsSection";
import ProfileSection from "./components/ProfileSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import CertificateModal from "./components/CertificateModal";

import { skillsData, projectsData, certsData, profileData } from "./data/portfolioData";

const typewriterLines = [
  "Python Full Stack Developer",
  "AI & Data Science Graduate",
  "React.js • Django • JavaScript",
];

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [navOpen, setNavOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSrc, setModalSrc] = useState("");
  const [modalDownload, setModalDownload] = useState("");
  const observerRef = useRef(null);

  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    const initialTheme =
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia?.("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";

    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const current = typewriterLines[lineIndex % typewriterLines.length];

      if (!deleting) {
        charIndex += 1;
        setTypedText(current.slice(0, charIndex));

        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1200);
          return;
        }
      } else {
        charIndex -= 1;
        setTypedText(current.slice(0, charIndex));

        if (charIndex === 0) {
          deleting = false;
          lineIndex += 1;
        }
      }

      setTimeout(tick, deleting ? 55 : 80);
    };

    const timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".resume-section, .skill-group, .project-card, .cert-item");

    if (!elements.length) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    observerRef.current = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => {
      el.classList.add("fade-in");
      observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [filter]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openCertificate = (src, downloadUrl = "") => {
    setModalSrc(src);
    setModalDownload(downloadUrl);
    setModalOpen(true);
  };

  return (
    <>
      <Header
        theme={theme}
        navOpen={navOpen}
        setNavOpen={setNavOpen}
        toggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
      />

      <main>
        <AboutSection typedText={typedText} />
        <ResumeSection />
        <InternshipsSection experience={profileData.experience} onViewCertificate={openCertificate} />
        <ProfileSection profileData={profileData} />
        <SkillsSection skillsData={skillsData} />
        <ProjectsSection projectsData={projectsData} filter={filter} setFilter={setFilter} />
        <CertificationsSection certsData={certsData} onViewCertificate={openCertificate} />
        <ContactSection />
      </main>

      <Footer />
      <CertificateModal
        open={modalOpen}
        src={modalSrc}
        downloadUrl={modalDownload}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}