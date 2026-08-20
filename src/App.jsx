import React, { useState } from "react";
import data from "./data.json";
import Preloader from "./components/Preloader.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Certifications from "./components/Certifications.jsx";
import Projects from "./components/Projects.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Blog from "./components/Blog.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CatMascot from "./components/CatMascot.jsx";

export default function App() {
  const [loading, setLoading] = useState(Boolean(data.preloader?.enabled));

  return (
    <>
      {loading && <Preloader lines={data.preloader.lines} onDone={() => setLoading(false)} />}
      <div className="app" aria-hidden={loading}>
        <Navbar data={data} />
        <Hero data={data} />
        <About data={data} />
        <Skills data={data} />
        <Experience data={data} />
        <Education data={data} />
        <Certifications data={data} />
        <Projects data={data} />
        <Testimonials data={data} />
        <Blog data={data} />
        <Contact data={data} />
        <Footer data={data} />
        {data.cat?.enabled && <CatMascot cat={data.cat} />}
      </div>
    </>
  );
}
