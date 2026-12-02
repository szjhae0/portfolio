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

.hero p { margin: 12px 0 0; }

.hero img { display: block; width: 280px; max-width: 100%; border-radius: 18px; }

.eyebrow { display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: #4f46e5; margin-bottom: 14px; }

.eyebrow::before { content: ""; width: 28px; height: 2px; background: #4f46e5; border-radius: 2px; }

.grad { background: linear-gradient(90deg, #3b3fd8, #7c3aed); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; }

.hero-lines { margin-top: 20px; max-width: 520px; }

.btn-row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }

.btn { display: inline-block; font-size: 16px; font-weight: 500; padding: 11px 26px; border-radius: 999px; border: 2px solid #3b3fd8; transition: transform .15s, background .15s, color .15s; }

.btn:hover { transform: translateY(-2px); }

.btn-primary { background: #3b3fd8; color: #fff; box-shadow: 0 6px 16px rgba(59, 63, 216, 0.3); }

.btn-ghost { background: #fff; color: #3b3fd8; }

.btn-ghost:hover { background: #eef0ff; }

.photo-frame { flex-shrink: 0; padding: 10px; background: rgba(255, 255, 255, 0.7); border: 2px solid #c9cbf0; border-radius: 28px; box-shadow: 0 12px 32px rgba(59, 63, 216, 0.18); }

.card { background: #fff; border: 2px solid #d9dbf5; border-radius: 20px; padding: 28px 32px; box-shadow: 0 8px 24px rgba(31, 33, 80, 0.08); }

.card p + p { margin-top: 12px; }

.two > div { background: #fff; border: 2px solid #d9dbf5; border-radius: 20px; padding: 24px 28px; box-shadow: 0 8px 24px rgba(31, 33, 80, 0.08); }


section { padding: 48px 0; }

h2 { font-size: 36px; margin-bottom: 24px; }

.two { display: flex; gap: 48px; }

.two div { flex: 1; }

li { margin-left: 20px; }

.brand { display: flex; align-items: center; gap: 14px; }

.resume-btn { font: inherit; font-size: 14px; font-weight: 500; color: #fff; background: #1f2150; border: 2px solid #1f2150; padding: 6px 16px; border-radius: 999px; cursor: pointer; transition: background .15s, color .15s; }

.resume-btn:hover { background: #fff; color: #1f2150; }

#contact { text-align: center; padding: 48px 0; }

.center-title { text-align: center; margin-bottom: 40px; }

.center-title::after { content: ""; display: block; width: 44px; height: 3px; margin: 12px auto 0; background: #1f2150; border-radius: 2px; }

.projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px 28px; }

.folder { position: relative; display: block; width: 100%; text-align: left; font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }

.folder-card, .folder-cover, .folder-info { display: block; }

.folder-tab { position: absolute; top: -14px; left: 18px; width: 90px; height: 18px; background: #c9cbe8; border-radius: 10px 10px 0 0; }

.folder-card { position: relative; background: #fff; border: 1px solid #d9dae8; border-radius: 16px; overflow: hidden; box-shadow: 6px 6px 0 -1px #eceaf8, 12px 12px 0 -2px #e0e1f3; transition: transform .15s, box-shadow .15s; }

.folder:hover .folder-card, .folder:focus-visible .folder-card { transform: translateY(-4px); }

.folder-cover { position: relative; height: 220px; overflow: hidden; background: #f1f1f6; }

.folder-cover img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }

.folder-badge { position: absolute; top: 12px; right: 12px; background: #1f2150; color: #fff; font-size: 13px; font-weight: 500; padding: 4px 12px; border-radius: 999px; white-space: nowrap; }

.folder-info { padding: 16px 20px 20px; }

.folder-info h3 { font-size: 22px; margin-bottom: 6px; }

.folder-info p { font-size: 15px; line-height: 1.5; }

.folder-open { display: inline-block; color: #1f2150; margin-top: 10px; font-size: 14px; font-weight: 500; text-decoration: underline; }

.modal-backdrop { position: fixed; inset: 0; background: rgba(31, 33, 80, 0.6); display: flex; align-items: center; justify-content: center; padding: 20px; z-index: 100; }

.modal { background: #fff; border-radius: 16px; width: 100%; max-width: 900px; max-height: 100%; display: flex; flex-direction: column; overflow: hidden; }

.modal-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 20px; border-bottom: 1px solid #e5e5ef; flex-shrink: 0; }

.modal-head h3 { font-size: 20px; }

.modal-actions { display: flex; align-items: center; gap: 16px; font-size: 15px; font-weight: 500; }

.modal-actions a { text-decoration: underline; }

.modal-close { font: inherit; font-size: 28px; line-height: 1; background: none; border: none; color: #1f2150; cursor: pointer; }

.modal-body { flex: 1; overflow-y: auto; background: #f1f1f6; padding: 16px; -webkit-overflow-scrolling: touch; }

.modal-desc { font-size: 15px; margin-bottom: 14px; }

.modal-body img + img { margin-top: 14px; }

.modal-body img { display: block; width: 100%; height: auto; margin: 0 auto; background: #fff; box-shadow: 0 2px 12px rgba(31, 33, 80, 0.15); }

@media (max-width: 700px) {
  .hero, .two { flex-direction: column; }
  .hero { padding: 40px 0; gap: 32px; }
  .hero h1 { font-size: 42px; }
  .photo-frame { align-self: center; }
  .card { padding: 22px 20px; }
  .projects-grid { grid-template-columns: 1fr; gap: 36px; }
  .folder-cover { height: 200px; }
  nav { flex-direction: column; align-items: flex-start; gap: 10px; }
  nav div { gap: 18px; flex-wrap: wrap; }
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
  const [activeProject, setActiveProject] = useState(null);
  const modalOpen = showResume || activeProject !== null;

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setShowResume(false);
        setActiveProject(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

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
            <div className="eyebrow">Designing with purpose</div>
            <h1>
              <span className="grad">UI/UX</span> Designer
            </h1>
            <div className="hero-lines">
              <p>I design websites and mobile app interfaces that are clean, accessible, and user-first.</p>
              <p>With Figma as my main tool, I focus on wireframing, design systems, and flows that reduce friction.</p>
              <p>Every screen I design aims to make your product simpler, clearer, and more enjoyable.</p>
            </div>
            <div className="btn-row">
              <a className="btn btn-primary" href="#projects">See projects</a>
              <a className="btn btn-ghost" href="#contact">Get in touch</a>
            </div>
          </div>
          <div className="photo-frame">
            <img src={profileImage} alt="Jhea" />
          </div>
        </header>

        <section id="about">
          <h2>About me</h2>
          <div className="card">
            <p>
              Hi, I’m Jhea, a UI/UX designer based in Davao City, Philippines. I love turning complex
              problems into simple, beautiful designs.
            </p>
            <p>
              I work with Figma and Canva to create website and mobile app designs, with a focus on
              wireframing, clear layouts, and user-friendly screens. My goal is to make digital
              products that feel effortless to use.
            </p>
          </div>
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
          <h2 className="center-title">Projects</h2>
          <div className="projects-grid">
            {projects.map((item) => (
              <button className="folder" key={item.title} onClick={() => setActiveProject(item)}>
                <span className="folder-tab" />
                <span className="folder-card">
                  <span className="folder-cover">
                    <img src={item.images[0]} alt={item.title} />
                    <span className="folder-badge">
                      {item.images.length} {item.images.length === 1 ? "image" : "images"}
                    </span>
                  </span>
                  <span className="folder-info">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className="folder-open">Open folder</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <footer id="contact">
          <h2 className="center-title">Contact</h2>
          <p>jheaabrahan@gmail.com · 0926 370 1720</p>
          <p>Durian Street, San Lorenzo, Buhangin, Davao City</p>
          <p>© 2026 Jhea A. Abrahan</p>
        </footer>
      </div>

      {activeProject && (
        <div className="modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{activeProject.title}</h3>
              <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close">
                ×
              </button>
            </div>
            <div className="modal-body">
              <p className="modal-desc">{activeProject.text}</p>
              {activeProject.images.map((src, i) => (
                <img key={src} src={src} alt={`${activeProject.title} ${i + 1}`} />
              ))}
            </div>
          </div>
        </div>
      )}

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