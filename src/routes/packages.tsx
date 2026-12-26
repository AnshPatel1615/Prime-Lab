import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Sparkles, Stethoscope } from "lucide-react";
import { packages } from "@/lib/catalog";
import flyer from "@/assets/health-packages-flyer.jpg.asset.json";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Health Checkup Packages in Rajkot — Prime Pathology Laboratory" },
      { name: "description", content: "Preventive health checkup packages in Rajkot — Prime Health Basic, Premium and Executive. Transparent pricing and home sample collection." },
      { property: "og:title", content: "Health Checkup Packages — Prime Pathology" },
      { property: "og:description", content: "Preventive health checkup packages in Rajkot with transparent pricing." },
      { property: "og:url", content: "/packages" },
    ],
    links: [{ rel: "canonical", href: "/packages" }],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-14 md:py-20 text-center">
          <span className="chip"><Sparkles className="h-3.5 w-3.5" /> Preventive health</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-foreground md:text-5xl">
            Health checkup packages
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Bundled panels designed for real prevention — clear inclusions, no
            hidden extras and home sample collection at no extra effort.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <div key={p.slug} className={`card-soft flex flex-col p-8 ${p.featured ? "ring-2 ring-primary shadow-elevated" : ""}`}>
              {p.featured && <span className="chip mb-3 self-start">Most popular</span>}
              <h2 className="font-display text-2xl font-bold text-foreground">{p.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Ideal for:</span> {p.idealFor}
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-foreground">{p.price}</span>
                {p.mrp && <span className="text-sm text-muted-foreground line-through">MRP {p.mrp}</span>}
              </div>
              <p className="mt-1 text-[11px] uppercase tracking-widest text-primary font-semibold">All-inclusive price</p>

              {p.extras && p.extras.length > 0 && (
                <>
                  <div className="mt-6 h-px bg-border" />
                  <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Complimentary</p>
                  <ul className="mt-3 space-y-2.5 text-sm text-foreground">
                    {p.extras.map((t) => (
                      <li key={t} className="flex gap-2"><Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {t}</li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mt-6 h-px bg-border" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tests included</p>
              <ul className="mt-3 space-y-2.5 text-sm text-foreground">
                {p.tests.map((t) => (
                  <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {t}</li>
                ))}
              </ul>
              <Link to="/home-collection" className={`mt-8 ${p.featured ? "btn-primary" : "btn-outline"}`}>Book Now</Link>
            </div>
          ))}
        </div>

        <div className="container-page mt-16">
          <div className="card-soft overflow-hidden p-0">
            <img src={flyer.url} alt="Prime Health Packages — Basic, Premium and Exclusive with pricing and inclusions" className="w-full h-auto" loading="lazy" />
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">Note: A fasting sample is required for accurate health checkup results.</p>
        </div>
      </section>
    </div>
  );
}
