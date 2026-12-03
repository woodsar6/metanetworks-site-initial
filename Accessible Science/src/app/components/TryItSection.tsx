import { useState } from "react";
import { HelpCircle, Network, Plus, RotateCcw, Sparkles, Tag } from "lucide-react";

type MiniSpecies = {
  id: string;
  label: string;
  x: number;
  y: number;
};

type MiniLink = {
  from: string;
  to: string;
  kind: "Mutualism" | "Commensalism" | "Parasitism" | "Mobbing" | "Predation";
};

const MINI_SPECIES: MiniSpecies[] = [
  { id: "wildflower", label: "Wildflower", x: 110, y: 80 },
  { id: "monarch", label: "Monarch", x: 320, y: 65 },
  { id: "oak", label: "Oak Tree", x: 95, y: 215 },
  { id: "blackbird", label: "Blackbird", x: 265, y: 175 },
  { id: "owl", label: "Great Horned Owl", x: 430, y: 120 },
  { id: "cowbird", label: "Cowbird", x: 425, y: 235 },
];

const DEFAULT_LINKS: MiniLink[] = [
  { from: "monarch", to: "wildflower", kind: "Mutualism" },
  { from: "blackbird", to: "owl", kind: "Mobbing" },
];

const INTERACTION_OPTIONS: MiniLink["kind"][] = [
  "Mutualism",
  "Commensalism",
  "Parasitism",
  "Mobbing",
  "Predation",
];

