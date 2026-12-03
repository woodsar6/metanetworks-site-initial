/**
 * Interaction Web dev notes
 */

import { useState } from "react";
import { Network } from "lucide-react";
import { siteConfig } from "../siteConfig";

type WebSpecies = {
  id: string;
  common: string;
  scientific: string;
  group: "Producer" | "Pollinator" | "Songbird" | "Raptor" | "Parasite";
  x: number;
  y: number;
  r: number;
};

type WebEdge = {
  from: string;
  to: string;
  kind: "Mutualism" | "Commensalism" | "Parasitism" | "Mobbing" | "Predation";
  sign: string;
  note: string;
};

const webSpecies: WebSpecies[] = [
  {
    id: "oak",
    common: "White Oak",
    scientific: "Quercus alba",
    group: "Producer",
    x: 112,
    y: 292,
    r: 25,
  },
  {
    id: "milkweed",
    common: "Common Milkweed",
    scientific: "Asclepias syriaca",
    group: "Producer",
    x: 140,
    y: 120,
    r: 23,
  },
  {
    id: "monarch",
    common: "Monarch Butterfly",
    scientific: "Danaus plexippus",
    group: "Pollinator",
    x: 310,
    y: 78,
    r: 22,
  },
  {
    id: "blackbird",
    common: "Red-winged Blackbird",
    scientific: "Agelaius phoeniceus",
    group: "Songbird",
    x: 312,
    y: 238,
    r: 26,
  },
  {
    id: "cowbird",
    common: "Brown-headed Cowbird",
    scientific: "Molothrus ater",
    group: "Parasite",
    x: 472,
    y: 318,
    r: 21,
  },
  {
    id: "owl",
    common: "Great Horned Owl",
    scientific: "Bubo virginianus",
    group: "Raptor",
    x: 478,
    y: 138,
    r: 24,
  },
];

const webEdges: WebEdge[] = [
  {
    from: "monarch",
    to: "milkweed",
    kind: "Mutualism",
    sign: "+ / +",
    note: "Monarchs pollinate native wildflowers while gathering nectar and host foliage.",
  },
  {
    from: "blackbird",
    to: "oak",
    kind: "Commensalism",
    sign: "+ / 0",
    note: "Songbirds perch and shelter in mature tree canopies without harming the host tree.",
  },
  {
    from: "blackbird",
    to: "owl",
    kind: "Mobbing",
    sign: "Defense",
    note: "Blackbirds band together to alarm-call and drive perched owls away from nesting zones.",
  },
  {
    from: "cowbird",
    to: "blackbird",
    kind: "Parasitism",
    sign: "+ / −",
    note: "Brood-parasitic cowbirds lay eggs inside neighboring songbird nests.",
  },
  {
    from: "owl",
    to: "blackbird",
    kind: "Predation",
    sign: "+ / −",
    note: "Nocturnal raptors exert top-down predation pressure across wetland and woodland edges.",
  },
  {
    from: "blackbird",
    to: "monarch",
    kind: "Predation",
    sign: "+ / −",
    note: "Insectivorous birds sample arthropods across meadows while learning chemical defenses.",
  },
];

const edgeStyles: Record<WebEdge["kind"], { stroke: string; dash?: string }> = {
  Mutualism: { stroke: "#2c785c" },
  Commensalism: { stroke: "#5c8c79", dash: "5 4" },
  Parasitism: { stroke: "#7a5f32", dash: "3 3" },
  Mobbing: { stroke: "#18453b", dash: "8 3" },
  Predation: { stroke: "#2e5246" },
};

/**
 * Subtle faded interaction web rendered behind the Hero section so the page
 * leads immediately with the "what" (species interaction networks).
 */
export function HeroWebBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 620"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14]"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="#18453b" strokeWidth="1.2">
        <line x1="90" y1="110" x2="290" y2="210" />
        <line x1="290" y1="210" x2="490" y2="95" />
        <line x1="290" y1="210" x2="220" y2="430" />
        <line x1="490" y1="95" x2="720" y2="230" />
        <line x1="720" y1="230" x2="960" y2="120" />
        <line x1="720" y1="230" x2="880" y2="440" />
        <line x1="960" y1="120" x2="1120" y2="290" />
        <line x1="880" y1="440" x2="1120" y2="290" />
        <line x1="220" y1="430" x2="540" y2="490" strokeDasharray="5 5" />
        <line x1="540" y1="490" x2="880" y2="440" strokeDasharray="5 5" />
        <line x1="490" y1="95" x2="540" y2="490" strokeDasharray="3 5" />
      </g>
      {[
        [90, 110, 7],
        [290, 210, 11],
        [490, 95, 8],
        [220, 430, 9],
        [720, 230, 12],
        [960, 120, 8],
        [880, 440, 10],
        [1120, 290, 7],
        [540, 490, 8],
      ].map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r + 8} fill="#b7d7c7" fillOpacity="0.35" />
          <circle cx={cx} cy={cy} r={r} fill="#18453b" fillOpacity="0.65" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Hero focal visual: displays either the user's custom interaction web image
 * (configured in `src/app/siteConfig.ts`) or an interactive botanical species web.
 */
