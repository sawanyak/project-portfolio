import React, { useEffect, useState } from "react";
import { Coffee, Laptop, Code2 } from "lucide-react";

function TypedTagline({ text }) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 38);
    return () => clearInterval(id);
  }, [text]);
  return (
    <span>
      {shown}
      <span className="type-cursor">|</span>
    </span>
  );
}

export default function Hero({ data }) {
  const { meta } = data;

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="top" className="hero">
      <div className="hero__props" aria-hidden="true">
        <Coffee className="prop prop--coffee" size={34} />
        <Laptop className="prop prop--laptop" size={40} />
        <Code2 className="prop prop--code" size={28} />
      </div>
      <div className="hero__inner">
        <div className="terminal-window">
          <div className="terminal-window__bar">
            <span className="dot dot--r" />
            <span className="dot dot--y" />
            <span className="dot dot--g" />
            <span className="terminal-window__title">whoami.sh</span>
          </div>
          <div className="terminal-window__body">
            <p className="term-line">
              <span className="term-prompt">$</span> whoami
            </p>
            <h1 className="hero__name">{meta.name}</h1>
            <p className="hero__role">{meta.role}</p>
            <p className="term-line term-line--tagline">
              <span className="term-prompt">$</span> <TypedTagline text={meta.tagline} />
            </p>
            <p className="hero__subline">{meta.subline}</p>
            <div className="hero__cta">
              <button className="btn btn--primary" onClick={() => scrollTo("projects")}>
                ./view-projects
              </button>
              <button className="btn btn--ghost" onClick={() => scrollTo("contact")}>
                ./get-in-touch
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="hero__scroll-hint">scroll ↓</div>
    </section>
  );
}
