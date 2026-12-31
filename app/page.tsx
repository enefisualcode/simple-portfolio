"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../components/language-provider";
import { LanguageToggle } from "../components/language-toggle";
import { SiteFooter } from "../components/site-footer";
import { ThemeToggle } from "../components/theme-toggle";
import { whatsappLink } from "../lib/contact";
import { projects, type Category, type Status } from "../lib/projects";

const filters = ["All", "Bots", "Web apps", "Automation"] as const;
const hot: Status[] = ["Active", "Running"];

const copy = {
  id: {
    collabTitle: "Terbuka untuk kerja sama.", collab: "Ingin bekerja sama dengan saya? Hubungi saya.", contact: "Hubungi via WhatsApp",
    heroStart: "Digitalisasi UMKM & ", heroAccent: "integrasi AI.", heroEnd: "",
    intro: "Saya membantu usaha dan perusahaan bekerja lebih praktis lewat website, bot, dan AI.", view: "Lihat project saya", consult: "Konsultasi",
    servicesTitle: "Apa yang bisa saya bantu",
    services: [
      ["Website & landing page", "Supaya usaha Anda mudah ditemukan, dipercaya, dan dihubungi calon pelanggan."],
      ["Otomatisasi", "Pesan WhatsApp, bot Telegram, dan pencatatan laporan berjalan tanpa banyak kerja manual."],
      ["Integrasi AI", "Memasukkan AI ke alur kerja yang sudah ada, supaya tugas berulang lebih cepat selesai."],
    ],
    stepsTitle: "Cara kerja sama",
    steps: [
      ["Konsultasi", "Ceritakan kebutuhan dan kendala Anda lewat WhatsApp."],
      ["Pengerjaan", "Kita sepakati lingkupnya, lalu saya kerjakan dan Anda bisa memberi masukan."],
      ["Serah terima", "Hasilnya saya serahkan beserta penjelasan cara memakainya."],
    ],
    projectsTitle: "Yang sudah saya ", projectsAccent: "buat.", filterLabel: "Saring project", count: "project", details: "Lihat detail",
    ctaTitle: "Punya pekerjaan yang ingin dibuat lebih praktis?",
    filters: { All: "Semua", Bots: "Bot", "Web apps": "Aplikasi web", Automation: "Otomatisasi" },
    status: { Active: "Aktif", Running: "Berjalan", "In development": "Dikembangkan", Done: "Selesai", Collection: "Koleksi" },
    live: { "Open app": "Buka aplikasi", "Open bot": "Buka bot", "View source": "Lihat kode", "Visit website": "Kunjungi website" },
  },
  en: {
    collabTitle: "Open for collaboration.", collab: "Want to work with me? Get in touch.", contact: "Contact me on WhatsApp",
    heroStart: "Digital growth & ", heroAccent: "AI integration.", heroEnd: "",
    intro: "I help small businesses and companies work smarter with websites, bots, and AI.", view: "View my projects", consult: "Talk to me",
    servicesTitle: "How I can help",
    services: [
      ["Websites & landing pages", "So customers can find your business, trust it, and reach you."],
      ["Automation", "WhatsApp messages, Telegram bots, and reporting with far less manual work."],
      ["AI integration", "Adding AI to the workflow you already have, so repetitive tasks finish faster."],
    ],
    stepsTitle: "How we work together",
    steps: [
      ["Consultation", "Tell me what you need and where you are stuck, over WhatsApp."],
      ["Build", "We agree on the scope, then I build it while you give feedback."],
      ["Handover", "You get the result along with an explanation of how to use it."],
    ],
    projectsTitle: "Things I've ", projectsAccent: "built.", filterLabel: "Filter projects", count: "projects", details: "View details",
    ctaTitle: "Have some work you want to make easier?",
    filters: { All: "All", Bots: "Bots", "Web apps": "Web apps", Automation: "Automation" },
    status: { Active: "Active", Running: "Running", "In development": "In development", Done: "Done", Collection: "Collection" },
    live: { "Open app": "Open app", "Open bot": "Open bot", "View source": "View source", "Visit website": "Visit website" },
  },
};

