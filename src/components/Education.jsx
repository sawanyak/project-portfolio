import React from "react";
import { GraduationCap } from "lucide-react";
import SectionLabel from "./SectionLabel.jsx";
import { useInView } from "../hooks/useInView.js";

export default function Education({ data }) {
  const [ref, inView] = useInView();

  return (
    <section id="education" className={`section reveal ${inView ? "reveal--in" : ""}`} ref={ref}>
      <SectionLabel index="04" title="education.log" />
      <div className="timeline">
        {data.education.map((edu) => (
          <div className="timeline__item" key={edu.degree}>
            <div className="timeline__icon">
              <GraduationCap size={16} />
            </div>
            <div className="timeline__content">
              <div className="timeline__row">
                <h3>{edu.degree}</h3>
                <span className="timeline__period">{edu.period}</span>
              </div>
              <p className="timeline__org">{edu.school}</p>
              <ul>
                {edu.points.map((pt, i) => (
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
