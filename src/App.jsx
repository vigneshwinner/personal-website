import { useState } from "react";
import {
  AWARDS, CERTIFICATIONS, CONTACT, COURSEWORK, EDUCATION, EXPERIENCE,
  INTERESTS, KPIS, NAV, PROFILE, PROJECTS, SKILLS, TICKER,
} from "./content";

const TONE = {
  green: "border-l-term-green [&_.kpi-value]:text-term-green",
  amber: "border-l-term-amber [&_.kpi-value]:text-term-amber",
  blue: "border-l-term-blue [&_.kpi-value]:text-term-blue",
};

/* Falls back to a placeholder when the image file is missing. */
function Fallback({ src, alt, className, fallbackClass, fallbackText }) {
  const [broken, setBroken] = useState(false);
  if (broken) return <div className={fallbackClass}>{fallbackText}</div>;
  return <img src={src} alt={alt} className={className} onError={() => setBroken(true)} />;
}

const Tags = ({ items }) => (
  <ul className="mt-3.5 flex flex-wrap gap-1.5">
    {items.map((t) => <li key={t} className="tag">{t}</li>)}
  </ul>
);

const Bullets = ({ items }) => (
  <ul className="bullets mt-3.5 grid gap-2">
    {items.map((b) => <li key={b}>{b}</li>)}
  </ul>
);

