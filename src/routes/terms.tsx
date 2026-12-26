import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [{ title: `Terms of Service — ${site.name}` }],
  }),
  component: () => (
    <div className="container-page max-w-3xl py-16 space-y-6">
      <h1 className="font-display text-4xl font-extrabold">Terms of Service</h1>
      <p className="text-muted-foreground">Effective date: December 2026</p>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">1. Diagnostic Services</h2>
        <p className="text-sm text-muted-foreground">
          All pathology tests and home sample collections requested through {site.name} are subject to confirmation
          by our Rajkot laboratory team based on slot availability and serviceability.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">2. Medical Advice Disclaimer</h2>
        <p className="text-sm text-muted-foreground">
          Website information is for scheduling and general reference only and does not replace consultation with a
          qualified physician.
        </p>
      </section>
    </div>
  ),
});
