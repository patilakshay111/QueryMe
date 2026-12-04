// GitHub auto-sync for QueryMe — free, no token needed (public REST API).
// In-memory cache with 24h TTL. Safe to call from route handlers.
// On any failure returns null so callers fall back to curated static data.

export interface LiveRepo {
  name: string;
  desc: string;
  lang: string | null;
  url: string;
  stars: number;
  updated: string;
}

export interface GithubSummary {
  updatedAt: string;
  original: number; // non-fork repos excluding the profile README repo
  forks: number; // forked repos kept for study
  total: number; // all public repos
  stars: number; // total stars on original repos
  projects: LiveRepo[];
}

const USER = "patilakshay111";
const TTL_MS = 24 * 60 * 60 * 1000;
const PROFILE_REPO = "patilakshay111";

let cache: { data: GithubSummary; expires: number } | null = null;

interface GhRepo {
  name: string;
  fork: boolean;
  language: string | null;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  pushed_at: string;
}

export async function getGithubSummary(): Promise<GithubSummary | null> {
  if (cache && Date.now() < cache.expires) return cache.data;
  try {
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`,
      { headers: { "User-Agent": "QueryMe-portfolio", Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) return cache?.data ?? null;
    const repos = (await res.json()) as GhRepo[];
    if (!Array.isArray(repos)) return cache?.data ?? null;

    const originals = repos.filter(
      (r) => !r.fork && r.name !== PROFILE_REPO && r.name.toLowerCase() !== "queryme",
    );
    const forks = repos.filter((r) => r.fork);
    const projects: LiveRepo[] = originals
      .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
      .slice(0, 9)
      .map((r) => ({
        name: r.name,
        desc: r.description ?? "See README on GitHub for details.",
        lang: r.language,
        url: r.html_url,
        stars: r.stargazers_count,
        updated: r.pushed_at,
      }));

    const data: GithubSummary = {
      updatedAt: new Date().toISOString(),
      original: originals.length,
      forks: forks.length,
      total: repos.length,
      stars: originals.reduce((s, r) => s + r.stargazers_count, 0),
      projects,
    };
    cache = { data, expires: Date.now() + TTL_MS };
    return data;
  } catch {
    return cache?.data ?? null;
  }
}
