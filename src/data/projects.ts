import { Project } from '@/types';

export const PROJECTS_DATA: Project[] = [
  // ----------------------------------------------------------------------------
  // PROYEK 1: JOVIX AI (WEB AI BUSINESS ANALYTICS)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-jovix-ai',
    title: 'Jovix AI — Web AI Business Analytics',
    slug: 'jovix-ai-business-analytics',
    tagline:
      'Analitik bisnis berbasis AI yang mengubah PDF, CSV, dan Excel menjadi dashboard KPI terverifikasi bukti dan Copilot strategis.',
    category: 'Full-Stack & AI',
    subCategories: ['AI & Machine Learning', 'Full-Stack', 'Cloud & DevOps'],
    status: 'maintained',
    featured: true,
    order: 1,

    timeline: {
      startDate: '2026-12-09',
      endDate: '2026-12-30',
      duration: '3 minggu (21 hari)',
    },
    publishedAt: '2026-12-30T00:00:00Z',
    updatedAt: '2026-12-30T00:00:00Z',

    summary:
      'Mengubah laporan keuangan dan penjualan mentah (PDF, CSV, XLSX) menjadi dashboard KPI berkutipan bukti verbatim. Dibangun di atas Next.js 16 BFF, Python FastAPI AI Engine, dan 24 policy PostgreSQL RLS untuk 8 vertikal industri.',
    description:
      'Jovix AI mengubah dokumen operasional mentah—laporan keuangan PDF, ekspor POS CSV, dan Excel—menjadi dashboard KPI terverifikasi bukti serta Jovix Copilot berbasis teks dan suara. Ditujukan bagi founder, UMKM berkembang, dan operator di 8 industri (F&B, Retail, E-Commerce, SaaS, Services, Manufacturing, Healthcare) untuk audit margin, deteksi kebocoran biaya, dan proyeksi skenario instan tanpa tim data maupun setup BI rumit.',

    architectureOverview:
      'Dua layanan terpisah: Next.js 16 App Router BFF (Neon Auth, private S3 storage, transaksi atomik PostgreSQL dengan 24 policy Force RLS) dan stateless Python FastAPI AI Engine. Ingesti berjalan asinkron via presigned URL 5 menit berproteksi SSRF, 4-Stage Anti-Hallucination Pipeline, dan mesin 37 KPI deterministik; Copilot mengalirkan SSE stream stateful lewat Google Gemini Interactions API dengan sinkronisasi Context Delta.',
    problemStatement:
      '1. Rekap Manual & Spreadsheet Rapuh: Data penjualan dan biaya tersebar di PDF, CSV, dan Excel tak seragam; audit manual menyita berjam-jam tiap minggu dan rumus mudah rusak saat struktur kolom berubah.\n2. Kebocoran Margin & Halusinasi AI Generik: Kenaikan omzet kerap menutupi erosi laba (promo tak terkontrol, biaya bengkak, tagihan ganda), sementara LLM generik rentan mengarang angka, salah skala (ribuan vs jutaan), dan keliru menghitung akuntansi.\n3. Dashboard BI Konvensional Pasif: Grafik statis hanya memajang angka lampau tanpa menjelaskan akar penyebab, kutipan halaman PDF asli, maupun simulasi dampak keputusan.\n4. Enterprise BI Butuh Tim Khusus: Platform BI tradisional menuntut data engineer, ETL panjang, dan kurva belajar tinggi sehingga tak praktis bagi founder atau operator.',
    solution:
      '1. Ingesti Privat & Ekstraksi 4-Tahap Anti-Halusinasi: File disimpan di bucket privat lalu diproses via triage halaman PDF dan parsing lokal CSV/XLSX. Gemini hanya mengekstrak fakta mentah plus kutipan verbatim dan nomor halaman (Evidence Gate); validasi skala dan 37 KPI dihitung deterministik di Python & TypeScript—nol matematika karangan AI.\n2. Dashboard KPI dengan Provenance & Kontrol Penuh: Tiap metrik menampilkan lencana sumber dan kutipan asli. Baris tak terpetakan (Unmapped Line Item), konflik antar dokumen (Metric Conflict), atau metrik terkunci bisa dipetakan ulang maupun di-override langsung dengan jejak audit.\n3. Copilot Stateful, Simulasi Deterministik & Suara: Tersinkron live ke Context Digest via Gemini Interactions API. Proyeksi 1–12 periode (Conservative, Baseline, Optimistic) dan simulasi What-If dihitung oleh deterministic tools, plus Hybrid Voice Dictation multibahasa tanpa menyimpan rekaman audio.\n4. Workspace 3D Ringan, Terisolasi & Installable: Dashboard 5 tab VisionOS 3D Spatial Layered Glass (8 tema) tanpa WebGL, terisolasi per tenant lewat 24 policy PostgreSQL RLS, dan dapat diinstal sebagai PWA.',

    keyLearnings: [
      'Pisahkan pemahaman semantik LLM (ekstraksi fakta + kutipan bukti) dari kebenaran numerik (mesin akuntansi deterministik) agar analitik AI bisa diaudit dan bebas halusinasi.',
      'Isolasi multi-tenant wajib defense-in-depth: Force RLS di engine PostgreSQL, cek magic bytes & zip/XXE bomb saat upload, SSRF host + DNS guard, hingga prompt-injection escaping.',
      'Keandalan produksi ditentukan oleh failure modes: wakeup retry cold start, model fallback + cooldown tracker, pemulihan stateful chain dari Postgres, batas payload 4 MB, dan header cache ketat.',
    ],

    challenges: [
      {
        title: 'Halusinasi Angka, Salah Skala & Kolisi Pemetaan PDF Heterogen',
        problem:
          'PDF bisnis hadir sebagai scan, multi-halaman, format angka ID/internasional, nilai negatif bertanda kurung, skala "ribuan/jutaan", dan tabel multi-periode. Menghitung KPI lewat LLM memicu halusinasi, sedangkan UI pemetaan Unmapped Line Item sempat mengalami kolisi default target antar baris.',
        solution:
          'Memisahkan ekstraksi dan kalkulasi dalam 4-Stage Pipeline: triage halaman finansial di Python, Evidence Gate wajib kutipan verbatim dari Gemini, lalu validasi skala, deteksi konflik, dan derivasi 37 KPI deterministik di Python & TypeScript plus penjagaan default-target & mapped badge di UI.',
        result:
          'Angka tanpa kutipan ditolak otomatis, file non-finansial diblokir, nol eksplisit aman dari zero-division, dan seluruh skenario dikunci 28 automated unit & regression tests.',
      },
      {
        title: 'Reliabilitas Bridge Serverless (Vercel ↔ Railway/Render), Rate Limit & Copilot Chain',
        problem:
          'Container AI Engine rentan cold start (502/503/504), URL env rawan salah format, kuota Gemini (429) bisa penuh tiba-tiba, dan sesi Interactions API bisa kedaluwarsa atau tak sinkron saat angka dashboard diubah mid-session.',
        solution:
          'Membangun parser konfigurasi self-healing, wakeup retry otomatis (502/503/504), sequential model fallback chain dengan per-model cooldown tracker (429/503), auto-recovery dari riwayat Postgres, serta injeksi Context Delta otomatis saat metrik berubah.',
        result:
          'Ingesti dokumen dan SSE streaming Copilot tetap stabil menembus cold start, rate limit, dan perubahan data real-time tanpa memutus percakapan.',
      },
      {
        title: 'VisionOS 3D Spatial Layered Glass & Maskot SVG 60fps Tanpa WebGL',
        problem:
          'Three.js atau React spring per kartu membebani bundle, memicu re-render tiap gerakan kursor, membuat teks blur pada 3D transform bersarang, dan menimbulkan double-tilt saat scrubbing grafik.',
        solution:
          'Membuat pointer engine 3D tanpa dependensi (1 delegated listener di root + lazy rAF lerp, 0% idle CPU), normalisasi sudut tilt sesuai lebar kartu, damping otomatis kartu induk (0.35x) & zona grafik (0.25x), pemisahan animasi masuk Framer Motion dari hover 3D CSS, serta kalibrasi origin sendi SVG di GSAP.',
        result:
          'Kaca 3D berlapis dan maskot berjalan 60fps di 8 tema, ringan di laptop menengah, aman di perangkat sentuh mobile, dan patuh prefers-reduced-motion.',
      },
    ],

    features: [
      {
        title: 'Onboarding Studio Multi-Mode & Private Ingestion',
        description:
          'Mode Document, Guided, dan Hybrid untuk 8 industri & 5 mata uang (IDR, USD, SGD, MYR, EUR), validasi magic bytes, proteksi zip/XXE bomb, dan live workspace preview.',
        icon: 'UploadCloud',
      },
      {
        title: '4-Stage Anti-Hallucination & 37-KPI Engine',
        description:
          'Triage halaman PDF finansial, wajib kutipan verbatim (Evidence Gate), deteksi skala & kurung negatif, targeted retry, serta kalkulasi 37 KPI deterministik lintas istilah ID–EN.',
        icon: 'FileCheck2',
      },
      {
        title: '5-Tab VisionOS 3D Spatial Glass Dashboard',
        description:
          'Tab Overview, Financials, AI Insights, Data Sources, dan Settings dalam 8 tema dengan Metric Provenance, pemetaan Unmapped Items, dan resolusi Metric Conflict.',
        icon: 'LayoutDashboard',
      },
      {
        title: 'Jovix Business Copilot & What-If Forecasting',
        description:
          'Mode Floating Side-Drawer dan Full Workspace via Gemini Interactions API dengan riwayat persisten, Context Delta, proyeksi 1–12 periode 3 skenario, dan simulasi What-If deterministik.',
        icon: 'Bot',
      },
      {
        title: 'Ephemeral Voice Dictation & Maskot GSAP 60fps',
        description:
          'Dikte suara multibahasa (termasuk campur ID–EN) diproses sementara tanpa menyimpan rekaman audio, dipadukan maskot hiu SVG reaktif kursor dan level mikrofon.',
        icon: 'Mic',
      },
      {
        title: 'Multi-Tenant RLS Security & Installable PWA',
        description:
          'Isolasi 24 policy Force RLS, SSRF host + DNS public-IP guard, prompt-injection escaping, HTTP security headers ketat, dan instalasi PWA offline-ready.',
        icon: 'ShieldCheck',
      },
    ],

    techStack: [
      {
        name: 'Next.js 16',
        category: 'frontend',
        icon: 'SiNextdotjs',
        version: '16.5.3',
        purpose:
          'App Router BFF, React 19, TypeScript 5 strict, Cache Components, Partial Prefetching, dan SSE streaming proxy.',
        isPrimary: true,
      },
      {
        name: 'Python FastAPI',
        category: 'backend',
        icon: 'SiFastapi',
        version: '0.115+',
        purpose:
          'AI microservice stateless (Python 3.12, Uvicorn, Pydantic 2.10, HTTPX) untuk 4-stage pipeline, parser PDF/CSV/XLSX (pypdf, pdfplumber, openpyxl), dan mesin 37 KPI deterministik.',
        isPrimary: true,
      },
      {
        name: 'Google Gemini',
        category: 'ai-ml',
        icon: 'SiGooglegemini',
        version: 'GenAI SDK 3.12+',
        purpose:
          'Ekstraksi multimodal berbasis Evidence Gate, stateful Interactions API, deterministic forecast tools, fallback chain + cooldown tracker, dan transkripsi audio ephemeral.',
        isPrimary: true,
      },
      {
        name: 'Neon Postgres',
        category: 'database',
        icon: 'SiPostgresql',
        purpose:
          '6 tabel bisnis dengan 24 policy Force RLS (peran non-bypass), Neon Auth 0.8, Neon Realtime 0.2, dan private Object Storage S3-compatible.',
        isPrimary: true,
      },
      {
        name: 'Tailwind & GSAP',
        category: 'styling',
        icon: 'SiTailwindcss',
        version: '4.3 / 3.15',
        purpose:
          'UI Swiss editorial & VisionOS 3D Spatial Glass (8 tema, pointer 3D 0% idle CPU), Framer Motion, Radix UI, dan maskot SVG 60fps.',
      },
      {
        name: 'Vercel AI SDK',
        category: 'tooling',
        icon: 'SiVercel',
        version: '7.x',
        purpose:
          'Streaming & Neon AI SDK Provider 1.5 selaras kontrak skema ketat antara Next.js BFF dan FastAPI AI Engine.',
      },
      {
        name: 'Docker & PWA',
        category: 'devops',
        icon: 'SiDocker',
        purpose:
          'Non-root Python slim container (locked uv), 28 automated pytest-asyncio, offline Service Worker, dan deploy Vercel + Railway/Render.',
      },
    ],
    tags: [
      'Next.js 16',
      'FastAPI',
      'Python',
      'Google Gemini',
      'PostgreSQL RLS',
      'TypeScript',
      'AI Analytics',
      'GSAP',
      'Docker',
      'PWA',
    ],

    links: {
      demo: 'https://jovix-teal.vercel.app',
      repository: {
        url: 'https://github.com/Jovan-SW/web_ai_business_analytics',
        provider: 'github',
        isPrivate: false,
      },
      caseStudy: '/projects/jovix-ai-business-analytics',
    },

    media: {
      thumbnail: {
        url: '/projects/jovixAi/thumbnail.png',
        alt: 'Jovix AI — Landing Page Swiss Editorial & Platform Web AI Business Analytics',
      },
      banner: {
        url: '/projects/jovixAi/thumbnail.png',
        alt: 'Jovix AI Web AI Business Analytics Showcase Banner',
      },
      gallery: [
        {
          id: 'jovix-landing',
          type: 'image',
          aspectRatio: '16/9',
          url: '/projects/jovixAi/thumbnail.png',
          alt: 'Landing Page Swiss Editorial Jovix AI dengan Status PWA Terinstal',
          caption:
            'Landing page Swiss editorial menampilkan proposisi audit margin, deteksi kebocoran biaya, dan status PWA terinstal.',
        },
        {
          id: 'jovix-dashboard',
          type: 'image',
          aspectRatio: '16/9',
          url: '/projects/jovixAi/dashboard.png',
          alt: 'Dashboard 5-Tab VisionOS 3D Spatial Glass dengan Provenance Bukti PDF',
          caption:
            'Dashboard eksekutif: deteksi skala otomatis (JUTAAN ×1.000.000), 10/10 cakupan KPI inti, kutipan sumber PDF, dan grafik alokasi biaya.',
        },
        {
          id: 'jovix-copilot',
          type: 'image',
          aspectRatio: '16/9',
          url: '/projects/jovixAi/agent.png',
          alt: 'Workspace Penuh Jovix Business Copilot dengan Input Suara & Maskot GSAP',
          caption:
            'Jovix Copilot stateful dengan riwayat persisten, dikte suara multibahasa, pemicu proyeksi 3 bulan, dan maskot hiu SVG GSAP.',
        },
        {
          id: 'jovix-onboarding',
          type: 'image',
          aspectRatio: '4/3',
          url: '/projects/jovixAi/business-onboarding.png',
          alt: 'Workspace Onboarding Studio Multi-Mode & Live Workspace Preview',
          caption:
            'Onboarding Studio (Document, Guided, Hybrid) dengan unggah privat PDF/CSV/XLSX maks. 4 MB dan pratinjau metrik serta AI Readiness live.',
        },
        {
          id: 'jovix-mobile',
          type: 'image',
          aspectRatio: '9/16',
          url: '/projects/jovixAi/mobile-view.png',
          alt: 'Tampilan Mobile PWA Jovix AI — Kartu KPI Terverifikasi & Floating Dock',
          caption:
            'Tampilan mobile PWA responsif dengan notifikasi verifikasi skala, kartu KPI berkutipan halaman, dan floating dock navigasi.',
        },
      ],
    },

    role: 'Solo Full-Stack & AI Systems Engineer',
    responsibilities: [
      'Merancang skema multi-tenant PostgreSQL (5 migrasi SQL, 6 tabel, 24 policy Force RLS via peran non-bypass), Neon Auth, dan private S3 object storage.',
      'Membangun microservice Python FastAPI: 4-Stage Anti-Hallucination Pipeline, Evidence Gate, parser PDF/CSV/XLSX aman, mesin 37 KPI deterministik ID–EN, dan proteksi SSRF.',
      'Mengembangkan Jovix Copilot stateful di Google Gemini Interactions API (SSE, auto-recovery, Context Delta), forecast & what-if deterministik, dikte suara ephemeral, dan maskot SVG GSAP 60fps.',
      'Mendesain landing page Swiss editorial, Onboarding Studio, dashboard 5 tab VisionOS 3D Spatial Glass (8 tema, 0% idle CPU tanpa WebGL), PWA offline, Docker, dan 28 automated pytest.',
    ],
    teamSize: 'Solo Creator',

    metrics: [
      {
        label: 'Mesin Akuntansi Anti-Halusinasi',
        value: '37 KPI · 28 Tests',
        description:
          'Pipeline 4-tahap Evidence Gate (kutipan verbatim + halaman), 23 metrik mentah + 14 rasio derivasi EN–ID, dikunci 28 automated pytest.',
        trend: 'up',
      },
      {
        label: 'Arsitektur Multi-Tenant End-to-End',
        value: '24 RLS · 15 APIs',
        description:
          '58.000+ baris TypeScript, Python & SQL dalam 21 hari solo: 11 Next.js BFF + 4 FastAPI endpoints, 6 tabel Force RLS, dan private S3 storage.',
        trend: 'up',
      },
      {
        label: '3D Spatial Glass, Copilot & PWA',
        value: '0% Idle CPU · 60fps',
        description:
          'Dashboard 5 tab & 8 tema tanpa WebGL, Copilot Gemini Interactions API + Voice Dictation ephemeral, dan instalasi PWA.',
        trend: 'up',
      },
    ],

    seo: {
      metaTitle: 'Jovix AI — Web AI Business Analytics | Studi Kasus Full-Stack & AI',
      metaDescription:
        'Studi kasus Jovix AI: platform Web AI Business Analytics berbasis Next.js 16, Python FastAPI, 4-Stage Anti-Hallucination Pipeline, 24 policy PostgreSQL RLS, dan VisionOS 3D Spatial Glass oleh Jovan Sebastian William.',
      keywords: [
        'Jovix AI',
        'AI Business Analytics',
        'Next.js 16',
        'Python FastAPI',
        'PostgreSQL RLS',
        'Google Gemini Interactions API',
        'Anti-Hallucination AI Pipeline',
      ],
    },
  },

  // ----------------------------------------------------------------------------
  // PROYEK 2: JOVIQUE (E-COMMERCE NEXT.JS)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-jovique-official',
    title: 'Jovique Official Store',
    slug: 'jovique-official-store',
    tagline: 'Platform e-commerce D2C busana kontemporer dengan performa cepat, katalog dinamis, dan checkout terpadu.',
    category: 'Full-Stack',
    subCategories: ['Frontend', 'UI/UX Design'],
    status: 'completed',
    featured: true,
    order: 2,

    timeline: {
      startDate: '2026-09-07',
      endDate: '2026-09-20',
      duration: '2 minggu (14 hari)',
    },
    publishedAt: '2026-09-20T00:00:00Z',
    updatedAt: '2026-09-20T00:00:00Z',

    summary:
      'Platform e-commerce single-brand Direct-to-Consumer (D2C) untuk lini fashion modern yang menghadirkan pengalaman belanja langsung terkurasi, cepat, intuitif, serta mengeliminasi hambatan dalam alur transaksi digital.',
    description:
      'Jovique adalah platform e-commerce single-brand yang dirancang khusus untuk lini fashion modern. Platform ini menghadirkan pengalaman belanja langsung D2C yang terkurasi, cepat, dan intuitif, sekaligus mengeliminasi hambatan dalam alur transaksi digital konvensional.',

    architectureOverview:
      'Arsitektur web modern berbasis Next.js App Router yang mengintegrasikan Server Components untuk render katalog cepat dan optimasi SEO, dipadukan dengan Client Components interaktif untuk pengelolaan keranjang belanja, filter kategori produk, dan pencarian cepat.',
    problemStatement:
      '1. Ketergantungan pada Marketplace Pihak Ketiga: Brand independen sering kehilangan identitas visual eksklusif serta terbebani biaya komisi platform yang memotong margin keuntungan.\n2. Proses Transaksi Manual yang Tidak Efisien: Pembelian konvensional via chat rentan memicu salah pencatatan order, waktu respon lambat, dan verifikasi transfer manual yang memakan waktu.\n3. Tingkat Drop-off Pelanggan yang Tinggi: Alur navigasi yang lambat dan katalog yang membingungkan sering kali membuat calon pembeli batal menyelesaikan checkout.',
    solution:
      '1. Ekosistem Brand Mandiri: Menyajikan antarmuka modern dan minimalis untuk memperkuat posisi brand di mata konsumen tanpa distraksi produk kompetitor.\n2. Otomatisasi Alur Transaksi: Mengintegrasikan alur pemesanan dan checkout terpadu untuk memvalidasi transaksi secara langsung dan memangkas proses rekap manual.\n3. Optimasi Navigasi & Checkout: Menerapkan sistem keranjang belanja interaktif dan katalog dinamis demi mempermudah konversi transaksi dalam hitungan detik.',

    keyLearnings: [
      'Implementasi Next.js App Router dan Server/Client components separation secara optimal.',
      'Pengelolaan keranjang belanja (cart) dan daftar keinginan (wishlist) interaktif pada sisi klien.',
      'Penyusunan arsitektur katalog produk dinamis berbasis filter kategori pakaian dan sistem navigasi responsif.',
    ],

    challenges: [
      {
        title: 'Membangun alur katalog dan keranjang belanja yang cepat dan intuitif',
        problem:
          'Katalog e-commerce sering kali lambat dan membingungkan ketika memuat banyak item pakaian dengan variasi ukuran dan kategori berbeda.',
        solution:
          'Menyusun struktur data produk terstruktur dengan filter kategori dinamis dan komponen mini-cart responsif tanpa interupsi navigasi.',
        result: 'Pengalaman browsing katalog dan penambahan barang ke keranjang berjalan mulus dan instan.',
      },
    ],

    features: [
      {
        title: 'Katalog Produk & Filter Kategori Dinamis',
        description: 'Penyaringan koleksi busana (T-Shirts & Polos, Shirts & Flannels, Jackets, Pants & Denim, Footwear).',
        icon: 'SlidersHorizontal',
      },
      {
        title: 'Pencarian Produk Instan',
        description: 'Pencarian cepat koleksi busana dengan antarmuka input intuitif dan shortcut pencarian.',
        icon: 'Search',
      },
      {
        title: 'Keranjang Belanja (Cart) & Wishlist Interaktif',
        description: 'Sistem keranjang belanja langsung dengan kalkulasi total item dan akses cepat checkout.',
        icon: 'ShoppingBag',
      },
      {
        title: 'Desain Editorial Fashion Modern',
        description: 'Tata letak responsif bertema dark/navy elegan yang menonjolkan visual produk fashion berkelas.',
        icon: 'Sparkles',
      },
    ],

    techStack: [
      {
        name: 'Next.js',
        category: 'frontend',
        icon: 'SiNextdotjs',
        version: '15.x',
        purpose: 'App Router, Server Components & Routing Web Aplikasi',
        isPrimary: true,
      },
      {
        name: 'React',
        category: 'frontend',
        icon: 'SiReact',
        version: '19.x',
        purpose: 'Library antarmuka UI komponen deklaratif dan interaktif',
        isPrimary: true,
      },
      {
        name: 'TypeScript',
        category: 'frontend',
        icon: 'SiTypescript',
        purpose: 'Type safety ketat pada model data produk dan keranjang belanja',
        isPrimary: true,
      },
      {
        name: 'Tailwind CSS',
        category: 'styling',
        icon: 'SiTailwindcss',
        purpose: 'Utility styling modern dengan desain responsif mobile-first',
        isPrimary: true,
      },
      {
        name: 'Supabase',
        category: 'database',
        icon: 'SiSupabase',
        purpose: 'Backend database, manajemen data produk/katalog, dan persistensi data',
        isPrimary: true,
      },
      {
        name: 'Vercel',
        category: 'cloud',
        icon: 'SiVercel',
        purpose: 'Platform deployment dan hosting cloud',
      },
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'E-Commerce', 'D2C', 'Vercel'],

    links: {
      demo: 'https://jovique-official.vercel.app',
      repository: {
        url: 'https://github.com/Jovan-SW/web_ecomerce',
        provider: 'github',
        isPrivate: false,
      },
      caseStudy: '/projects/jovique-official-store',
    },

    media: {
      thumbnail: {
        url: '/projects/jovique/thumbnail.png',
        alt: 'Jovique Official Store - Halaman Utama & Hero Banner Fashion Editorial',
      },
      banner: {
        url: '/projects/jovique/thumbnail.png',
        alt: 'Jovique Official Store Showcase Banner',
      },
      gallery: [
        {
          id: 'jovique-thumb',
          type: 'image',
          url: '/projects/jovique/thumbnail.png',
          alt: 'Halaman Beranda Utama Jovique Official Store',
          caption: 'Tampilan beranda utama dengan estetika editorial fashion modern.',
        },
        {
          id: 'jovique-product-page',
          type: 'image',
          url: '/projects/jovique/product-page.png',
          alt: 'Halaman Katalog Koleksi Produk Jovique',
          caption: 'Katalog busana terkurasi lengkap dengan filter kategori dinamis.',
        },
        {
          id: 'jovique-product-detail',
          type: 'image',
          url: '/projects/jovique/product-detail.png',
          alt: 'Halaman Detail Produk Busana Lengkap',
          caption: 'Detail spesifikasi material, pemilihan ukuran, dan opsi pembelian.',
        },
        {
          id: 'jovique-payment-gateway',
          type: 'image',
          url: '/projects/jovique/payment-gateway.png',
          alt: 'Alur Pembayaran dan Checkout Terpadu',
          caption: 'Integrasi sistem checkout instan untuk memvalidasi transaksi digital.',
        },
        {
          id: 'jovique-success-payment',
          type: 'image',
          url: '/projects/jovique/success-payment.png',
          alt: 'Konfirmasi Transaksi Pembayaran Berhasil',
          caption: 'Notifikasi konfirmasi pesanan dan detail invoice pembelian.',
        },
      ],
    },

    role: 'Solo Full-Stack Engineer',
    responsibilities: [
      'Merancang dan membangun seluruh antarmuka web e-commerce D2C dari awal menggunakan Next.js',
      'Mengembangkan sistem keranjang belanja interaktif, katalog kategori produk, dan alur checkout',
      'Menyusun struktur styling responsif yang optimal untuk perangkat mobile maupun desktop',
      'Mengelola deployment aplikasi di Vercel',
    ],
    teamSize: 'Solo Creator',

    metrics: [
      {
        label: 'Durasi Pengembangan',
        value: '14 Hari',
        description: 'Dikerjakan intensif dari 7 September hingga 20 September 2026',
        trend: 'neutral',
      },
      {
        label: 'Arsitektur Platform',
        value: 'Next.js App Router',
        description: 'Render cepat dengan pemisahan Server & Client Components',
        trend: 'up',
      },
      {
        label: 'Model Bisnis',
        value: 'D2C Mandiri',
        description: 'Eliminasi biaya komisi pihak ketiga dengan toko online independen',
        trend: 'up',
      },
    ],

    seo: {
      metaTitle: 'Jovique Official Store | Case Study E-Commerce Next.js',
      metaDescription:
        'Studi kasus pembuatan platform e-commerce busana D2C berbasis Next.js dan Tailwind CSS oleh Jovan Sebastian William.',
      keywords: ['Next.js E-Commerce', 'Jovique', 'D2C Fashion Store', 'TypeScript', 'Tailwind CSS'],
    },
  },

  // ----------------------------------------------------------------------------
  // PROYEK 3: REVLUME (MOVIE EXPLORER REACT + TMDB)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-revlume-movies',
    title: 'RevLume - Interactive Movie Discovery',
    slug: 'revlume-movie-explorer',
    tagline: 'Platform web penjelajah film interaktif berbasis React dengan integrasi real-time TMDB API.',
    category: 'Fullstack',
    subCategories: ['Frontend', 'UI/UX Design'],
    status: 'completed',
    featured: true,
    order: 3,

    timeline: {
      startDate: '2026-08-24',
      endDate: '2026-09-06',
      duration: '2 minggu (14 hari)',
    },
    publishedAt: '2026-09-06T00:00:00Z',
    updatedAt: '2026-09-06T00:00:00Z',

    summary:
      'Platform web penjelajah film interaktif berbasis React yang dirancang untuk mempermudah pencarian dan kurasi tontonan melalui integrasi arsitektur TMDB API, navigasi ribuan judul film global, tren terbaru, dan antarmuka responsif.',
    description:
      'Revlume adalah platform web penjelajah film interaktif berbasis React yang dirancang untuk mempermudah pencarian dan kurasi tontonan. Terintegrasi dengan arsitektur TMDB API, platform ini memungkinkan pengguna menavigasi ribuan judul film global, memantau tren rilis terbaru, serta melakukan pencarian terarah melalui antarmuka yang cepat, modern, dan responsif.',

    architectureOverview:
      'Aplikasi Single Page Application (SPA) berbasis React yang berkomunikasi langsung dengan TMDB API untuk mengambil metadata film secara real-time, didukung manajemen state reaktif untuk pencarian dan filter tanpa reload halaman.',
    problemStatement:
      '1. Fenomena Decision Fatigue: Melimpahnya judul film di berbagai layanan streaming sering membuat pengguna bingung menentukan tontonan tanpa adanya referensi informasi yang terpusat dan terstruktur.\n2. Pencarian dan Filter yang Kaku: Banyak portal informasi film memiliki mekanisme penyaringan yang lambat, memicu reload halaman berulang, dan menyulitkan eksplorasi lintas parameter.\n3. Fragmentasi Informasi Film: Pengguna kerap harus berpindah antar situs hanya untuk membaca sinopsis, memeriksa rating kritikus, mengecek jajaran pemeran, dan melihat kategori genre.',
    solution:
      '1. Sistem Pencarian & Filter Dinamis: Mengimplementasikan pencarian cepat dan filter multi-kriteria (berdasarkan genre, popularitas, tahun rilis, dan rating) secara mulus tanpa interupsi alur navigasi.\n2. Integrasi Real-Time TMDB: Menghubungkan aplikasi langsung ke database TMDB untuk menyajikan metadata ribuan film terkini, daftar film populer, serta tren yang selalu diperbarui.\n3. Desain Berstandar Platform Hiburan Modern: Menghadirkan antarmuka visual yang mengutamakan kenyamanan eksplorasi (visual hierarchy jelas, tata letak poster adaptif, dan konsumsi informasi ringkas di desktop maupun mobile).',

    keyLearnings: [
      'Integrasi REST API pihak ketiga (TMDB API) dengan penanganan asinkron yang efisien.',
      'Pengelolaan state dinamis pada filter multi-parameter film (genre, rating, tahun, popularitas).',
      'Implementasi tema tampilan adaptif (Dark/Light mode) dengan persistensi browser storage.',
    ],

    challenges: [
      {
        title: 'Menyajikan ribuan metadata film tanpa membebani navigasi pengguna',
        problem:
          'Mengambil dan menampilkan banyak data poster dan informasi film berpotensi menimbulkan lag jika render komponen tidak efisien.',
        solution:
          'Menerapkan struktur komponen modular React dengan alur pengambilan data yang teroptimasi dan layout grid poster responsif.',
        result: 'Eksplorasi ribuan judul film berjalan cepat dan nyaman di semua resolusi layar.',
      },
    ],

    features: [
      {
        title: 'Integrasi Real-Time TMDB API',
        description: 'Sinkronisasi langsung dengan ribuan database film global untuk menyajikan judul terbaru dan terpopuler.',
        icon: 'Film',
      },
      {
        title: 'Sistem Pencarian & Filter Cepat',
        description: 'Pencarian langsung dan penyaringan berdasarkan genre, popularitas, dan rating tanpa jeda.',
        icon: 'Search',
      },
      {
        title: 'Theme Switcher (Dark & Light Mode)',
        description: 'Dukungan mode gelap yang nyaman untuk eksplorasi malam hari dan mode terang yang jernih.',
        icon: 'Moon',
      },
      {
        title: 'Detail Informasi Film Lengkap',
        description: 'Menyajikan sinopsis, rating, poster resolusi tinggi, dan informasi rilis dalam kartu yang rapi.',
        icon: 'Sparkles',
      },
    ],

    techStack: [
      {
        name: 'React',
        category: 'frontend',
        icon: 'SiReact',
        version: '18.x',
        purpose: 'Library utama antarmuka pengguna berbasis komponen SPA',
        isPrimary: true,
      },
      {
        name: 'TMDB API',
        category: 'backend',
        icon: 'SiThemoviedatabase',
        purpose: 'Integrasi database film, rating, sinopsis, dan poster film',
        isPrimary: true,
      },
      {
        name: 'JavaScript / ES6+',
        category: 'frontend',
        icon: 'SiJavascript',
        purpose: 'Logika data fetching, filtering, dan manipulasi state',
        isPrimary: true,
      },
      {
        name: 'CSS3 Modern',
        category: 'styling',
        icon: 'SiCss3',
        purpose: 'Styling tata letak responsif dan variabel warna tema dark/light',
        isPrimary: true,
      },
      {
        name: 'Supabase',
        category: 'database',
        icon: 'SiSupabase',
        purpose: 'Backend database untuk penyimpanan watchlist film dan preferensi pengguna',
        isPrimary: true,
      },
      {
        name: 'Vercel',
        category: 'cloud',
        icon: 'SiVercel',
        purpose: 'Platform deployment dan hosting',
      },
    ],
    tags: ['React', 'Supabase', 'TMDB API', 'JavaScript', 'Movie Explorer', 'SPA', 'Vercel'],

    links: {
      demo: 'https://revlume.vercel.app',
      repository: {
        url: 'https://github.com/Jovan-SW/movieApp-api',
        provider: 'github',
        isPrivate: false,
      },
      caseStudy: '/projects/revlume-movie-explorer',
    },

    media: {
      thumbnail: {
        url: '/projects/revlume/thumbnail.png',
        alt: 'RevLume - Halaman Beranda Penjelajah Film Interaktif',
      },
      banner: {
        url: '/projects/revlume/thumbnail.png',
        alt: 'RevLume Cinematic Banner',
      },
      gallery: [
        {
          id: 'revlume-thumb',
          type: 'image',
          url: '/projects/revlume/thumbnail.png',
          alt: 'Halaman Utama RevLume Movie Explorer',
          caption: 'Beranda sinematik menampilkan kurasi film populer dan tren bioskop.',
        },
        {
          id: 'revlume-explore',
          type: 'image',
          url: '/projects/revlume/movies-explore.png',
          alt: 'Eksplorasi dan Filter Film Multi-Parameter',
          caption: 'Pencarian cepat dan filter film berdasarkan genre, rating, dan popularitas.',
        },
        {
          id: 'revlume-detail',
          type: 'image',
          url: '/projects/revlume/movie-detail.png',
          alt: 'Detail Informasi Film Lengkap',
          caption: 'Sinopsis mendalam, rating kritikus, durasi, dan daftar pemeran film.',
        },
        {
          id: 'revlume-watchlist',
          type: 'image',
          url: '/projects/revlume/watchlist.png',
          alt: 'Daftar Tontonan (Watchlist) Tersimpan',
          caption: 'Koleksi film tersimpan yang terhubung dengan database Supabase.',
        },
      ],
    },

    role: 'Solo Full-Stack Engineer',
    responsibilities: [
      'Membangun seluruh antarmuka aplikasi Single Page App (SPA) dari nol menggunakan React',
      'Mengintegrasikan API publik TMDB untuk mengambil data trending, pencarian, dan genre',
      'Mengimplementasikan fitur filter multi-parameter serta sistem tema gelap/terang',
      'Melakukan deployment dan continuous delivery ke Vercel',
    ],
    teamSize: 'Solo Creator',

    metrics: [
      {
        label: 'Durasi Pengembangan',
        value: '14 Hari',
        description: 'Dikerjakan intensif dari 24 Agustus hingga 6 September 2026',
        trend: 'neutral',
      },
      {
        label: 'Integrasi Data',
        value: 'TMDB API Real-Time',
        description: 'Akses langsung ke ribuan judul film dan metadata global',
        trend: 'up',
      },
      {
        label: 'Mode Tampilan',
        value: 'Dark & Light Mode',
        description: 'Dukungan tema adaptif dengan persistensi preferensi pengguna',
        trend: 'up',
      },
    ],

    seo: {
      metaTitle: 'RevLume - Movie Discovery Platform | Portfolio Case Study',
      metaDescription:
        'Studi kasus pembuatan aplikasi penjelajah film interaktif berbasis React dan TMDB API oleh Jovan Sebastian William.',
      keywords: ['RevLume', 'React Movie App', 'TMDB API', 'Full-Stack Portfolio', 'JavaScript'],
    },
  },

  // ----------------------------------------------------------------------------
  // PROYEK 4: BARBER'O (BARBERSHOP CATALOG & RESERVATION)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-barber-o',
    title: "Barber'O - Modern Barbershop & Reservation",
    slug: 'barber-o-barbershop-platform',
    tagline: 'Platform katalog layanan dan reservasi barbershop modern dengan arsitektur web murni berkecepatan tinggi.',
    category: 'Frontend',
    subCategories: ['Full-Stack', 'UI/UX Design'],
    status: 'completed',
    featured: true,
    order: 4,

    timeline: {
      startDate: '2026-07-12',
      endDate: '2026-07-19',
      duration: '1 minggu (7 hari)',
    },
    publishedAt: '2026-07-19T00:00:00Z',
    updatedAt: '2026-07-19T00:00:00Z',

    summary:
      'Platform web katalog layanan dan reservasi barbershop modern yang dibangun menggunakan fondasi web standar (HTML5, CSS3, dan Vanilla JavaScript) untuk mendigitalkan operasional barbershop konvensional.',
    description:
      "Barber O adalah platform web katalog layanan dan reservasi barbershop modern yang dibangun menggunakan fondasi web standar (HTML5, CSS3, dan Vanilla JavaScript). Platform ini dirancang untuk mendigitalkan operasional barbershop konvensional melalui penyediaan etalase gaya rambut terkurasi, profil kapster profesional, serta formulir reservasi jadwal terpadu yang cepat dan mudah diakses pelanggan.",

    architectureOverview:
      'Arsitektur web murni tanpa dependency eksternal berat (Vanilla Web Standard Architecture). Menggunakan manipulasi DOM berbasis JavaScript ES6+ untuk validasi form reservasi di sisi klien, dipadukan dengan layout CSS Flexbox/Grid responsif.',
    problemStatement:
      '1. Ketidakpastian Waktu Antre (Walk-in Queuing): Sistem antrean konvensional sering menimbulkan penumpukan pelanggan di lokasi tanpa kejelasan estimasi giliran pangkas.\n2. Miskomunikasi Model Potongan Rambut: Pelanggan kerap kesulitan mendeskripsikan preferensi potongan secara presisi, sementara barbershop belum memiliki katalog visual yang terstruktur.\n3. Ketiadaan Pilihan Barber Spesifik: Pelanggan kesulitan memastikan apakah kapster langganan mereka sedang bertugas, berisiko mendapatkan hasil potongan yang kurang konsisten.\n4. Pencatatan Jadwal Manual yang Rawan Bentrok: Mengatur janji temu lewat pesan instan sering memicu jadwal tumpang tindih (double booking) dan menyita waktu operasional staf.',
    solution:
      '1. Formulir Reservasi Interaktif & Tervalidasi: Menyediakan sistem pemesanan berbasis JavaScript DOM dengan validasi data langsung untuk pemilihan tanggal, jam kunjungan, dan paket servis secara akurat.\n2. Katalog Gaya Rambut & Transparansi Layanan: Menghadirkan galeri model potongan rambut terkini lengkap dengan rincian tarif transparan guna memudahkan pelanggan menentukan gaya sebelum datang.\n3. Profil dan Portofolio Kapster: Menampilkan daftar staf kapster beserta spesialisasi masing-masing sehingga pelanggan leluasa memilih penata rambut sesuai preferensi.\n4. Performa Ringan Tanpa Overhead Framework: Dibangun dengan arsitektur web murni tanpa dependency eksternal yang berat, memastikan waktu muat halaman instan di semua jenis perangkat dan peramban.',

    keyLearnings: [
      'Pemanfaatan Web Standards murni (HTML5, CSS3, Vanilla JS) untuk performa loading instan.',
      'Membangun sistem validasi formulir interaktif di sisi klien menggunakan JavaScript DOM API.',
      'Penyusunan struktur tata letak CSS modular yang bersih, terstruktur, dan responsif.',
    ],

    challenges: [
      {
        title: 'Membangun alur booking jadwal yang tervalidasi langsung tanpa bantuan library',
        problem:
          'Pengisian form reservasi yang tidak lengkap atau format salah dapat menimbulkan bentrok jadwal pemesanan antar pelanggan.',
        solution:
          'Menerapkan skrip validasi JavaScript murni yang mengecek kelengkapan nama, nomor telepon, tanggal, dan paket servis sebelum menampilkan konfirmasi pemesanan.',
        result: 'Data pemesanan tersaring akurat dengan feedback langsung ke pengguna.',
      },
    ],

    features: [
      {
        title: 'Formulir Reservasi Jadwal Interaktif',
        description: 'Sistem pemesanan tanggal, jam kunjungan, dan paket servis yang tervalidasi langsung.',
        icon: 'CalendarCheck',
      },
      {
        title: 'Katalog Layanan & Transparansi Tarif',
        description: 'Etalase paket potongan rambut (Classic Cut, Junior Cut, Scalp Treatment, dll) dengan harga transparan.',
        icon: 'Scissors',
      },
      {
        title: 'Profil & Portofolio Kapster',
        description: 'Daftar penata rambut profesional beserta keahlian spesialisasi masing-masing.',
        icon: 'Users',
      },
      {
        title: 'Performa Ringan Tanpa Framework Overhead',
        description: 'Waktu muat halaman seketika berkat arsitektur web standar tanpa library eksternal yang berat.',
        icon: 'Zap',
      },
    ],

    techStack: [
      {
        name: 'HTML5',
        category: 'frontend',
        icon: 'SiHtml5',
        purpose: 'Struktur semantik dokumen web dan formulir booking',
        isPrimary: true,
      },
      {
        name: 'CSS3',
        category: 'styling',
        icon: 'SiCss3',
        purpose: 'Tata letak responsif dengan Flexbox/Grid, tipografi, dan styling estetis',
        isPrimary: true,
      },
      {
        name: 'Vanilla JavaScript',
        category: 'frontend',
        icon: 'SiJavascript',
        version: 'ES6+',
        purpose: 'Validasi form reservasi, manipulasi DOM, dan modal interaktif',
        isPrimary: true,
      },
      {
        name: 'Vercel',
        category: 'cloud',
        icon: 'SiVercel',
        purpose: 'Platform deployment dan hosting web',
      },
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Vanilla JS', 'Barbershop', 'Reservation', 'Vercel'],

    links: {
      demo: 'https://barber-o.vercel.app',
      repository: {
        url: 'https://github.com/Jovan-SW/website_barbershop',
        provider: 'github',
        isPrivate: false,
      },
      caseStudy: '/projects/barber-o-barbershop-platform',
    },

    media: {
      thumbnail: {
        url: '/projects/barber-o/thumbnail.png',
        alt: "Barber'O - Halaman Utama dan Etalase Layanan Barbershop",
      },
      banner: {
        url: '/projects/barber-o/thumbnail.png',
        alt: "Barber'O Showcase Banner",
      },
      gallery: [
        {
          id: 'barbero-thumb',
          type: 'image',
          url: '/projects/barber-o/thumbnail.png',
          alt: "Halaman Utama Barber'O Groomed to Perfection",
          caption: 'Beranda berkonsep vintage modern dengan etalase layanan premium.',
        },
        {
          id: 'barbero-booking',
          type: 'image',
          url: '/projects/barber-o/booking-form.png',
          alt: 'Formulir Reservasi Jadwal Interaktif',
          caption: 'Formulir booking jadwal pangkas dengan validasi tanggal dan jam kunjungan.',
        },
        {
          id: 'barbero-login',
          type: 'image',
          url: '/projects/barber-o/login.png',
          alt: 'Halaman Login Pengguna & Staf',
          caption: 'Antarmuka masuk untuk mengelola riwayat janji temu dan operasional.',
        },
        {
          id: 'barbero-success',
          type: 'image',
          url: '/projects/barber-o/success.png',
          alt: 'Modal Konfirmasi Reservasi Sukses',
          caption: 'Pop-up konfirmasi langsung bahwa reservasi telah berhasil tercatat.',
        },
      ],
    },

    role: 'Solo Full-Stack Engineer',
    responsibilities: [
      'Merancang arsitektur web murni menggunakan HTML5, CSS3, dan Vanilla JavaScript',
      'Mengembangkan formulir reservasi online terpadu dengan validasi data di sisi klien',
      'Mendesain tata letak etalase layanan, profil kapster, dan responsivitas mobile',
      'Mengonfigurasi deployment dan hosting di Vercel',
    ],
    teamSize: 'Solo Creator',

    metrics: [
      {
        label: 'Durasi Pengembangan',
        value: '7 Hari',
        description: 'Dikerjakan intensif dari 12 Juli hingga 19 Juli 2026',
        trend: 'neutral',
      },
      {
        label: 'Arsitektur Web',
        value: 'Vanilla Web Standard',
        description: 'Dibangun murni dengan HTML5, CSS3, dan JavaScript tanpa framework berat',
        trend: 'up',
      },
      {
        label: 'Kecepatan Muat',
        value: 'Loading Instan',
        description: 'Zero runtime overhead untuk kenyamanan akses di semua perangkat',
        trend: 'up',
      },
    ],

    seo: {
      metaTitle: "Barber'O - Modern Barbershop & Reservation Platform | Case Study",
      metaDescription:
        "Studi kasus implementasi platform reservasi barbershop modern berarsitektur web standar oleh Jovan Sebastian William.",
      keywords: ["Barber'O", 'Vanilla JavaScript', 'HTML5 CSS3', 'Barbershop Reservation', 'Web Portfolio'],
    },
  },
];

