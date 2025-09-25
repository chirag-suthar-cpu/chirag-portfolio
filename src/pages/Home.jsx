import React, { useEffect, useState } from "react";
import "./Home.css";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
  SiGit,
} from "react-icons/si";

export default function Home() {
  const phrases = [
    "beautiful web experiences",
    "fast, responsive UIs",
    "modern landing pages",
    "clean, scalable design systems",
  ];

  const [txt, setTxt] = useState("");
  const [pi, setPi] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    let mounted = true;
    const current = phrases[pi % phrases.length];
    const delta = deleting ? 45 : 80;

    const handler = setTimeout(() => {
      if (!mounted) return;
      if (!deleting) {
        setTxt(current.slice(0, txt.length + 1));
        if (txt.length + 1 > current.length + 8) setDeleting(true);
      } else {
        setTxt(current.slice(0, txt.length - 1));
        if (txt.length - 1 <= 0) {
          setDeleting(false);
          setPi((prev) => (prev + 1) % phrases.length);
        }
      }
    }, delta);

    return () => {
      mounted = false;
      clearTimeout(handler);
    };
  }, [txt, deleting, pi]);

  // Reveal on scroll
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("show"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const skills = {
    frontend: [
      { name: "HTML", icon: <SiHtml5 /> },
      { name: "CSS", icon: <SiCss3 /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "React.js", icon: <SiReact /> },
    ],
    backend: [
      { name: "Node.js", icon: <SiNodedotjs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "MongoDB", icon: <SiMongodb /> },
    ],
    other: [{ name: "Git", icon: <SiGit /> }],
  };

  // --- Mailto submit ---
  const handleMailto = (e) => {
    e.preventDefault();
    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const message = form.message.value;

    const subject = `New message from ${name}`;
    const body = `Name: ${name}%0AEmail: ${email}%0APhone: ${phone}%0A%0A${message}`;

    window.location.href = `mailto:chiragsuthar.work@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;

    // ✅ Mail ke baad form reset
    form.reset();
  };

  return (
    <main className="home">
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-left">
          <img src="/logo.png" alt="Chirag Suthar Logo" className="hero-logo" />
          <span className="tag">👋 Hello! I'm Chirag Suthar</span>
          <h1>
            I build{" "}
            <span className="gradient-text">
              {txt}
              <span className="cursor" />
            </span>
          </h1>
          <p className="subtitle">
            I am a passionate Frontend & Full Stack Web Developer crafting
            modern, responsive, and scalable web applications.
          </p>
          <div className="buttons">
            <a href="#work" className="btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn-outline">
              Hire Me
            </a>
          </div>
        </div>

        {/* Hero Right - 3D Auto Rotating Desk */}
        <div className="hero-right">
          <div className="desk-wrapper">
            <img src="/desk.png" alt="Developer Desk" className="desk-img" />
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="section">
        <div className="section-inner">
          <h2>Featured Work</h2>
          <p className="lede">A few projects that I’m proud of.</p>
          <div className="grid">
            <article data-reveal className="card-reveal">
              <img src="/demo 1.png" alt="Project 1" />
              <h3>Krishna Furniture</h3>
              <p>Krishna Furniture is a modern showcase website highlighting custom wooden furniture, ceiling and aluminium work, with a clean gallery and contact section.</p>
              <a
              href="https://krishna-furniture-frontend.vercel.app/"
              target="_blank"
              className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
              Krishna Furniture live Link
              </a>
            </article>

            <article data-reveal className="card-reveal">
              <img src="/chirag.png" alt="Project 2" />
              <h3>My Portfolio web</h3>
              <p>
                A fully responsive personal portfolio website I designed and
                developed myself.
              </p>
              <a
              href="https://chirag-portfolio-ten-green.vercel.app/"
              target="_blank"
              className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
              live Link
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="section-inner">
          <h2>About</h2>
          <div className="grid">
            <div data-reveal className="card-reveal">
              <p>
                I’m Chirag Suthar — a developer who loves crisp UI, smooth UX,
                and shipping fast. I specialize in Frontend & Full Stack
                Development.
              </p>
            </div>
            <div data-reveal className="card-reveal">
              <h3>What I do</h3>
              <ul>
                <li>Landing pages</li>
                <li>Component-driven UIs</li>
                <li>Performance & SEO</li>
                <li>Payments integration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="section-inner">
          <h2>Skills</h2>

          <h3 className="skills-heading">Frontend Skills</h3>
          <div className="skills-row">
            {skills.frontend.map((skill, index) => (
              <div key={index} className="skill-item" data-reveal>
                <div className="skill-icon">{skill.icon}</div>
                <div className="skill-name">{skill.name}</div>
              </div>
            ))}
          </div>

          <h3 className="skills-heading">Backend Skills</h3>
          <div className="skills-row">
            {skills.backend.map((skill, index) => (
              <div key={index} className="skill-item" data-reveal>
                <div className="skill-icon">{skill.icon}</div>
                <div className="skill-name">{skill.name}</div>
              </div>
            ))}
          </div>

          <h3 className="skills-heading">Other Skills</h3>
          <div className="skills-row">
            {skills.other.map((skill, index) => (
              <div key={index} className="skill-item" data-reveal>
                <div className="skill-icon">{skill.icon}</div>
                <div className="skill-name">{skill.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact Section with Mailto ---------- */}
      <section id="contact" className="section new-contact-section">
        <div className="section-inner new-contact-inner">
          {/* Left Side - Form Card */}
          <div className="new-contact-form-wrapper" data-reveal>
            <h2>Get In Touch</h2>
            <p className="lede">
              Have a project or idea? Let's connect and make it happen!
            </p>
            <form className="new-contact-form" onSubmit={handleMailto}>
              <div className="form-group">
                <input name="name" type="text" placeholder=" " required />
                <label>Your Full Name</label>
              </div>

              <div className="form-group">
                <input name="email" type="email" placeholder=" " required />
                <label>Email Address</label>
              </div>

              <div className="form-group">
                <input name="phone" type="tel" placeholder=" " />
                <label>Phone Number</label>
              </div>

              <div className="form-group">
                <textarea name="message" placeholder=" " rows="5" required />
                <label>Your Message</label>
              </div>

              <button type="submit">Send Message</button>
            </form>
          </div>

          {/* Right Side - Illustration/Image */}
          <div className="new-contact-image-wrapper" data-reveal>
            <img
              src="/contact.png"
              alt="Contact Illustration"
              className="new-contact-rotate-img"
            />
          </div>
        </div>
      </section>

      {/* ---------- Updated Footer ---------- */}
      <footer className="footer">
        <div className="footer-content">
          <h2>Chirag Suthar</h2>
          <p>
            <strong>Email:</strong> chiragsuthar.work@gmail.com
          </p>
          <p>
            <strong>Phone:</strong> +91 9166450043
          </p>
          <p>
            <strong>Work:</strong> Frontend & Full Stack Web Developer
          </p>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Chirag Suthar | Built with ❤️</p>
        </div>
      </footer>
    </main>
  );
}
