import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/lib/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [{ title: `Privacy Policy — ${site.name}` }],
  }),
  component: () => (
    <div className="container-page max-w-3xl py-16 space-y-6">
      <h1 className="font-display text-4xl font-extrabold">Privacy Policy</h1>
      <p className="text-muted-foreground">Effective date: December 2026</p>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">1. Information We Collect</h2>
        <p className="text-sm text-muted-foreground">
          When you book a home sample collection, submit an inquiry, or look up a report, {site.name} collects your name,
          phone number, email address (optional), home address for collection, and selected test details.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">2. How We Use Your Data</h2>
        <p className="text-sm text-muted-foreground">
          We use your information solely to schedule phlebotomy visits, process diagnostic requests, deliver reports,
          and respond to your inquiries. We do not sell or share patient data for third-party marketing.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">3. Contact</h2>
        <p className="text-sm text-muted-foreground">
          For data access or deletion requests, email {site.email} or call {site.phone}.
        </p>
      </section>
    </div>
  ),
});
