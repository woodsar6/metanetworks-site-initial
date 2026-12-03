import { useEffect, useState } from "react";
import { siteConfig } from "../siteConfig";

/**
 * Privacy-safe species record.
 * Intentionally restricted to:
 *  - commonName
 *  - scientificName
 *  - dateAdded
 *  - interactionCount (data points logged for this taxon)
 */
export type SpeciesRecord = {
  commonName: string;
  scientificName: string;
  dateAdded: string;
  interactionCount: number;
};

export type LiveFieldData = {
  totalInteractions: number;
  lastUpdated: string;
  records: SpeciesRecord[];
  sourceLabel: string;
};

const FALLBACK_RECORDS: SpeciesRecord[] = [
  {
    commonName: "Red-winged Blackbird",
    scientificName: "Agelaius phoeniceus",
    dateAdded: "2025-05-28",
    interactionCount: 642,
  },
  {
    commonName: "Monarch Butterfly",
    scientificName: "Danaus plexippus",
    dateAdded: "2025-05-26",
    interactionCount: 1185,
  },
  {
    commonName: "Brown-headed Cowbird",
    scientificName: "Molothrus ater",
    dateAdded: "2025-05-24",
    interactionCount: 498,
  },
  {
    commonName: "Ruby-throated Hummingbird",
    scientificName: "Archilochus colubris",
    dateAdded: "2025-05-21",
    interactionCount: 874,
  },
  {
    commonName: "Eastern Gray Squirrel",
    scientificName: "Sciurus carolinensis",
    dateAdded: "2025-05-19",
    interactionCount: 531,
  },
  {
    commonName: "White-tailed Deer",
    scientificName: "Odocoileus virginianus",
    dateAdded: "2025-05-16",
    interactionCount: 412,
  },
];

const FALLBACK_DATA: LiveFieldData = {
  totalInteractions: 14820,
  lastUpdated: "2025-05-28",
  records: FALLBACK_RECORDS,
  sourceLabel: "public/data/interactions.csv",
};

/**
 * Lightweight RFC-4180-friendly CSV parser (handles quoted cells with commas).
 * Customize header names below if your repository CSV uses different columns.
 */
export function parseSpeciesCsv(csvText: string): SpeciesRecord[] {
  const lines = csvText
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];

  const splitRow = (row: string): string[] => {
    const cells: string[] = [];
    let current = "";
    let inQuotes = false;
    for (let i = 0; i < row.length; i++) {
      const char = row[i];
      if (char === '"') {
        if (inQuotes && row[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === "," && !inQuotes) {
        cells.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }
    cells.push(current.trim());
    return cells;
  };

  const headers = splitRow(lines[0]).map((h) => h.toLowerCase().replace(/\s+/g, "_"));
  const idxCommon = headers.findIndex((h) => h === "common_name" || h === "commonname");
  const idxSci = headers.findIndex(
    (h) => h === "scientific_name" || h === "scientificname" || h === "taxon",
  );
  const idxDate = headers.findIndex((h) => h === "date_added" || h === "dateadded" || h === "date");
  const idxCount = headers.findIndex(
    (h) =>
      h === "interaction_count" || h === "interactions" || h === "data_points" || h === "count",
  );

  if (idxCommon === -1 || idxSci === -1) return [];

  const records: SpeciesRecord[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = splitRow(lines[i]);
    const commonName = cols[idxCommon];
    const scientificName = cols[idxSci];
    if (!commonName || !scientificName) continue;
    const dateAdded = idxDate !== -1 && cols[idxDate] ? cols[idxDate] : "";
    const rawCount = idxCount !== -1 ? Number(cols[idxCount]) : 0;
    records.push({
      commonName,
      scientificName,
      dateAdded,
      interactionCount: Number.isFinite(rawCount) ? rawCount : 0,
    });
  }

  return records.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "Recently added";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function resolveDataUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${url.replace(/^\/+/, "")}`;
}

export function useLiveFieldData(): LiveFieldData {
  const [data, setData] = useState<LiveFieldData>(FALLBACK_DATA);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [csvRes, jsonRes] = await Promise.allSettled([
          fetch(resolveDataUrl(siteConfig.liveDataCsvUrl), { cache: "no-store" }),
          fetch(resolveDataUrl(siteConfig.summaryStatsJsonUrl), { cache: "no-store" }),
        ]);

        let records = FALLBACK_RECORDS;
        if (csvRes.status === "fulfilled" && csvRes.value.ok) {
          const text = await csvRes.value.text();
          const parsed = parseSpeciesCsv(text);
          if (parsed.length > 0) records = parsed;
        }

        const sumFromCsv = records.reduce((acc, r) => acc + r.interactionCount, 0);
        let totalInteractions = Math.max(sumFromCsv, FALLBACK_DATA.totalInteractions);
        let lastUpdated = records[0]?.dateAdded || FALLBACK_DATA.lastUpdated;

        if (jsonRes.status === "fulfilled" && jsonRes.value.ok) {
          const summary = (await jsonRes.value.json()) as {
            totalInteractions?: number;
            lastUpdated?: string;
          };
          if (typeof summary.totalInteractions === "number") {
            totalInteractions = Math.max(summary.totalInteractions, sumFromCsv);
          }
          if (summary.lastUpdated) {
            lastUpdated = summary.lastUpdated;
          }
        }

        if (!cancelled) {
          setData({
            totalInteractions,
            lastUpdated,
            records,
            sourceLabel: siteConfig.liveDataCsvUrl,
          });
        }
      } catch {
        if (!cancelled) setData(FALLBACK_DATA);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}
