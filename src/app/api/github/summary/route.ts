import { getGithubSummary } from "@/lib/github";

// Served fresh-ish: in-memory 24h cache inside getGithubSummary,
// so every visitor doesn't hit the GitHub rate limit (60/hr/IP).
// Page falls back to curated static data if this 502s.
export async function GET() {
  const summary = await getGithubSummary();
  if (!summary) {
    return Response.json({ error: "github-unavailable" }, { status: 502 });
  }
  return Response.json(summary);
}
