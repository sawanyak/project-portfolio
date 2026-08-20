import React, { useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import SectionLabel from "./SectionLabel.jsx";
import { useInView } from "../hooks/useInView.js";

export default function Contact({ data }) {
  const [ref, inView] = useInView();
  const { contact } = data;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email.";
    if (!form.message.trim()) errs.message = "Enter a message.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // ---- Wire up EmailJS here for production ----
    // import emailjs from "@emailjs/browser";
    // await emailjs.send(
    //   import.meta.env.VITE_EMAILJS_SERVICE_ID,
    //   import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    //   form,
    //   import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    // );
    // Keep those three IDs in .env (see .env.example) — never commit them.

    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className={`section reveal ${inView ? "reveal--in" : ""}`} ref={ref}>
      <SectionLabel index="09" title="contact.sh" />
      <div className="contact__grid">
        <div>
          <p className="contact__blurb">{contact.blurb}</p>
          <div className="contact__links">
            <a href={`mailto:${contact.email}`}>
              <Mail size={16} /> {contact.email}
            </a>
            <a href={`https://${contact.github}`} target="_blank" rel="noreferrer">
              <Github size={16} /> {contact.github}
            </a>
            <a href={`https://${contact.linkedin}`} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> {contact.linkedin}
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} noValidate>
          <label>
            name
            <input
              type="text"
              placeholder="Ada Lovelace"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>
          <label>
            email
            <input
              type="email"
              placeholder="name@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>
          <label>
            message
            <textarea
              rows={4}
              placeholder="Let's build something."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </label>
          <button type="submit" className="btn btn--primary btn--full">
            <Send size={15} /> {sent ? "message sent" : "send message"}
          </button>
          {sent && <p className="contact-form__success">✓ Got it — I'll get back to you soon.</p>}
        </form>
      </div>
    </section>
  );
}
