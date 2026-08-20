import React, { useEffect, useRef, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import SectionLabel from "./SectionLabel.jsx";
import { useInView } from "../hooks/useInView.js";

export default function Testimonials({ data }) {
  const [ref, inView] = useInView();
  const items = data.testimonials;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!playing) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 4200);
    return () => clearInterval(timerRef.current);
  }, [playing, items.length]);

  const go = (i) => setIndex((i + items.length) % items.length);

  return (
    <section id="testimonials" className={`section reveal ${inView ? "reveal--in" : ""}`} ref={ref}>
      <SectionLabel index="07" title="testimonials.txt" />
      <div className="testimonial-card">
        <Quote className="testimonial-card__mark" size={30} />
        <p className="testimonial-card__quote" key={index}>
          {items[index].quote}
        </p>
        <div className="testimonial-card__foot">
          <div>
            <p className="testimonial-card__name">{items[index].name}</p>
            <p className="testimonial-card__role">{items[index].role}</p>
          </div>
          <div className="testimonial-card__controls">
            <button onClick={() => go(index - 1)} aria-label="Previous testimonial">
              <ChevronLeft size={16} />
            </button>
            <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause autoplay" : "Resume autoplay"}>
              {playing ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button onClick={() => go(index + 1)} aria-label="Next testimonial">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        <div className="testimonial-card__dots">
          {items.map((t, i) => (
            <button
              key={t.name + i}
              className={`testimonial-card__dot ${i === index ? "testimonial-card__dot--active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial from ${t.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
