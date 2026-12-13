"use client";

import { useEffect, useRef, useState } from "react";

type Cat = "Bots" | "Web apps" | "Automation";
type Status = "Active" | "Running" | "In development" | "Done" | "Collection";
type Project = { slug: string; title: string; description: string; tags: string[]; cats: Cat[]; status: Status; image: string; live: string; liveLabel: string };

const projects: Project[] = [
  { slug: "blastdesk", title: "BlastDesk: WhatsApp Message Dashboard", description: "A private web app for managing WhatsApp bulk messaging: link a device by QR code, import contacts from CSV, personalize each message, and send with safe delays while tracking progress.", tags: ["Web App", "WhatsApp", "CSV Import", "Scheduling", "QR Link", "Self-hosted"], cats: ["Web apps", "Automation"], status: "Active", image: "/images/blastdesk-thumbnail.png", live: "https://blastdesk.duckdns.org/", liveLabel: "Open app" },
  { slug: "latihan-cpns", title: "Latihan CPNS: Free SKD Tryout App", description: "A free CPNS exam practice platform with 11 tryout packages of 110 questions, a 100-minute CAT-style timer, explanations for every question, and progress tracking.", tags: ["Web App", "React", "Supabase", "Google Login", "PWA", "SEO"], cats: ["Web apps"], status: "Active", image: "/images/latihan-cpns-thumbnail.png", live: "https://aplikasi-latihan-cpns.vercel.app/", liveLabel: "Open app" },
  { slug: "finance-bot", title: "Personal Finance Telegram Bot", description: "A Telegram bot for recording income and expenses faster. Data is saved to Google Sheets and monitored through a simple web dashboard.", tags: ["Telegram", "Google Sheets", "Web Dashboard", "Automation"], cats: ["Bots", "Automation"], status: "Running", image: "/images/finance-bot-thumbnail.png", live: "https://t.me/nefinancebot", liveLabel: "Open bot" },
  { slug: "tbr-performance", title: "TBR Performance Dashboard", description: "A multi-staff dashboard for recording closings, visit documentation, rankings, and supervisor monitoring in one workflow.", tags: ["Web App", "Supabase", "Dashboard", "Authentication", "Photo Upload"], cats: ["Web apps", "Automation"], status: "Active", image: "/images/tbr-performance/tbr-login-hero-v2.png", live: "https://github.com/enefisualcode/report-tbr", liveLabel: "View source" },
  { slug: "kabisat", title: "KABISAT Alumni Website", description: "An alumni website for KABISAT 07, presenting community information, organization structure, programs, events, and alumni activities.", tags: ["Website", "Domain", "Search Console", "Sitemap", "Basic SEO", "Visitor Analytics"], cats: ["Web apps"], status: "Active", image: "/images/kabisat-hero-thumbnail.png", live: "https://www.kabisat.site/", liveLabel: "Visit website" },
  { slug: "maulid-kabisat", title: "Undangan Maulid KABISAT", description: "A digital invitation for KABISAT 07's commemoration of the Prophet Muhammad's birthday.", tags: ["Website", "Digital Invitation", "Event"], cats: ["Web apps"], status: "Done", image: "/images/maulid-kabisat-thumbnail.png", live: "https://enefisualcode.github.io/invitation-maulid-kabisat/", liveLabel: "Visit website" },
  { slug: "geprek-ajo", title: "AJO Ayam Geprek Partnership Website", description: "A partnership landing page for AJO Ayam Geprek, explaining the Rp9 million starter package, inclusions, onboarding flow, FAQ, and WhatsApp CTA.", tags: ["Website", "Landing Page", "F&B", "Copywriting", "WhatsApp CTA"], cats: ["Web apps"], status: "Done", image: "/images/geprek-ajo-hero.png", live: "https://enefisualcode.github.io/geprek-ajo/", liveLabel: "Visit website" },
];

const filters = ["All", "Bots", "Web apps", "Automation"] as const;
const hot: Status[] = ["Active", "Running"];

export default function Home() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [photoOk, setPhotoOk] = useState(true);
  const photo = useRef<HTMLImageElement>(null);
  useEffect(() => { const img = photo.current; if (img && img.complete && img.naturalWidth === 0) setPhotoOk(false); }, []);
  const shown = projects.filter((p) => filter === "All" || p.cats.includes(filter as Cat));

  return <div className="home">
    <main className="wrap">
      <section className="h-hero">
        <div className="badge">{photoOk ? <img ref={photo} className="badge-photo" src="/images/nabil.jpg" alt="" onError={() => setPhotoOk(false)} /> : <span className="badge-photo badge-fallback" aria-hidden="true">NF</span>}<b>Nanda Nabil Falah</b></div>
        <h1>Things I&apos;ve <span>built.</span></h1>
        <p className="intro">Bots, dashboards, and websites that simplify everyday work, built with AI and a lot of iteration.</p>
      </section>
      <section id="portfolio" aria-label="Projects">
        <div className="filter-bar"><div className="chips-row" role="group" aria-label="Filter projects">{filters.map((f) => <button key={f} type="button" className={`chip${filter === f ? " on" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div><span className="count" aria-live="polite">{shown.length} {shown.length === 1 ? "project" : "projects"}</span></div>
        <div className="grid">{shown.map((p) => { const n = projects.indexOf(p) + 1; return <article className="pcard" key={p.slug}>
          <div className="thumb"><img src={p.image} alt={`${p.title} preview`} loading="lazy" /></div>
          <div className="pbody"><div className="prow"><span className="pnum">PRJ-{String(n).padStart(3, "0")}</span><span className={`pill ${hot.includes(p.status) ? "pill-on" : "pill-soft"}`}>{p.status}</span></div>
            <h2>{p.title}</h2><p className="pdesc">{p.description}</p>
            <ul className="ptags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="plinks"><a href={`/projects/${p.slug}`}>View details →</a><a href={p.live} target="_blank" rel="noreferrer">{p.liveLabel} →</a></div></div>
        </article>; })}</div>
      </section>
    </main>
    <footer className="h-footer"><div className="wrap"><span>Nanda Nabil Falah</span><a href="https://github.com/enefisualcode" target="_blank" rel="noreferrer">GitHub</a></div></footer>
  </div>;
}
