import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { LanguageProvider } from "../components/language-provider";

export const metadata: Metadata = {
  title: {
    default: "Nabil Falah | AI Automation & Web Solutions",
    template: "%s | Nabil Falah",
  },
  description: "Portfolio Nabil Falah: AI automation, Telegram bots, web dashboards, and practical digital solutions.",
  keywords: ["Nabil Falah", "AI automation", "Telegram bot", "web dashboard", "website developer", "digital solutions"],
  authors: [{ name: "Nabil Falah" }],
  creator: "Nabil Falah",
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Nabil Falah | AI Automation & Web Solutions",
    description: "AI automation, Telegram bots, web dashboards, and practical digital solutions.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary",
    title: "Nabil Falah | AI Automation & Web Solutions",
    description: "AI automation, Telegram bots, web dashboards, and practical digital solutions.",
  },
};

// Runs before first paint so a saved or system dark theme never flashes light.
const themeScript = `(function(){var t;try{t=localStorage.getItem("portfolio-theme")}catch(e){}document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Manrope:wght@400..700&display=swap" /></head><body><LanguageProvider>{children}</LanguageProvider><Analytics /></body></html>;
}
