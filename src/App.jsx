import { useState, useEffect } from "react";
import profileImage from "./assets/profile.jpg";
import ecommerce1 from "./assets/ecommerce1.png";
import ecommerce2 from "./assets/ecommerce2.png";
import ecommerce3 from "./assets/ecommerce3.png";
import low1 from "./assets/low.png";
import low2 from "./assets/low2.png";
import low3 from "./assets/low3.png";
import pawhaven1 from "./assets/pawhaven.png";
import pawhaven2 from "./assets/pawhaven2.png";
import securelife1 from "./assets/securelife.png";

const styles = `
@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&family=DM+Sans:wght@400;500&display=swap");

* { box-sizing: border-box; margin: 0; padding: 0; }

:root { scroll-behavior: smooth; color-scheme: light; background-color: #fff; color: #1f2150; }

html, body, #root { display: block; width: 100%; max-width: none; text-align: left; }

body { background: #fff; color: #1f2150; font-family: "DM Sans", sans-serif; font-size: 17px; line-height: 1.6; }

a { color: inherit; text-decoration: none; }

h1, h2, h3, p, li { color: #1f2150; }

h1, h2, h3 { font-family: "Bricolage Grotesque", sans-serif; }

.wrap { max-width: 1000px; margin: 0 auto; padding: 0 20px; }

nav { display: flex; justify-content: space-between; padding: 16px 0; }

nav div { display: flex; gap: 24px; }

.hero { display: flex; align-items: center; gap: 48px; padding: 64px 0; }

.hero h1 { font-size: 56px; line-height: 1.1; }

.hero p { margin: 16px 0 24px; }

.hero img { width: 280px; border-radius: 24px; }

section { padding: 48px 0; }

h2 { font-size: 36px; margin-bottom: 24px; }

.two { display: flex; gap: 48px; }

.two div { flex: 1; }

li { margin-left: 20px; }

.project { margin-bottom: 40px; }

.images { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 12px; }

.images img { height: 260px; width: auto; max-width: 100%; border-radius: 12px; }

footer { text-align: center; padding: 48px 0; }

.brand { display: flex; align-items: center; gap: 14px; }

.resume-btn { font: inherit; font-size: 14px; font-weight: 500; color: #fff; background: #1f2150; border: 2px solid #1f2150; padding: 6px 16px; border-radius: 999px; cursor: pointer; transition: background .15s, color .15s; }

.resume-btn:hover { background: #fff; color: #1f2150; }

.modal-backdrop { position: fixed; inset: 0; background: rgba(31, 33, 80, 0.6); display: flex; align-items: center; justify-content: center; padding: 20px; z-index: 100; }

.modal { background: #fff; border-radius: 16px; width: 100%; max-width: 900px; max-height: 100%; display: flex; flex-direction: column; overflow: hidden; }

.modal-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 20px; border-bottom: 1px solid #e5e5ef; flex-shrink: 0; }

.modal-head h3 { font-size: 20px; }

.modal-actions { display: flex; align-items: center; gap: 16px; font-size: 15px; font-weight: 500; }

.modal-actions a { text-decoration: underline; }

.modal-close { font: inherit; font-size: 28px; line-height: 1; background: none; border: none; color: #1f2150; cursor: pointer; }

.modal-body { flex: 1; overflow-y: auto; background: #f1f1f6; padding: 16px; -webkit-overflow-scrolling: touch; }

.modal-body img { display: block; width: 100%; height: auto; margin: 0 auto; background: #fff; box-shadow: 0 2px 12px rgba(31, 33, 80, 0.15); }

@media (max-width: 700px) {
  .hero, .two { flex-direction: column; }
  .brand { gap: 10px; }
  .resume-btn { font-size: 13px; padding: 5px 12px; }
  .modal-backdrop { padding: 0; }
  .modal { border-radius: 0; height: 100%; max-width: none; }
  .modal-head { padding: 10px 14px; }
  .modal-actions { gap: 12px; font-size: 14px; }
  .modal-body { padding: 8px; }
}
`;

const projects = [
  {
    title: "Food Delivery Website",
    text: "A web interface for a food delivery platform inspired by foodpanda, with cuisine browsing, restaurant results, and a sort-by filter panel.",
    images: [ecommerce1, ecommerce2, ecommerce3],
  },
  {
    title: "Wellness Website Wireframes",
    text: "Low-fidelity wireframes for a mental wellness website featuring mood tracking, inspirational content, and access to support resources.",
    images: [low1, low2, low3],
  },
  {
    title: "PawHaven Pet Shop",
    text: "A landing page and services page design for a pet shop, covering food, toys, grooming, pet care, and health check-ups.",
    images: [pawhaven1, pawhaven2],
  },
  {
    title: "SecureLife Insurance App",
    text: "A mobile app design for an insurance company, with life, health, car, and house coverage, quick actions, and a premium calculator.",
    images: [securelife1],
  },
];

const resumeUrl = `${import.meta.env.BASE_URL}Jhea-Abrahan-Resume.pdf`;
const resumePages = [`${import.meta.env.BASE_URL}resume-page-1.png`];

export default function App() {
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    if (!showResume) return;
    const onKey = (e) => e.key === "Escape" && setShowResume(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [showResume]);

  return (
    <>
      <style>{styles}</style>

      <div className="wrap">
        <nav>
          <div className="brand">
            <strong>Jhea</strong>
            <button className="resume-btn" onClick={() => setShowResume(true)}>
              Resume
            </button>
          </div>
          <div>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <header className="hero">
          <div>
            <h1>UI/UX Designer</h1>
            <p>
              I design clean, user-friendly websites and mobile app interfaces using Figma, turning ideas
              into intuitive digital experiences.
            </p>
            <a href="#projects">See projects</a>
          </div>
          <img src={profileImage} alt="Jhea" />
        </header>

        <section id="about">
          <h2>About me</h2>
          <p>
            Hi, I’m Jhea, a UI/UX designer based in Davao City, Philippines. I work with Figma and
            Canva to create website and mobile app designs, with a focus on wireframing, clear
            layouts, and user-friendly screens.
          </p>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="two">
            <div>
              <h3>Design tools</h3>
              <ul>
                <li>Figma</li>
                <li>Canva</li>
              </ul>
            </div>
            <div>
              <h3>Design focus</h3>
              <ul>
                <li>UI/UX design principles</li>
                <li>User interface layout and design</li>
                <li>Wireframing and prototyping</li>
                <li>Creating user-friendly digital experiences</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          {projects.map((item) => (
            <div className="project" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="images">
                {item.images.map((image) => (
                  <img key={image} src={image} alt={item.title} />
                ))}
              </div>
            </div>
          ))}
        </section>

        <footer id="contact">
          <h2>Contact</h2>
          <p>jheaabrahan@gmail.com · 0926 370 1720</p>
          <p>Durian Street, San Lorenzo, Buhangin, Davao City</p>
          <p>© 2026 Jhea A. Abrahan</p>
        </footer>
      </div>

      {showResume && (
        <div className="modal-backdrop" onClick={() => setShowResume(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Resume</h3>
              <div className="modal-actions">
                <a href={resumeUrl} target="_blank" rel="noreferrer">Open</a>
                <a href={resumeUrl} download>Download</a>
                <button className="modal-close" onClick={() => setShowResume(false)} aria-label="Close">
                  ×
                </button>
              </div>
            </div>
            <div className="modal-body">
              {resumePages.map((src, i) => (
                <img key={src} src={src} alt={`Resume page ${i + 1}`} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}