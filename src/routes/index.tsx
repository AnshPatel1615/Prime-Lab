import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone, MessageCircle, Home, ShieldCheck, Clock, Award, MapPin,
  FlaskConical, HeartPulse, Microscope, Beaker, Stethoscope, TestTube,
  Droplets, Activity, ArrowRight, CheckCircle2, Quote, Star,
} from "lucide-react";
import heroImg from "@/assets/hero-lab.jpg";
import homeCollectionImg from "@/assets/home-collection.jpg";
import { site } from "@/lib/site";
import { packages } from "@/lib/catalog";
import { SectionHeader, Card } from "@/components/ui-bits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prime Pathology Laboratory Rajkot — Blood Tests & Home Collection" },
      { name: "description", content: "Trusted pathology lab in Rajkot for blood tests, health checkups and free home sample collection. Accurate reports, expert team. The results you can trust." },
      { property: "og:title", content: "Prime Pathology Laboratory — Rajkot" },
      { property: "og:description", content: "Accurate diagnostic testing with home sample collection in Rajkot." },
      { property: "og:url", content: "/" },
      { name: "twitter:title", content: "Prime Pathology Laboratory — Rajkot" },
      { name: "twitter:description", content: "Accurate diagnostic testing with home sample collection in Rajkot." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home_,
});

const trustBadges = [
  { icon: ShieldCheck, label: "NABL-grade\nprotocols" },
  { icon: Award, label: "Expert pathologists" },
  { icon: Clock, label: "Reports on time" },
  { icon: HeartPulse, label: "Emergency\nservice 24×7" },
];

const popularServices = [
  { icon: Droplets, name: "Complete Blood Count (CBC)", desc: "Complete haematology panel — RBC, WBC, platelets & haemoglobin." },
  { icon: Activity, name: "Diabetes Screening", desc: "FBS, PPBS, HbA1c and insulin studies for diabetes monitoring." },
  { icon: HeartPulse, name: "Lipid & Cardiac Profile", desc: "Cholesterol, triglycerides and cardiac risk markers." },
  { icon: Beaker, name: "Thyroid Profile", desc: "T3, T4 and TSH for complete thyroid function assessment." },
  { icon: TestTube, name: "Vitamin D & B12", desc: "Detect common vitamin deficiencies with accurate assays." },
  { icon: Microscope, name: "Histopathology & Cytology", desc: "Biopsy, FNAC and Pap smear studies by qualified specialists." },
];

const whyChoose = [
  { title: "Modern laboratory technology", desc: "Automated analysers and validated methods deliver consistent, precise results." },
  { title: "Qualified pathologists", desc: "Every report is reviewed by an experienced consultant pathologist before release." },
  { title: "Convenient home collection", desc: "Trained phlebotomists collect samples at your home, safely and hygienically." },
  { title: "Timely digital reports", desc: "Reports are shared over WhatsApp or email as soon as they are ready." },
  { title: "Transparent pricing", desc: "Straightforward pricing with clearly listed inclusions — no hidden charges." },
  { title: "Patient-first service", desc: "Friendly, unhurried and respectful care for every patient, every time." },
];

const testimonials = [
  { name: "Nirali P.", city: "Rajkot", quote: "The phlebotomist reached my home on time and was very gentle with my mother. Reports came the same evening on WhatsApp." },
  { name: "Dr. Kaushik R.", city: "Consulting Physician", quote: "Consistent results and quick turnaround. Prime Pathology has become our go-to lab for follow-up investigations." },
  { name: "Meera S.", city: "Rajkot", quote: "Clean facility, courteous staff and clear explanation of what each test means. Highly recommend." },
];

