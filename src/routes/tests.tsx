import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, MessageCircle, Info } from "lucide-react";
import { categories } from "@/lib/catalog";
import { site } from "@/lib/site";
import { SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/tests")({
  head: () => ({
    meta: [
      { title: "Tests & Diagnostic Services in Rajkot — Prime Pathology Laboratory" },
      { name: "description", content: "Browse our full menu of pathology tests in Rajkot — blood tests, hormones, biopsy, cultures and more. Book online, on WhatsApp or with home collection." },
      { property: "og:title", content: "Tests & Diagnostic Services — Prime Pathology" },
      { property: "og:description", content: "Browse our full menu of pathology tests in Rajkot." },
      { property: "og:url", content: "/tests" },
    ],
    links: [{ rel: "canonical", href: "/tests" }],
  }),
  component: TestsPage,
});

function TestsPage() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState<string>("all");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return categories
      .filter((c) => active === "all" || c.slug === active)
      .map((c) => ({
        ...c,
        tests: c.tests.filter((t) =>
          !term || t.name.toLowerCase().includes(term) || t.description.toLowerCase().includes(term)
        ),
      }))
      .filter((c) => c.tests.length > 0);
  }, [q, active]);

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-14 md:py-20">
          <div className="max-w-2xl">
            <span className="chip">Tests & services</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-foreground md:text-5xl">
              Comprehensive diagnostic testing.
            </h1>
            <p className="mt-4 text-muted-foreground">
              Search our full menu of pathology tests. Every report is reviewed by
              a consultant pathologist before release.
            </p>
          </div>
          <div className="mt-8 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search a test — e.g. CBC, thyroid, vitamin D…"
                className="w-full rounded-full border border-input bg-background py-3.5 pl-11 pr-4 text-sm outline-none ring-primary/40 transition focus:ring-2"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border sticky top-16 z-30 bg-background/90 backdrop-blur">
        <div className="container-page py-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            <FilterChip label="All categories" active={active === "all"} onClick={() => setActive("all")} />
            {categories.map((c) => (
              <FilterChip key={c.slug} label={c.title} active={active === c.slug} onClick={() => setActive(c.slug)} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page space-y-14">
          {filtered.length === 0 && (
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="font-semibold text-foreground">No tests match your search.</p>
              <p className="mt-2 text-sm text-muted-foreground">Try another keyword or contact us — we probably do it.</p>
              <a href={site.whatsappHref} target="_blank" rel="noopener" className="btn-primary mt-6"><MessageCircle className="h-4 w-4" /> WhatsApp us</a>
            </div>
          )}
          {filtered.map((c) => (
            <div key={c.slug} id={c.slug}>
              <SectionHeader align="left" eyebrow={c.title} title={c.title} description={c.blurb} />
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {c.tests.map((t) => (
                  <div key={t.name} className="card-soft flex flex-col p-6">
                    <h3 className="font-display text-base font-semibold text-foreground">{t.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
                    {t.prep && (
                      <p className="mt-3 flex gap-2 rounded-lg bg-primary-soft/60 px-3 py-2 text-xs text-primary">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> <span><strong>Preparation:</strong> {t.prep}</span>
                      </p>
                    )}
                    <a
                      href={`${site.whatsappHref}%20I%20want%20to%20book%20${encodeURIComponent(t.name)}`}
                      target="_blank"
                      rel="noopener"
                      className="btn-outline mt-5 !py-2 text-sm"
                    >
                      Enquire / Book Test
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-foreground hover:bg-secondary"
      }`}
    >
      {label}
    </button>
  );
}
