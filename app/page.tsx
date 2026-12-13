"use client";

import { useEffect, useRef, useState } from "react";
import { Language, useLanguage } from "../components/language-provider";
import { ThemeToggle } from "../components/theme-toggle";

const whatsapp = "https://wa.me/6281292231528";
type Localized = { id: string; en: string };
type Project = { slug: string; title: string; category: Localized; description: Localized; chips: string[]; type: "phone" | "browser"; label: Localized; image: string; live: string };

const projects: Project[] = [
  { slug: "finance-bot", title: "Personal Finance Telegram Bot", category: { id: "Telegram Bot · Automation · Dashboard", en: "Telegram Bot · Automation · Dashboard" }, description: { id: "Bot Telegram untuk mencatat pemasukan dan pengeluaran dengan lebih cepat. Data otomatis tersimpan ke Google Sheets dan dapat dipantau melalui dashboard web.", en: "A Telegram bot for recording income and expenses faster. Data is saved to Google Sheets and monitored through a simple web dashboard." }, chips: ["Telegram", "Google Sheets", "Web Dashboard", "Automation"], type: "phone", label: { id: "Catatan pengeluaran", en: "Expense log" }, image: "/images/bot-keuangan1.jpg", live: "https://t.me/nefinancebot" },
  { slug: "work-report-bot", title: "Work Activity & Sales Report Bot", category: { id: "Telegram Bot · Reporting · Dashboard", en: "Telegram Bot · Reporting · Dashboard" }, description: { id: "Bot Telegram untuk mencatat aktivitas kerja seperti kunjungan nasabah, follow-up, dan closing. Data tersimpan otomatis ke Google Sheets.", en: "A Telegram bot for recording visits, follow-ups, and sales activity. Every entry is saved to Google Sheets and summarized in a web dashboard." }, chips: ["Telegram", "Google Sheets", "Reporting", "Dashboard"], type: "phone", label: { id: "Laporan harian", en: "Daily report" }, image: "/images/bot-report.jpg", live: "https://t.me/reportbsi_bot" },
  { slug: "tbr-performance", title: "TBR Performance Dashboard", category: { id: "Web App · Reporting · Team Dashboard", en: "Web App · Reporting · Team Dashboard" }, description: { id: "Dashboard multi-staff untuk mencatat closing, dokumentasi kunjungan, ranking, dan monitoring supervisor dalam satu workflow.", en: "A multi-staff dashboard for recording closings, visit documentation, rankings, and supervisor monitoring in one workflow." }, chips: ["Web App", "Supabase", "Dashboard", "Authentication", "Photo Upload"], type: "browser", label: { id: "TBR Performance", en: "TBR Performance" }, image: "/images/tbr-performance/tbr-login-hero-v2.png", live: "https://github.com/enefisualcode/report-tbr" },
  { slug: "kabisat", title: "KABISAT Alumni Website", category: { id: "Website · Community", en: "Website · Community" }, description: { id: "Website alumni KABISAT Angkatan Tujuh untuk menampilkan informasi komunitas, struktur organisasi, program, agenda, dan kegiatan alumni.", en: "An alumni website for KABISAT 07, presenting community information, organization structure, programs, events, and alumni activities." }, chips: ["Website", "Domain", "Search Console", "Sitemap", "Basic SEO", "Visitor Analytics"], type: "browser", label: { id: "KABISAT 07", en: "KABISAT 07" }, image: "/images/web-kbst.jpg", live: "https://www.kabisat.site/" },
  { slug: "maulid-kabisat", title: "Undangan Maulid KABISAT", category: { id: "Website · Undangan Digital", en: "Website · Digital Invitation" }, description: { id: "Undangan digital untuk peringatan Maulid Nabi Muhammad SAW oleh KABISAT Angkatan Tujuh.", en: "A digital invitation for KABISAT 07's commemoration of the Prophet Muhammad's birthday." }, chips: ["Website", "Digital Invitation", "Event"], type: "browser", label: { id: "Maulid Nabi", en: "Prophet's Birthday" }, image: "/images/maulid-kabisat-thumbnail.png", live: "https://enefisualcode.github.io/invitation-maulid-kabisat/" },
  { slug: "geprek-ajo", title: "AJO Ayam Geprek Partnership Website", category: { id: "Website · Landing Page · Kemitraan", en: "Website · Landing Page · Partnership" }, description: { id: "Landing page kemitraan AJO Ayam Geprek yang menjelaskan paket usaha mulai Rp9 juta, isi paket, alur mulai usaha, FAQ, dan CTA WhatsApp.", en: "A partnership landing page for AJO Ayam Geprek, explaining the Rp9 million starter package, inclusions, onboarding flow, FAQ, and WhatsApp CTA." }, chips: ["Website", "Landing Page", "F&B", "Copywriting", "WhatsApp CTA"], type: "browser", label: { id: "AJO Ayam Geprek", en: "AJO Ayam Geprek" }, image: "/images/geprek-ajo-hero.png", live: "https://enefisualcode.github.io/geprek-ajo/" },
];

