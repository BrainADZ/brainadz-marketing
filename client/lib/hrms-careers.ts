export function careerService() {
  const base = process.env.HRMS_CAREER_API_URL?.trim().replace(/\/+$/, "");
  const key = process.env.HRMS_CAREER_INGEST_KEY_MARKETING?.trim();
  if (!base || !key) return null;

  return (resource: "jobs" | "applications", body?: FormData) =>
    fetch(`${base}/api/integrations/career/${resource}`, {
      method: body ? "POST" : "GET",
      headers: {
        "X-Requested-With": "hrms",
        "X-BrainADZ-Career-Site": "marketing",
        "X-BrainADZ-Career-Key": key,
      },
      body,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(body ? 25000 : 8000),
    });
}
