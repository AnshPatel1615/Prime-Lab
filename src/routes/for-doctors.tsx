import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Stethoscope, Handshake, FileText, Truck, Clock, Phone, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";

export const Route = createFileRoute("/for-doctors")({
  head: () => ({
    meta: [
      { title: "For Doctors — Diagnostic Partnership | Prime Pathology Rajkot" },
      { name: "description", content: "Partner with Prime Pathology Laboratory in Rajkot. Direct pathologist access, sample pickup, priority TAT and structured reporting for clinics and hospitals." },
      { property: "og:title", content: "For Doctors — Prime Pathology Laboratory" },
      { property: "og:description", content: "A dependable diagnostic partner for doctors and clinics in Rajkot." },
      { property: "og:url", content: "/for-doctors" },
    ],
    links: [{ rel: "canonical", href: "/for-doctors" }],
  }),
  component: ForDoctorsPage,
});

const doctorSchema = z.object({
  name: z.string().trim().min(2).max(80),
  clinic: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{7,15}$/, "Enter a valid mobile number"),
  email: z.string().trim().email("Enter a valid email").max(150),
  message: z.string().trim().max(500).optional().or(z.literal("")),
});

function ForDoctorsPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = doctorSchema.safeParse(data);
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
          <span className="chip"><Stethoscope className="h-3.5 w-3.5" /> For Doctors</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
            A dependable diagnostic partner for your practice.
          </h1>
          <p className="mt-4 text-muted-foreground">
            Prime Pathology Laboratory works alongside doctors, clinics and
            hospitals in Rajkot to deliver accurate results, direct pathologist
            access and consistent turnaround your patients can rely on.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#partner" className="btn-primary"><Handshake className="h-4 w-4" /> Partner with us</a>
            <a href={site.phoneHref} className="btn-outline"><Phone className="h-4 w-4" /> Talk to our team</a>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Stethoscope, title: "Direct pathologist access", desc: "Speak to a consultant pathologist about complex cases whenever needed." },
            { icon: FileText, title: "Structured reporting", desc: "Clear, standardised reports with reference ranges and clinical remarks." },
            { icon: Truck, title: "Clinic sample pickup", desc: "Scheduled pickup from your clinic — no logistics on your side." },
            { icon: Clock, title: "Priority TAT", desc: "Urgent samples flagged and processed on priority, with real-time updates." },
            { icon: Handshake, title: "Referral partnership", desc: "Simple, transparent partnership terms — no unnecessary paperwork." },
            { icon: CheckCircle2, title: "Quality-first workflow", desc: "Every report is reviewed and validated by a qualified pathologist." },
          ].map((f) => (
            <div key={f.title} className="card-soft p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><f.icon className="h-5.5 w-5.5" /></span>
              <h3 className="mt-4 font-display text-base font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="partner" className="section-y bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="chip">Partner with us</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">Let's talk about your practice.</h2>
            <p className="mt-4 text-muted-foreground">
              Tell us a little about your clinic and how we can support you.
              Our team will reach out within one working day.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-foreground">
              {[
                "Personalised onboarding for your clinic",
                "Custom test panels and reporting formats",
                "Dedicated coordinator for your team",
              ].map((x) => (
                <li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {x}</li>
              ))}
            </ul>
          </div>
          <div className="card-soft p-6 md:p-10">
            {ok ? (
              <div className="rounded-2xl border border-primary/30 bg-primary-soft p-6 text-primary">
                <p className="font-semibold">Thanks for reaching out.</p>
                <p className="mt-1 text-sm">A member of our team will contact you within one working day.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5 md:grid-cols-2">
                <F label="Doctor's name" name="name" required error={errors.name} />
                <F label="Clinic / hospital" name="clinic" error={errors.clinic} />
                <F label="Mobile number" name="phone" type="tel" required error={errors.phone} />
                <F label="Email" name="email" type="email" required error={errors.email} />
                <F label="Message" name="message" textarea full error={errors.message} />
                <div className="md:col-span-2">
                  <button className="btn-primary">Request partnership call</button>
                </div>
              </form>
            )}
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
      {textarea ? <textarea name={name} rows={3} className={cls} maxLength={500} /> : <input name={name} type={type} required={required} className={cls} />}
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  );
}