export function TryItSection() {
  const [fromId, setFromId] = useState("blackbird");
  const [toId, setToId] = useState("oak");
  const [kind, setKind] = useState<MiniLink["kind"]>("Commensalism");
  const [links, setLinks] = useState<MiniLink[]>(DEFAULT_LINKS);

  function addLink() {
    if (fromId === toId) return;
    const exists = links.some(
      (l) =>
        ((l.from === fromId && l.to === toId) || (l.from === toId && l.to === fromId)) &&
        l.kind === kind,
    );
    if (!exists) {
      setLinks((prev) => [...prev, { from: fromId, to: toId, kind }]);
    }
  }

  return (
    <section
      id="try-it"
      className="scroll-mt-24 border-y border-[var(--line)] bg-white py-20 md:py-26"
    >
      <div className="page-width">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-tint)] px-3.5 py-1.5 text-[var(--accent)]">
            <Sparkles size={14} />
            <span className="eyebrow">Try it! · Interactive Lab Bench</span>
          </div>
          <h2 className="mt-4 font-display text-4xl leading-[1.04] font-semibold tracking-[-.04em] sm:text-5xl">
            Play with an interaction web.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            A hands-on space for curious visitors to connect species, decode network patterns, and
            try tagging like our lab team—with open slots reserved for upcoming quizzes and
            minigames.
          </p>
        </div>

        {/* Slot 01: Working starter mini-web builder */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-sm border border-[var(--line)] bg-[var(--paper)] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
              <div className="flex items-center gap-2">
                <Network size={18} className="text-[var(--accent)]" />
                <h3 className="font-display text-2xl font-semibold">
                  01 · Build a Mini Interaction Web
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLinks(DEFAULT_LINKS)}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-tint)]"
              >
                <RotateCcw size={13} /> Reset web
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              <label className="text-xs font-semibold text-[var(--muted)]">
                Species A
                <select
                  value={fromId}
                  onChange={(e) => setFromId(e.target.value)}
                  className="mt-1 w-full rounded-sm border border-[var(--line)] bg-white px-2.5 py-2 text-sm text-[var(--ink)]"
                >
                  {MINI_SPECIES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-[var(--muted)]">
                Interaction
                <select
                  value={kind}
                  onChange={(e) => setKind(e.target.value as MiniLink["kind"])}
                  className="mt-1 w-full rounded-sm border border-[var(--line)] bg-white px-2.5 py-2 text-sm text-[var(--ink)]"
                >
                  {INTERACTION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-[var(--muted)]">
                Species B
                <select
                  value={toId}
                  onChange={(e) => setToId(e.target.value)}
                  className="mt-1 w-full rounded-sm border border-[var(--line)] bg-white px-2.5 py-2 text-sm text-[var(--ink)]"
                >
                  {MINI_SPECIES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={addLink}
                  disabled={fromId === toId}
                  className="button-primary inline-flex w-full items-center justify-center gap-1.5 px-4 py-2.5 disabled:opacity-45"
                >
                  <Plus size={15} /> Connect
                </button>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-sm border border-[var(--line)] bg-white p-2">
              <svg
                viewBox="0 0 520 285"
                className="h-auto w-full"
                role="img"
                aria-label="User-built mini species interaction web"
              >
                {links.map((link, idx) => {
                  const a = MINI_SPECIES.find((s) => s.id === link.from)!;
                  const b = MINI_SPECIES.find((s) => s.id === link.to)!;
                  const mx = (a.x + b.x) / 2;
                  const my = (a.y + b.y) / 2 - 12;
                  return (
                    <g key={`${link.from}-${link.to}-${link.kind}-${idx}`}>
                      <path
                        d={`M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`}
                        fill="none"
                        stroke="#2c785c"
                        strokeWidth="2.2"
                        strokeDasharray={link.kind === "Commensalism" ? "5 4" : undefined}
                      />
                      <rect
                        x={mx - 38}
                        y={my - 9}
                        width="76"
                        height="18"
                        rx="9"
                        fill="#ebf3ee"
                        stroke="#cedcd4"
                      />
                      <text
                        x={mx}
                        y={my + 3}
                        textAnchor="middle"
                        fontSize="9"
                        fontFamily="DM Mono, monospace"
                        fill="#18453b"
                      >
                        {link.kind}
                      </text>
                    </g>
                  );
                })}
                {MINI_SPECIES.map((s) => {
                  const hasEdge = links.some((l) => l.from === s.id || l.to === s.id);
                  return (
                    <g key={s.id} transform={`translate(${s.x}, ${s.y})`}>
                      <circle
                        r="18"
                        fill={hasEdge ? "#18453b" : "#ffffff"}
                        stroke="#18453b"
                        strokeWidth="1.75"
                      />
                      <text
                        y="32"
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="600"
                        fill="#18453b"
                      >
                        {s.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="mt-3 text-xs text-[var(--muted)]">
              {links.length} interaction{links.length === 1 ? "" : "s"} in your web. Expand or swap
              this starter widget in{" "}
              <span className="font-mono">src/app/components/TryItSection.tsx</span>.
            </p>
          </div>

          {/* Slots 02 & 03: Clean reserved drop-in spaces for upcoming quizzes/minigames */}
          <div className="grid gap-5">
            <article className="flex flex-col justify-between rounded-sm border-2 border-dashed border-[var(--line)] bg-[var(--paper)]/70 p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[var(--accent)]">Open Module Slot 02</span>
                  <HelpCircle size={20} className="text-[var(--muted)]" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold">
                  “Guess What This Web Means” Quiz
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Reserved space for an interactive quiz where visitors inspect a real interaction
                  network and guess what ecosystem pattern or story it reveals.
                </p>
              </div>
              <div className="mt-6 rounded-[2px] border border-[var(--line)] bg-white px-4 py-3 font-mono text-[11px] text-[var(--muted)]">
                {/* TODO: Plug your quiz component here inside TryItSection.tsx */}
                Ready for custom quiz component → TryItSection.tsx (Slot 02)
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-sm border-2 border-dashed border-[var(--line)] bg-[var(--paper)]/70 p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[var(--accent)]">Open Module Slot 03</span>
                  <Tag size={20} className="text-[var(--muted)]" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold">
                  “Tag Your Own Species” Minigame
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Reserved space for a bite-sized minigame where visitors read a short field
                  observation and classify the interaction—just like our undergraduate researchers.
                </p>
              </div>
              <div className="mt-6 rounded-[2px] border border-[var(--line)] bg-white px-4 py-3 font-mono text-[11px] text-[var(--muted)]">
                {/* TODO: Plug your tagging minigame component here inside TryItSection.tsx */}
                Ready for custom minigame → TryItSection.tsx (Slot 03)
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
