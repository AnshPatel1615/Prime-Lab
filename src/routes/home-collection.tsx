import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2, Home, ShieldCheck, Clock, Truck } from "lucide-react";
import { site } from "@/lib/site";
import homeCollectionImg from "@/assets/home-collection.jpg";

export const Route = createFileRoute("/home-collection")({
  head: () => ({
    meta: [
      { title: "Home Sample Collection in Rajkot — Prime Pathology Laboratory" },
      { name: "description", content: "Book free home blood sample collection across Rajkot. Trained phlebotomists, safe collection and digital reports. Request a slot online." },
      { property: "og:title", content: "Home Sample Collection — Prime Pathology" },
      { property: "og:description", content: "Free home blood sample collection across Rajkot." },
      { property: "og:url", content: "/home-collection" },
    ],
    links: [{ rel: "canonical", href: "/home-collection" }],
  }),
  component: HomeCollectionPage,
});

const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{7,15}$/, "Enter a valid mobile number"),
  address: z.string().trim().min(6, "Please enter your address").max(300),
  date: z.string().min(1, "Preferred date is required"),
  time: z.string().min(1, "Preferred time is required"),
  tests: z.string().trim().max(300).optional().or(z.literal("")),
  message: z.string().trim().max(500).optional().or(z.literal("")),
});

function HomeCollectionPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    const result = bookingSchema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <span className="chip"><Home className="h-3.5 w-3.5" /> Home collection</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
              Quality diagnostic testing, from the comfort of your home.
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Our trained phlebotomy team visits your home at a time convenient
              for you. Samples are collected safely and hygienically, and your
              reports are delivered digitally over WhatsApp or email.
            </p>
            <a href="#book" className="btn-primary mt-8">Request Home Collection</a>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-elevated">
            <img src={homeCollectionImg} alt="Phlebotomist collecting a blood sample at a patient's home" width={1408} height={1008} className="h-full w-full object-cover aspect-[4/3]" />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Truck, title: "1. Book your test", desc: "Fill the form, call us, or message on WhatsApp." },
              { icon: Home, title: "2. Home visit", desc: "A trained phlebotomist arrives at your preferred slot." },
              { icon: ShieldCheck, title: "3. Safe collection", desc: "Sealed vacutainers, single-use consumables and sanitised technique." },
              { icon: Clock, title: "4. Digital reports", desc: "Reports on WhatsApp or email as soon as ready." },
            ].map((s) => (
              <div key={s.title} className="card-soft p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><s.icon className="h-5.5 w-5.5" /></span>
                <h3 className="mt-4 font-display text-base font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="section-y bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="card-soft p-6 md:p-10">
            <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">Request home sample collection</h2>
            <p className="mt-2 text-sm text-muted-foreground">Fill in the details below and our team will confirm your slot shortly.</p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-primary/30 bg-primary-soft p-6 text-primary">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-semibold">Thanks — your request has been received.</p>
                    <p className="mt-1 text-sm">Our team will call you within 30 minutes to confirm your collection slot.</p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5 md:grid-cols-2">
                <Field label="Patient name" name="name" placeholder="Full name" error={errors.name} required />
                <Field label="Mobile number" name="phone" type="tel" placeholder="+91 98765 43210" error={errors.phone} required />
                <Field label="Address" name="address" placeholder="Flat / building / area, Rajkot" error={errors.address} required full />
                <Field label="Preferred date" name="date" type="date" error={errors.date} required />
                <Field label="Preferred time" name="time" type="time" error={errors.time} required />
                <Field label="Tests required" name="tests" placeholder="e.g. CBC, HbA1c, Thyroid" error={errors.tests} full />
                <Field label="Additional message" name="message" placeholder="Anything we should know?" error={errors.message} full textarea />
                <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-muted-foreground">By submitting, you agree to be contacted about your booking.</p>
                  <button type="submit" className="btn-primary">Request Home Collection</button>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-5">
            <div className="card-soft p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">Prefer to talk?</h3>
              <p className="mt-2 text-sm text-muted-foreground">Our care team is available every day.</p>
              <div className="mt-4 flex flex-col gap-2">
                <a href={site.phoneHref} className="btn-outline">Call {site.phone}</a>
                <a href={site.whatsappHref} target="_blank" rel="noopener" className="btn-outline">WhatsApp us</a>
              </div>
            </div>
            <div className="card-soft p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">Serving all of Rajkot</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Home collection available across Rajkot — 150 Feet Ring Road,
                University Road, Kalawad Road, Kotecha Chowk, Nana Mava,
                Raiya Road and surrounding areas.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Field({
  label, name, type = "text", placeholder, error, required, full, textarea,
}: {
  label: string; name: string; type?: string; placeholder?: string; error?: string;
  required?: boolean; full?: boolean; textarea?: boolean;
}) {
  const commonCls = "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/25";
  return (
    <label className={`flex flex-col gap-1.5 ${full ? "md:col-span-2" : ""}`}>
      <span className="text-sm font-medium text-foreground">{label}{required && <span className="text-primary"> *</span>}</span>
      {textarea ? (
        <textarea name={name} placeholder={placeholder} rows={3} className={commonCls} maxLength={500} />
      ) : (
        <input name={name} type={type} placeholder={placeholder} className={commonCls} required={required} />
      )}
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  );
}
