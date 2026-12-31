"use client";

import Link from "next/link";
import type { Localized, Project } from "../lib/projects";
import { whatsappLink } from "../lib/contact";
import { useLanguage } from "./language-provider";
import { LanguageToggle } from "./language-toggle";
import { SiteFooter } from "./site-footer";
import { ThemeToggle } from "./theme-toggle";

const copy = {
  id: { back: "Kembali ke portfolio", live: "Buka live project", source: "Lihat kode sumber", context: "Konteks", approach: "Pendekatan", problem: "Masalah", solution: "Solusi", input: "Dari input ke hasil", how: "Cara Kerja", workflow: "Gambaran workflow", system: "Alur Sistem", featureMap: "Peta fitur", features: "Fitur", tools: "Tools / Integrasi", view: "Tampilan project", gallery: "Galeri Screenshot", swipe: "Geser ke samping untuk melihat lainnya, klik untuk memperbesar.", desktop: "Tampilan Desktop", mobile: "Tampilan Mobile", documentation: "Dokumentasi Project", similar: "Punya workflow serupa?", discuss: "Diskusikan project Anda" },
  en: { back: "Back to portfolio", live: "Open live project", source: "View source", context: "The context", approach: "The approach", problem: "Problem", solution: "Solution", input: "From input to outcome", how: "How It Works", workflow: "Workflow overview", system: "System Flow", featureMap: "Feature map", features: "Features", tools: "Tools / Integration", view: "Project view", gallery: "Screenshot Gallery", swipe: "Swipe sideways to see more, click to enlarge.", desktop: "Desktop Screenshots", mobile: "Mobile Screenshots", documentation: "Project Documentation", similar: "Have a similar workflow?", discuss: "Discuss your project" },
};

function Gallery({ label, images, orientation }: { label: string; images: string[]; orientation: "portrait" | "landscape" }) {
  return <div className={`shots ${orientation}`} role="group" aria-label={label}>
    {images.map((src, i) => <a className="shot" href={src} target="_blank" rel="noreferrer" key={src}><img src={src} alt={`${label} ${i + 1}`} loading="lazy" /></a>)}
  </div>;
}

export default function ProjectDetail({ project }: { project: Project }) {
  const { language } = useLanguage();
  const p = project.detail;
  const text = (value: Localized) => value[language];
  const labels = copy[language];

  return <><main className="detail" lang={language}>
    <header className="detail-nav">
      <Link className="back" href="/#portfolio">← {labels.back}</Link>
      <div className="detail-actions">
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
    <section className="detail-hero">
      <p className="eyebrow">{text(p.kind)}</p>
      <h1>{project.title}</h1>
      <p className="lead">{text(p.intro)}</p>
      <a className="cta" href={project.live} target="_blank" rel="noreferrer">{project.liveLabel === "View source" ? labels.source : labels.live} ↗</a>
    </section>
    <section>
      <p className="eyebrow">{labels.view}</p><h2>{labels.gallery}</h2><p className="muted">{labels.swipe}</p>
      {p.desktopImages && p.mobileImages
        ? <><h3>{labels.desktop}</h3><Gallery label={`${project.title}, ${labels.desktop}`} images={p.desktopImages} orientation="landscape" /><h3>{labels.mobile}</h3><Gallery label={`${project.title}, ${labels.mobile}`} images={p.mobileImages} orientation="portrait" /></>
        : <Gallery label={`${project.title} screenshot`} images={p.images} orientation={p.orientation} />}
    </section>
    <section className="two-col">
      <div><p className="eyebrow">{labels.context}</p><h2>{labels.problem}</h2><p className="muted">{text(p.problem)}</p></div>
      <div><p className="eyebrow">{labels.approach}</p><h2>{labels.solution}</h2><p className="muted">{text(p.solution)}</p></div>
    </section>
    <section>
      <p className="eyebrow">{labels.input}</p><h2>{labels.how}</h2>
      <ol className="steps">{p.flow.map((item, i) => <li key={item.id}><span>{String(i + 1).padStart(2, "0")}</span>{text(item)}</li>)}</ol>
    </section>
    {p.workflow && <section><p className="eyebrow">{labels.workflow}</p><h2>{labels.system}</h2><img className={typeof p.workflow === "string" ? "workflow" : "workflow tall"} src={typeof p.workflow === "string" ? p.workflow : text(p.workflow)} alt={`${labels.system}: ${project.title}`} /></section>}
    {p.features && <section><p className="eyebrow">{labels.featureMap}</p><h2>{labels.features}</h2><img className="workflow tall" src={text(p.features)} alt={`${labels.features}: ${project.title}`} /></section>}
    <section><p className="eyebrow">{labels.tools}</p><ul className="ptags">{p.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></section>
    {p.documents && <section><p className="eyebrow">{labels.documentation}</p><div className="docs">{p.documents.map((doc) => <a href={doc.href} target="_blank" rel="noreferrer" key={doc.href}><span>{text(doc.label)}</span><b>PDF ↗</b></a>)}</div></section>}
    <section className="detail-contact"><p>{labels.similar}</p><a className="cta" href={whatsappLink(language, project.title)} target="_blank" rel="noreferrer">{labels.discuss} ↗</a></section>
  </main><SiteFooter /></>;
}
