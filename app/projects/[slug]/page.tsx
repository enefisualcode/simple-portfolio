import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "../../../components/project-detail";

const slugs = ["blastdesk", "latihan-cpns", "finance-bot", "tbr-performance", "kabisat", "maulid-kabisat", "geprek-ajo"];

const projectMetadata: Record<string, { title: string; description: string }> = {
  blastdesk: { title: "BlastDesk: WhatsApp Message Dashboard", description: "Dashboard web privat untuk mengelola pengiriman pesan WhatsApp massal dengan jeda aman dan pemantauan progres." },
  "latihan-cpns": { title: "Latihan CPNS: Free SKD Tryout App", description: "Aplikasi latihan SKD CPNS gratis dengan timer CAT, pembahasan, dan pelacakan progres." },
  "finance-bot": { title: "Personal Finance Telegram Bot", description: "Telegram bot untuk mencatat pemasukan dan pengeluaran yang terhubung ke Google Sheets dan dashboard." },
  "tbr-performance": { title: "TBR Performance Dashboard", description: "Dashboard multi-staff untuk pencatatan closing, kunjungan, ranking, dan monitoring supervisor." },
  kabisat: { title: "KABISAT Alumni Website", description: "Website komunitas alumni dengan informasi organisasi, agenda, dan kegiatan." },
  "maulid-kabisat": { title: "Undangan Maulid KABISAT", description: "Undangan digital peringatan Maulid Nabi Muhammad SAW oleh KABISAT Angkatan Tujuh." },
  "geprek-ajo": { title: "AJO Ayam Geprek Partnership Website", description: "Landing page kemitraan F&B dengan informasi paket usaha dan CTA WhatsApp." },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectMetadata[slug];
  return project ? { title: project.title, description: project.description } : {};
}

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();
  return <ProjectDetail slug={slug} />;
}
