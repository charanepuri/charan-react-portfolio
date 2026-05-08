import React from "react";

export default function ContactSection() {
  return (
    <section id="contact" className="section contact">
      <h2>Contact</h2>
      <div className="contact-grid">
        <a className="contact-item" href="mailto:charanepuri26@gmail.com">
          <i className="fa-solid fa-envelope" aria-hidden="true" />
          <span>charanepuri26@gmail.com</span>
        </a>

        <a className="contact-item phone" href="tel:+919573640326">
          <i className="fa-solid fa-phone" aria-hidden="true" />
          <span>Phone</span>
        </a>

        <a className="contact-item whatsapp" href="https://wa.me/919573640326" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <i className="fa-brands fa-whatsapp" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </section>
  );
}