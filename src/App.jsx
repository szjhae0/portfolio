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

@media (max-width: 700px) {
  .hero, .two { flex-direction: column; }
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
    text: "Low-fidelity wireframes for a mental wellness website where HCDC students can track their mood, find inspiration, and access support.",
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

export default function App() {
  return (
    <>
      <style>{styles}</style>

      <div className="wrap">
        <nav>
          <strong>Jhea</strong>
          <div>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <header className="hero">
          <div>
            <h1>Aspiring UI/UX designer</h1>
            <p>
              I’m an IT student exploring Figma, learning UI/UX principles, and turning ideas into
              creative digital experiences.
            </p>
            <a href="#projects">See projects</a>
          </div>
          <img src={profileImage} alt="Jhea" />
        </header>

        <section id="about">
          <h2>About me</h2>
          <p>
            Hi, I’m Jhea, an aspiring UI/UX designer and IT student based in Davao City. I started
            with Figma and Canva, and I’m now practicing wireframing and prototyping so I can turn
            rough ideas into clear, user-friendly screens.
          </p>
        </section>

        <section id="skills">
          <h2>Skills and learning</h2>
          <div className="two">
            <div>
              <h3>Design tools</h3>
              <ul>
                <li>Figma</li>
                <li>Canva</li>
              </ul>
            </div>
            <div>
              <h3>Currently learning</h3>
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
    </>
  );
}