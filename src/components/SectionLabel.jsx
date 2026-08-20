import React from "react";

export default function SectionLabel({ index, title }) {
  return (
    <div className="section-label">
      <span className="section-label__index">{index}</span>
      <span className="section-label__title">{title}</span>
      <span className="section-label__rule" />
    </div>
  );
}
