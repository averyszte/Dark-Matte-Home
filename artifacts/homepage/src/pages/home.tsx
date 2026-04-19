import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useAnimationFrame,
} from "framer-motion";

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

function GridBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const gridOffsetX = useMotionValue(0);
  const gridOffsetY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  useAnimationFrame(() => {
    gridOffsetX.set((gridOffsetX.get() + 0.5) % 40);
    gridOffsetY.set((gridOffsetY.get() + 0.5) % 40);
  });

  const maskImage = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05]">
        <GridSVG offsetX={gridOffsetX} offsetY={gridOffsetY} id="grid-base" />
      </div>
      <motion.div
        className="absolute inset-0 opacity-40"
        style={{ maskImage, WebkitMaskImage: maskImage }}
      >
        <GridSVG offsetX={gridOffsetX} offsetY={gridOffsetY} id="grid-reveal" />
      </motion.div>
      <div className="absolute right-[-20%] top-[-20%] w-[40%] h-[40%] rounded-full bg-orange-500/40 blur-[120px]" />
      <div className="absolute right-[10%] top-[-10%] w-[20%] h-[20%] rounded-full bg-white/10 blur-[100px]" />
      <div className="absolute left-[-10%] bottom-[-20%] w-[40%] h-[40%] rounded-full bg-blue-500/40 blur-[120px]" />
    </div>
  );
}

function GridSVG({ offsetX, offsetY, id }: { offsetX: any; offsetY: any; id: string }) {
  return (
    <svg className="w-full h-full">
      <defs>
        <motion.pattern
          id={id}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
          x={offsetX}
          y={offsetY}
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            style={{ color: "hsl(0 0% 52%)" }}
          />
        </motion.pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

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
      <GridBackground />

      <nav className="homepage-nav" style={{ position: "fixed", background: "linear-gradient(to bottom, #0a0a0acc 60%, transparent)" }}>
        <span className="homepage-logo">Studio</span>
        <ul className="homepage-nav-links">
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section
        className="homepage-hero"
        ref={heroRef}
        style={{ "--glow-x": "50%", "--glow-y": "50%", background: "transparent" } as React.CSSProperties}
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
      </section>

      <div className="homepage-marquee-wrap" aria-hidden style={{ background: "transparent", borderColor: "hsl(0 0% 11% / 0.6)" }}>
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

      <section className="homepage-features" id="work">
        <div className="homepage-section-label">Principles</div>
        <div className="homepage-features-grid">
          {FEATURES.map(({ number, title, body }) => (
            <div key={number} className="homepage-feature-card" style={{ background: "hsl(0 0% 4% / 0.7)" }}>
              <span className="homepage-feature-num">{number}</span>
              <h3 className="homepage-feature-title">{title}</h3>
              <p className="homepage-feature-body">{body}</p>
            </div>
          ))}
        </div>
      </section>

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

      <footer className="homepage-footer">
        <span className="homepage-footer-logo">Studio</span>
        <span className="homepage-footer-copy">&copy; 2026</span>
      </footer>
    </div>
  );
}
