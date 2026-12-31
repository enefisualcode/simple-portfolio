"use client";

import Link from "next/link";
import { whatsappLink } from "../lib/contact";
import { useLanguage } from "./language-provider";

const copy = {
  id: { tagline: "Digitalisasi UMKM & integrasi AI.", explore: "Jelajahi", home: "Beranda", projects: "Project", contact: "Kontak" },
  en: { tagline: "Digital growth & AI integration.", explore: "Explore", home: "Home", projects: "Projects", contact: "Contact" },
};

export function SiteFooter() {
  const { language } = useLanguage();
  const t = copy[language];
  return <footer className="s-footer">
    <div className="s-footer-inner">
      <div className="s-footer-about">
        <b>Nanda Nabil Falah</b>
        <p>{t.tagline}</p>
      </div>
      <nav aria-label="Footer">
        <h2>{t.explore}</h2>
        <Link href="/">{t.home}</Link>
        <Link href="/#portfolio">{t.projects}</Link>
      </nav>
      <div>
        <h2>{t.contact}</h2>
        <a href={whatsappLink(language)} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href="https://github.com/enefisualcode" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </div>
    <p className="s-footer-copy">© {new Date().getFullYear()} Nanda Nabil Falah</p>
  </footer>;
}
