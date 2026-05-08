import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <strong>Charan Teja Epuri</strong>
          <div className="muted">Python Full Stack Developer</div>
        </div>

        <div className="footer-right social">
          <a href="https://www.linkedin.com/in/charan-teja-972aa9231" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin" style={{ fontSize: 22 }} />          
          </a>
          
          <a href="https://github.com/charanepuri" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fa-brands fa-github" style={{ fontSize: 22 }} />          
          </a>
          
          <a href="https://www.instagram.com/_just_call_me_charan_tej?igsh=M3c1ZHhsbjloZXcw" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <i className="fa-brands fa-instagram" style={{ fontSize: 22 }} />
          </a>

          <a href="https://www.snapchat.com/add/justcalltej2003?share_id=KhLsClk_8wM&locale=en-IN" target="_blank" rel="noopener noreferrer" aria-label="Snapchat">
            <i className="fa-brands fa-snapchat" style={{ fontSize: 22 }} />
          </a>
        </div>
      </div>
    </footer>
  );
}