import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Binoculars,
  BookOpen,
  Code2,
  Database,
  Dna,
  ExternalLink,
  FlaskConical,
  Globe,
  Menu,
  Network,
  Share2,
  Sparkles,
  Tag,
  TreePine,
  X,
} from "lucide-react";
import { createBrowserRouter, Link, NavLink, Outlet, useLocation } from "react-router";
import { HeroInteractionWeb, HeroWebBackdrop } from "./components/HeroInteractionWeb";
import { LiveFieldSection } from "./components/LiveFieldSection";
import { TeamWebSection } from "./components/TeamWebSection";
import { TryItSection } from "./components/TryItSection";
import { interactionTypes } from "./data/interactions";
import { formatDisplayDate, useLiveFieldData } from "./lib/liveData";
import { siteConfig } from "./siteConfig";

const images = {
  hero: "https://images.unsplash.com/photo-1610079874731-5103e6157648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=1800",
  field:
    "https://images.unsplash.com/photo-1752110382999-15e510962691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=1200",
  team: "https://images.unsplash.com/photo-1630161647092-67d80215f272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=1400",
};

const nav = [
  ["/what-we-do", "What we do"],
  ["/why-it-matters", "Why it matters"],
  ["/people", "Meet the people"],
  ["/science", "Explore the science"],
];

function Mark() {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Metanetworks home">
      <span className="grid size-10 place-items-center rounded-full bg-[var(--ink)] text-white transition-transform group-hover:rotate-6">
        <Network size={20} />
      </span>
      <span className="leading-none">
        <span className="block font-display text-2xl font-semibold tracking-[-.04em] text-[var(--ink)]">
          {siteConfig.projectName}
        </span>
        <span className="mt-0.5 block font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] uppercase">
          {siteConfig.labName}
        </span>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    if (location.hash) {
      const id = location.hash.replace("#", "");
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.hash]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(247,250,248,.93)] backdrop-blur-lg">
      <div className="page-width flex h-[78px] items-center justify-between gap-4">
        <Mark />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {nav.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {/* Main MSU SPaCE Lab link — update URL in src/app/siteConfig.ts */}
          <a
            href={siteConfig.mainLabUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--line)] bg-white/80 px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--ink)] hover:bg-white"
          >
            SPaCE Lab <ExternalLink size={13} />
          </a>
          <Link
            to="/what-we-do#try-it"
            className="button-try inline-flex min-h-10 items-center gap-2 px-4.5"
          >
            <Sparkles size={15} /> Try it!
          </Link>
        </div>
        <button
          className="grid size-11 place-items-center rounded-full border border-[var(--line)] bg-white/70 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-[var(--line)] bg-[var(--paper)] px-5 py-5 lg:hidden">
          {nav.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className="block border-b border-[var(--line)] py-4 font-display text-2xl"
            >
              {label}
            </NavLink>
          ))}
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/what-we-do#try-it"
              className="button-try inline-flex min-h-11 items-center gap-2 px-5"
            >
              <Sparkles size={16} /> Try it!
            </Link>
            <a
              href={siteConfig.mainLabUrl}
              target="_blank"
              rel="noreferrer"
              className="button-secondary inline-flex min-h-11 items-center gap-2 px-4"
            >
              Visit SPaCE Lab <ExternalLink size={15} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--ink-deep)] text-[var(--paper)]">
      <div className="page-width grid gap-12 py-16 md:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-[var(--accent)]">
              <Network size={20} />
            </span>
            <div>
              <span className="block font-display text-2xl font-semibold">
                {siteConfig.projectName}
              </span>
              <span className="block font-mono text-[10px] tracking-[0.14em] text-[var(--mint)] uppercase">
                {siteConfig.labName} · {siteConfig.university}
              </span>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
            Open species interaction science, translated for curious minds. Explore the web, follow
            the data, and meet the team at Michigan State University.
          </p>
        </div>
        <div>
          <p className="eyebrow text-[var(--mint)]">Explore</p>
          <div className="mt-5 grid gap-3 text-sm">
            {nav.map(([to, label]) => (
              <Link className="text-white/70 hover:text-white" key={to} to={to}>
                {label}
              </Link>
            ))}
            <Link className="text-[var(--mint)] hover:text-white" to="/what-we-do#try-it">
              Try it! Interactive bench
            </Link>
          </div>
        </div>
        <div>
          <p className="eyebrow text-[var(--mint)]">Lab &amp; Open Data</p>
          <p className="mt-5 text-sm leading-6 text-white/65">
            Part of the SPaCE Lab at Michigan State University. Update lab and repo URLs in{" "}
            <span className="font-mono text-xs text-white/80">src/app/siteConfig.ts</span>.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={siteConfig.mainLabUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="MSU SPaCE Lab main website"
              title="Visit MSU SPaCE Lab website"
              className="social hover:border-white hover:text-white"
            >
              <Globe size={18} />
            </a>
            <a
              href={siteConfig.githubRepoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub data repository"
              title="GitHub repository"
              className="social hover:border-white hover:text-white"
            >
              <Code2 size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="page-width flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:justify-between">
          <p>© 2025 MSU SPaCE Lab · Metanetworks Project</p>
          <p>Go Green. Science belongs to everyone.</p>
        </div>
      </div>
    </footer>
  );
}