export default function Home() {
  const { language } = useLanguage();
  const t = copy[language];
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [photoOk, setPhotoOk] = useState(true);
  const photo = useRef<HTMLImageElement>(null);
  useEffect(() => { const img = photo.current; if (img && img.complete && img.naturalWidth === 0) setPhotoOk(false); }, []);
  const shown = projects.filter((p) => filter === "All" || p.cats.includes(filter as Category));
  const wa = whatsappLink(language);

  return <div className="home">
    <aside className="h-collab" aria-label={t.collabTitle}><div className="wrap"><p><b>{t.collabTitle}</b> {t.collab}</p><a href={wa} target="_blank" rel="noreferrer">{t.contact} ↗</a></div></aside>
    <main className="wrap">
      <section className="h-hero">
        <div className="h-top"><div className="badge"><b>Nanda Nabil Falah</b></div><div className="h-actions"><LanguageToggle /><ThemeToggle /></div></div>
        <div className={`h-main${photoOk ? " with-photo" : ""}`}>
          <div>
            <h1>{t.heroStart}<span>{t.heroAccent}</span>{t.heroEnd}</h1>
            <p className="intro">{t.intro}</p>
            <div className="h-buttons"><a className="cta" href="#portfolio">{t.view} ↓</a><a className="cta cta-line" href={wa} target="_blank" rel="noreferrer">{t.consult} ↗</a></div>
          </div>
          {photoOk && <img ref={photo} className="h-photo" src="/images/nabil.jpg" alt="Nanda Nabil Falah" onError={() => setPhotoOk(false)} />}
        </div>
      </section>
      <section className="h-block" aria-labelledby="services-title">
        <h2 className="section-title" id="services-title">{t.servicesTitle}</h2>
        <div className="cards">{t.services.map(([title, text]) => <article className="card" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="h-block" id="portfolio" aria-labelledby="projects-title">
        <h2 className="section-title" id="projects-title">{t.projectsTitle}<span>{t.projectsAccent}</span></h2>
        <div className="filter-bar"><div className="chips-row" role="group" aria-label={t.filterLabel}>{filters.map((f) => <button key={f} type="button" className={`chip${filter === f ? " on" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{t.filters[f]}</button>)}</div><span className="count" aria-live="polite">{shown.length} {language === "en" && shown.length === 1 ? "project" : t.count}</span></div>
        <div className="grid">{shown.map((p) => { const n = projects.indexOf(p) + 1; return <article className="pcard" key={p.slug}>
          <div className="thumb"><img src={p.image} alt={`${p.title} preview`} loading="lazy" /></div>
          <div className="pbody"><div className="prow"><span className="pnum">PRJ-{String(n).padStart(3, "0")}</span><span className={`pill ${hot.includes(p.status) ? "pill-on" : "pill-soft"}`}>{t.status[p.status]}</span></div>
            <h3>{p.title}</h3><p className="pdesc">{p.benefit[language]}</p>
            <ul className="ptags">{p.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <div className="plinks"><Link href={`/projects/${p.slug}`}>{t.details} →</Link><a href={p.live} target="_blank" rel="noreferrer">{t.live[p.liveLabel as keyof typeof t.live] ?? p.liveLabel} →</a></div></div>
        </article>; })}</div>
      </section>
      <section className="h-block h-last" aria-labelledby="steps-title">
        <h2 className="section-title" id="steps-title">{t.stepsTitle}</h2>
        <ol className="cards">{t.steps.map(([title, text], i) => <li className="card" key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <div className="h-end"><p>{t.ctaTitle}</p><a className="cta" href={wa} target="_blank" rel="noreferrer">{t.contact} ↗</a></div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
