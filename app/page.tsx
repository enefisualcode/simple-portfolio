"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
    <main className="wrap">
      <section className="h-hero">
        <div className="h-top"><div className="badge">{photoOk ? <img ref={photo} className="badge-photo" src="/images/nabil.jpg" alt="" onError={() => setPhotoOk(false)} /> : <span className="badge-photo badge-fallback" aria-hidden="true">NF</span>}<b>Nanda Nabil Falah</b></div><ThemeToggle /></div>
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
            <div className="plinks"><Link href={`/projects/${p.slug}`}>View details →</Link><a href={p.live} target="_blank" rel="noreferrer">{p.liveLabel} →</a></div></div>
        </article>; })}</div>
      </section>
    </main>
    <footer className="h-footer"><div className="wrap"><span>Nanda Nabil Falah</span><a href="https://github.com/enefisualcode" target="_blank" rel="noreferrer">GitHub</a></div></footer>
  </div>;
}
