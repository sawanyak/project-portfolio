import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer({ data }) {
  const { contact, meta } = data;
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>
          © {new Date().getFullYear()} {meta.name} — built with React
        </span>
        <div className="footer__links">
          <a href={`https://${contact.github}`} target="_blank" rel="noreferrer">
            <Github size={16} />
          </a>
          <a href={`https://${contact.linkedin}`} target="_blank" rel="noreferrer">
            <Linkedin size={16} />
          </a>
          <a href={`mailto:${contact.email}`}>
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
