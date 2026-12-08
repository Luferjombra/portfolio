import sample from "@/data/jobs-sample.json";

/**
 * Server-side proxy to the Farol API: the API key and URL stay on the server, every call
 * has a timeout, responses are cached for 5 minutes, and a recorded sample answers when the
 * API is asleep or down, so a recruiter never sees a broken demo.
 */
export async function GET(request: Request) {
  const limit = Math.min(Number(new URL(request.url).searchParams.get("limit")) || 5, 20);
  const base = process.env.FAROL_API_URL;
  if (base) {
    try {
      const resp = await fetch(`${base}/jobs?limit=${limit}`, {
        headers: process.env.FAROL_API_KEY ? { "X-API-Key": process.env.FAROL_API_KEY } : {},
        signal: AbortSignal.timeout(8000),
        next: { revalidate: 300 },
      });
      if (resp.ok) return Response.json({ jobs: await resp.json(), sample: false });
    } catch {
      // fall through to the sample
    }
  }
  return Response.json({ jobs: sample.slice(0, limit), sample: true });
}
