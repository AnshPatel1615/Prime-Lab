import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Phone, MessageCircle, Mail, MapPin, Clock, CheckCircle2, Instagram } from "lucide-react";
import { site } from "@/lib/site";
import labBuilding from "@/assets/lab-building.jpg.asset.json";
import labSignboard from "@/assets/lab-signboard.jpg.asset.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Prime Pathology Laboratory in Rajkot" },
      { name: "description", content: "Get in touch with Prime Pathology Laboratory in Rajkot — call, WhatsApp, email or visit us. Book tests and request home sample collection." },
      { property: "og:title", content: "Contact Prime Pathology Laboratory" },
      { property: "og:description", content: "Address, phone, WhatsApp and working hours." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{7,15}$/, "Enter a valid mobile number"),
  email: z.string().trim().email().max(150).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please write your message").max(600),
});

function ContactPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setOk(true);
    e.currentTarget.reset();
  }

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-14 md:py-20 max-w-3xl">
          <span className="chip">Contact</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-foreground md:text-5xl">Get in touch</h1>
          <p className="mt-4 text-muted-foreground">
            We're happy to help with test bookings, home collection or any query
            about our services in Rajkot.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5">
            <div className="card-soft p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><MapPin className="h-5.5 w-5.5" /></span>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{site.mainBranch.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="font-bold text-foreground">6th Floor, Shivam Doctor House</span>, Opp. Sanidhya 253 Apt., Speedwell Party Plot Road, Mota Mauva, Rajkot, Gujarat
              </p>
              <a href={site.mapsLink} target="_blank" rel="noopener" className="btn-outline mt-4 !py-2 text-sm">Get Directions</a>
            </div>
            <div className="card-soft p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><MapPin className="h-5.5 w-5.5" /></span>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{site.collectionCenter.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="font-bold text-foreground">Shop No. 32</span>, 1st Floor, Suvarnabhumi Complex, Opp. Speedwell Party Plot, Mota Mauva, Rajkot, Gujarat
              </p>
              <a href={site.mapsLinkCollection} target="_blank" rel="noopener" className="btn-outline mt-4 !py-2 text-sm">Get Directions</a>
            </div>

            <div className="card-soft p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><Phone className="h-5.5 w-5.5" /></span>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">Call, WhatsApp or write</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li><a href={site.phoneHref} className="flex items-center gap-2 text-foreground hover:text-primary"><Phone className="h-4 w-4 text-primary" /> {site.phoneDisplay}</a></li>
                <li><a href={site.whatsappHref} target="_blank" rel="noopener" className="flex items-center gap-2 text-foreground hover:text-primary"><MessageCircle className="h-4 w-4 text-primary" /> WhatsApp {site.whatsapp}</a></li>
                <li><a href={`mailto:${site.email}`} className="flex items-center gap-2 text-foreground hover:text-primary"><Mail className="h-4 w-4 text-primary" /> {site.email}</a></li>
                <li><a href={site.instagramUrl} target="_blank" rel="noopener" className="flex items-center gap-2 text-foreground hover:text-primary"><Instagram className="h-4 w-4 text-primary" /> @{site.instagram}</a></li>
              </ul>
            </div>
            <div className="card-soft p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><Clock className="h-5.5 w-5.5" /></span>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">Working hours</h3>
              <p className="mt-2 text-sm text-muted-foreground">{site.hours}</p>
            </div>
          </div>

          <div className="card-soft p-6 md:p-10">
            <h2 className="font-display text-2xl font-bold text-foreground">Send us a message</h2>
            <p className="mt-2 text-sm text-muted-foreground">We usually respond within a few working hours.</p>
            {ok ? (
              <div className="mt-8 rounded-2xl border border-primary/30 bg-primary-soft p-6 text-primary">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6" />
                  <div>
                    <p className="font-semibold">Message received.</p>
                    <p className="mt-1 text-sm">Our team will get back to you shortly.</p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5 md:grid-cols-2">
                <F label="Your name" name="name" required error={errors.name} />
                <F label="Mobile number" name="phone" type="tel" required error={errors.phone} />
                <F label="Email (optional)" name="email" type="email" full error={errors.email} />
                <F label="Message" name="message" textarea full required error={errors.message} />
                <div className="md:col-span-2">
                  <button className="btn-primary">Send message</button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-page">
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <iframe title="Prime Pathology Laboratory map" src={site.mapsEmbed} className="h-[420px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      {/* HOW TO FIND US — street view */}
      <section className="section-y border-t border-border bg-surface">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="chip"><MapPin className="h-3.5 w-3.5" /> How to find us</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">Look for the Shivam Doctor House building</h2>
            <p className="mt-3 text-muted-foreground">
              Prime Pathology Laboratory is on the <strong>6th floor of Shivam Doctor House</strong>, above Speedwell Imaging, opposite Speedwell Party Plot on Mota Mauva Road, Rajkot. The building signage and floor directory make it easy to spot from the road.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <figure className="overflow-hidden rounded-3xl border border-border bg-white shadow-card">
              <img src={labBuilding.url} alt="Exterior of Shivam Doctor House building in Rajkot showing the Prime Laboratory signboard on the 6th floor above Speedwell Imaging" className="h-72 w-full object-cover md:h-96" loading="lazy" />
              <figcaption className="px-5 py-4 text-sm text-muted-foreground">Front of the building — Prime Laboratory signboard is visible on the 6th floor, above Speedwell Imaging.</figcaption>
            </figure>
            <figure className="overflow-hidden rounded-3xl border border-border bg-white shadow-card">
              <img src={labSignboard.url} alt="Shivam Doctor House floor directory showing Prime Laboratory — Dr Jemi Saparia M.D. Pathology on the 6th floor" className="h-72 w-full object-cover md:h-96" loading="lazy" />
              <figcaption className="px-5 py-4 text-sm text-muted-foreground">Floor directory at the entrance — Prime Laboratory (Dr Jemi Saparia, M.D. Pathology) on Floor 6.</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}

function F({ label, name, type = "text", required, error, full, textarea }: {
  label: string; name: string; type?: string; required?: boolean; error?: string; full?: boolean; textarea?: boolean;
}) {
  const cls = "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/25";
  return (
    <label className={`flex flex-col gap-1.5 ${full ? "md:col-span-2" : ""}`}>
      <span className="text-sm font-medium text-foreground">{label}{required && <span className="text-primary"> *</span>}</span>
      {textarea ? <textarea name={name} rows={4} className={cls} maxLength={600} /> : <input name={name} type={type} required={required} className={cls} />}
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  );
}