export function HeroInteractionWeb() {
  const [activeId, setActiveId] = useState<string>("blackbird");

  if (siteConfig.heroWebImage) {
    return (
      <div className="overflow-hidden rounded-sm border border-[var(--line)] bg-white p-3.5 shadow-[0_22px_60px_rgba(24,69,59,0.12)]">
        <img
          src={siteConfig.heroWebImage}
          alt="Ecological species interaction web"
          className="aspect-[6/5] w-full rounded-[2px] object-cover"
        />
        <p className="px-2 pb-1 pt-3 font-hand text-lg text-[var(--muted)]">
          {siteConfig.heroWebCaption}
        </p>
      </div>
    );
  }

  const activeSpecies = webSpecies.find((s) => s.id === activeId) ?? webSpecies[3];
  const connectedEdges = webEdges.filter((e) => e.from === activeId || e.to === activeId);
  const connectedIds = new Set(connectedEdges.flatMap((e) => [e.from, e.to]));
  const primaryEdge = connectedEdges[0];

  return (
    <div className="relative overflow-hidden rounded-sm border border-[var(--line)] bg-white p-4 shadow-[0_22px_60px_rgba(24,69,59,0.11)] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
        <div className="flex items-center gap-2 text-[var(--ink)]">
          <Network size={16} className="text-[var(--accent)]" />
          <span className="eyebrow">Ecological Interaction Web</span>
        </div>
        <span className="font-mono text-[11px] text-[var(--muted)]">
          Hover or tap a species node
        </span>
      </div>

      <div className="relative mt-3 rounded-[2px] bg-[var(--paper)] p-2">
        <svg
          viewBox="0 0 580 390"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Interactive sample species interaction web showing mutualism, commensalism, mobbing, parasitism, and predation links"
        >
          <defs>
            <pattern id="web-dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#18453b" fillOpacity="0.11" />
            </pattern>
          </defs>
          <rect width="580" height="390" fill="url(#web-dots)" />

          {/* Edges */}
          {webEdges.map((edge) => {
            const source = webSpecies.find((s) => s.id === edge.from)!;
            const target = webSpecies.find((s) => s.id === edge.to)!;
            const isConnected = edge.from === activeId || edge.to === activeId;
            const style = edgeStyles[edge.kind];
            const midX = (source.x + target.x) / 2;
            const midY = (source.y + target.y) / 2 - 14;
            const pathD = `M ${source.x} ${source.y} Q ${midX} ${midY} ${target.x} ${target.y}`;

            return (
              <g key={`${edge.from}-${edge.to}-${edge.kind}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={style.stroke}
                  strokeWidth={isConnected ? 2.6 : 1.3}
                  strokeDasharray={style.dash}
                  strokeOpacity={isConnected ? 0.92 : 0.25}
                  className="transition-all duration-200"
                />
                {isConnected && (
                  <g transform={`translate(${midX}, ${midY + 6})`}>
                    <rect
                      x="-42"
                      y="-10"
                      width="84"
                      height="20"
                      rx="10"
                      fill="#ffffff"
                      stroke="#cedcd4"
                      strokeWidth="1"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="9.5"
                      fontFamily="DM Mono, monospace"
                      fill="#18453b"
                      fontWeight="500"
                    >
                      {edge.kind}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Species nodes */}
          {webSpecies.map((species) => {
            const isActive = species.id === activeId;
            const isNeighbor = connectedIds.has(species.id);
            return (
              <g
                key={species.id}
                transform={`translate(${species.x}, ${species.y})`}
                onMouseEnter={() => setActiveId(species.id)}
                onClick={() => setActiveId(species.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect interactions for ${species.common} (${species.scientific})`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(species.id);
                  }
                }}
              >
                {isActive && (
                  <circle
                    r={species.r + 10}
                    fill="#b7d7c7"
                    fillOpacity="0.48"
                    className="transition-all duration-200"
                  />
                )}
                <circle
                  r={species.r}
                  fill={isActive ? "#18453b" : isNeighbor ? "#2c785c" : "#ffffff"}
                  stroke="#18453b"
                  strokeWidth={isActive ? 2.5 : 1.5}
                  fillOpacity={isActive || isNeighbor ? 1 : 0.92}
                  className="transition-all duration-200"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="9"
                  fontFamily="DM Mono, monospace"
                  fill={isActive || isNeighbor ? "#ffffff" : "#18453b"}
                  fontWeight="500"
                >
                  {species.group.slice(0, 4).toUpperCase()}
                </text>
                <text
                  y={species.r + 16}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontFamily="DM Sans, sans-serif"
                  fontWeight={isActive ? "700" : "600"}
                  fill="#18453b"
                >
                  {species.common}
                </text>
                <text
                  y={species.r + 30}
                  textAnchor="middle"
                  fontSize="10"
                  fontStyle="italic"
                  fontFamily="Newsreader, serif"
                  fill="#4b655d"
                >
                  {species.scientific}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active node detail strip */}
      <div className="mt-3 flex flex-col gap-2 rounded-[2px] border border-[var(--line)] bg-[var(--surface-tint)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-[var(--ink)]">
            {activeSpecies.common}{" "}
            <span className="font-display font-normal italic text-[var(--muted)]">
              ({activeSpecies.scientific})
            </span>
          </p>
          <p className="mt-0.5 text-xs leading-5 text-[var(--muted)]">
            {primaryEdge ? primaryEdge.note : "Connected across multiple trophic levels."}
          </p>
        </div>
        <span className="shrink-0 self-start rounded-full border border-[var(--line)] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink)] sm:self-center">
          {connectedEdges.length} links shown
        </span>
      </div>

      <p className="mt-3 px-1 font-hand text-base text-[var(--muted)]">
        Every line is a documented species interaction — you can also drop your own web figure into{" "}
        <span className="font-mono text-[11px]">siteConfig.ts</span>.
      </p>
    </div>
  );
}