/**
 * Helper function: Ambil semua proyek yang di-featured untuk landing page
 */
export function getFeaturedProjects(): Project[] {
  return PROJECTS_DATA.filter((project) => project.featured).sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99)
  );
}

/**
 * Helper function: Ambil proyek berdasarkan slug URL
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}

/**
 * Helper function: Ambil daftar seluruh kategori yang ada
 */
export function getAllProjectCategories(): string[] {
  const categories = new Set(PROJECTS_DATA.map((p) => p.category));
  return ['All', ...Array.from(categories)];
}

// ----------------------------------------------------------------------------
// ENGLISH TRANSLATIONS & OVERRIDES FOR ALL PROJECTS
// ----------------------------------------------------------------------------
export const PROJECTS_DATA_EN: Record<string, Partial<Project>> = {
  // ----------------------------------------------------------------------------
  // PROJECT 1: JOVIX AI — WEB AI BUSINESS ANALYTICS
  // ----------------------------------------------------------------------------
  'proj-jovix-ai': {
    tagline:
      'Evidence-grounded AI analytics turning raw PDF, CSV, and Excel reports into audited KPI dashboards and a stateful Copilot.',
    category: 'Full-Stack & AI',
    summary:
      'Converts financial and sales files (PDF, CSV, XLSX) into KPI dashboards backed by verbatim source citations. Built on Next.js 16 BFF, Python FastAPI AI Engine, and 24 PostgreSQL RLS policies for 8 industries.',
    description:
      'Jovix AI turns raw operational files—financial PDFs, POS CSV exports, and Excel workbooks—into evidence-grounded KPI dashboards and a stateful text-and-voice Copilot. Built for founders, growing SMBs, and operators across 8 verticals (F&B, Retail, E-Commerce, SaaS, Services, Manufacturing, Healthcare) to run instant margin audits, cost-leak checks, and scenario forecasts without a data team or complex BI stack.',
    architectureOverview:
      'Two-service split: Next.js 16 App Router BFF (Neon Auth, private S3 storage, atomic PostgreSQL transactions with 24 Force RLS policies) paired with a stateless Python FastAPI AI Engine. Ingestion runs asynchronously via 5-minute SSRF-guarded presigned URLs, a 4-stage anti-hallucination pipeline, and a deterministic 37-KPI engine; Copilot streams stateful SSE via Google Gemini Interactions API with Context Delta sync.',
    problemStatement:
      '1. Manual Reconciliations & Fragile Sheets: Sales and cost data scatter across inconsistent PDFs, CSVs, and Excel files; weekly audits take hours and formulas break whenever columns shift.\n2. Hidden Margin Leaks & Generic AI Hallucinations: Revenue growth often masks profit erosion (unchecked promos, rising overhead, duplicate bills), while generic LLMs fabricate numbers, misread scales (thousands vs. millions), and fail accounting math.\n3. Passive BI Dashboards: Static charts show past totals without diagnosing root causes, citing source PDF pages, or simulating forward decisions.\n4. Enterprise BI Overhead: Legacy BI demands data engineers, lengthy ETL setup, and steep onboarding—impractical for lean founders and operators.',
    solution:
      '1. Private Ingestion & 4-Stage Anti-Hallucination Pipeline: Files land in private storage before PDF triage and local CSV/XLSX parsing. Gemini extracts raw facts only with verbatim citations and page numbers (Evidence Gate); scale checks and 37 KPIs run deterministically in Python & TypeScript—zero AI-invented math.\n2. Evidence-Grounded KPI Dashboard: Every metric surfaces its source badge and verbatim quote. Operators remap Unmapped Line Items, resolve cross-document Metric Conflicts, or apply audited Metric Overrides directly inside the dashboard.\n3. Stateful Copilot, Deterministic Simulations & Voice: Synced live to the Context Digest via Gemini Interactions API. 1–12 period forecasts (Conservative, Baseline, Optimistic) and What-If simulations run on deterministic tools, paired with ephemeral multilingual voice dictation.\n4. Lightweight 3D Workspace, Isolated & Installable: 5-tab VisionOS 3D Spatial Layered Glass UI (8 themes) without WebGL, tenant isolation via 24 PostgreSQL RLS policies, and offline-ready PWA support.',
    keyLearnings: [
      'Separate semantic comprehension (LLM fact + quote extraction) from numerical truth (deterministic accounting code) to ship auditable, hallucination-free AI analytics.',
      'Enforce multi-tenant isolation with defense-in-depth: Force RLS in PostgreSQL, upload magic-byte & zip/XXE checks, SSRF host + DNS IP guards, and prompt-injection escaping.',
      'Production reliability lives in failure modes: cold-start wakeup retries, model fallback + cooldown tracking, Postgres stateful chain recovery, 4 MB payload caps, and strict cache headers.',
    ],
    challenges: [
      {
        title: 'Metric Hallucinations, Scale Misreads & Heterogeneous PDF Mapping Collisions',
        problem:
          'Business PDFs mix scans, multi-page layouts, ID/EN number formats, parenthetical negatives, "thousands/millions" scale headers, and multi-period columns. LLM KPI math causes hallucinations, while unmapped line-item UI initially risked cross-row default-target collisions.',
        solution:
          'Split extraction and math in a 4-stage pipeline: Python financial-page triage, strict verbatim Evidence Gate from Gemini, plus deterministic scale validation, conflict checks, and 37-KPI derivation in Python & TypeScript alongside UI default-target guards and mapped badges.',
        result:
          'Unquoted numbers are auto-rejected, non-financial uploads blocked, explicit zeros safe from zero-division, and all edge cases locked by 28 automated pytest suites.',
      },
      {
        title: 'Serverless Bridge Reliability (Vercel ↔ Railway/Render), Rate Limits & Copilot Chains',
        problem:
          'AI Engine containers hit cold starts (502/503/504), env URLs can misformat, Gemini quotas (429) spike unpredictably, and Interactions API chains expire or drift when dashboard figures change mid-session.',
        solution:
          'Built a self-healing URL parser, automatic wakeup retries (502/503/504), sequential model fallback with per-model cooldown tracking (429/503), Postgres history auto-recovery, and live Context Delta injection on metric edits.',
        result:
          'Document ingestion and SSE Copilot sessions stay uninterrupted across cold starts, rate limits, and real-time dashboard changes.',
      },
      {
        title: '60fps 3D Spatial Layered Glass & Interactive SVG Mascot Without WebGL',
        problem:
          'Three.js or per-card React springs bloat bundles, re-render on pointer movement, blur nested 3D text, and cause double-tilt conflicts during chart scrubbing.',
        solution:
          'Engineered a zero-dependency 3D pointer loop (1 root delegated listener + lazy rAF lerp, 0% idle CPU), width-adaptive tilt angles, automatic damping on parent cards (0.35x) & chart zones (0.25x), decoupled Framer Motion entrance from CSS 3D hover, and calibrated GSAP SVG joint origins.',
        result:
          'Layered 3D glass and the interactive mascot sustain 60fps across 8 themes, stay light on mid-range laptops, remain touch-safe, and honor prefers-reduced-motion.',
      },
    ],
    features: [
      {
        title: 'Multi-Mode Onboarding Studio & Private Ingestion',
        description:
          'Document, Guided, and Hybrid modes for 8 industries & 5 currencies (IDR, USD, SGD, MYR, EUR), magic-byte checks, zip/XXE bomb protection, and live workspace preview.',
        icon: 'UploadCloud',
      },
      {
        title: '4-Stage Anti-Hallucination & 37-KPI Engine',
        description:
          'Financial PDF triage, verbatim Evidence Gate citations, scale & parenthetical negative parsing, targeted retry, and bilingual ID–EN deterministic calculation of 37 KPIs.',
        icon: 'FileCheck2',
      },
      {
        title: '5-Tab VisionOS 3D Spatial Glass Dashboard',
        description:
          'Overview, Financials, AI Insights, Data Sources, and Settings across 8 themes with Metric Provenance, Unmapped Item mapping, and Metric Conflict resolution.',
        icon: 'LayoutDashboard',
      },
      {
        title: 'Stateful Jovix Copilot & What-If Forecasting',
        description:
          'Floating Side-Drawer and Full Workspace modes on Gemini Interactions API with persistent history, Context Delta sync, 1–12 period 3-scenario forecasts, and deterministic What-If tools.',
        icon: 'Bot',
      },
      {
        title: 'Ephemeral Voice Dictation & 60fps GSAP Mascot',
        description:
          'Multilingual speech dictation (including mixed ID–EN) processed in memory without saving audio, paired with a cursor- and mic-reactive SVG shark mascot.',
        icon: 'Mic',
      },
      {
        title: 'Multi-Tenant RLS Security & Installable PWA',
        description:
          '24 Force RLS policies, SSRF host + DNS public-IP guard, prompt-injection escaping, strict HTTP security headers, and offline-capable PWA support.',
        icon: 'ShieldCheck',
      },
    ],
    techStack: [
      {
        name: 'Next.js 16',
        category: 'frontend',
        icon: 'SiNextdotjs',
        version: '16.5.3',
        purpose:
          'App Router BFF, React 19, strict TypeScript 5, Cache Components, Partial Prefetching, and SSE streaming proxy.',
        isPrimary: true,
      },
      {
        name: 'Python FastAPI',
        category: 'backend',
        icon: 'SiFastapi',
        version: '0.115+',
        purpose:
          'Stateless AI microservice (Python 3.12, Uvicorn, Pydantic 2.10, HTTPX) for the 4-stage pipeline, safe PDF/CSV/XLSX parsers (pypdf, pdfplumber, openpyxl), and 37-KPI engine.',
        isPrimary: true,
      },
      {
        name: 'Google Gemini',
        category: 'ai-ml',
        icon: 'SiGooglegemini',
        version: 'GenAI SDK 3.12+',
        purpose:
          'Evidence-gated multimodal extraction, stateful Interactions API, deterministic forecast tools, fallback chain + cooldown tracker, and ephemeral voice transcription.',
        isPrimary: true,
      },
      {
        name: 'Neon Postgres',
        category: 'database',
        icon: 'SiPostgresql',
        purpose:
          '6 business tables with 24 Force RLS policies (non-bypass role), Neon Auth 0.8, Neon Realtime 0.2, and private S3-compatible Object Storage.',
        isPrimary: true,
      },
      {
        name: 'Tailwind & GSAP',
        category: 'styling',
        icon: 'SiTailwindcss',
        version: '4.3 / 3.15',
        purpose:
          'Swiss editorial UI & VisionOS 3D Spatial Glass (8 themes, 0% idle CPU pointer engine), Framer Motion, Radix UI, and 60fps SVG mascot.',
      },
      {
        name: 'Vercel AI SDK',
        category: 'tooling',
        icon: 'SiVercel',
        version: '7.x',
        purpose:
          'Streaming & Neon AI SDK Provider 1.5 aligned with strict schema contracts between Next.js BFF and FastAPI AI Engine.',
      },
      {
        name: 'Docker & PWA',
        category: 'devops',
        icon: 'SiDocker',
        purpose:
          'Non-root Python slim image (locked uv), 28 automated pytest-asyncio suites, offline Service Worker, and Vercel + Railway/Render deployment.',
      },
    ],
    media: {
      thumbnail: {
        url: '/projects/jovixAi/thumbnail.png',
        alt: 'Jovix AI — Swiss Editorial Landing Page & AI Business Analytics Platform',
      },
      banner: {
        url: '/projects/jovixAi/thumbnail.png',
        alt: 'Jovix AI Web AI Business Analytics Showcase Banner',
      },
      gallery: [
        {
          id: 'jovix-landing',
          type: 'image',
          aspectRatio: '16/9',
          url: '/projects/jovixAi/thumbnail.png',
          alt: 'Jovix AI Swiss Editorial Landing Page with Installed PWA State',
          caption:
            'Swiss editorial landing page presenting automated margin audits, cost-leak detection, and installed desktop PWA status.',
        },
        {
          id: 'jovix-dashboard',
          type: 'image',
          aspectRatio: '16/9',
          url: '/projects/jovixAi/dashboard.png',
          alt: '5-Tab VisionOS 3D Spatial Glass Dashboard with Verbatim PDF Source Provenance',
          caption:
            'Executive dashboard: automatic scale detection (JUTAAN ×1,000,000), 10/10 core KPI coverage, verbatim PDF source citations, and cost pillar charts.',
        },
        {
          id: 'jovix-copilot',
          type: 'image',
          aspectRatio: '16/9',
          url: '/projects/jovixAi/agent.png',
          alt: 'Full-Workspace Jovix Business Copilot with Voice Input & GSAP Mascot',
          caption:
            'Stateful Jovix Copilot with persistent chat sessions, multilingual voice dictation, 3-month forecast triggers, and GSAP SVG shark mascot.',
        },
        {
          id: 'jovix-onboarding',
          type: 'image',
          aspectRatio: '4/3',
          url: '/projects/jovixAi/business-onboarding.png',
          alt: 'Multi-Mode Workspace Onboarding Studio with Live KPI Preview',
          caption:
            'Onboarding Studio (Document, Guided, Hybrid) with private PDF/CSV/XLSX uploads up to 4 MB alongside live KPI and AI Readiness previews.',
        },
        {
          id: 'jovix-mobile',
          type: 'image',
          aspectRatio: '9/16',
          url: '/projects/jovixAi/mobile-view.png',
          alt: 'Responsive Mobile PWA View — Audited KPIs & Floating Bottom Dock',
          caption:
            'Responsive mobile PWA preserving scale verification notices, page-cited KPI cards, and a floating bottom navigation dock.',
        },
      ],
    },
    role: 'Solo Full-Stack & AI Systems Engineer',
    responsibilities: [
      'Architected multi-tenant PostgreSQL (5 SQL migrations, 6 tables, 24 Force RLS policies via non-bypass role), Neon Auth, and private S3 object storage.',
      'Built Python FastAPI AI Engine: 4-Stage Anti-Hallucination Pipeline, Evidence Gate, safe PDF/CSV/XLSX parsers, bilingual 37-KPI deterministic engine, and SSRF guard.',
      'Engineered stateful Jovix Copilot on Google Gemini Interactions API (SSE, auto-recovery, Context Delta), deterministic forecast/what-if tools, ephemeral voice dictation, and 60fps GSAP SVG mascot.',
      'Crafted Swiss editorial landing page, Onboarding Studio, 5-tab VisionOS 3D Spatial Glass dashboard (8 themes, 0% idle CPU without WebGL), offline PWA, Docker, and 28 automated pytest suites.',
    ],
    metrics: [
      {
        label: 'Anti-Hallucination Accounting Engine',
        value: '37 KPI · 28 Tests',
        description:
          '4-stage Evidence Gate pipeline (verbatim quote + page), 23 raw metrics + 14 derived ID–EN ratios, verified by 28 automated pytest suites.',
        trend: 'up',
      },
      {
        label: 'End-to-End Multi-Tenant Architecture',
        value: '24 RLS · 15 APIs',
        description:
          '58,000+ lines of TypeScript, Python & SQL built solo in 21 days: 11 Next.js BFF + 4 FastAPI endpoints, 6 Force RLS tables, and private S3 storage.',
        trend: 'up',
      },
      {
        label: '3D Spatial Glass, Copilot & PWA',
        value: '0% Idle CPU · 60fps',
        description:
          '5-tab dashboard across 8 themes without WebGL, stateful Gemini Interactions Copilot with ephemeral voice dictation, and installable PWA.',
        trend: 'up',
      },
    ],
    timeline: {
      startDate: '2026-12-09',
      endDate: '2026-12-30',
      duration: '3 weeks (21 days)',
    },
  },

  // ----------------------------------------------------------------------------
  // PROJECT 2: JOVIQUE OFFICIAL STORE
  // ----------------------------------------------------------------------------
  'proj-jovique-official': {
    tagline: 'Contemporary D2C fashion e-commerce platform with fast performance, dynamic catalog, and unified checkout.',
    category: 'Full-Stack',
    summary:
      'Direct-to-Consumer (D2C) single-brand fashion e-commerce platform delivering a curated, fast, intuitive shopping experience while eliminating digital checkout friction.',
    description:
      'Jovique is a single-brand e-commerce platform specifically designed for modern fashion lines. It delivers an intuitive, fast, and curated direct D2C shopping experience, eliminating friction in conventional digital transaction workflows.',
    architectureOverview:
      'Modern web architecture powered by Next.js App Router integrating Server Components for rapid catalog rendering and SEO optimization, coupled with interactive Client Components for shopping cart management, product category filtering, and instant search.',
    problemStatement:
      '1. Dependency on Third-Party Marketplaces: Independent brands often forfeit exclusive visual identity and pay heavy platform commissions that erode profit margins.\n2. Inefficient Manual Transactions: Conventional chat-based orders lead to recording errors, sluggish response times, and tedious manual payment verification.\n3. High Customer Drop-off Rates: Sluggish navigation and confusing catalogs frequently cause prospective buyers to drop out before completing checkout.',
    solution:
      '1. Autonomous Brand Ecosystem: Delivers a sleek, minimalist interface to elevate brand prestige without competitor distractions.\n2. Automated Transaction Pipeline: Implements unified ordering and checkout to validate purchases instantly and eliminate manual reconciliation.\n3. Streamlined Navigation & Checkout: Deploys an interactive shopping cart and dynamic catalog to complete purchase conversions within seconds.',
    keyLearnings: [
      'Optimal implementation of Next.js App Router with Server/Client component separation.',
      'Interactive client-side shopping cart and wishlist state management.',
      'Dynamic product catalog architecture with clothing category filters and responsive navigation.',
    ],
    challenges: [
      {
        title: 'Building an instant, intuitive catalog and checkout workflow',
        problem:
          'E-commerce catalogs often lag and confuse users when loading numerous apparel items with varying sizes and categories.',
        solution:
          'Structuring an organized product schema with dynamic category filters and a responsive mini-cart component without navigation interruptions.',
        result: 'Seamless, instantaneous catalog browsing and cart additions.',
      },
    ],
    features: [
      {
        title: 'Dynamic Product Catalog & Category Filters',
        description: 'Filtering apparel collections (T-Shirts & Polos, Shirts & Flannels, Jackets, Pants & Denim, Footwear).',
        icon: 'SlidersHorizontal',
      },
      {
        title: 'Instant Product Search',
        description: 'Rapid search across fashion collections with an intuitive input interface and search shortcuts.',
        icon: 'Search',
      },
      {
        title: 'Interactive Cart & Wishlist',
        description: 'Direct shopping cart system with real-time total calculation and streamlined checkout access.',
        icon: 'ShoppingBag',
      },
      {
        title: 'Modern Editorial Fashion Layout',
        description: 'Responsive dark/navy aesthetic accentuating luxury fashion imagery.',
        icon: 'Sparkles',
      },
    ],
    techStack: [
      {
        name: 'Next.js',
        category: 'frontend',
        icon: 'SiNextdotjs',
        version: '15.x',
        purpose: 'App Router, Server Components & Web Application Routing',
        isPrimary: true,
      },
      {
        name: 'React',
        category: 'frontend',
        icon: 'SiReact',
        version: '19.x',
        purpose: 'Declarative component-driven user interface library',
        isPrimary: true,
      },
      {
        name: 'TypeScript',
        category: 'frontend',
        icon: 'SiTypescript',
        purpose: 'Strict static type safety across product models and shopping cart state',
        isPrimary: true,
      },
      {
        name: 'Tailwind CSS',
        category: 'styling',
        icon: 'SiTailwindcss',
        purpose: 'Modern utility styling with responsive mobile-first design',
        isPrimary: true,
      },
      {
        name: 'Supabase',
        category: 'database',
        icon: 'SiSupabase',
        purpose: 'Backend database, product/catalog data management, and data persistence',
        isPrimary: true,
      },
      {
        name: 'Vercel',
        category: 'cloud',
        icon: 'SiVercel',
        purpose: 'Cloud deployment and hosting platform',
      },
    ],
    media: {
      thumbnail: {
        url: '/projects/jovique/thumbnail.png',
        alt: 'Jovique Official Store — Landing Page & Editorial Fashion Hero Banner',
      },
      banner: {
        url: '/projects/jovique/thumbnail.png',
        alt: 'Jovique Official Store Showcase Banner',
      },
      gallery: [
        {
          id: 'jovique-thumb',
          type: 'image',
          url: '/projects/jovique/thumbnail.png',
          alt: 'Jovique Official Store Main Landing Page',
          caption: 'Main storefront featuring a modern editorial fashion aesthetic.',
        },
        {
          id: 'jovique-product-page',
          type: 'image',
          url: '/projects/jovique/product-page.png',
          alt: 'Jovique Curated Apparel Catalog Page',
          caption: 'Curated apparel catalog with dynamic category filtering.',
        },
        {
          id: 'jovique-product-detail',
          type: 'image',
          url: '/projects/jovique/product-detail.png',
          alt: 'Complete Garment Product Detail Page',
          caption: 'Material details, size selection, and direct purchase actions.',
        },
        {
          id: 'jovique-payment-gateway',
          type: 'image',
          url: '/projects/jovique/payment-gateway.png',
          alt: 'Unified Checkout and Payment Flow',
          caption: 'Integrated checkout workflow validating digital purchases immediately.',
        },
        {
          id: 'jovique-success-payment',
          type: 'image',
          url: '/projects/jovique/success-payment.png',
          alt: 'Order Confirmation and Payment Success Screen',
          caption: 'Order confirmation state with itemized invoice summary.',
        },
      ],
    },
    role: 'Solo Full-Stack Engineer',
    responsibilities: [
      'Designing and building the entire D2C e-commerce web interface from scratch using Next.js',
      'Developing the interactive shopping cart system, product category catalog, and checkout flow',
      'Structuring responsive styling optimized for both mobile and desktop devices',
      'Managing application deployment on Vercel',
    ],
    metrics: [
      {
        label: 'Development Duration',
        value: '14 Days',
        description: 'Intensively developed from September 7 to September 20, 2026',
        trend: 'neutral',
      },
      {
        label: 'Platform Architecture',
        value: 'Next.js App Router',
        description: 'Fast rendering with Server & Client Components separation',
        trend: 'up',
      },
      {
        label: 'Business Model',
        value: 'Independent D2C',
        description: 'Eliminating third-party platform commissions with an independent online store',
        trend: 'up',
      },
    ],
    timeline: {
      startDate: '2026-09-07',
      endDate: '2026-09-20',
      duration: '2 weeks (14 days)',
    },
  },

  // ----------------------------------------------------------------------------
  // PROJECT 2: REVLUME - INTERACTIVE MOVIE DISCOVERY
  // ----------------------------------------------------------------------------
  'proj-revlume-movies': {
    tagline: 'Interactive movie discovery web platform powered by React with real-time TMDB API integration.',
    category: 'Fullstack',
    summary:
      'Interactive movie discovery web platform built with React, designed to simplify film search and viewing curation through TMDB API architecture, navigation of thousands of global titles, trending releases, and responsive UI.',
    description:
      'RevLume is an interactive movie discovery web platform engineered with React, designed to simplify movie search and curation. Integrated with TMDB API architecture, the platform enables users to navigate thousands of international titles, monitor recent release trends, and conduct targeted queries through a fast, modern, and responsive UI.',
    architectureOverview:
      'React Single Page Application (SPA) communicating directly with TMDB API to fetch real-time film metadata, supported by reactive state management for search and filtering without page reloads.',
    problemStatement:
      '1. Decision Fatigue Phenomenon: The sheer abundance of movie titles across streaming services frequently leaves users overwhelmed without structured, centralized information.\n2. Rigid Search & Filtering: Many film information portals have slow filtering mechanisms that trigger repetitive page reloads and hinder cross-parameter exploration.\n3. Fragmented Cinematic Information: Users often have to jump between multiple websites just to read synopses, check critic ratings, inspect cast rosters, and view genre categories.',
    solution:
      '1. Dynamic Search & Filter System: Implements instantaneous search and multi-criteria filters (by genre, popularity, release year, and rating) seamlessly without navigation interruptions.\n2. Real-Time TMDB Integration: Connects the application directly to the TMDB database to deliver metadata for thousands of up-to-date movies, popular feeds, and continuously refreshed trends.\n3. Modern Entertainment-Grade Design: Delivers a visual interface prioritizing browsing comfort (clear visual hierarchy, adaptive poster layouts, and concise information digestion on desktop and mobile).',
    keyLearnings: [
      'Third-party REST API integration (TMDB API) with optimized asynchronous handling.',
      'Dynamic state management for multi-parameter movie filtering (genre, rating, year, popularity).',
      'Adaptive display theme implementation (Dark/Light mode) with persistent browser storage.',
    ],
    challenges: [
      {
        title: 'Rendering thousands of movie metadata items without compromising navigation speed',
        problem:
          'Fetching and rendering numerous movie posters and details risks interface lag if component rendering is inefficient.',
        solution:
          'Applied modular React component architecture with optimized data fetching flows and responsive poster grid layouts.',
        result: 'Fluid, effortless exploration of thousands of movie titles across all display resolutions.',
      },
    ],
    features: [
      {
        title: 'Real-Time TMDB API Integration',
        description: 'Direct synchronization with thousands of global movie records to showcase trending and popular releases.',
        icon: 'Film',
      },
      {
        title: 'Instant Search & Filter System',
        description: 'Live search and filtering across genres, popularity, and ratings with zero lag.',
        icon: 'Search',
      },
      {
        title: 'Theme Switcher (Dark & Light Mode)',
        description: 'Comfortable dark mode for nighttime browsing alongside crisp, clear light mode.',
        icon: 'Moon',
      },
      {
        title: 'Comprehensive Movie Information',
        description: 'Detailed synopses, critic ratings, high-res posters, and release dates in clean cards.',
        icon: 'Sparkles',
      },
    ],
    techStack: [
      {
        name: 'React',
        category: 'frontend',
        icon: 'SiReact',
        version: '18.x',
        purpose: 'Primary component-driven user interface library for SPA architecture',
        isPrimary: true,
      },
      {
        name: 'TMDB API',
        category: 'backend',
        icon: 'SiThemoviedatabase',
        purpose: 'Movie database integration for ratings, synopses, and poster media',
        isPrimary: true,
      },
      {
        name: 'JavaScript / ES6+',
        category: 'frontend',
        icon: 'SiJavascript',
        purpose: 'Data fetching logic, filtering, and reactive state manipulation',
        isPrimary: true,
      },
      {
        name: 'CSS3 Modern',
        category: 'styling',
        icon: 'SiCss3',
        purpose: 'Responsive layout styling and dark/light adaptive color theme variables',
        isPrimary: true,
      },
      {
        name: 'Supabase',
        category: 'database',
        icon: 'SiSupabase',
        purpose: 'Backend database for movie watchlist storage and user preferences',
        isPrimary: true,
      },
      {
        name: 'Vercel',
        category: 'cloud',
        icon: 'SiVercel',
        purpose: 'Deployment and hosting platform',
      },
    ],
    media: {
      thumbnail: {
        url: '/projects/revlume/thumbnail.png',
        alt: 'RevLume — Interactive Movie Discovery Home Screen',
      },
      banner: {
        url: '/projects/revlume/thumbnail.png',
        alt: 'RevLume Cinematic Showcase Banner',
      },
      gallery: [
        {
          id: 'revlume-thumb',
          type: 'image',
          url: '/projects/revlume/thumbnail.png',
          alt: 'RevLume Movie Explorer Main Landing Screen',
          caption: 'Cinematic home screen highlighting trending and popular releases.',
        },
        {
          id: 'revlume-explore',
          type: 'image',
          url: '/projects/revlume/movies-explore.png',
          alt: 'Multi-Parameter Movie Search and Filter Grid',
          caption: 'Instant search and filtering by genre, critic rating, and popularity.',
        },
        {
          id: 'revlume-detail',
          type: 'image',
          url: '/projects/revlume/movie-detail.png',
          alt: 'Detailed Movie Information View',
          caption: 'Full synopsis, ratings, runtime, and cast roster in one clean view.',
        },
        {
          id: 'revlume-watchlist',
          type: 'image',
          url: '/projects/revlume/watchlist.png',
          alt: 'Saved Movie Watchlist Synced with Supabase',
          caption: 'Personal saved watchlist persisted through Supabase.',
        },
      ],
    },
    role: 'Solo Full-Stack Engineer',
    responsibilities: [
      'Building the entire Single Page Application (SPA) user interface from scratch using React',
      'Integrating public TMDB API to retrieve trending feeds, live search, and genre metadata',
      'Implementing multi-parameter filtering systems and adaptive dark/light theme switching',
      'Managing continuous delivery and deployment pipeline on Vercel',
    ],
    metrics: [
      {
        label: 'Development Duration',
        value: '14 Days',
        description: 'Intensively developed from August 24 to September 6, 2026',
        trend: 'neutral',
      },
      {
        label: 'Data Integration',
        value: 'Real-Time TMDB API',
        description: 'Direct access to thousands of global movie titles and metadata',
        trend: 'up',
      },
      {
        label: 'Display Mode',
        value: 'Dark & Light Mode',
        description: 'Adaptive theme support with user preference persistence',
        trend: 'up',
      },
    ],
    timeline: {
      startDate: '2026-08-24',
      endDate: '2026-09-06',
      duration: '2 weeks (14 days)',
    },
  },

  // ----------------------------------------------------------------------------
  // PROJECT 3: BARBER'O - MODERN BARBERSHOP & RESERVATION
  // ----------------------------------------------------------------------------
  'proj-barber-o': {
    tagline: 'Modern barbershop service catalog and reservation platform with high-speed pure web architecture.',
    category: 'Frontend',
    summary:
      'Modern barbershop service catalog and reservation web platform built using core web standard foundations (HTML5, CSS3, and Vanilla JavaScript) to digitize conventional barbershop operations.',
    description:
      'Barber O is a modern barbershop service catalog and reservation web platform built with core web standard foundations (HTML5, CSS3, and Vanilla JavaScript). Designed to digitize conventional barbershop operations, it delivers a curated haircut showcase, professional barber profiles, and an integrated appointment reservation form that is fast and effortless for customers to access.',
    architectureOverview:
      'Pure web architecture with zero heavy external dependencies (Vanilla Web Standard Architecture). Employs ES6+ JavaScript DOM manipulation for client-side reservation form validation, paired with responsive CSS Flexbox and Grid layouts.',
    problemStatement:
      '1. Queue Uncertainty (Walk-in Queuing): Conventional walk-in queue systems often cause on-site overcrowding without clear estimates of haircut turnaround times.\n2. Haircut Style Miscommunication: Customers frequently struggle to describe their preferred styles precisely, while barbershops lack structured visual catalogs.\n3. Absence of Specific Barber Selection: Customers cannot easily confirm if their regular barber is on duty, leading to inconsistent haircut results.\n4. Collision-Prone Manual Scheduling: Booking appointments via instant messaging frequently triggers schedule overlap (double booking) and consumes staff operational hours.',
    solution:
      '1. Interactive & Validated Reservation Form: Delivers a JavaScript DOM-driven booking system with real-time input validation for accurate selection of dates, visit hours, and service tiers.\n2. Haircut Catalog & Transparent Pricing: Features a modern haircut gallery complete with upfront pricing to help clients choose styles before arriving.\n3. Barber Profiles & Portfolios: Showcases barber staff profiles alongside their individual specialties, giving customers freedom to book their preferred stylist.\n4. Lightweight Performance with Zero Framework Overhead: Engineered on pure web standards without bulky external dependencies, ensuring instantaneous load times across all devices and browsers.',
    keyLearnings: [
      'Leveraging pure Web Standards (HTML5, CSS3, Vanilla JS) for instantaneous load performance.',
      'Building interactive client-side form validation pipelines using JavaScript DOM APIs.',
      'Structuring clean, modular, and responsive CSS layouts with Flexbox and Grid.',
    ],
    challenges: [
      {
        title: 'Building an instant, verified appointment booking flow without external libraries',
        problem:
          'Incomplete or incorrectly formatted reservation forms can lead to booking collisions between customers.',
        solution:
          'Implemented pure JavaScript validation scripts verifying customer name, phone number, date, and service package before generating confirmation.',
        result: 'Accurately filtered reservation records with immediate visual feedback for the user.',
      },
    ],
    features: [
      {
        title: 'Interactive Appointment Reservation Form',
        description: 'Directly validated booking workflow for date, time slot, and grooming package selection.',
        icon: 'CalendarCheck',
      },
      {
        title: 'Service Catalog & Upfront Pricing',
        description: 'Service showcase (Classic Cut, Junior Cut, Scalp Treatment, etc.) with transparent rates.',
        icon: 'Scissors',
      },
      {
        title: 'Barber Profiles & Portfolios',
        description: 'Roster of professional barbers highlighting individual styling specialties.',
        icon: 'Users',
      },
      {
        title: 'Ultra-Lightweight Zero-Framework Performance',
        description: 'Instantaneous page loading powered by web standard architecture with zero heavy library overhead.',
        icon: 'Zap',
      },
    ],
    techStack: [
      {
        name: 'HTML5',
        category: 'frontend',
        icon: 'SiHtml5',
        purpose: 'Semantic web document structure and booking forms',
        isPrimary: true,
      },
      {
        name: 'CSS3',
        category: 'styling',
        icon: 'SiCss3',
        purpose: 'Responsive layouts with Flexbox/Grid, typography, and aesthetic styling',
        isPrimary: true,
      },
      {
        name: 'Vanilla JavaScript',
        category: 'frontend',
        icon: 'SiJavascript',
        version: 'ES6+',
        purpose: 'Reservation form validation, DOM manipulation, and interactive modals',
        isPrimary: true,
      },
      {
        name: 'Vercel',
        category: 'cloud',
        icon: 'SiVercel',
        purpose: 'Web deployment and hosting platform',
      },
    ],
    media: {
      thumbnail: {
        url: '/projects/barber-o/thumbnail.png',
        alt: "Barber'O — Main Landing Page & Barbershop Service Showcase",
      },
      banner: {
        url: '/projects/barber-o/thumbnail.png',
        alt: "Barber'O Showcase Banner",
      },
      gallery: [
        {
          id: 'barbero-thumb',
          type: 'image',
          url: '/projects/barber-o/thumbnail.png',
          alt: "Barber'O Groomed to Perfection Landing Page",
          caption: 'Modern vintage-styled landing page presenting grooming packages.',
        },
        {
          id: 'barbero-booking',
          type: 'image',
          url: '/projects/barber-o/booking-form.png',
          alt: 'Interactive Appointment Reservation Form',
          caption: 'Validated appointment booking form for date, time slot, and service selection.',
        },
        {
          id: 'barbero-login',
          type: 'image',
          url: '/projects/barber-o/login.png',
          alt: 'Customer and Staff Sign-In Page',
          caption: 'Sign-in screen for managing appointment history and shop operations.',
        },
        {
          id: 'barbero-success',
          type: 'image',
          url: '/projects/barber-o/success.png',
          alt: 'Reservation Confirmed Modal',
          caption: 'Immediate confirmation modal verifying that the booking is recorded.',
        },
      ],
    },
    role: 'Solo Full-Stack Engineer',
    responsibilities: [
      'Architecting pure web application using HTML5, CSS3, and Vanilla JavaScript',
      'Developing integrated online reservation form with client-side data validation',
      'Designing service catalog layouts, barber profiles, and mobile-first responsiveness',
      'Configuring web deployment and hosting on Vercel',
    ],
    metrics: [
      {
        label: 'Development Duration',
        value: '7 Days',
        description: 'Intensively developed from July 12 to July 19, 2026',
        trend: 'neutral',
      },
      {
        label: 'Web Architecture',
        value: 'Vanilla Web Standard',
        description: 'Built purely with HTML5, CSS3, and JavaScript without heavy frameworks',
        trend: 'up',
      },
      {
        label: 'Load Speed',
        value: 'Instant Loading',
        description: 'Zero runtime overhead for smooth access across all devices',
        trend: 'up',
      },
    ],
    timeline: {
      startDate: '2026-07-12',
      endDate: '2026-07-19',
      duration: '1 week (7 days)',
    },
  },
};

