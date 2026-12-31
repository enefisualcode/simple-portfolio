"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SiteFooter } from "../components/site-footer";
import { ThemeToggle } from "../components/theme-toggle";
import { projects, type Category, type Status } from "../lib/projects";

const filters = ["All", "Bots", "Web apps", "Automation"] as const;
const hot: Status[] = ["Active", "Running"];

export default function Home() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [photoOk, setPhotoOk] = useState(true);
  const photo = useRef<HTMLImageElement>(null);
  useEffect(() => { const img = photo.current; if (img && img.complete && img.naturalWidth === 0) setPhotoOk(false); }, []);
  const shown = projects.filter((p) => filter === "All" || p.cats.includes(filter as Category));

  return <div className="home">
    <aside className="h-collab" aria-label="Collaboration contact"><div className="wrap"><p><b>Open for collaboration.</b> Want to work with me? Get in touch.</p><a href="https://wa.me/6281292231528" target="_blank" rel="noreferrer">Contact me on WhatsApp ↗</a></div></aside>
    <main className="wrap">
      <section className="h-hero">
        <div className="h-top"><div className="badge">{photoOk ? <img ref={photo} className="badge-photo" src="/images/nabil.jpg" alt="" onError={() => setPhotoOk(false)} /> : <span className="badge-photo badge-fallback" aria-hidden="true">NF</span>}<b>Nanda Nabil Falah</b></div><ThemeToggle /></div>
        <div className="h-main">
          <h1>Helping small businesses go digital and <span>integrating AI</span> into companies.</h1>
          <p className="intro">Bots, dashboards, and websites that simplify everyday work, built with AI and a lot of iteration.</p>
          <a className="cta" href="#portfolio">View my projects ↓</a>
        </div>
      </section>
      <section id="portfolio" aria-labelledby="projects-title">
        <h2 className="section-title" id="projects-title">Things I&apos;ve <span>built.</span></h2>
        <div className="filter-bar"><div className="chips-row" role="group" aria-label="Filter projects">{filters.map((f) => <button key={f} type="button" className={`chip${filter === f ? " on" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div><span className="count" aria-live="polite">{shown.length} {shown.length === 1 ? "project" : "projects"}</span></div>
        <div className="grid">{shown.map((p) => { const n = projects.indexOf(p) + 1; return <article className="pcard" key={p.slug}>
          <div className="thumb"><img src={p.image} alt={`${p.title} preview`} loading="lazy" /></div>
          <div className="pbody"><div className="prow"><span className="pnum">PRJ-{String(n).padStart(3, "0")}</span><span className={`pill ${hot.includes(p.status) ? "pill-on" : "pill-soft"}`}>{p.status}</span></div>
            <h2>{p.title}</h2><p className="pdesc">{p.description}</p>
            <ul className="ptags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="plinks"><Link href={`/projects/${p.slug}`}>View details →</Link><a href={p.live} target="_blank" rel="noreferrer">{p.liveLabel} →</a></div></div>
        </article>; })}</div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
