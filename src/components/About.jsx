import React from "react";
import { Mic, Award } from "lucide-react";
import SectionLabel from "./SectionLabel.jsx";
import { useInView } from "../hooks/useInView.js";

const ICONS = { mic: Mic, award: Award };

export default function About({ data }) {
  const [ref, inView] = useInView();
  const { about, activities, meta } = data;

  return (
    <section id="about" className={`section reveal ${inView ? "reveal--in" : ""}`} ref={ref}>
      <SectionLabel index="01" title="about.md" />
      <div className="about__grid">
        <div className="about__text">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {meta.location && (
            <div className="about__location">
              <span className="dot-live" /> based in {meta.location}
            </div>
          )}
        </div>
        <div className="about__activities">
          {activities.map((a) => {
            const Icon = ICONS[a.icon] || Award;
            return (
              <div className="activity-card" key={a.name}>
                <Icon size={18} />
                <div>
                  <p className="activity-card__name">{a.name}</p>
                  <p className="activity-card__role">{a.role}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
