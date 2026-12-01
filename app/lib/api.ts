// Backend base URL. Set NEXT_PUBLIC_BACKEND_URL at build time for non-local deployments.
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3006"
).replace(/\/+$/, "");

/** A retrieved document chunk, as returned by GET /answer and GET /search. */
export interface Source {
  text: string;
  score: number;
  filename: string;
}

/**
 * Extract a human-readable error from a failed backend response.
 * The backend always responds with JSON `{ error: string }` on failure.
 */
export async function readError(res: Response, fallback: string): Promise<string> {
  try {
    const data = await res.json();
    if (data && typeof data.error === "string" && data.error) return data.error;
  } catch {
    // non-JSON body (proxy error page, etc.)
  }
  return fallback;
}

export const NETWORK_ERROR = `Cannot reach the backend at ${API_BASE_URL}. Is it running?`;

/** One entry per file, keeping its best-scoring chunk, highest first. */
export function uniqueSources(sources: Source[]): Source[] {
  const best = new Map<string, Source>();
  for (const s of sources) {
    const key = s.filename || "document";
    const prev = best.get(key);
    if (!prev || (s.score ?? 0) > (prev.score ?? 0)) best.set(key, s);
  }
  return [...best.values()].sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}
