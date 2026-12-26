import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { FileText, Search, AlertCircle } from "lucide-react";
import { lookupReport } from "@/lib/api";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Check Lab Report Status — Prime Pathology Laboratory" },
      { name: "description", content: "Track your home sample collection booking and digital pathology report status online." },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  const [bookingId, setBookingId] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Awaited<ReturnType<typeof lookupReport>> | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const data = await lookupReport(bookingId, phone);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not look up report.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page max-w-2xl py-16">
      <span className="chip"><FileText className="h-3.5 w-3.5" /> Patient reports</span>
      <h1 className="mt-4 font-display text-4xl font-extrabold text-foreground">Track your report</h1>
      <p className="mt-3 text-muted-foreground">Enter your Booking ID (e.g. PPL-A1B2C3) and registered mobile number.</p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
        <div>
          <label className="block text-sm font-medium">Booking ID</label>
          <input
            value={bookingId}
            onChange={(e) => setBookingId(e.target.value)}
            required
            placeholder="PPL-XXXXXX"
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Registered Mobile Number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            placeholder="9516405164"
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
        >
          <Search className="h-4 w-4" />
          {loading ? "Checking..." : "Check Status"}
        </button>
      </form>

      {error && (
        <div className="mt-6 flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="mt-6 rounded-xl border border-border bg-card p-6 space-y-2">
          <div className="text-xs font-semibold uppercase text-muted-foreground">Booking {result.bookingId}</div>
          <h2 className="text-xl font-bold">{result.name}</h2>
          <p className="text-sm text-muted-foreground">Slot: {result.date} at {result.time}</p>
          {result.tests && <p className="text-sm">Tests: {result.tests}</p>}
          <p className="text-sm">Booking status: <strong className="capitalize">{result.status}</strong></p>
          <p className="text-sm">Report status: <strong>{result.reportStatus}</strong></p>
          {result.reportUrl && (
            <a
              href={result.reportUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              Download Report PDF
            </a>
          )}
        </div>
      )}
    </div>
  );
}