function Root() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  copy,
  light = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`eyebrow ${light ? "text-[var(--mint)]" : "text-[var(--accent)]"}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-display text-4xl leading-[1.02] font-semibold tracking-[-.045em] sm:text-5xl md:text-6xl ${light ? "text-white" : ""}`}
      >
        {title}
      </h2>
      {copy && (
        <p
          className={`mt-5 max-w-2xl text-lg leading-8 ${light ? "text-white/75" : "text-[var(--muted)]"}`}
        >
          {copy}
        </p>
      )}
    </div>
  );
}

function Home() {
  const liveData = useLiveFieldData();
  const latest = liveData.records[0];

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="topo-pattern absolute inset-0 opacity-35" />
        <HeroWebBackdrop />

        {/* Top-corner "At a Glance" live data bar — visible immediately above the fold */}
        <div className="page-width relative z-10 mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/85 px-4 py-2 text-xs font-bold tracking-[.12em] text-[var(--ink)] uppercase backdrop-blur-sm">
            <span className="size-2 rounded-full bg-[var(--accent)]" />
            MSU SPaCE Lab · Metanetworks
          </div>

          <a
            href="#live-from-the-field"
            className="group flex flex-wrap items-center gap-x-4 gap-y-1 rounded-sm border border-[var(--line)] bg-white/92 px-4 py-2.5 text-xs shadow-sm backdrop-blur-sm hover:border-[var(--ink)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[var(--accent)] uppercase">
              <Database size={13} /> At a glance
            </span>
            <span className="font-bold text-[var(--ink)]">
              {liveData.totalInteractions.toLocaleString()} interactions
            </span>
            {latest && (
              <span className="hidden text-[var(--muted)] sm:inline">
                Latest:{" "}
                <strong className="font-semibold text-[var(--ink)]">{latest.commonName}</strong> (
                <em className="font-display">{latest.scientificName}</em>) ·{" "}
                {formatDisplayDate(latest.dateAdded)}
              </span>
            )}
            <span className="inline-flex items-center gap-1 font-bold text-[var(--accent)] group-hover:translate-y-0.5">
              Explore data <ArrowDownRight size={14} />
            </span>
          </a>
        </div>

        {/* Hero split: leads with the "what" (species interaction web) */}
        <div className="page-width relative z-10 grid items-center gap-12 lg:grid-cols-[0.98fr_1.02fr]">
          <div>
            <h1 className="font-display max-w-3xl text-[clamp(3.3rem,7.2vw,6.8rem)] leading-[.88] font-semibold tracking-[-.055em]">
              See the web.
              <span className="mt-2 block font-normal text-[var(--accent)] italic">
                Find the links.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)] md:text-xl">
              No species lives in isolation. At MSU’s SPaCE Lab, we map how organisms interact—from
              pollination and mobbing to parasitism—and turn complex ecological networks into
              stories everyone can explore.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/science"
                className="button-primary inline-flex items-center gap-3 px-6 py-3.5"
              >
                Explore the science <ArrowRight size={18} />
              </Link>
              <Link
                to="/what-we-do#try-it"
                className="button-secondary inline-flex items-center gap-2.5 px-6 py-3.5"
              >
                <Sparkles size={16} /> Try building a web
              </Link>
            </div>

            {/* Quick-jump cards for fast orientation without excessive scrolling */}
            <div className="mt-9 grid max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                ["/what-we-do", "Interactions"],
                ["/why-it-matters", "Why it matters"],
                ["/people", "Team web"],
                ["/science", "3 skill levels"],
              ].map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  className="flex items-center justify-between rounded-sm border border-[var(--line)] bg-white/80 px-3 py-2.5 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink)] hover:bg-white"
                >
                  <span>{label}</span>
                  <ArrowRight size={13} className="text-[var(--accent)]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[640px]">
            <HeroInteractionWeb />
          </div>
        </div>
      </section>

      {/* Live from the field (privacy-safe CSV + live Wikipedia photo lookup) */}
      <LiveFieldSection data={liveData} />

      <section className="py-20 md:py-28">
        <div className="page-width">
          <SectionTitle
            eyebrow="Pick your path"
            title="There’s more than one way into the web."
            copy="Whether you have five minutes or a field notebook, there’s a version of our metanetwork science made for you."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {[
              [
                "01",
                "Just curious",
                "Big ideas, zero jargon. Start here for the short version of how species connect.",
                "border border-[var(--line)] bg-white text-[var(--ink)]",
                Binoculars,
                "curious",
              ],
              [
                "02",
                "Science student",
                "Interaction types, network metrics, and enough detail to fuel your next deep dive.",
                "border border-[var(--line)] bg-[var(--moss)] text-[var(--ink)]",
                BookOpen,
                "student",
              ],
              [
                "03",
                "Researcher",
                "Protocols, repositories, datasets, and the complete metanetwork methodology.",
                "bg-[var(--ink)] text-white",
                FlaskConical,
                "professional",
              ],
            ].map(([number, title, text, color, Icon, tab]) => {
              const CardIcon = Icon as typeof Tag;
              return (
                <Link
                  key={number as string}
                  to={`/science?level=${tab}`}
                  className={`${color} group flex min-h-[330px] flex-col justify-between rounded-sm p-8 hover:-translate-y-1`}
                >
                  <div className="flex justify-between">
                    <span className="font-mono text-xs font-bold opacity-75">
                      {number as string}
                    </span>
                    <CardIcon size={34} strokeWidth={1.4} />
                  </div>
                  <div>
                    <h3 className="font-display text-4xl font-semibold">{title as string}</h3>
                    <p className="mt-4 max-w-xs leading-7 opacity-75">{text as string}</p>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold">
                      Start exploring <ArrowRight size={17} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="border-y border-[var(--line)] bg-white py-20 md:py-28">
        <div className="page-width grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img
              src={images.field}
              alt="Field researcher observing species interactions outdoors"
              className="aspect-[5/4] w-full rounded-[2px] object-cover"
            />
            <div className="absolute -bottom-5 right-3 max-w-[260px] bg-[var(--ink)] p-5 text-white shadow-xl">
              <p className="font-hand text-xl text-[var(--mint)]">
                “Good ecology starts with noticing who interacts with whom.”
              </p>
            </div>
          </div>
          <div className="lg:pl-8">
            <p className="eyebrow text-[var(--accent)]">Behind every data point</p>
            <h2 className="mt-4 font-display text-5xl leading-none font-semibold md:text-6xl">
              Muddy boots.
              <br />
              Sharp minds.
              <br />
              <em className="font-normal text-[var(--accent)]">Connected science.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[var(--muted)]">
              Our team at Michigan State University’s SPaCE Lab brings together faculty, postdocs,
              graduate students, and a powerhouse roster of undergraduate researchers.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to="/people"
                className="inline-flex items-center gap-2.5 border-b-2 border-[var(--accent)] pb-1 font-bold text-[var(--ink)]"
              >
                Explore the team web <ArrowRight size={18} />
              </Link>
              <a
                href={siteConfig.mainLabUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
              >
                Visit main SPaCE Lab site <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PageHero({
  eyebrow,
  title,
  copy,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  copy: string;
  children?: ReactNode;
}) {
  return (
    <section className="topo-pattern py-16 md:py-24">
      <div className="page-width">
        <p className="eyebrow text-[var(--accent)]">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl font-display text-[clamp(3.4rem,8vw,7.2rem)] leading-[.9] font-semibold tracking-[-.06em]">
          {title}
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)] md:text-xl">{copy}</p>
        {children}
      </div>
    </section>
  );
}

function WhatWeDo() {
  const steps = [
    [
      "01",
      "Tag",
      "We record documented interactions between species—capturing who interacts, how they interact, and the ecological role each plays.",
      Tag,
    ],
    [
      "02",
      "Connect",
      "Individual encounters are woven into community interaction webs and compared across ecosystems as metanetworks.",
      Share2,
    ],
    [
      "03",
      "Decode",
      "We analyze network structure, keystone hubs, and shifts across space and climate to understand how communities hold together.",
      Dna,
    ],
    [
      "04",
      "Share",
      "Findings and public-safe datasets are translated for classrooms, conservation partners, and curious readers.",
      TreePine,
    ],
  ];
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title={
          <>
            From a single encounter to a{" "}
            <em className="font-normal text-[var(--accent)]">living web.</em>
          </>
        }
        copy="We catalog species interactions—from pollination to mobbing—to map how ecological communities connect across landscapes."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#interaction-types"
            className="button-secondary inline-flex items-center gap-2 px-5 py-3"
          >
            Types of interactions <ArrowDownRight size={16} />
          </a>
          <a href="#try-it" className="button-try inline-flex items-center gap-2 px-5 py-3">
            <Sparkles size={15} /> Jump to Try it!
          </a>
        </div>
      </PageHero>

      {/* Types of Species Interactions Field Guide */}
      <section id="interaction-types" className="scroll-mt-24 pb-20 md:pb-24">
        <div className="page-width">
          <SectionTitle
            eyebrow="Interaction field guide"
            title="Types of species interactions."
            copy="Every edge in our metanetwork represents a real ecological relationship. Explore core interaction types below—plus trusted links to dig deeper."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {interactionTypes.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-[var(--line)] bg-white p-6 shadow-[0_8px_24px_rgba(24,69,59,0.04)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--surface-tint)] px-3 py-1 font-mono text-xs font-semibold text-[var(--ink)]">
                      {item.effect}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {item.effectLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-semibold text-[var(--ink)]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{item.summary}</p>

                  <div className="mt-5 rounded-[2px] border border-[var(--line)] bg-[var(--paper)] p-3.5">
                    <p className="font-mono text-[10px] font-bold tracking-[0.12em] text-[var(--accent)] uppercase">
                      Example · {item.exampleSpecies}
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-[var(--ink)]">
                      {item.exampleStory}
                    </p>
                  </div>
                </div>

                <a
                  href={item.learnMoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-[var(--line)] pt-4 text-xs font-bold text-[var(--accent)] hover:text-[var(--ink)]"
                >
                  Go deeper: {item.learnMoreLabel} <ExternalLink size={13} />
                </a>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-[var(--muted)]">
            Customize these interaction cards and external links anytime in{" "}
            <span className="font-mono">src/app/data/interactions.ts</span>.
          </p>
        </div>
      </section>

      {/* "Try it!" Interactive Lab Bench & Open Slots for Minigames/Quizzes */}
      <TryItSection />

      <section className="bg-[var(--ink)] py-20 text-white md:py-28">
        <div className="page-width">
          <SectionTitle
            eyebrow="The process"
            title="How observations become a metanetwork."
            light
          />
          <div className="mt-14 grid gap-px border border-white/15 bg-white/15 md:grid-cols-2">
            {steps.map(([number, title, text, Icon]) => {
              const StepIcon = Icon as typeof Tag;
              return (
                <article className="bg-[var(--ink)] p-8 md:p-10" key={title as string}>
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-[var(--mint)]">{number as string}</span>
                    <StepIcon className="text-[var(--mint)]" size={28} />
                  </div>
                  <h3 className="mt-12 font-display text-4xl font-semibold">{title as string}</h3>
                  <p className="mt-4 max-w-lg leading-7 text-white/70">{text as string}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="page-width grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <SectionTitle
            eyebrow="Our approach"
            title="Open by default."
            copy="Useful science should not hide behind a paywall. We publish our methods, share public-safe summaries, and explain what we know—including what we still don’t."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Shared datasets",
              "Repeatable methods",
              "Student mentorship",
              "Plain-language findings",
            ].map((item, i) => (
              <div key={item} className="min-h-40 border border-[var(--line)] bg-white p-6">
                <span className="font-mono text-xs text-[var(--accent)]">0{i + 1}</span>
                <p className="mt-8 font-display text-2xl font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function WhyItMatters() {
  return (
    <>
      <PageHero
        eyebrow="Why it matters"
        title={
          <>
            Movement is <em className="font-normal text-[var(--accent)]">survival.</em>
          </>
        }
        copy="Animals move to eat, breed, rest, and adapt. When those routes break, entire ecosystems feel it. Tracking helps us see the pressure before it becomes a crisis."
      />
      <section className="page-width pb-20 md:pb-28">
        <div className="relative overflow-hidden rounded-[2px]">
          <img
            src={images.hero}
            alt="Researcher surveying a grassland"
            className="h-[440px] w-full object-cover md:h-[620px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-transparent to-transparent" />
          <p className="absolute bottom-8 left-8 max-w-2xl font-display text-3xl font-semibold text-white md:bottom-12 md:left-12 md:text-5xl">
            You can’t protect a path you can’t see.
          </p>
        </div>
      </section>
      <section className="border-y border-[var(--line)] bg-white py-20 md:py-28">
        <div className="page-width">
          <SectionTitle eyebrow="What the data changes" title="Evidence that moves decisions." />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              [
                "Safer routes",
                "Identify migration corridors before roads, fences, or development cut through them.",
              ],
              [
                "Smarter protection",
                "Focus limited resources on the places animals actually depend on.",
              ],
              [
                "Earlier warnings",
                "Spot changes in behavior that can signal stress in an ecosystem.",
              ],
            ].map(([title, text], i) => (
              <article key={title} className="border-t-2 border-[var(--ink)] pt-6">
                <p className="font-mono text-xs text-[var(--accent)]">0{i + 1}</p>
                <h3 className="mt-8 font-display text-3xl font-semibold">{title}</h3>
                <p className="mt-4 leading-7 text-[var(--muted)]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[var(--ink)] py-20 text-white">
        <div className="page-width flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-3xl font-display text-5xl leading-none font-semibold md:text-7xl">
            Better data gives wildlife a better chance.
          </h2>
          <Link
            to="/science"
            className="inline-flex items-center gap-3 border-b-2 border-[var(--mint)] pb-2 font-bold text-[var(--mint)] hover:text-white"
          >
            See the science <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

function People() {
  return (
    <>
      <PageHero
        eyebrow="Meet the people"
        title={
          <>
            Our team is a <em className="font-normal text-[var(--accent)]">web, too.</em>
          </>
        }
        copy="Meet the PI, three postdocs, two graduate students, and the undergraduate researchers powering the Metanetworks project at MSU’s SPaCE Lab."
      />

      {/* Interactive PI/Postdoc/Grad Interaction Web + Undergrad Credit Roll */}
      <TeamWebSection />

      <section className="border-t border-[var(--line)] bg-white py-16">
        <div className="page-width grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <img
            src={images.team}
            alt="SPaCE Lab research team outdoors"
            className="aspect-[16/9] w-full rounded-[2px] object-cover"
          />
          <div>
            <p className="eyebrow text-[var(--accent)]">Part of a larger community</p>
            <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
              Explore the full MSU SPaCE Lab.
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--muted)]">
              Metanetworks is one project inside the Spatial and Community Ecology (SPaCE) Lab at
              Michigan State University. Visit our main lab homepage for publications, lab news, and
              opportunities to join.
            </p>
            <a
              href={siteConfig.mainLabUrl}
              target="_blank"
              rel="noreferrer"
              className="button-primary mt-6 inline-flex items-center gap-2.5 px-6 py-3.5"
            >
              Visit main SPaCE Lab page <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-tint)] py-16">
        <div className="page-width flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-[var(--accent)]">Science takes a web</p>
            <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
              Built together at Michigan State.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-[var(--muted)]">
            Every dataset entry, script, and visual story is the product of close mentorship across
            career stages—from first-year undergrads to senior ecologists.
          </p>
        </div>
      </section>
    </>
  );
}

const levels = {
  curious: {
    label: "Just curious",
    kicker: "The five-minute version",
    title: "Every wild neighborhood is a social network.",
    text: "Species are constantly bumping into each other—pollinating flowers, nesting in trees, warning neighbors about owls, or competing for food. Put enough of those links together and an interaction web appears.",
    bullets: [
      "Each species is a node in the ecological web",
      "Every interaction—mutualism, mobbing, parasitism—is a connecting line",
      "Comparing webs across places reveals how ecosystems stay resilient",
      "Open science helps everyone see how nature fits together",
    ],
  },
  student: {
    label: "Science student",
    kicker: "The methods version",
    title: "Interaction data reveals community structure.",
    text: "We synthesize documented ecological interactions across taxa and regions to construct metanetworks—testing how species traits, range overlap, and environmental gradients shape network topology.",
    bullets: [
      "Taxonomic standardization and interaction coding",
      "Network metrics: connectance, modularity, and centrality",
      "Spatial turnover of links across landscapes",
      "Reproducible R/Python workflows and public-safe summaries",
    ],
  },
  professional: {
    label: "Professional",
    kicker: "The technical version",
    title: "Scalable metanetworks, from protocol to publication.",
    text: "Explore standardized interaction taxonomies, curation protocols, uncertainty quantification for unobserved links, and peer-reviewed synthesis outputs from the MSU SPaCE Lab.",
    bullets: [
      "Standardized interaction classification schemas",
      "Versioned GitHub curation and QA pipelines",
      "Spatial-scale scaling from local webs to regional metanetworks",
      "Inference methods, sampling bias, and uncertainty reporting",
    ],
  },
};
type Level = keyof typeof levels;

function Science() {
  const requested = new URLSearchParams(useLocation().search).get("level") as Level;
  const [level, setLevel] = useState<Level>(
    requested && requested in levels ? requested : "curious",
  );
  useEffect(() => {
    if (requested && requested in levels) setLevel(requested);
  }, [requested]);
  const content = levels[level];
  return (
    <>
      <PageHero
        eyebrow="Explore the science"
        title={
          <>
            Same research. <em className="font-normal text-[var(--accent)]">Your depth.</em>
          </>
        }
        copy="Choose how far you want to go. We’ll change the language—not the facts."
      >
        <div className="mt-10 inline-flex flex-wrap gap-2 border border-[var(--line)] bg-white p-2">
          {(Object.keys(levels) as Level[]).map((key) => (
            <button
              key={key}
              onClick={() => setLevel(key)}
              className={`min-h-11 px-5 text-sm font-bold ${level === key ? "bg-[var(--ink)] text-white" : "hover:bg-[var(--surface-tint)]"}`}
            >
              {levels[key].label}
            </button>
          ))}
        </div>
      </PageHero>
      <section className="pb-20 md:pb-28">
        <div className="page-width grid overflow-hidden rounded-[2px] bg-[var(--ink)] text-white lg:grid-cols-[.85fr_1.15fr]">
          <div className="flex min-h-[430px] flex-col justify-between border-b border-white/15 p-8 md:p-12 lg:border-b-0 lg:border-r">
            <div>
              <p className="eyebrow text-[var(--mint)]">{content.kicker}</p>
              <h2 className="mt-5 font-display text-4xl leading-none font-semibold md:text-5xl">
                {content.title}
              </h2>
              <p className="mt-6 text-lg leading-8 text-white/75">{content.text}</p>
            </div>
            <p className="mt-10 font-hand text-xl text-[var(--mint)]">
              No gatekeeping. No jargon for jargon’s sake.
            </p>
          </div>
          <div className="p-8 md:p-12">
            <p className="font-mono text-xs font-bold text-white/50 uppercase">What you’ll learn</p>
            <div className="mt-8">
              {content.bullets.map((bullet, i) => (
                <div key={bullet} className="flex gap-5 border-t border-white/15 py-6">
                  <span className="font-mono text-xs text-[var(--mint)]">0{i + 1}</span>
                  <p className="font-display text-2xl">{bullet}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-[var(--line)] bg-white py-20">
        <div className="page-width grid gap-10 lg:grid-cols-2">
          <SectionTitle
            eyebrow="Keep exploring"
            title="Want to try building a web yourself?"
            copy="Head over to our interactive bench to connect species and explore our guide to mutualism, parasitism, commensalism, and mobbing."
          />
          <div className="flex items-center justify-between self-end border-y border-[var(--line)] py-7">
            <div>
              <p className="font-mono text-xs text-[var(--accent)] uppercase">Interactive guide</p>
              <p className="mt-2 font-display text-2xl font-semibold">
                Types of interactions &amp; Try it! bench
              </p>
            </div>
            <Link
              to="/what-we-do#try-it"
              className="grid size-12 place-items-center rounded-full bg-[var(--ink)] text-white hover:bg-[var(--accent)]"
              aria-label="Go to Try it! interactive bench"
            >
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <section className="page-width grid min-h-[65vh] place-items-center py-20 text-center">
      <div>
        <p className="font-display text-8xl font-semibold text-[var(--accent)]">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold">This trail went cold.</h1>
        <p className="mt-4 text-[var(--muted)]">The page you’re looking for has wandered off.</p>
        <Link to="/" className="button-primary mt-8 inline-flex items-center gap-2 px-6 py-3">
          Back to basecamp <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "what-we-do", Component: WhatWeDo },
      { path: "why-it-matters", Component: WhyItMatters },
      { path: "people", Component: People },
      { path: "science", Component: Science },
      { path: "*", Component: NotFound },
    ],
  },
]);
