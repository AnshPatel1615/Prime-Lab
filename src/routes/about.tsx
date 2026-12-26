import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, ShieldCheck, HeartHandshake, Microscope, Users } from "lucide-react";
import { SectionHeader } from "@/components/ui-bits";
import lab1 from "@/assets/lab-IMG_6558.jpg.asset.json";
import lab2 from "@/assets/lab-IMG_6555.jpg.asset.json";
import lab3 from "@/assets/lab-IMG_6556.jpg.asset.json";
import lab4 from "@/assets/lab-IMG_6557.jpg.asset.json";
import lab5 from "@/assets/lab-IMG_6554.jpg.asset.json";
import drJemi from "@/assets/dr-jemi-saparia.jpg.asset.json";
import labWorkstation from "@/assets/lab-workstation.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Prime Pathology Laboratory — Rajkot" },
      { name: "description", content: "Learn about Prime Pathology Laboratory in Rajkot — our mission, values, quality commitment and patient-first approach to diagnostics." },
      { property: "og:title", content: "About Prime Pathology Laboratory" },
      { property: "og:description", content: "Our mission, values and commitment to accurate diagnostic testing in Rajkot." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-14 md:py-20 max-w-3xl">
          <span className="chip">About us</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
            Diagnostics built around care, accuracy and trust.
          </h1>
          <p className="mt-5 text-muted-foreground">
            Prime Pathology Laboratory is a modern diagnostic laboratory based in
            Rajkot, Gujarat. We combine experienced pathologists, contemporary lab
            technology and a genuine patient-first approach to deliver reports
            that patients and doctors can rely on.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div className="card-soft p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary"><Target className="h-6 w-6" /></span>
            <h2 className="mt-5 font-display text-2xl font-bold text-foreground">Our mission</h2>
            <p className="mt-3 text-muted-foreground">
              To make accurate, timely and affordable pathology testing accessible
              to every family in Rajkot — with respectful, patient-first service
              at every step.
            </p>
          </div>
          <div className="card-soft p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary"><Eye className="h-6 w-6" /></span>
            <h2 className="mt-5 font-display text-2xl font-bold text-foreground">Our vision</h2>
            <p className="mt-3 text-muted-foreground">
              To be a trusted diagnostic partner for the people and doctors of
              Rajkot — known for our accuracy, care and consistency.
            </p>
          </div>
        </div>
      </section>

      {/* MEET THE PATHOLOGIST */}
      <section className="section-y">
        <div className="container-page grid gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:items-center">
          <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-3xl border border-border shadow-elevated">
            <img src={drJemi.url} alt="Dr Jemi Saparia, M.D. Pathology — Consultant Pathologist at Prime Pathology Laboratory, Rajkot" className="h-full w-full object-cover aspect-[4/5]" loading="lazy" />
          </div>
          <div>
            <span className="chip">Meet the pathologist</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">Dr Jemi Saparia</h2>
            <p className="mt-1 text-sm font-semibold text-primary">M.D. Pathology — Consultant Pathologist</p>
            <p className="mt-5 text-muted-foreground">
              Dr Jemi Saparia leads Prime Pathology Laboratory as its consultant
              pathologist. With a Doctor of Medicine in Pathology, she personally
              reviews reports and oversees the quality of every investigation —
              from routine haematology and biochemistry to histopathology,
              cytology and FNAC. Her focus is simple: careful diagnosis,
              respectful patient care and results doctors can act on with
              confidence.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {[
                "M.D. Pathology (Consultant)",
                "Histopathology & cytology reporting",
                "Pathologist-reviewed reports",
                "Direct doctor consultation available",
              ].map((f) => (
                <li key={f} className="flex gap-2 text-sm text-foreground"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /> {f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>


      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeader eyebrow="Our values" title="What we commit to" description="These principles shape the way our team works, every day." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Commitment to quality", desc: "Standard operating procedures, internal quality control and pathologist review on every report." },
              { icon: Microscope, title: "Accuracy & reliability", desc: "Validated methods on modern analysers, with careful sample handling from collection to result." },
              { icon: HeartHandshake, title: "Patient-centred service", desc: "Clear communication, unhurried care and a respectful experience for every patient." },
              { icon: Users, title: "Professional team", desc: "Qualified pathologists, trained phlebotomists and technicians who take pride in their craft." },
            ].map((v) => (
              <div key={v.title} className="card-soft p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><v.icon className="h-5.5 w-5.5" /></span>
                <h3 className="mt-4 font-display text-base font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page card-soft grid gap-6 !p-8 md:!p-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground">Modern laboratory, familiar warmth.</h2>
            <p className="mt-4 text-muted-foreground">
              Our laboratory is equipped with contemporary analysers and follows
              structured quality practices. But what patients remember most is
              the warmth of our team — the small courtesies that make an anxious
              visit feel a little easier.
            </p>
          </div>
          <ul className="grid gap-3">
            {[
              "Automated haematology and biochemistry platforms",
              "Barcoded sample tracking from collection to report",
              "Trained phlebotomy team for home collection",
              "Digital reports over WhatsApp and email",
            ].map((x) => (
              <li key={x} className="flex gap-3 rounded-xl bg-surface p-4 text-sm text-foreground">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-primary" /> {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y border-t border-border bg-surface">
        <div className="container-page">
          <SectionHeader eyebrow="Inside the lab" title="A modern facility built for accurate diagnostics" description="Fully equipped pathology lab in Rajkot with automated analysers, dedicated consultation rooms and a comfortable patient area." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="md:col-span-2 md:row-span-2 overflow-hidden rounded-3xl border border-border bg-white">
              <img src={lab1.url} alt="Dr Jemi Saparia, M.D. Pathology, examining a slide under the microscope at Prime Pathology Laboratory, Rajkot" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-white">
              <img src={lab2.url} alt="Reception and doctor's cabin at Prime Pathology Laboratory, Rajkot" className="h-64 w-full object-cover md:h-full" loading="lazy" />
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-white">
              <img src={lab3.url} alt="Automated biochemistry analysers at Prime Pathology Laboratory" className="h-64 w-full object-cover md:h-full" loading="lazy" />
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-white">
              <img src={lab4.url} alt="Fully automated Mindray CL-900i and biochemistry analyser workstations" className="h-64 w-full object-cover md:h-full" loading="lazy" />
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-white">
              <img src={labWorkstation.url} alt="Lab technician operating Mindray CL-900i and Erba biochemistry analysers at Prime Pathology Laboratory" className="h-64 w-full object-cover md:h-full" loading="lazy" />
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-white md:col-span-2">
              <img src={lab5.url} alt="Prime Health Packages consultation room at Prime Pathology Laboratory" className="h-64 w-full object-cover md:h-72" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
