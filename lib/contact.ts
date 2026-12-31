import type { Language } from "../components/language-provider";

const greeting = {
  id: "Halo Nabil, saya lihat portfolio Anda dan ingin konsultasi tentang ",
  en: "Hi Nabil, I saw your portfolio and would like to talk about ",
};

export const whatsappLink = (language: Language, topic = "") =>
  `https://wa.me/6281292231528?text=${encodeURIComponent(greeting[language] + topic)}`;
