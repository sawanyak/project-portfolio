import React, { useState } from "react";
import { Award, ExternalLink, RotateCw } from "lucide-react";
import SectionLabel from "./SectionLabel.jsx";
import { useInView } from "../hooks/useInView.js";

export default function Certifications({ data }) {
  const [ref, inView] = useInView();
  const [flipped, setFlipped] = useState({});

  const toggle = (name) => setFlipped((f) => ({ ...f, [name]: !f[name] }));

  return (
    <section id="certifications" className={`section reveal ${inView ? "reveal--in" : ""}`} ref={ref}>
      <SectionLabel index="05" title="certs/" />
      <div className="cert-grid">
        {data.certifications.map((cert) => (
          <button
            key={cert.name}
            className={`cert-card ${flipped[cert.name] ? "cert-card--flipped" : ""}`}
            onClick={() => toggle(cert.name)}
            aria-label={`${cert.name}. Click to flip for details.`}
          >
            <div className="cert-card__inner">
              <div className="cert-card__face cert-card__front">
                <Award size={22} />
                <h3>{cert.name}</h3>
                <p>{cert.issuer}</p>
                <span className="cert-card__hint">
                  <RotateCw size={11} /> click to flip
                </span>
              </div>
              <div className="cert-card__face cert-card__back">
                <span className="cert-card__date">{cert.date}</span>
                <p className="cert-card__note">{cert.note}</p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="cert-card__link"
                  >
                    view credential <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
