const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") || "http://localhost:4000";

export async function postJson<T>(path: string, payload: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data as T;
}

export async function lookupReport(bookingId: string, phone: string) {
  const params = new URLSearchParams({ bookingId, phone });
  const res = await fetch(`${API_BASE}/api/reports/lookup?${params.toString()}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Lookup failed (${res.status})`);
  return data as {
    ok: boolean;
    bookingId: string;
    name: string;
    date: string;
    time: string;
    tests: string;
    status: string;
    reportStatus: string;
    reportUrl: string | null;
  };
}
