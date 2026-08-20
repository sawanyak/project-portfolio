import React, { useEffect, useRef, useState } from "react";

/**
 * A grey cat that ambles along the bottom edge of the page — much like the
 * running-fox mascot on sliitmozilla.org — instead of chasing the cursor.
 * It sits for a while, then strolls to a new spot, flipping to face the
 * direction it's walking. Click it to hear a meow.
 */
export default function CatMascot({ cat }) {
  const outerRef = useRef(null);
  const flipRef = useRef(null);
  const posRef = useRef(60);
  const [walking, setWalking] = useState(false);
  const [meow, setMeow] = useState(false);
  const color = cat?.color || "#8b8b96";
  const shade = "#5c5a68";

  useEffect(() => {
    let timers = [];
    const margin = 50;
    const speed = 65; // px per second — a lazy stroll, not a sprint

    posRef.current = 60;
    if (outerRef.current) outerRef.current.style.transform = `translateX(${posRef.current}px)`;

    function walkTo(targetX) {
      const distance = targetX - posRef.current;
      const duration = Math.min(9000, Math.max(1400, (Math.abs(distance) / speed) * 1000));
      const facing = distance >= 0 ? 1 : -1;

      if (flipRef.current) flipRef.current.style.transform = `scaleX(${facing})`;
      setWalking(true);

      if (outerRef.current) {
        outerRef.current.style.transition = `transform ${duration}ms linear`;
        outerRef.current.style.transform = `translateX(${targetX}px)`;
      }
      posRef.current = targetX;

      timers.push(
        setTimeout(() => {
          setWalking(false);
          scheduleNext();
        }, duration)
      );
    }

    function scheduleNext() {
      const idleTime = 4500 + Math.random() * 6500; // sits for 4.5–11s between strolls
      timers.push(
        setTimeout(() => {
          const maxX = Math.max(margin + 40, window.innerWidth - margin);
          const targetX = margin + Math.random() * (maxX - margin);
          walkTo(targetX);
        }, idleTime)
      );
    }

    scheduleNext();
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleClick = () => {
    setMeow(true);
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      osc.type = "sawtooth";

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1200;
      filter.Q.value = 3;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.05);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.25);
      gain.gain.linearRampToValueAtTime(0, now + 0.45);

      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.32);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.45);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.5);
      osc.onended = () => ctx.close();
    } catch (e) {
      // Web Audio unavailable — the visual bubble still shows.
    }
    setTimeout(() => setMeow(false), 1100);
  };

  return (
    <div
      ref={outerRef}
      className={`cat-mascot ${walking ? "cat-mascot--walking" : "cat-mascot--sitting"}`}
      style={{ transform: "translateX(60px)" }}
    >
      <span className={`cat-bubble ${meow ? "cat-bubble--show" : ""}`}>meow!</span>
      <div ref={flipRef} className="cat-mascot__flip">
        <button className="cat-mascot__hit" onClick={handleClick} aria-label={`${cat?.name || "The cat"}. Click for a meow.`}>
          <svg width="84" height="52" viewBox="0 0 120 74" fill="none">
            <path
              className="cat-mascot__tail"
              d="M28 46 C10 46 4 30 16 20 C10 32 16 42 30 42 Z"
              fill={color}
            />
            <g className="cat-mascot__body">
              <ellipse cx="56" cy="42" rx="34" ry="19" fill={color} />
              <circle cx="94" cy="27" r="17" fill={color} />
              <path d="M84 15 L80 1 L93 12 Z" fill={color} />
              <path d="M104 12 L112 -1 L107 14 Z" fill={color} />
              <path d="M84 15 L82 6 L89 12 Z" fill={shade} />
              <path d="M105 13 L110 4 L107 14 Z" fill={shade} />
              <circle cx="89" cy="27" r="2.4" fill="#0c0a12" />
              <circle cx="101" cy="25" r="2.4" fill="#0c0a12" />
              <path d="M94 30 L97 32 L94 33.5" stroke="#0c0a12" strokeWidth="1.3" fill="none" strokeLinecap="round" />
              <path
                d="M74 30 L64 28 M74 33 L64 33 M74 36 L64 38"
                stroke={shade}
                strokeWidth="0.8"
                opacity="0.6"
                strokeLinecap="round"
              />
            </g>
            <line className="cat-mascot__leg cat-mascot__leg-fr" style={{ transformOrigin: "80px 54px" }} x1="80" y1="54" x2="80" y2="72" stroke={shade} strokeWidth="7" strokeLinecap="round" />
            <line className="cat-mascot__leg cat-mascot__leg-fl" style={{ transformOrigin: "70px 54px" }} x1="70" y1="54" x2="70" y2="72" stroke={color} strokeWidth="7" strokeLinecap="round" />
            <line className="cat-mascot__leg cat-mascot__leg-br" style={{ transformOrigin: "40px 54px" }} x1="40" y1="54" x2="40" y2="72" stroke={shade} strokeWidth="7" strokeLinecap="round" />
            <line className="cat-mascot__leg cat-mascot__leg-bl" style={{ transformOrigin: "30px 54px" }} x1="30" y1="54" x2="30" y2="72" stroke={color} strokeWidth="7" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
