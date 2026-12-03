import { useEffect, useState } from "react";

export type WikiSpeciesMedia = {
  imageUrl: string | null;
  pageUrl: string | null;
  description: string | null;
  loading: boolean;
};

type CachedResult = {
  imageUrl: string | null;
  pageUrl: string | null;
  description: string | null;
};

const wikiCache = new Map<string, CachedResult>();

async function fetchWikiSummary(query: string): Promise<CachedResult | null> {
  const encoded = encodeURIComponent(query.trim().replace(/\s+/g, "_"));
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encoded}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) return null;
  const json = (await res.json()) as {
    thumbnail?: { source?: string };
    originalimage?: { source?: string };
    content_urls?: { desktop?: { page?: string } };
    description?: string;
  };
  const imageUrl = json.thumbnail?.source ?? json.originalimage?.source ?? null;
  return {
    imageUrl,
    pageUrl: json.content_urls?.desktop?.page ?? null,
    description: json.description ?? null,
  };
}

/**
 * Fetches a species organism image directly from Wikipedia's public REST API
 * (CORS-enabled, works directly on GitHub Pages without a backend).
 * Tries scientific name first for taxonomic precision, then falls back to common name.
 */
export function useWikipediaSpeciesImage(
  scientificName: string,
  commonName: string,
): WikiSpeciesMedia {
  const cacheKey = `${scientificName}|${commonName}`;
  const cached = wikiCache.get(cacheKey);

  const [state, setState] = useState<WikiSpeciesMedia>(() =>
    cached
      ? { ...cached, loading: false }
      : { imageUrl: null, pageUrl: null, description: null, loading: true },
  );

  useEffect(() => {
    let cancelled = false;
    const existing = wikiCache.get(cacheKey);
    if (existing) {
      setState({ ...existing, loading: false });
      return;
    }

    setState({ imageUrl: null, pageUrl: null, description: null, loading: true });

    async function lookup() {
      try {
        let result = await fetchWikiSummary(scientificName);
        if (!result || !result.imageUrl) {
          const fallback = await fetchWikiSummary(commonName);
          if (fallback && (fallback.imageUrl || !result)) {
            result = fallback;
          }
        }
        const finalResult: CachedResult = result ?? {
          imageUrl: null,
          pageUrl: null,
          description: null,
        };
        wikiCache.set(cacheKey, finalResult);
        if (!cancelled) {
          setState({ ...finalResult, loading: false });
        }
      } catch {
        const empty: CachedResult = { imageUrl: null, pageUrl: null, description: null };
        wikiCache.set(cacheKey, empty);
        if (!cancelled) {
          setState({ ...empty, loading: false });
        }
      }
    }

    lookup();
    return () => {
      cancelled = true;
    };
  }, [cacheKey, scientificName, commonName]);

  return state;
}
