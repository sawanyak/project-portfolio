import React from "react";
import { Briefcase } from "lucide-react";
import SectionLabel from "./SectionLabel.jsx";
import { useInView } from "../hooks/useInView.js";

export default function Experience({ data }) {
  const [ref, inView] = useInView();

  return (
    <section id="experience" className={`section reveal ${inView ? "reveal--in" : ""}`} ref={ref}>
      <SectionLabel index="03" title="experience.log" />
      <div className="timeline">
        {data.experience.map((exp) => (
          <div className="timeline__item" key={exp.role + exp.org}>
            <div className="timeline__icon">
              <Briefcase size={16} />
            </div>
            <div className="timeline__content">
              <div className="timeline__row">
                <h3>{exp.role}</h3>
                <span className="timeline__period">{exp.period}</span>
              </div>
              <p className="timeline__org">{exp.org}</p>
              <ul>
                {exp.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
