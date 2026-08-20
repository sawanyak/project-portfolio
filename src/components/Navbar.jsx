import React, { useState } from "react";
import { Terminal, Menu, X, ChevronDown } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection.js";

export default function Navbar({ data }) {
  const ids = data.nav.map((n) => n.id);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [tabsVisible, setTabsVisible] = useState(false);
  const [touched, setTouched] = useState(false);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleTabs = () => {
    setTouched(true);
    setTabsVisible((v) => !v);
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__brand-wrap">
          <button
            className={`navbar__brand ${tabsVisible ? "navbar__brand--open" : ""} ${
              touched ? "" : "navbar__brand--nudge"
            }`}
            onClick={toggleTabs}
            aria-expanded={tabsVisible}
            aria-controls="navbar-tabs"
            title={tabsVisible ? "Close menu" : "Open menu"}
          >
            <Terminal size={16} />
            <span>~/{data.meta.handle}</span>
            <ChevronDown className="navbar__brand-chevron" size={14} />
          </button>
          {!touched && (
            <span className="navbar__hint" aria-hidden="true">
               click for menu
            </span>
          )}
        </div>
        {tabsVisible && (
          <nav className="navbar__tabs" id="navbar-tabs">
            {data.nav.map((n) => (
              <button
                key={n.id}
                className={`navbar__tab ${active === n.id ? "navbar__tab--active" : ""}`}
                onClick={() => go(n.id)}
              >
                {n.label}
              </button>
            ))}
          </nav>
        )}
        <button className="navbar__burger" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="navbar__mobile">
          {data.nav.map((n) => (
            <button key={n.id} onClick={() => go(n.id)}>
              {n.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
