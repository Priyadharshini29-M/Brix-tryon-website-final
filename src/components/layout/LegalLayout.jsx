import { useEffect, useRef, useState } from "react";
import "../../../src/App.css";

import { SUPPORT_EMAIL } from "../../data/legalConfig.js";

const ICON_PATHS = {
  check: <path d="M20 6 9 17l-5-5" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </>
  ),
  warn: (
    <>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  minus: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
    </>
  ),
};

function Svg({ children, size = 16, stroke = 2.4 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Icon({ name }) {
  if (name === "dot")
    return <span className="lg-ic ic-dot" aria-hidden="true" />;
  return (
    <span className={`lg-ic ic-${name}`}>
      <Svg>{ICON_PATHS[name]}</Svg>
    </span>
  );
}

const ArrowRight = () => (
  <Svg size={18} stroke={2.2}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);
export function Section({ n, title, children }) {
  return (
    <section id={`s${n}`} className="lg-sec">
      <span className="lg-num" aria-hidden="true">
        {String(n).padStart(2, "0")}
      </span>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function P({ children }) {
  return <p className="lg-p">{children}</p>;
}

export function SubHeading({ children }) {
  return <h3 className="lg-h3">{children}</h3>;
}

export function IconList({ icon = "check", items }) {
  return (
    <ul className="lg-list">
      {items.map((item, i) => (
        <li key={i}>
          <Icon name={icon} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Callout({ label, children }) {
  return (
    <div className="lg-callout">
      <b>{label}</b>
      {children}
    </div>
  );
}

export function DataTable({ head, rows }) {
  return (
    <div className="lg-table-wrap">
      <table className="lg-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a}>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ContactCard({ title = "Brix-Tryon Support", children }) {
  return (
    <div className="lg-contact">
      <h3>{title}</h3>
      <p>
        Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
      {children}
    </div>
  );
}

export default function LegalLayout({
  title,
  updated,
  intro,
  sections,
  cta,
  children,
}) {
  const mainRef = useRef(null);
  const barRef = useRef(null);
  const [active, setActive] = useState(sections[0]?.id);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return undefined;
    const secs = Array.from(main.querySelectorAll(".lg-sec"));
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const marker = vh * 0.55;
      const mainTop = main.getBoundingClientRect().top;

      const fill = Math.max(
        0,
        Math.min(main.offsetHeight - 44, marker - mainTop - 22),
      );
      main.style.setProperty("--fill", `${fill}px`);

      let current = null;
      secs.forEach((s) => {
        const reached = s.getBoundingClientRect().top <= marker;
        s.classList.toggle("reached", reached);
        if (reached) current = s.id;
      });
      setActive(current || secs[0]?.id);

      const doc = document.documentElement;
      const max = doc.scrollHeight - vh;
      if (barRef.current)
        barRef.current.style.transform = `scaleX(${max > 0 ? doc.scrollTop / max : 0})`;
      setShowTop(window.scrollY > 700);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = (e, id) => {
    e.preventDefault();
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="lg-root">
      <div className="lg-progress" ref={barRef} aria-hidden="true" />

      <header className="lg-hero">
        <span className="lg-blob a" aria-hidden="true" />
        <span className="lg-blob b" aria-hidden="true" />
        <div className="lg-hero-in">
          <h1 className="lg-title" aria-label={title}>
            {title.split(" ").map((word, i) => (
              <span className="lg-w" key={i} aria-hidden="true">
                <span style={{ "--i": i }}>{word}</span>
              </span>
            ))}
          </h1>
          <svg className="lg-swoosh" viewBox="0 0 240 18" aria-hidden="true">
            <path pathLength="1" d="M3 12 C 50 2, 110 2, 237 9" />
          </svg>
          <div className="lg-hero-meta">
            <span className="lg-date">
              <Svg size={16} stroke={2.2}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </Svg>{" "}
              Last updated {updated}
            </span>
          </div>
          <p className="lg-intro">{intro}</p>
        </div>
      </header>

      <div className="lg-grid">
        <aside className="lg-toc" aria-label="Contents">
          <p className="lg-toc-title">Contents</p>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={active === s.id ? "on" : ""}
                  onClick={(e) => goTo(e, s.id)}
                >
                  <span>{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="lg-main" ref={mainRef}>
          {children}
          <div className="lg-cta">
            {cta.map((c) => (
              <a
                key={c.href}
                href={c.href}
                className={`lg-btn ${c.primary ? "primary" : "ghost"}`}
              >
                {c.label}
                {c.primary && <ArrowRight />}
              </a>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`lg-top${showTop ? " show" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Svg size={20} stroke={2.4}>
          <path d="M12 19V5M6 11l6-6 6 6" />
        </Svg>
      </button>
    </div>
  );
}
