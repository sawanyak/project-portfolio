import React, { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

export default function Preloader({ lines, onDone }) {
  const [shownLines, setShownLines] = useState(0);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const total = lines.length;
    const lineTimer = setInterval(() => {
      setShownLines((n) => {
        if (n + 1 >= total) clearInterval(lineTimer);
        return Math.min(n + 1, total);
      });
    }, 380);

    const progressTimer = setInterval(() => {
      setProgress((p) => Math.min(100, p + 4 + Math.random() * 6));
    }, 90);

    const finishTimer = setTimeout(() => {
      setProgress(100);
      setLeaving(true);
      setTimeout(onDone, 500);
    }, total * 380 + 350);

    return () => {
      clearInterval(lineTimer);
      clearInterval(progressTimer);
      clearTimeout(finishTimer);
    };
  }, [lines.length, onDone]);

  return (
    <div className={`preloader ${leaving ? "preloader--leaving" : ""}`} role="status" aria-label="Loading portfolio">
      <div className="preloader__box">
        <div className="preloader__bar">
          <Terminal size={14} />
          <span>boot.sh</span>
        </div>
        <div className="preloader__body">
          {lines.slice(0, shownLines).map((line, i) => (
            <p key={i} className="preloader__line">
              <span className="term-prompt">$</span> {line}
            </p>
          ))}
          <div className="preloader__progress">
            <div className="preloader__progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="preloader__percent">{Math.round(progress)}%</p>
        </div>
      </div>
    </div>
  );
}
