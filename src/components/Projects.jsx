import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import SectionLabel from "./SectionLabel.jsx";
import { useInView } from "../hooks/useInView.js";

export default function Projects({ data }) {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const [index, setIndex] = useState(0);
  const projects = data.projects;
  const project = projects[index];

  const next = () => setIndex((i) => (i + 1) % projects.length);
  const prev = () => setIndex((i) => (i - 1 + projects.length) % projects.length);

  const bulbs = useMemo(() => Array.from({ length: 28 }), []);

  return (
    <section id="projects" className="section section--theatre" ref={ref}>
      <SectionLabel index="06" title="projects/" />
      <div className={`theatre ${inView ? "theatre--open" : ""}`}>
        <div className="theatre__curtain theatre__curtain--left" />
        <div className="theatre__curtain theatre__curtain--right" />

        <div className="theatre__frame">
          <div className="theatre__lights">
            {bulbs.map((_, i) => (
              <span key={i} className="bulb" style={{ animationDelay: `${(i % 14) * 0.12}s` }} />
            ))}
          </div>
          <div className="theatre__screen">
            <div className="theatre__marquee">NOW SCREENING</div>
            <div className="film-strip film-strip--top" />
            <div className="project-reel" key={project.title}>
              <span className="project-reel__tag">{project.tag}</span>
              <h3 className="project-reel__title">{project.title}</h3>
              <p className="project-reel__tagline">{project.tagline}</p>
              <p className="project-reel__desc">{project.description}</p>
              <div className="project-reel__tech">
                {project.tech.map((t) => (
                  <span key={t} className="tag tag--dim">
                    {t}
                  </span>
                ))}
              </div>
              <div className="project-reel__foot">
                <span className="project-reel__role">{project.role}</span>
                <div className="project-reel__links">
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer" className="project-reel__link">
                      <Github size={13} /> github repo
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="project-reel__link project-reel__link--demo"
                    >
                      <ExternalLink size={13} /> live demo
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="film-strip film-strip--bottom" />
          </div>

          <div className="theatre__controls">
            <button onClick={prev} aria-label="Previous project">
              <ChevronLeft size={20} />
            </button>
            <div className="theatre__dots">
              {projects.map((p, i) => (
                <button
                  key={p.title}
                  className={`theatre__dot ${i === index ? "theatre__dot--active" : ""}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${p.title}`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next project">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
