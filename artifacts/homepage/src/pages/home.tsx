import { useEffect, useRef } from "react";

const WORDS = [
  { text: "Design", delay: 0 },
  { text: "Craft", delay: 0.1 },
  { text: "Create", delay: 0.2 },
];

const FEATURES = [
  {
    number: "01",
    title: "Thoughtful",
    body: "Every pixel placed with intention. Nothing exists by accident, everything serves a purpose.",
  },
  {
    number: "02",
    title: "Minimal",
    body: "Restraint as a discipline. The power of what is left out shapes what remains.",
  },
  {
    number: "03",
    title: "Precise",
    body: "Clarity in execution. Sharp edges, clean lines, and unwavering attention to detail.",
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 24;
      const y = (clientY / innerHeight - 0.5) * 24;
      heroRef.current.style.setProperty("--glow-x", `${50 + x}%`);
      heroRef.current.style.setProperty("--glow-y", `${50 + y}%`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="homepage-root">
      {/* NAV */}
      <nav className="homepage-nav">
        <span className="homepage-logo">Studio</span>
        <ul className="homepage-nav-links">
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section
        className="homepage-hero"
        ref={heroRef}
        style={{ "--glow-x": "50%", "--glow-y": "50%" } as React.CSSProperties}
      >
        <div className="homepage-hero-glow" />
        <div className="homepage-hero-content">
          <div className="homepage-eyebrow">
            <span className="homepage-dot" />
            Available for new projects
          </div>
          <h1 className="homepage-headline">
            {WORDS.map(({ text, delay }) => (
              <span
                key={text}
                className="homepage-headline-word"
                style={{ animationDelay: `${delay}s` }}
              >
                {text}
              </span>
            ))}
            <span
              className="homepage-headline-word homepage-headline-accent"
              style={{ animationDelay: "0.3s" }}
            >
              Without Limits.
            </span>
          </h1>
          <p className="homepage-sub">
            A digital studio focused on building things that matter —
            refined products, memorable experiences, and honest craft.
          </p>
          <div className="homepage-hero-actions">
            <button className="homepage-btn-primary">View Work</button>
            <button className="homepage-btn-ghost">Get in touch &rarr;</button>
          </div>
        </div>

        <div className="homepage-scroll-hint">
          <span className="homepage-scroll-line" />
          <span className="homepage-scroll-label">Scroll</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="homepage-marquee-wrap" aria-hidden>
        <div className="homepage-marquee">
          {["Interaction", "Typography", "Motion", "Systems", "Identity", "Strategy", "Interaction", "Typography", "Motion", "Systems", "Identity", "Strategy"].map(
            (w, i) => (
              <span key={i} className="homepage-marquee-item">
                {w} <span className="homepage-marquee-dot">·</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* FEATURES */}
      <section className="homepage-features" id="work">
        <div className="homepage-section-label">Principles</div>
        <div className="homepage-features-grid">
          {FEATURES.map(({ number, title, body }) => (
            <div key={number} className="homepage-feature-card">
              <span className="homepage-feature-num">{number}</span>
              <h3 className="homepage-feature-title">{title}</h3>
              <p className="homepage-feature-body">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="homepage-cta" id="contact">
        <div className="homepage-cta-inner">
          <p className="homepage-cta-eyebrow">Let's build together</p>
          <h2 className="homepage-cta-headline">
            Have something in mind?
          </h2>
          <a href="mailto:hello@studio.co" className="homepage-cta-link">
            hello@studio.co
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="homepage-footer">
        <span className="homepage-footer-logo">Studio</span>
        <span className="homepage-footer-copy">&copy; 2026</span>
      </footer>
    </div>
  );
}