/**
 * Helper function: Ambil proyek dengan teks yang sudah dilokalisasi (ID / EN)
 */
export function getLocalizedProject(project: Project, lang: 'id' | 'en'): Project {
  if (lang === 'id') return project;
  const enOverride = PROJECTS_DATA_EN[project.id];
  if (!enOverride) return project;
  return {
    ...project,
    ...enOverride,
    timeline: {
      ...project.timeline,
      ...(enOverride.timeline || {}),
    },
    media: enOverride.media
      ? {
          ...project.media,
          ...enOverride.media,
        }
      : project.media,
    metrics: enOverride.metrics || project.metrics,
    features: enOverride.features || project.features,
    challenges: enOverride.challenges || project.challenges,
    keyLearnings: enOverride.keyLearnings || project.keyLearnings,
    responsibilities: enOverride.responsibilities || project.responsibilities,
    techStack: enOverride.techStack || project.techStack,
  };
}

/**
 * Helper function: Ambil seluruh daftar proyek sesuai bahasa yang dipilih
 */
export function getLocalizedProjects(lang: 'id' | 'en'): Project[] {
  return [...PROJECTS_DATA]
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .map((p) => getLocalizedProject(p, lang));
}

/**
 * Helper function: Ambil detail proyek berdasarkan slug dan bahasa
 */
export function getLocalizedProjectBySlug(slug: string, lang: 'id' | 'en'): Project | undefined {
  const p = getProjectBySlug(slug);
  return p ? getLocalizedProject(p, lang) : undefined;
}