const Section = ({ id, title, children }) => (
  <section id={id} className="mt-10 lg:mt-14">
    <h2 className="mb-4 flex items-baseline gap-2 border-b border-line pb-2.5 text-[1.15rem] font-bold tracking-tight md:text-[1.3rem]">
      <span className="font-mono text-term-green">#</span>
      {title}
    </h2>
    {children}
  </section>
);

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="no-print sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-[10px]">
      <div className="mx-auto flex min-h-14 w-full max-w-[1200px] items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight">
          <span className="grid size-[30px] place-items-center rounded-md border border-term-green bg-term-green/8 font-mono text-[0.8rem] text-term-green">
            {PROFILE.initials}
          </span>
          <span>vignesh<span className="text-term-green">.winner</span></span>
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav"
          aria-label="Toggle navigation"
          className="grid size-11 place-content-center gap-[5px] rounded-lg border border-line md:hidden"
        >
          {[0, 1, 2].map((i) => <span key={i} className="block h-0.5 w-[18px] bg-fg" />)}
        </button>

        <nav
          id="nav"
          aria-label="Main"
          onClick={() => setOpen(false)}
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-panel px-4 pb-4 pt-2
                      md:static md:flex md:flex-row md:gap-1 md:border-0 md:bg-transparent md:p-0`}
        >
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="flex min-h-11 items-center border-b border-line-soft px-1 text-[0.95rem] text-dim transition hover:text-term-green
                         md:rounded-md md:border-0 md:px-2.5 md:text-[0.85rem] md:hover:bg-term-green/7"
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

const Ticker = () => (
  <div className="ticker no-print overflow-hidden border-b border-line bg-gradient-to-b from-[#0b0f15] to-[#080b10] py-1.5" aria-hidden="true">
    <div className="ticker-track inline-flex whitespace-nowrap">
      {[0, 1].map((copy) =>
        TICKER.map((t, i) => (
          <span
            key={`${copy}-${t}`}
            className={`border-r border-line-soft px-5 font-mono text-[0.68rem] tracking-[0.09em] ${
              i % 3 === 0 ? "text-term-green" : i % 3 === 1 ? "text-term-amber" : "text-mute"
            }`}
          >
            {t}
          </span>
        )),
      )}
    </div>
  </div>
);

const Hero = () => (
  <section id="top" className="panel mt-6 flex flex-col items-center gap-5 p-6 text-center md:flex-row md:gap-7 md:p-8 md:text-left lg:gap-10 lg:p-10">
    <div className="relative shrink-0">
      <Fallback
        src={PROFILE.photo}
        alt={`Portrait of ${PROFILE.name}`}
        className="size-32 rounded-[14px] border border-line object-cover shadow-[0_0_0_4px_rgb(0_229_143_/_0.07)] md:size-[156px] lg:size-[180px]"
        fallbackClass="grid size-32 place-items-center rounded-[14px] border border-line bg-panel-2 font-mono text-[2.2rem] font-bold text-term-green md:size-[156px] lg:size-[180px]"
        fallbackText={PROFILE.initials}
      />
      <span className="no-print absolute bottom-1.5 right-1.5 size-3 rounded-full border-2 border-panel bg-term-green shadow-[0_0_10px_var(--color-term-green)]" />
    </div>

    <div>
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-term-amber">{PROFILE.eyebrow}</p>
      <h1 className="my-1.5 text-[clamp(1.9rem,8vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.03em] lg:text-5xl">
        {PROFILE.name}
      </h1>
      <p className="mx-auto max-w-[68ch] text-dim md:mx-0 lg:text-[1.05rem]">{PROFILE.tagline}</p>

      <ul className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
        {CONTACT.map((c) => (
          <li key={c.href}>
            <a
              href={c.href}
              {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-white/[0.015] px-3 text-[0.85rem] text-dim transition
                         hover:border-term-blue hover:bg-term-blue/8 hover:text-fg"
            >
              <span className="font-mono text-[0.78rem] text-term-blue">{c.icon}</span>
              {c.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Kpis = () => (
  <section aria-label="Key metrics" className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-5">
    {KPIS.map((k) => (
      <div
        key={k.label}
        className={`flex flex-col gap-0.5 rounded-lg border border-line border-l-[3px] bg-panel px-3.5 py-3 transition hover:-translate-y-0.5 ${TONE[k.tone]}`}
      >
        <span className="kpi-value font-mono text-[1.35rem] font-bold leading-tight tracking-tight">{k.value}</span>
        <span className="text-[0.72rem] text-mute">{k.label}</span>
      </div>
    ))}
  </section>
);

const Education = () => (
  <Section id="education" title="Education">
    <article className="panel">
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-4">
        <h3 className="text-[1.15rem] font-bold tracking-tight">{EDUCATION.school}</h3>
        <span className="pill">{EDUCATION.meta}</span>
      </div>
      <p className="mt-2 max-w-[72ch] text-[0.95rem] text-dim">{EDUCATION.degrees}</p>

      <dl className="mt-4 grid grid-cols-3 gap-2">
        {EDUCATION.stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-line-soft bg-white/[0.015] px-2.5 py-2.5">
            <dt className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-mute">{s.label}</dt>
            <dd className="font-mono text-[1.05rem] font-bold">
              {s.value}<span className="text-[0.75rem] font-normal text-dim">{s.of}</span>
            </dd>
          </div>
        ))}
      </dl>

      <h4 className="mb-2 mt-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mute">Relevant Coursework</h4>
      <Tags items={COURSEWORK} />
    </article>
  </Section>
);

const Experience = () => (
  <Section id="experience" title="Experience">
    <div className="grid gap-3.5 2xl:grid-cols-2">
      {EXPERIENCE.map((j) => (
        <article key={`${j.org}-${j.role}`} className="panel">
          <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-4">
            <div>
              <h3 className="text-[1.05rem] font-bold tracking-tight">{j.role}</h3>
              <p className="text-[0.88rem] text-term-blue">{j.org}</p>
            </div>
            <span className={`pill ${j.current ? "pill-live" : ""}`}>{j.period}</span>
          </div>
          <Bullets items={j.bullets} />
          <Tags items={j.tags} />
        </article>
      ))}
    </div>
  </Section>
);

const Projects = () => (
  <Section id="projects" title="Projects">
    <div className="grid gap-3.5 md:grid-cols-2">
      {PROJECTS.map((p) => (
        <article key={p.name} className="panel">
          <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-4">
            <h3 className="text-[1.02rem] font-semibold tracking-tight">{p.name}</h3>
            <span className="pill">{p.period}</span>
          </div>
          <Bullets items={p.bullets} />
          <Tags items={p.tags} />
        </article>
      ))}
    </div>
  </Section>
);

const Certifications = () => (
  <Section id="certifications" title="Certifications">
    <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-4">
      {CERTIFICATIONS.map((c) => (
        <article key={c.name} className="panel flex flex-col items-center gap-2.5 text-center">
          <div className="grid h-24 place-items-center">
            <Fallback
              src={c.img}
              alt={`${c.name} badge`}
              className="max-h-24 w-auto"
              fallbackClass="grid size-24 place-items-center rounded-full border border-dashed border-term-amber/45 bg-term-amber/6 font-mono text-[0.62rem] tracking-[0.1em] text-term-amber"
              fallbackText={c.issuer.toUpperCase()}
            />
          </div>
          <h3 className="text-[0.92rem] font-semibold">{c.name}</h3>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-mute">{c.issuer}</p>
        </article>
      ))}
    </div>
  </Section>
);

const Skills = () => (
  <Section id="skills" title="Languages, Tools & Skills">
    <div className="grid gap-3.5 md:grid-cols-2">
      {SKILLS.map((s) => (
        <article key={s.group} className="panel">
          <h3 className="text-[1.02rem] font-semibold tracking-tight">{s.group}</h3>
          <Tags items={s.items} />
        </article>
      ))}
    </div>
  </Section>
);

const About = () => (
  <Section id="about" title="Awards & Interests">
    <div className="grid gap-3.5 md:grid-cols-2">
      <article className="panel">
        <h3 className="text-[1.02rem] font-semibold tracking-tight">Awards & Honors</h3>
        <ul className="checklist mt-3.5 grid gap-2">
          {AWARDS.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </article>
      <article className="panel">
        <h3 className="text-[1.02rem] font-semibold tracking-tight">Interests</h3>
        <Tags items={INTERESTS} />
      </article>
    </div>
  </Section>
);

export default function App() {
  return (
    <>
      <a href="#main" className="absolute left-[-9999px] top-0 z-[100] bg-term-green px-4 py-3 font-bold text-[#04120c] focus:left-2 focus:top-2">
        Skip to content
      </a>

      <Header />
      <Ticker />

      <main id="main">
        <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6 lg:px-8">
          <Hero />
          <Kpis />
          <Education />
          <Experience />
          <Projects />
          <Certifications />
          <Skills />
          <About />
        </div>
      </main>

      <footer className="mt-12 border-t border-line py-6 pb-10">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-1.5 px-4 text-center font-mono text-[0.75rem] text-dim md:flex-row md:justify-between md:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>
    </>
  );
}
