import { useState } from "react";
import { List, Pause, Play, Users } from "lucide-react";
import { teamEdges, teamNodes, undergradRoster, type TeamRole } from "../data/people";

const roleColors: Record<TeamRole, { fill: string; ring: string; badge: string; label: string }> = {
  pi: {
    fill: "#18453b",
    ring: "#b7d7c7",
    badge: "bg-[var(--ink)] text-white",
    label: "PI (1)",
  },
  postdoc: {
    fill: "#2c785c",
    ring: "#dcebe2",
    badge: "bg-[var(--accent)] text-white",
    label: "Postdocs (3)",
  },
  grad: {
    fill: "#5b8e78",
    ring: "#e8dfb8",
    badge: "bg-[var(--moss)] text-[var(--ink)]",
    label: "Grad Students (2)",
  },
};

export function TeamWebSection() {
  const [selectedId, setSelectedId] = useState<string>("pi");
  const [paused, setPaused] = useState(false);
  const [showFullList, setShowFullList] = useState(false);

  const selected = teamNodes.find((n) => n.id === selectedId) ?? teamNodes[0];
  const activeEdges = teamEdges.filter((e) => e.from === selectedId || e.to === selectedId);
  const neighborIds = new Set(activeEdges.flatMap((e) => [e.from, e.to]));

  const scrollingRoster = [...undergradRoster, ...undergradRoster];

  return (
    <section className="page-width pb-20 md:pb-28">
      <div className="grid items-start gap-8 lg:grid-cols-[1.45fr_0.75fr]">
        {/* LEFT: Interactive Core Team Interaction Web (1 PI + 3 Postdocs + 2 Grad Students) */}
        <div className="rounded-sm border border-[var(--line)] bg-white p-5 shadow-[0_18px_50px_rgba(24,69,59,0.07)] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
            <div>
              <p className="eyebrow text-[var(--accent)]">Core project interaction web</p>
              <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                Click any researcher to trace their lab links.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {(["pi", "postdoc", "grad"] as TeamRole[]).map((role) => (
                <span
                  key={role}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium ${roleColors[role].badge}`}
                >
                  {roleColors[role].label}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive SVG Team Web */}
          <div className="mt-4 overflow-hidden rounded-[2px] bg-[var(--paper)] p-2">
            <svg
              viewBox="0 0 720 460"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Interactive team interaction web connecting 1 PI, 3 postdocs, and 2 graduate students"
            >
              <defs>
                <pattern id="team-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="#18453b" fillOpacity="0.1" />
                </pattern>
              </defs>
              <rect width="720" height="460" fill="url(#team-grid)" />

              {/* Collaboration edges */}
              {teamEdges.map((edge) => {
                const source = teamNodes.find((n) => n.id === edge.from)!;
                const target = teamNodes.find((n) => n.id === edge.to)!;
                const active = edge.from === selectedId || edge.to === selectedId;
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={source.x}
                    y1={source.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={active ? "#2c785c" : "#18453b"}
                    strokeWidth={active ? 2.6 : 1.25}
                    strokeDasharray={active ? undefined : "4 4"}
                    strokeOpacity={active ? 0.9 : 0.22}
                    className="transition-all duration-200"
                  />
                );
              })}

              {/* Researcher nodes */}
              {teamNodes.map((person) => {
                const isSelected = person.id === selectedId;
                const isNeighbor = neighborIds.has(person.id);
                const palette = roleColors[person.roleGroup];
                const radius = person.roleGroup === "pi" ? 36 : 29;
                const initials = person.name
                  .replace(/^Dr\.\s+/i, "")
                  .replace(/[\[\]]/g, "")
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <g
                    key={person.id}
                    transform={`translate(${person.x}, ${person.y})`}
                    onClick={() => setSelectedId(person.id)}
                    onMouseEnter={() => setSelectedId(person.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${person.name}, ${person.roleTitle}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(person.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        r={radius + 11}
                        fill={palette.ring}
                        fillOpacity="0.65"
                        className="transition-all duration-200"
                      />
                    )}
                    <circle
                      r={radius}
                      fill={isSelected || isNeighbor ? palette.fill : "#ffffff"}
                      stroke={palette.fill}
                      strokeWidth={isSelected ? 3 : 1.75}
                      className="transition-all duration-200"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={person.roleGroup === "pi" ? "14" : "12"}
                      fontFamily="DM Mono, monospace"
                      fontWeight="500"
                      fill={isSelected || isNeighbor ? "#ffffff" : "#18453b"}
                    >
                      {initials}
                    </text>
                    <rect
                      x="-74"
                      y={radius + 7}
                      width="148"
                      height="34"
                      rx="4"
                      fill="#ffffff"
                      fillOpacity="0.92"
                      stroke={isSelected ? "#2c785c" : "#cedcd4"}
                      strokeWidth={isSelected ? 1.4 : 0.9}
                    />
                    <text
                      y={radius + 20}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontFamily="DM Sans, sans-serif"
                      fontWeight="700"
                      fill="#18453b"
                    >
                      {person.name}
                    </text>
                    <text
                      y={radius + 34}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="DM Mono, monospace"
                      fill="#4b655d"
                    >
                      {person.roleGroup === "pi"
                        ? "PI"
                        : person.roleGroup === "postdoc"
                          ? "POSTDOC"
                          : "GRAD STUDENT"}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile-friendly quick switcher pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {teamNodes.map((person) => (
              <button
                key={person.id}
                type="button"
                onClick={() => setSelectedId(person.id)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  selectedId === person.id
                    ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                    : "border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--surface-tint)]"
                }`}
              >
                {person.name}
              </button>
            ))}
          </div>

          {/* Selected researcher profile card */}
          <div className="mt-5 grid gap-5 rounded-[2px] border border-[var(--line)] bg-[var(--surface-tint)] p-5 sm:grid-cols-[110px_1fr]">
            <img
              src={selected.image}
              alt={`${selected.name}, ${selected.roleTitle}`}
              className="aspect-square w-28 rounded-[2px] object-cover"
            />
            <div>
              <p className="eyebrow text-[var(--accent)]">{selected.roleTitle}</p>
              <h3 className="mt-1 font-display text-3xl font-semibold">{selected.name}</h3>
              <p className="mt-1 text-xs font-semibold text-[var(--ink)]">
                Focus: {selected.focus}
              </p>
              <p className="mt-2.5 text-sm leading-6 text-[var(--muted)]">{selected.bio}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeEdges.map((edge) => {
                  const otherId = edge.from === selectedId ? edge.to : edge.from;
                  const other = teamNodes.find((n) => n.id === otherId);
                  return (
                    <span
                      key={`${edge.from}-${edge.to}`}
                      className="rounded-sm border border-[var(--line)] bg-white px-2.5 py-1 text-[11px] text-[var(--ink)]"
                    >
                      <span className="font-semibold">{other?.name}:</span> {edge.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Undergraduate Researchers Credit Roll */}
        <aside className="flex flex-col overflow-hidden rounded-sm border border-[var(--ink)] bg-[var(--ink)] text-white shadow-[0_18px_50px_rgba(24,69,59,0.12)]">
          <div className="border-b border-white/15 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[var(--mint)]">
                <Users size={16} />
                <span className="eyebrow">Undergraduate Researchers</span>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-[var(--mint)]">
                {undergradRoster.length} contributors
              </span>
            </div>
            <h3 className="mt-2.5 font-display text-2xl font-semibold">The backbone of the web.</h3>
            <p className="mt-1.5 text-xs leading-5 text-white/65">
              Every tagged species and curated interaction record relies on our undergraduate team
              at Michigan State.
            </p>
            <div className="mt-4 flex gap-2">
              {!showFullList && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                >
                  {paused ? <Play size={12} /> : <Pause size={12} />}
                  {paused ? "Resume roll" : "Pause roll"}
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowFullList((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/85 hover:bg-white/10"
              >
                <List size={12} />
                {showFullList ? "Credit roll view" : "View full list"}
              </button>
            </div>
          </div>

          {showFullList ? (
            <div className="max-h-[520px] divide-y divide-white/10 overflow-y-auto px-5 py-2">
              {undergradRoster.map((student) => (
                <div key={student.name} className="flex items-baseline justify-between gap-3 py-3">
                  <div>
                    <p className="font-display text-lg font-semibold text-white">{student.name}</p>
                    <p className="text-xs text-[var(--mint)]/85">{student.contribution}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-white/45">
                    {student.term}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="relative h-[480px] overflow-hidden px-5"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {/* Soft top & bottom fade masks */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-[var(--ink)] to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[var(--ink)] to-transparent" />

              <div
                className={`credit-roll-track divide-y divide-white/10 ${paused ? "credit-roll-paused" : ""}`}
              >
                {scrollingRoster.map((student, idx) => (
                  <div
                    key={`${student.name}-${idx}`}
                    className="flex items-baseline justify-between gap-3 py-4"
                  >
                    <div>
                      <p className="font-display text-xl font-semibold text-white">
                        {student.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--mint)]/85">{student.contribution}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-white/45">
                      {student.term}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-white/15 bg-[var(--ink-deep)] px-5 py-3 text-[11px] text-white/50">
            Edit names in <span className="font-mono">src/app/data/people.ts</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
