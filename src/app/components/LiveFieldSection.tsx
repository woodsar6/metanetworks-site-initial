import { useState } from "react";
import { Calendar, Database, ExternalLink, Leaf, Radio } from "lucide-react";
import { formatDisplayDate, type LiveFieldData } from "../lib/liveData";
import { useWikipediaSpeciesImage } from "../lib/wikipedia";

export function LiveFieldSection({ data }: { data: LiveFieldData }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const records = data.records;
  const selected = records[selectedIndex] ?? records[0];

  const wiki = useWikipediaSpeciesImage(selected?.scientificName ?? "", selected?.commonName ?? "");

  return (
    <section
      id="live-from-the-field"
      className="scroll-mt-24 bg-[var(--ink)] py-16 text-white md:py-22"
    >
      <div className="page-width">
        {/* Header & overall total */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[var(--mint)]">
              <Radio size={17} />
              <p className="eyebrow">Live from the field &amp; dataset</p>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">
              The interaction web keeps growing.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
              Pulled straight from our repository CSV—showing public-safe species records (common
              name, scientific name, date added, and interaction count) paired live with Wikipedia
              species imagery.
            </p>
          </div>
          <div className="shrink-0 rounded-sm border border-white/15 bg-white/5 px-6 py-4">
            <div className="flex items-center gap-2 text-[var(--mint)]">
              <Database size={15} />
              <span className="eyebrow">Total data points</span>
            </div>
            <p className="mt-1 font-display text-4xl font-semibold tracking-[-.04em] sm:text-5xl">
              {data.totalInteractions.toLocaleString()}
            </p>
            <p className="mt-1 font-mono text-[11px] text-white/55">
              Updated {formatDisplayDate(data.lastUpdated)}
            </p>
          </div>
        </div>

        {/* Featured organism card (with live Wikipedia photo) + Species feed */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Featured species with Wikipedia image lookup? */}
          {selected && (
            <article className="flex flex-col overflow-hidden rounded-sm border border-white/15 bg-[var(--ink-deep)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c2620]">
                {wiki.loading ? (
                  <div className="grid h-full w-full place-items-center text-center text-white/55">
                    <div>
                      <Leaf className="mx-auto mb-2 animate-pulse text-[var(--mint)]" size={26} />
                      <p className="font-mono text-xs">Looking up Wikipedia specimen photo…</p>
                    </div>
                  </div>
                ) : wiki.imageUrl ? (
                  <img
                    src={wiki.imageUrl}
                    alt={`${selected.commonName} (${selected.scientificName})`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#18453b] to-[#0f2c25] p-6 text-center">
                    <div>
                      <Leaf className="mx-auto mb-3 text-[var(--mint)]" size={32} />
                      <p className="font-display text-xl italic text-white/85">
                        {selected.scientificName}
                      </p>
                      <p className="mt-1 text-xs text-white/55">
                        No Wikipedia thumbnail available yet
                      </p>
                    </div>
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-[rgba(17,51,44,0.85)] px-3 py-1 font-mono text-[11px] text-[var(--mint)] backdrop-blur-sm">
                  {selectedIndex === 0 ? "Latest tagged species" : "Selected species"}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-display text-3xl font-semibold text-white">
                    {selected.commonName}
                  </p>
                  <p className="mt-1 font-display text-lg italic text-[var(--mint)]">
                    {selected.scientificName}
                  </p>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/12 pt-5">
                  <div>
                    <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                      <Calendar size={12} /> Date added
                    </dt>
                    <dd className="mt-1.5 text-base font-semibold text-white">
                      {formatDisplayDate(selected.dateAdded)}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                      <Database size={12} /> Interactions logged
                    </dt>
                    <dd className="mt-1.5 text-base font-semibold text-white">
                      {selected.interactionCount.toLocaleString()}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/50">
                  <span>Auto-paired via Wikipedia REST API</span>
                  {wiki.pageUrl && (
                    <a
                      href={wiki.pageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--mint)] hover:text-white"
                    >
                      Wikipedia <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* Privacy-safe live species list */}
          <div className="flex flex-col justify-between">
            <div className="overflow-hidden rounded-sm border border-white/15 bg-white/[0.03]">
              <div className="grid grid-cols-[1.3fr_0.85fr_0.65fr] gap-3 border-b border-white/15 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                <span>Species (Common &amp; Scientific)</span>
                <span>Date added</span>
                <span className="text-right">Data points</span>
              </div>
              <div className="divide-y divide-white/10">
                {records.map((rec, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={`${rec.scientificName}-${rec.dateAdded}`}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`grid w-full grid-cols-[1.3fr_0.85fr_0.65fr] items-center gap-3 px-5 py-4 text-left transition-colors ${
                        active ? "bg-white/12" : "hover:bg-white/[0.06]"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-white sm:text-base">
                          {rec.commonName}
                        </p>
                        <p className="font-display text-sm italic text-[var(--mint)]/90">
                          {rec.scientificName}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-white/75">
                        {formatDisplayDate(rec.dateAdded)}
                      </span>
                      <span className="text-right font-mono text-sm font-semibold text-white">
                        {rec.interactionCount.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-white/50">
              Click any species row to fetch its organism image from Wikipedia.
              connect GitHub repository CSV when ready/allowed via{" "}
              <span className="font-mono">src/app/siteConfig.ts</span> (columns:{" "}
              <span className="font-mono">
                common_name, scientific_name, date_added, interaction_count
              </span>
              ).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
