import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, Menu, X, MapPin, Home, Instagram, Mail } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import logoImg from "@/assets/prime-logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/tests", label: "Tests & Packages" },
  { to: "/home-collection", label: "Home Collection" },
  { to: "/for-doctors", label: "Doctors" },
  { to: "/contact", label: "Contact Us" },
] as const;

function LogoLockup({ height = 56 }: { height?: number }) {
  return (
    <img
      src={logoImg}
      alt="Prime Pathology Laboratory — The results you can trust"
      style={{ height }}
      className="w-auto rounded-md"
    />
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      {/* Top strip: prominent phone */}
      <div className="hidden md:block border-b border-border/60 bg-primary-soft/60">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <span className="text-muted-foreground">{site.hoursShort} · Rajkot, Gujarat</span>
          <a href={site.phoneHref} className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
            <Phone className="h-3.5 w-3.5" /> Call now: {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="container-page flex h-20 items-center gap-4 md:h-24">
        <Link to="/" className="flex items-center shrink-0" onClick={() => setOpen(false)} aria-label="Prime Pathology Laboratory — Home">
          <LogoLockup height={56} />
        </Link>

        <nav className="ml-auto hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="btn-ghost text-sm"
              activeProps={{ className: "btn-ghost text-sm !bg-primary-soft !text-primary" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto lg:ml-2 flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border-2 border-primary/30 bg-primary-soft px-4 py-2.5 text-sm font-bold text-primary shadow-sm transition hover:bg-primary hover:text-primary-foreground"
            aria-label={`Call ${site.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" /> {site.phoneDisplay}
          </a>
          <Link to="/packages" className="btn-primary hidden md:inline-flex !py-2.5 !px-5 text-sm">
            Book a Health Package
          </Link>
          <button
            aria-label="Toggle menu"
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-border"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile: prominent phone bar */}
      <a
        href={site.phoneHref}
        className="md:hidden flex items-center justify-center gap-2 bg-primary py-2.5 text-sm font-bold text-primary-foreground"
      >
        <Phone className="h-4 w-4" /> Call {site.phoneDisplay}
      </a>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-page py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
                activeProps={{ className: "rounded-lg px-3 py-2.5 text-sm font-semibold bg-primary-soft text-primary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link to="/home-collection" onClick={() => setOpen(false)} className="btn-outline !py-2 text-sm">Home Collection</Link>
              <Link to="/packages" onClick={() => setOpen(false)} className="btn-primary !py-2 text-sm">Health Package</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <LogoLockup height={44} />
          <p className="mt-5 max-w-md text-sm text-muted-foreground">
            Reliable pathology and diagnostic services with convenient home
            sample collection across Rajkot. The results you can trust.
          </p>
          <div className="mt-6 space-y-3 text-sm text-muted-foreground">
            <a href={site.mapsLink} target="_blank" rel="noopener" className="flex gap-2 hover:text-primary">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <span className="font-semibold text-foreground">{site.mainBranch.label}:</span>{" "}
                <span className="font-bold text-foreground">6th Floor, Shivam Doctor House</span>, Opp. Sanidhya 253 Apt., Speedwell Party Plot Road, Mota Mauva, Rajkot
              </span>
            </a>
            <a href={site.mapsLinkCollection} target="_blank" rel="noopener" className="flex gap-2 hover:text-primary">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <span className="font-semibold text-foreground">Collection Centre:</span>{" "}
                <span className="font-bold text-foreground">Shop No. 32</span>, 1st Floor, Suvarnabhumi Complex, Opp. Speedwell Party Plot, Mota Mauva, Rajkot
              </span>
            </a>
          </div>

        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {nav.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-primary">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-primary"><Phone className="h-3.5 w-3.5 text-primary" /> {site.phoneDisplay}</a></li>
            <li><a href={site.whatsappHref} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-primary"><MessageCircle className="h-3.5 w-3.5 text-primary" /> WhatsApp {site.whatsapp}</a></li>
            <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-primary"><Mail className="h-3.5 w-3.5 text-primary" /> {site.email}</a></li>
            <li><a href={site.instagramUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-primary"><Instagram className="h-3.5 w-3.5 text-primary" /> @{site.instagram}</a></li>
            <li className="pt-1">{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Prime Pathology Laboratory. All rights reserved.</p>
          <p>Rajkot, Gujarat, India</p>
        </div>
      </div>
      <div className="h-20 md:hidden" aria-hidden />
    </footer>
  );
}

export function MobileStickyNav() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <div className="mx-3 mb-3 rounded-2xl border border-border bg-background/95 shadow-elevated backdrop-blur-md">
        <div className="grid grid-cols-3">
          <a href={site.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-foreground">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-primary"><Phone className="h-4.5 w-4.5" /></span>
            Call
          </a>
          <a href={site.whatsappHref} target="_blank" rel="noopener" className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-foreground">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-primary"><MessageCircle className="h-4.5 w-4.5" /></span>
            WhatsApp
          </a>
          <Link to="/home-collection" className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-foreground">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground"><Home className="h-4.5 w-4.5" /></span>
            Home Visit
          </Link>
        </div>
      </div>
    </div>
  );
}