function Home_() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-primary-soft blur-3xl opacity-70" />
          <div className="absolute top-32 -right-32 h-96 w-96 rounded-full bg-primary-soft blur-3xl opacity-50" />
        </div>
        <div className="container-page grid gap-12 pt-12 pb-16 md:pt-20 md:pb-24 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="chip"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> Trusted diagnostic lab in Rajkot</span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
              The results
              <br />
              <span className="text-primary">you can trust.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Reliable pathology and diagnostic services with convenient home sample
              collection in Rajkot. Accurate reports, expert pathologists and care
              you can count on.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/tests" className="btn-primary">Book a Test <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/home-collection" className="btn-outline"><Home className="h-4 w-4" /> Request Home Collection</Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="btn-ghost text-sm"><Phone className="h-4 w-4 text-primary" /> {site.phone}</a>
              <a href={site.whatsappHref} target="_blank" rel="noopener" className="btn-ghost text-sm"><MessageCircle className="h-4 w-4 text-primary" /> WhatsApp us</a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {trustBadges.map((t) => (
                <div key={t.label} className="card-soft flex items-center gap-3 !p-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                    <t.icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-xs font-semibold leading-tight text-foreground whitespace-pre-line">{t.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-border shadow-elevated">
              <img
                src={heroImg}
                alt="Pathologist analysing blood samples at Prime Pathology Laboratory"
                width={1600}
                height={1200}
                className="h-full w-full object-cover aspect-[5/4]"
              />
            </div>
            <div className="card-soft absolute -bottom-6 -left-4 hidden max-w-[220px] items-start gap-3 !p-4 sm:flex md:-left-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><ShieldCheck className="h-5 w-5" /></span>
              <div>
                <p className="text-sm font-semibold text-foreground">Quality assured</p>
                <p className="text-xs text-muted-foreground">Every report reviewed by a consultant pathologist.</p>
              </div>
            </div>
            <div className="card-soft absolute -top-4 right-4 hidden items-center gap-3 !p-4 md:flex">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Home className="h-5 w-5" /></span>
              <div>
                <p className="text-sm font-semibold text-foreground">Home sample collection</p>
                <p className="text-xs text-muted-foreground">Available across Rajkot</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMINENT CTA BANNERS */}
      <section className="py-10 md:py-14">
        <div className="container-page grid gap-5 md:grid-cols-2">
          <div className="card-soft flex flex-col gap-4 !p-7 ring-1 ring-primary/20 md:!p-9">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Home className="h-6 w-6" />
            </span>
            <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              Request Home Sample Collection
            </h3>
            <p className="text-sm text-muted-foreground md:text-base">
              Get your blood tests done from the comfort of your home. Trained
              phlebotomists, safe collection and digital reports across Rajkot.
            </p>
            <Link to="/home-collection" className="btn-primary mt-auto self-start !py-3 !px-6">
              <Home className="h-4 w-4" /> Request Home Collection
            </Link>
          </div>
          <div className="card-soft flex flex-col gap-4 !p-7 bg-primary text-primary-foreground md:!p-9">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
              <HeartPulse className="h-6 w-6" />
            </span>
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              Book a Health Package
            </h3>
            <p className="text-sm text-primary-foreground/90 md:text-base">
              Choose the right health package for preventive health screening
              and routine check-ups — Basic, Premium and Exclusive.
            </p>
            <Link
              to="/packages"
              className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-white/90"
            >
              <HeartPulse className="h-4 w-4" /> Book a Health Package
            </Link>
          </div>
        </div>
      </section>

      {/* POPULAR SERVICES */}
      <section className="section-y bg-surface">

        <div className="container-page">
          <SectionHeader eyebrow="Diagnostic services" title="Popular tests we offer" description="From routine blood work to specialised diagnostics — accurate, timely and reviewed by expert pathologists." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((s) => (
              <Card key={s.name}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><s.icon className="h-5.5 w-5.5" /></span>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <Link to="/tests" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  Enquire / Book <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/tests" className="btn-outline">View all tests & services</Link>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeader eyebrow="Health checkup packages" title="Preventive care, thoughtfully bundled" description="Choose a package that matches your age and lifestyle — all inclusive, no hidden extras." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <div key={p.slug} className={`card-soft flex flex-col p-7 ${p.featured ? "ring-2 ring-primary shadow-elevated" : ""}`}>
                {p.featured && <span className="chip mb-3 self-start">Most popular</span>}
                <h3 className="font-display text-xl font-bold text-foreground">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.idealFor}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-extrabold text-foreground">{p.price}</span>
                  <span className="text-sm text-muted-foreground">/ package</span>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                  {p.tests.slice(0, 6).map((t) => (
                    <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {t}</li>
                  ))}
                </ul>
                <Link to="/home-collection" className={`mt-7 ${p.featured ? "btn-primary" : "btn-outline"}`}>Book Now</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeader eyebrow="Why Prime Pathology" title="Reasons Rajkot chooses us" description="A modern lab built around accuracy, care and convenience." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((w) => (
              <Card key={w.title}>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-foreground">{w.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* HOME COLLECTION */}
      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <span className="chip">Home sample collection</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">
              Quality diagnostic testing, from the comfort of your home.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our trained phlebotomists visit your home at a time that suits you.
              Samples are collected safely and hygienically, and your reports are
              delivered digitally.
            </p>
            <ol className="mt-6 space-y-4">
              {[
                "Book your test online, over the phone or on WhatsApp",
                "Our trained phlebotomy professional visits your home",
                "Sample is collected safely and hygienically",
                "Reports delivered digitally or available at the laboratory",
              ].map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground text-sm font-bold">{i + 1}</span>
                  <span className="pt-1 text-sm text-foreground">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/home-collection" className="btn-primary">Request Home Collection</Link>
              <a href={site.whatsappHref} target="_blank" rel="noopener" className="btn-outline"><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</a>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="overflow-hidden rounded-3xl border border-border shadow-elevated">
              <img src={homeCollectionImg} alt="Phlebotomist collecting a blood sample at a patient's home in Rajkot" width={1408} height={1008} loading="lazy" className="h-full w-full object-cover aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      {/* FOR DOCTORS */}
      <section className="section-y bg-surface">
        <div className="container-page">
          <div className="card-soft grid gap-8 !p-8 md:!p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <span className="chip"><Stethoscope className="h-3.5 w-3.5" /> For Doctors</span>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">
                A dependable diagnostic partner for your practice.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Partner with Prime Pathology for consistent turnaround, direct
                pathologist access and structured reporting your patients can rely on.
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {[
                  "Direct access to consultant pathologists",
                  "Structured, easy-to-read reports",
                  "Pick-up service from your clinic",
                  "Priority handling of urgent samples",
                ].map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {f}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/for-doctors" className="btn-primary">Partner with us</Link>
                <a href={site.phoneHref} className="btn-outline"><Phone className="h-4 w-4" /> Talk to our team</a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: "24 hrs", v: "Typical routine TAT" },
                { k: "50+", v: "Test parameters" },
                { k: "24×7", v: "Emergency service" },
                { k: "7:00 AM", v: "Daily sample pickup" },
              ].map((s) => (
                <div key={s.v} className="card-soft !p-5 text-center">
                  <p className="font-display text-2xl font-extrabold text-primary">{s.k}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeader eyebrow="Patient stories" title="What Rajkot says about us" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name}>
                <div className="flex gap-1 text-primary">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <Quote className="mt-4 h-6 w-6 text-primary-soft" />
                <p className="mt-2 text-sm leading-relaxed text-foreground">{t.quote}</p>
                <div className="mt-5 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.city}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* MAP + CONTACT */}
      <section className="section-y bg-surface">
        <div className="container-page grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <iframe
              title="Prime Pathology Laboratory location"
              src={site.mapsEmbed}
              className="h-[360px] w-full md:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="card-soft flex flex-col justify-between !p-8">
            <div>
              <span className="chip"><MapPin className="h-3.5 w-3.5" /> Visit us in Rajkot</span>
              <h3 className="mt-4 font-display text-xl font-bold text-foreground">{site.mainBranch.label}</h3>
              <a href={site.mapsLink} target="_blank" rel="noopener" className="mt-2 block text-sm text-muted-foreground hover:text-primary">
                <span className="font-bold text-foreground">6th Floor, Shivam Doctor House</span>, Opp. Sanidhya 253 Apt., Speedwell Party Plot Road, Mota Mauva, Rajkot, Gujarat
              </a>
              <h3 className="mt-5 font-display text-xl font-bold text-foreground">{site.collectionCenter.label}</h3>
              <a href={site.mapsLinkCollection} target="_blank" rel="noopener" className="mt-2 block text-sm text-muted-foreground hover:text-primary">
                <span className="font-bold text-foreground">Shop No. 32</span>, 1st Floor, Suvarnabhumi Complex, Opp. Speedwell Party Plot, Mota Mauva, Rajkot, Gujarat
              </a>

              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" /> <a href={site.phoneHref} className="font-medium text-foreground">{site.phoneDisplay}</a></li>
                <li className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-primary" /> <a href={site.whatsappHref} className="font-medium text-foreground">WhatsApp {site.whatsapp}</a></li>
                <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-primary" /> <span className="text-foreground">{site.hoursShort}</span></li>
              </ul>
            </div>
            <a href={site.mapsLink} target="_blank" rel="noopener" className="btn-primary mt-6 self-start">Get Directions</a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-y">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-elevated md:p-16">
            <div className="absolute -top-16 -right-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold"><FlaskConical className="h-3.5 w-3.5" /> Book today</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight md:text-5xl">
                Ready for accurate results you can trust?
              </h2>
              <p className="mt-4 max-w-xl text-white/90">
                Book a test or request home sample collection. Our team in Rajkot is ready to help.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/home-collection" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-white/90">
                  <Home className="h-4 w-4" /> Book Home Collection
                </Link>
                <a href={site.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  <Phone className="h-4 w-4" /> Call {site.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
