import React, { useState } from "react";
import { Code2, Laptop, Cpu, Terminal, Check } from "lucide-react";
import SectionLabel from "./SectionLabel.jsx";
import { useInView } from "../hooks/useInView.js";

const ICONS = { code: Code2, laptop: Laptop, cpu: Cpu, terminal: Terminal };

export default function Skills({ data }) {
  const [ref, inView] = useInView();
  const [copied, setCopied] = useState(null);

  const copyTag = async (item) => {
    try {
      await navigator.clipboard.writeText(item);
    } catch (e) {
      // Clipboard API unavailable — the visual feedback still plays.
    }
    setCopied(item);
    setTimeout(() => setCopied((c) => (c === item ? null : c)), 1000);
  };

  return (
    <section id="skills" className={`section reveal ${inView ? "reveal--in" : ""}`} ref={ref}>
      <SectionLabel index="02" title="skills.json" />
      <div className="skills__grid">
        {data.skills.categories.map((cat, ci) => {
          const Icon = ICONS[cat.icon] || Code2;
          return (
            <div className="skill-card" key={cat.name} style={{ animationDelay: `${ci * 70}ms` }}>
              <div className="skill-card__head">
                <Icon size={18} />
                <h3>{cat.name}</h3>
              </div>
              <div className="skill-card__tags">
                {cat.items.map((item) => (
                  <button
                    key={item}
                    className={`tag tag--clickable ${copied === item ? "tag--copied" : ""}`}
                    onClick={() => copyTag(item)}
                    title="Click to copy"
                  >
                    {copied === item ? (
                      <>
                        <Check size={11} /> copied
                      </>
                    ) : (
                      item
                    )}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