const copy = {
  id: {
    home: "Beranda", portfolio: "Portfolio", contactMe: "Hubungi Saya", heroEyebrow: "AI · Automation · Web",
    heroTitle: <>Things I&apos;ve <em>built.</em></>, heroLead: "Saya suka mengulik AI dan automation untuk membuat solusi sederhana yang berguna: bot, dashboard, dan website yang benar-benar dipakai.", viewPortfolio: "Lihat Portfolio", selected: "Selected Work", selectedDesc: "Project yang menyederhanakan pencatatan, monitoring, dan workflow sehari-hari.", viewProject: "Lihat Project", liveLink: "Buka live link", footer: "Menjelajahi AI, automation, dan solusi digital."
  },
  en: {
    home: "Home", portfolio: "Portfolio", contactMe: "Contact Me", heroEyebrow: "AI · Automation · Web",
    heroTitle: <>Things I&apos;ve <em>built.</em></>, heroLead: "I explore AI and automation to create simple, useful solutions: bots, dashboards, and websites people actually use.", viewPortfolio: "View Portfolio", selected: "Selected Work", selectedDesc: "Projects that simplify everyday recording, monitoring, and workflows.", viewProject: "View Project", liveLink: "Open live link", footer: "Exploring AI, automation & digital solutions."
  }
} as const;

function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return <div className="language-toggle" aria-label="Choose language"><button className={language === "id" ? "active" : ""} onClick={() => setLanguage("id")}>ID</button><span>/</span><button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button></div>;
}

function ProjectVisual({ type, label, language }: { type: string; label: string; language: Language }) {
  if (type === "phone") return <div className="phone-visual"><div className="phone-top"><span>9:41</span><span>● ● ●</span></div><div className="telegram-head">✈ <b>{label}</b></div><div className="chat-bubble">{language === "id" ? "Catat pengeluaran hari ini" : "Log today's expense"}</div><div className="chat-bubble me">{language === "id" ? "Makan siang 35.000" : "Lunch 35,000"}</div><div className="mini-sheet"><span>Today</span><b>Rp 35.000</b><i /></div><div className="chat-bubble">{language === "id" ? "Tersimpan ke Google Sheets ✓" : "Saved to Google Sheets ✓"}</div></div>;
  return <div className="browser-visual"><div className="browser-bar"><i /><i /><i /><span>kabisat-07.com</span></div><div className="browser-nav"><b>KABISAT</b><span>About</span><span>Agenda</span><span>Stories</span></div><div className="browser-hero"><p>ALUMNI ANGKATAN TUJUH</p><h4>{language === "id" ? "Terhubung, bertumbuh, berdampak." : "Connect, grow, make an impact."}</h4><button>{language === "id" ? "Jelajahi komunitas" : "Explore community"}</button></div><div className="browser-cards"><i /><i /><i /></div></div>;
}

export default function Home() {
  const rail = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoOk, setPhotoOk] = useState(true);
  const photo = useRef<HTMLImageElement>(null);
  useEffect(() => { const img = photo.current; if (img && img.complete && img.naturalWidth === 0) setPhotoOk(false); }, []);
  const { language } = useLanguage();
  const t = copy[language];
  const scrollRail = (direction: number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".project-card");
    el.scrollBy({ left: direction * ((card?.offsetWidth ?? 360) + 20), behavior: "smooth" });
  };
  const onRailKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); scrollRail(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); scrollRail(-1); }
  };
  const closeMenu = () => setMenuOpen(false);

  return <main>
    <header className="nav"><a href="#home" className="brand">Nabil<span>.</span></a><nav className={menuOpen ? "open" : ""}><a href="#home" onClick={closeMenu}>{t.home}</a><a href="#portfolio" onClick={closeMenu}>{t.portfolio}</a></nav><div className="nav-actions"><LanguageToggle /><ThemeToggle /><a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">{t.contactMe} <b>↗</b></a></div><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? "×" : "☰"}</button></header>
    <section id="home" className="hero hero-solo section"><div className="hero-copy reveal"><div className="identity">{photoOk ? <img ref={photo} className="avatar" src="/images/nabil.jpg" alt="Nanda Nabil Falah" onError={() => setPhotoOk(false)} /> : <span className="avatar avatar-fallback" aria-hidden="true">NF</span>}<span className="identity-name">Nanda Nabil Falah</span></div><p className="eyebrow"><i /> {t.heroEyebrow}</p><h1>{t.heroTitle}</h1><p className="lead">{t.heroLead}</p><div className="actions"><a className="button primary" href="#portfolio">{t.viewPortfolio} <b>↓</b></a><a className="button secondary" href={whatsapp} target="_blank" rel="noreferrer">{t.contactMe} <b>↗</b></a></div></div></section>
    <section id="portfolio" className="portfolio section"><div className="section-heading reveal"><div><p className="eyebrow"><i /> {t.selected}</p><h2>{t.selected}</h2><p>{t.selectedDesc}</p></div><div className="rail-controls"><button onClick={() => scrollRail(-1)} aria-label="Previous project">←</button><button onClick={() => scrollRail(1)} aria-label="Next project">→</button></div></div><div ref={rail} className="project-rail" tabIndex={0} role="region" aria-label="Projects" onKeyDown={onRailKey}>{projects.map((p) => <article className="project-card" key={p.slug}><div className="project-preview"><img className="project-image" src={p.image} alt={`${p.title} preview`} loading="lazy" /></div><div className="project-content"><p className="project-category">{p.category[language]}</p><h3>{p.title}</h3><p className="project-desc">{p.description[language]}</p><div className="chips">{p.chips.map((chip) => <span key={chip}>{chip}</span>)}</div><div className="project-links"><a href={`/projects/${p.slug}`} className="text-link">{t.viewProject} <b>→</b></a><a href={p.live} target="_blank" rel="noreferrer" className="live-link">{t.liveLink} ↗</a></div></div></article>)}</div></section>
    <footer><a className="brand" href="#home">Nabil<span>.</span></a><p>{t.footer}</p><span>© 2026</span></footer>
  </main>;
}
