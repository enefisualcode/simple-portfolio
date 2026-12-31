// Single source of truth for every project. Home, detail pages, and sitemap read from here.
export type Category = "Bots" | "Web apps" | "Automation";
export type Status = "Active" | "Running" | "In development" | "Done" | "Collection";
export type Localized = { id: string; en: string };
export type ProjectDetail = {
  kind: Localized; intro: Localized; problem: Localized; solution: Localized; flow: Localized[];
  tools: string[]; orientation: "portrait" | "landscape"; images: string[];
  workflow?: string | Localized; features?: Localized; documents?: { label: Localized; href: string }[];
  desktopImages?: string[]; mobileImages?: string[];
};
export type Project = {
  slug: string; title: string; benefit: Localized; description: string; metaDescription: string; tags: string[];
  cats: Category[]; status: Status; image: string; live: string; liveLabel: string; detail: ProjectDetail;
};

export const projects: Project[] = [
  {
    slug: "nefblast",
    title: "NefBlast: WhatsApp Message Dashboard",
    benefit: { id: "Kirim promo ke banyak pelanggan WhatsApp tanpa mengetik satu per satu.", en: "Send promos to many WhatsApp customers without typing them one by one." },
    description: "A web app for managing WhatsApp bulk messaging: link a device by QR code, import contacts from CSV, personalize each message, and send with safe delays while tracking progress.",
    metaDescription: "Dashboard web untuk mengelola pengiriman pesan WhatsApp massal dengan jeda aman dan pemantauan progres.",
    tags: [
      "Web App",
      "WhatsApp",
      "CSV Import",
      "Scheduling",
      "QR Link",
      "Self-hosted"
    ],
    cats: [
      "Web apps",
      "Automation"
    ],
    status: "Active",
    image: "/images/nefblast-thumbnail.webp",
    live: "https://nefblast.web.id/",
    liveLabel: "Open app",
    detail: {
      kind: {
        id: "Web App · WhatsApp · Automation",
        en: "Web App · WhatsApp · Automation"
      },
      intro: {
        id: "Dashboard untuk mengelola pengiriman pesan WhatsApp ke banyak kontak dengan lebih rapi dan aman.",
        en: "A dashboard for sending WhatsApp messages to many contacts in a tidier, safer way."
      },
      problem: {
        id: "Mengirim pesan satu per satu ke banyak kontak itu lambat, dan pengiriman terlalu cepat berisiko membuat nomor diblokir WhatsApp.",
        en: "Messaging many contacts one by one is slow, and sending too fast risks the number being blocked by WhatsApp."
      },
      solution: {
        id: "Aplikasi web yang mengirim pesan dari daftar kontak dengan jeda acak, jadwal, personalisasi nama, serta pemantauan progres dan kirim ulang untuk pesan yang gagal.",
        en: "A web app that sends messages from a contact list with randomized delays, scheduling, name personalization, progress monitoring, and retry for failed messages."
      },
      flow: [
        {
          id: "Masuk dengan akun, lalu tautkan WhatsApp lewat kode QR (Perangkat tertaut).",
          en: "Sign in, then link WhatsApp by scanning a QR code (Linked devices)."
        },
        {
          id: "Unggah kontak dari CSV dan pilih kolom nama serta nomor telepon.",
          en: "Upload contacts from a CSV file and choose the name and phone columns."
        },
        {
          id: "Tulis pesan teks atau gambar, personalisasi dengan {nama}, atur jadwal dan jeda aman.",
          en: "Write a text or image message, personalize it with {nama}, and set a schedule and safe delay."
        },
        {
          id: "Pantau progres, jeda atau hentikan pengiriman, lalu kirim ulang yang gagal.",
          en: "Track progress, pause or stop the run, then retry the failed ones."
        }
      ],
      tools: [
        "React",
        "Vite",
        "REST API",
        "WhatsApp device linking (QR)",
        "CSV import",
        "Nginx",
        "Ubuntu server"
      ],
      orientation: "landscape",
      images: [
        "/images/nefblast-thumbnail.webp"
      ],
      workflow: { id: "/images/workflow-nefblast-id.svg", en: "/images/workflow-nefblast-en.svg" },
      features: { id: "/images/features-nefblast-id.svg", en: "/images/features-nefblast-en.svg" }
    }
  },
  {
    slug: "latihan-cpns",
    title: "Latihan CPNS: Free SKD Tryout App",
    benefit: { id: "Latihan soal CPNS gratis dengan timer dan pembahasan, kapan saja.", en: "Practice for the CPNS exam for free, with a timer and explanations, any time." },
    description: "A free CPNS exam practice platform with 11 tryout packages of 110 questions, a 100-minute CAT-style timer, explanations for every question, and progress tracking.",
    metaDescription: "Aplikasi latihan SKD CPNS gratis dengan timer CAT, pembahasan, dan pelacakan progres.",
    tags: [
      "Web App",
      "React",
      "Supabase",
      "Google Login",
      "PWA",
      "SEO"
    ],
    cats: [
      "Web apps"
    ],
    status: "Active",
    image: "/images/latihan-cpns-thumbnail.webp",
    live: "https://latihancpns.site/",
    liveLabel: "Open app",
    detail: {
      kind: {
        id: "Web App · Edukasi · Try Out",
        en: "Web App · Education · Tryout"
      },
      intro: {
        id: "Platform latihan SKD CPNS gratis dengan soal berwaktu ala CAT, lengkap dengan pembahasan.",
        en: "A free CPNS SKD practice platform with CAT-style timed questions and explanations."
      },
      problem: {
        id: "Peserta CPNS butuh tempat latihan yang menyerupai ujian sesungguhnya, dengan pembahasan dan pelacakan kemajuan, tanpa biaya.",
        en: "CPNS candidates need practice that feels like the real exam, with explanations and progress tracking, at no cost."
      },
      solution: {
        id: "Aplikasi web yang menyediakan 11 paket try out (110 soal per paket), latihan per sub tes, timer CAT, skor terhadap passing grade, serta riwayat dan progres per pengguna.",
        en: "A web app offering 11 tryout packages (110 questions each), per-subtest practice, a CAT timer, scoring against the passing grade, and per-user history and progress."
      },
      flow: [
        {
          id: "Pilih paket try out atau latihan per sub tes (TWK, TIU, TKP).",
          en: "Pick a tryout package or practice by subtest (TWK, TIU, TKP)."
        },
        {
          id: "Kerjakan soal dengan timer CAT 100 menit yang berjalan real time.",
          en: "Answer questions under a real-time, 100-minute CAT timer."
        },
        {
          id: "Lihat skor dibandingkan passing grade dan baca pembahasan setiap soal.",
          en: "See your score against the passing grade and read the explanation for each question."
        },
        {
          id: "Login dengan email atau Google agar riwayat, XP, dan streak tersimpan.",
          en: "Sign in with email or Google so history, XP, and streak are saved."
        }
      ],
      tools: [
        "React",
        "Vite",
        "Supabase Auth",
        "Supabase Postgres",
        "Google Login",
        "Framer Motion",
        "PWA",
        "Vercel"
      ],
      orientation: "landscape",
      images: [
        "/images/latihan-cpns-thumbnail.webp"
      ]
    }
  },
  {
    slug: "finance-bot",
    title: "Personal Finance Telegram Bot",
    benefit: { id: "Catat pemasukan dan pengeluaran cukup lewat chat Telegram.", en: "Record income and expenses just by chatting on Telegram." },
    description: "A Telegram bot for recording income and expenses faster. Data is saved to Google Sheets and monitored through a simple web dashboard.",
    metaDescription: "Telegram bot untuk mencatat pemasukan dan pengeluaran yang terhubung ke Google Sheets dan dashboard.",
    tags: [
      "Telegram",
      "Google Sheets",
      "Web Dashboard",
      "Automation"
    ],
    cats: [
      "Bots",
      "Automation"
    ],
    status: "Running",
    image: "/images/finance-bot-thumbnail.webp",
    live: "https://t.me/nefinancebot",
    liveLabel: "Open bot",
    detail: {
      kind: {
        id: "Telegram Bot · Automation · Dashboard",
        en: "Telegram Bot · Automation · Dashboard"
      },
      intro: {
        id: "Pencatatan keuangan pribadi yang lebih cepat lewat percakapan singkat di Telegram.",
        en: "Faster personal finance tracking through a short Telegram conversation."
      },
      problem: {
        id: "Mencatat pemasukan dan pengeluaran secara konsisten sering terasa merepotkan ketika harus membuka aplikasi atau spreadsheet secara manual.",
        en: "Consistently recording income and expenses feels tedious when it requires opening an app or spreadsheet manually."
      },
      solution: {
        id: "Bot menerima catatan sederhana dari Telegram, merapikan data ke Google Sheets, lalu membuat ringkasan yang mudah dipantau melalui dashboard.",
        en: "The bot receives a simple Telegram note, organizes it in Google Sheets, and creates a summary that is easy to monitor through a dashboard."
      },
      flow: [
        {
          id: "Kirim catatan pemasukan atau pengeluaran lewat Telegram",
          en: "Send an income or expense note through Telegram"
        },
        {
          id: "Bot membaca format dan mengelompokkan transaksi",
          en: "The bot reads the format and groups the transaction"
        },
        {
          id: "Data tersimpan otomatis di Google Sheets",
          en: "Data is saved automatically in Google Sheets"
        },
        {
          id: "Dashboard menampilkan ringkasan yang relevan",
          en: "The dashboard displays a relevant summary"
        }
      ],
      tools: [
        "Telegram",
        "Google Sheets",
        "Web Dashboard",
        "Automation"
      ],
      orientation: "portrait",
      images: [
        "/images/bot-keuangan1.webp",
        "/images/bot-keuangan2.webp",
        "/images/bot-keuangan3.webp"
      ],
      workflow: "/images/workflow-finance.svg",
      documents: [
        {
          label: {
            id: "Dokumentasi Bahasa Indonesia",
            en: "Indonesian Documentation"
          },
          href: "/docs/personal-finance-bot-documentation-id.pdf"
        },
        {
          label: {
            id: "Dokumentasi Bahasa Inggris",
            en: "English Documentation"
          },
          href: "/docs/personal-finance-bot-documentation-en.pdf"
        }
      ]
    }
  },
  {
    slug: "tbr-performance",
    title: "TBR Performance Dashboard",
    benefit: { id: "Pantau pencapaian dan kunjungan tim dari satu dashboard.", en: "Track your team's closings and visits from one dashboard." },
    description: "A multi-staff dashboard for recording closings, visit documentation, rankings, and supervisor monitoring in one workflow.",
    metaDescription: "Dashboard multi-staff untuk pencatatan closing, kunjungan, ranking, dan monitoring supervisor.",
    tags: [
      "Web App",
      "Supabase",
      "Dashboard",
      "Authentication",
      "Photo Upload"
    ],
    cats: [
      "Web apps",
      "Automation"
    ],
    status: "Active",
    image: "/images/tbr-performance/tbr-login-hero-v2.webp",
    live: "https://github.com/enefisualcode/report-tbr",
    liveLabel: "View source",
    detail: {
      kind: {
        id: "Web App · Reporting · Team Dashboard",
        en: "Web App · Reporting · Team Dashboard"
      },
      intro: {
        id: "Dashboard multi-staff untuk mencatat closing, dokumentasi kunjungan, ranking, dan monitoring supervisor dalam satu workflow.",
        en: "A multi-staff dashboard for recording closings, visit documentation, rankings, and supervisor monitoring in one workflow."
      },
      problem: {
        id: "Tim membutuhkan satu ruang kerja untuk mencatat aktivitas lapangan, memantau pencapaian, dan melihat performa setiap staff tanpa rekap manual.",
        en: "The team needed one workspace to record field activity, monitor achievements, and review each staff member's performance without manual recaps."
      },
      solution: {
        id: "Aplikasi dashboard dengan autentikasi berbasis role, input closing, dokumentasi kunjungan, ranking, riwayat laporan, serta monitoring supervisor yang terhubung ke Supabase.",
        en: "A dashboard application with role-based authentication, closing input, visit documentation, rankings, report history, and supervisor monitoring powered by Supabase."
      },
      flow: [
        {
          id: "Staff login dan memilih aktivitas yang ingin dicatat",
          en: "Staff log in and choose the activity to record"
        },
        {
          id: "Closing atau kunjungan disimpan dari dashboard",
          en: "Closings or visits are saved from the dashboard"
        },
        {
          id: "Data diringkas menjadi ranking dan grafik performa",
          en: "Data is summarized into rankings and performance charts"
        },
        {
          id: "Supervisor memantau performa tim dari dashboard khusus",
          en: "Supervisors monitor team performance from a dedicated dashboard"
        }
      ],
      tools: [
        "Web App",
        "Supabase",
        "Authentication",
        "Dashboard",
        "Photo Upload"
      ],
      orientation: "landscape",
      images: [],
      desktopImages: [
        "/images/tbr-performance/dashboard-desktop-dummy-full.webp",
        "/images/tbr-performance/closing-desktop-full.webp",
        "/images/tbr-performance/history-desktop-dummy-full.webp",
        "/images/tbr-performance/ranking-desktop-dummy-full.webp",
        "/images/tbr-performance/visits-desktop-dummy-full.webp"
      ],
      mobileImages: [
        "/images/tbr-performance/dashboard-mobile-dummy-full.webp",
        "/images/tbr-performance/dashboard-mobile-dummy.webp",
        "/images/tbr-performance/closing-mobile-dummy-full.webp",
        "/images/tbr-performance/history-mobile-dummy-full.webp",
        "/images/tbr-performance/history-mobile-dummy.webp",
        "/images/tbr-performance/ranking-mobile-full.webp",
        "/images/tbr-performance/visits-mobile-dummy-full.webp",
        "/images/tbr-performance/visits-mobile-dummy.webp"
      ]
    }
  },
  {
    slug: "kabisat",
    title: "KABISAT Alumni Website",
    benefit: { id: "Informasi, kegiatan, dan struktur komunitas alumni di satu website.", en: "Alumni community news, events, and structure on one website." },
    description: "An alumni website for KABISAT 07, presenting community information, organization structure, programs, events, and alumni activities.",
    metaDescription: "Website komunitas alumni dengan informasi organisasi, agenda, dan kegiatan.",
    tags: [
      "Website",
      "Domain",
      "Search Console",
      "Sitemap",
      "Basic SEO",
      "Visitor Analytics"
    ],
    cats: [
      "Web apps"
    ],
    status: "Active",
    image: "/images/kabisat-hero-thumbnail.webp",
    live: "https://www.kabisat.site/",
    liveLabel: "Visit website",
    detail: {
      kind: {
        id: "Website · Community",
        en: "Website · Community"
      },
      intro: {
        id: "Ruang digital untuk menyatukan informasi, cerita, dan kegiatan alumni KABISAT Angkatan Tujuh.",
        en: "A digital space bringing together the information, stories, and activities of KABISAT 07 alumni."
      },
      problem: {
        id: "Informasi komunitas, program, agenda, dan struktur organisasi perlu memiliki satu tempat yang rapi dan mudah diakses.",
        en: "Community information, programs, events, and organization structure needed one clear and accessible home."
      },
      solution: {
        id: "Website komunitas yang responsif untuk menampilkan identitas alumni, agenda, program, serta perkembangan aktivitas dalam satu pengalaman yang mudah dipahami.",
        en: "A responsive community website presenting the alumni identity, events, programs, and activity updates in one clear experience."
      },
      flow: [
        {
          id: "Pengunjung membuka halaman komunitas",
          en: "Visitors open the community page"
        },
        {
          id: "Informasi program dan agenda disajikan terstruktur",
          en: "Program and event information is presented clearly"
        },
        {
          id: "Cerita dan perkembangan kegiatan dapat diperbarui",
          en: "Stories and activity updates can be refreshed"
        },
        {
          id: "Komunitas memiliki pusat informasi yang mudah diakses",
          en: "The community has an accessible information hub"
        }
      ],
      tools: [
        "Website",
        "Domain",
        "Search Console",
        "Sitemap",
        "Basic SEO",
        "Visitor Analytics"
      ],
      orientation: "landscape",
      images: [
        "/images/web-kbst.webp"
      ]
    }
  },
  {
    slug: "maulid-kabisat",
    title: "Undangan Maulid KABISAT",
    benefit: { id: "Undangan acara digital yang mudah dibagikan lewat tautan.", en: "A digital event invitation that is easy to share as a link." },
    description: "A digital invitation for KABISAT 07's commemoration of the Prophet Muhammad's birthday.",
    metaDescription: "Undangan digital peringatan Maulid Nabi Muhammad SAW oleh KABISAT Angkatan Tujuh.",
    tags: [
      "Website",
      "Digital Invitation",
      "Event"
    ],
    cats: [
      "Web apps"
    ],
    status: "Done",
    image: "/images/maulid-kabisat-thumbnail.webp",
    live: "https://enefisualcode.github.io/invitation-maulid-kabisat/",
    liveLabel: "Visit website",
    detail: {
      kind: {
        id: "Website · Undangan Digital",
        en: "Website · Digital Invitation"
      },
      intro: {
        id: "Undangan digital untuk peringatan Maulid Nabi Muhammad SAW oleh KABISAT Angkatan Tujuh.",
        en: "A digital invitation for KABISAT 07's commemoration of the Prophet Muhammad's birthday."
      },
      problem: {
        id: "Informasi acara Maulid perlu disampaikan dengan cara yang hangat, jelas, dan mudah dibagikan kepada para undangan.",
        en: "Maulid event information needed to be shared with invitees in a warm, clear, and accessible way."
      },
      solution: {
        id: "Website undangan bernuansa Islami yang menyajikan identitas acara dan pesan peringatan Maulid dalam satu halaman yang mudah diakses.",
        en: "An Islamic-themed invitation website that presents the event identity and Maulid message in one accessible page."
      },
      flow: [
        {
          id: "Undangan dibagikan melalui tautan digital",
          en: "The invitation is shared through a digital link"
        },
        {
          id: "Penerima membuka halaman undangan",
          en: "Recipients open the invitation page"
        },
        {
          id: "Informasi dan pesan acara ditampilkan dengan jelas",
          en: "Event information and messages are presented clearly"
        },
        {
          id: "Undangan mudah diakses dari berbagai perangkat",
          en: "The invitation is easy to access from any device"
        }
      ],
      tools: [
        "Website",
        "Digital Invitation",
        "Event"
      ],
      orientation: "landscape",
      images: [
        "/images/maulid-kabisat-thumbnail.webp"
      ]
    }
  },
  {
    slug: "geprek-ajo",
    title: "AJO Ayam Geprek Partnership Website",
    benefit: { id: "Calon mitra bisa memahami paket usaha lalu langsung bertanya lewat WhatsApp.", en: "Prospective partners can understand the package and ask right away on WhatsApp." },
    description: "A partnership landing page for AJO Ayam Geprek, explaining the Rp9 million starter package, inclusions, onboarding flow, FAQ, and WhatsApp CTA.",
    metaDescription: "Landing page kemitraan F&B dengan informasi paket usaha dan CTA WhatsApp.",
    tags: [
      "Website",
      "Landing Page",
      "F&B",
      "Copywriting",
      "WhatsApp CTA"
    ],
    cats: [
      "Web apps"
    ],
    status: "Done",
    image: "/images/geprek-ajo-hero.webp",
    live: "https://enefisualcode.github.io/geprek-ajo/",
    liveLabel: "Visit website",
    detail: {
      kind: {
        id: "Website · Landing Page · Kemitraan",
        en: "Website · Landing Page · Partnership"
      },
      intro: {
        id: "Landing page untuk memperkenalkan peluang kemitraan kuliner AJO Ayam Geprek mulai dari Rp9 juta.",
        en: "A landing page introducing the AJO Ayam Geprek food partnership opportunity from Rp9 million."
      },
      problem: {
        id: "Calon mitra membutuhkan satu halaman yang jelas untuk memahami modal awal, isi paket, dukungan, dan langkah memulai usaha.",
        en: "Potential partners need one clear page to understand the starting investment, package inclusions, support, and steps to get started."
      },
      solution: {
        id: "Landing page responsif dengan struktur informasi yang terarah: alasan bermitra, detail paket, target mitra, alur 5 langkah, galeri, FAQ, dan CTA WhatsApp.",
        en: "A responsive landing page with a clear information structure: partnership benefits, package details, target partners, a five-step flow, gallery, FAQ, and WhatsApp CTA."
      },
      flow: [
        {
          id: "Pengunjung mengenal peluang kemitraan AJO",
          en: "Visitors discover the AJO partnership opportunity"
        },
        {
          id: "Detail paket mulai Rp9 juta dijelaskan dengan ringkas",
          en: "The Rp9 million starter package is explained clearly"
        },
        {
          id: "Alur mulai usaha dan dukungan operasional ditampilkan",
          en: "The onboarding flow and operational support are presented"
        },
        {
          id: "Pengunjung menghubungi tim melalui WhatsApp",
          en: "Visitors contact the team through WhatsApp"
        }
      ],
      tools: [
        "Website",
        "Landing Page",
        "F&B",
        "Copywriting",
        "WhatsApp CTA"
      ],
      orientation: "landscape",
      images: [
        "/images/ajo-poster.webp"
      ]
    }
  }
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
