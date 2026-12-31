'use client';

import React from 'react';
import Elias from '@/components/ui/elias-author-hero';
import type { EliasBook, EliasLetter, EliasNavItem } from '@/components/ui/elias-author-hero';
import { useLanguage } from '@/context/LanguageContext';
import { SEO_CONFIG } from '@/data/seo-keywords';

const BOOKS_BY_LANG: Record<'id' | 'en', EliasBook[]> = {
  id: [
    {
      label: 'Studi Kasus 01',
      title: 'Jovix AI Business Analytics',
      topics: ['Next.js 16', 'FastAPI'],
      chapter: '21 Hari · Full-Stack AI',
      chapterTitle: 'Audit KPI Bebas Halusinasi',
      text: 'Mengubah PDF, CSV, dan Excel menjadi dashboard 37 KPI berkutipan bukti, 24 policy RLS, dan Copilot stateful.',
      image: '/projects/jovixAi/thumbnail.png',
      imageAlt: 'Tampilan beranda platform web AI Business Analytics Jovix AI',
      href: '/projects/jovix-ai-business-analytics',
    },
    {
      label: 'Studi Kasus 02',
      title: 'Jovique Official Store',
      topics: ['Next.js', 'Supabase'],
      chapter: '14 Hari · E-Commerce D2C',
      chapterTitle: 'Checkout Tanpa Hambatan',
      text: 'Platform niaga busana mandiri dengan Server Components, katalog kategori dinamis, dan keranjang belanja instan.',
      image: '/projects/jovique/thumbnail.png',
      imageAlt: 'Tampilan beranda web e-commerce Jovique Official Store',
      href: '/projects/jovique-official-store',
    },
    {
      label: 'Studi Kasus 03',
      title: 'RevLume Movie Explorer',
      topics: ['React', 'TMDB API'],
      chapter: '14 Hari · SPA Interaktif',
      chapterTitle: 'Kurasi Film Real-Time',
      text: 'Penjelajah ribuan film global dengan pencarian cepat, filter multi-parameter, dan watchlist tersinkronisasi Supabase.',
      image: '/projects/revlume/thumbnail.png',
      imageAlt: 'Tampilan antarmuka aplikasi web RevLume Movie Explorer',
      href: '/projects/revlume-movie-explorer',
    },
    {
      label: 'Studi Kasus 04',
      title: "Barber'O Reservation",
      topics: ['HTML5', 'Vanilla JS'],
      chapter: '7 Hari · Web Standar',
      chapterTitle: 'Reservasi Tanpa Antre',
      text: 'Katalog gaya rambut dan formulir booking tervalidasi langsung tanpa overhead framework demi waktu muat instan.',
      image: '/projects/barber-o/thumbnail.png',
      imageAlt: "Tampilan beranda platform reservasi Barber'O",
      href: '/projects/barber-o-barbershop-platform',
    },
  ],
  en: [
    {
      label: 'Case Study 01',
      title: 'Jovix AI Business Analytics',
      topics: ['Next.js 16', 'FastAPI'],
      chapter: '21 Days · Full-Stack AI',
      chapterTitle: 'Evidence-Grounded KPI Audits',
      text: 'Turns raw PDF, CSV, and Excel reports into audited 37-KPI dashboards, 24 RLS policies, and a stateful Copilot.',
      image: '/projects/jovixAi/thumbnail.png',
      imageAlt: 'Jovix AI Business Analytics web platform interface preview',
      href: '/projects/jovix-ai-business-analytics',
    },
    {
      label: 'Case Study 02',
      title: 'Jovique Official Store',
      topics: ['Next.js', 'Supabase'],
      chapter: '14 Days · D2C Commerce',
      chapterTitle: 'Frictionless Checkout',
      text: 'Autonomous fashion storefront built with Next.js Server Components, dynamic category filters, and instant cart flow.',
      image: '/projects/jovique/thumbnail.png',
      imageAlt: 'Jovique Official Store e-commerce web interface preview',
      href: '/projects/jovique-official-store',
    },
    {
      label: 'Case Study 03',
      title: 'RevLume Movie Explorer',
      topics: ['React', 'TMDB API'],
      chapter: '14 Days · Interactive SPA',
      chapterTitle: 'Real-Time Film Discovery',
      text: 'Global film catalog powered by live TMDB queries, multi-criteria filtering, and persistent Supabase watchlists.',
      image: '/projects/revlume/thumbnail.png',
      imageAlt: 'RevLume Movie Explorer web application interface preview',
      href: '/projects/revlume-movie-explorer',
    },
    {
      label: 'Case Study 04',
      title: "Barber'O Reservation",
      topics: ['HTML5', 'Vanilla JS'],
      chapter: '7 Days · Zero Overhead',
      chapterTitle: 'Instant Slot Booking',
      text: 'Service catalog and client-validated appointment scheduler engineered with pure web standards for immediate load speed.',
      image: '/projects/barber-o/thumbnail.png',
      imageAlt: "Barber'O barbershop booking web platform preview",
      href: '/projects/barber-o-barbershop-platform',
    },
  ],
};

const LETTER_BY_LANG: Record<'id' | 'en', EliasLetter> = {
  id: {
    eyebrow: 'Catatan Rekayasa',
    greeting: 'Standar rilis Web & App,',
    stamp: 'SIAP RILIS',
    postmark: 'JKT · ID',
    seal: 'JW',
    sealing: 'Disegel untuk produksi',
    counter: 'Catatan',
    messages: [
      'Setiap produk web dan aplikasi saya rancang utuh dari antarmuka, kontrak API, sampai skema PostgreSQL agar tidak ada titik rapuh saat terintegrasi.',
      'Validasi input dan Row-Level Security dikunci langsung di lapis server dan basis data, sehingga transaksi, akun, dan data pengguna tetap aman di produksi.',
      'Kecepatan diukur dari kueri database, ukuran bundle, dan respons antarmuka 60fps. Aplikasi yang terasa instan langsung menaikkan retensi pengguna.',
      'Arsitektur modular, TypeScript ketat, dan alur Git yang disiplin membuat fitur baru cepat dirilis tanpa merusak kode yang sudah berjalan di produksi.',
    ],
  },
  en: {
    eyebrow: 'Engineering Notes',
    greeting: 'Web & App build standards,',
    stamp: 'SHIPPED',
    postmark: 'JKT · ID',
    seal: 'JW',
    sealing: 'Sealed for production',
    counter: 'Note',
    messages: [
      'Every web and app product I build runs end to end: responsive UI, typed API contracts, and PostgreSQL schemas engineered as one coherent system.',
      'Auth rules, input validation, and Row-Level Security live at the server and database boundary so user accounts and payments hold up under real traffic.',
      'Speed is engineered into query plans, lean bundles, and 60fps interactions. Software that responds immediately earns user trust before they read a line.',
      'Strict TypeScript, modular architecture, and disciplined Git workflows keep codebases clean enough to ship new features fast without breaking production.',
    ],
  },
};

export default function HeroSection() {
  const { lang, setLang } = useLanguage();

  const navLinks: { left: EliasNavItem[]; right: EliasNavItem[] } =
    lang === 'en'
      ? {
          left: [
            { label: 'Home', href: '#home', active: true },
            { label: 'About', href: '#about' },
          ],
          right: [
            { label: 'Projects', href: '#projects' },
            { label: 'Workflow', href: '#how-i-work' },
          ],
        }
      : {
          left: [
            { label: 'Beranda', href: '#home', active: true },
            { label: 'Tentang', href: '#about' },
          ],
          right: [
            { label: 'Proyek', href: '#projects' },
            { label: 'Alur', href: '#how-i-work' },
          ],
        };

  const langSwitcher = (
    <div
      role="group"
      aria-label={lang === 'en' ? 'Switch language' : 'Pilih bahasa'}
      className="inline-flex items-center gap-0.5 rounded-full border border-[#93c5fd]/25 bg-[#0f203a]/90 p-0.5 font-ea-mono text-[11px] font-medium"
    >
      <button
        type="button"
        onClick={() => setLang('id')}
        aria-pressed={lang === 'id'}
        className={`min-h-8 min-w-8 rounded-full px-2 py-1 transition-colors cursor-pointer ${
          lang === 'id'
            ? 'bg-[#6ea8fe] text-[#081426] font-semibold'
            : 'text-[#93a7c4] hover:text-[#f1f5fa]'
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`min-h-8 min-w-8 rounded-full px-2 py-1 transition-colors cursor-pointer ${
          lang === 'en'
            ? 'bg-[#6ea8fe] text-[#081426] font-semibold'
            : 'text-[#93a7c4] hover:text-[#f1f5fa]'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <Elias
      sectionId="home"
      fullName={SEO_CONFIG.name}
      brand={{ name: 'JOVANSW', href: '#home' }}
      navLinks={navLinks}
      navCta={{
        label: lang === 'en' ? 'Contact' : 'Kontak',
        href: '#contact',
      }}
      navExtra={langSwitcher}
      name={{ first: 'Jovan', last: 'William' }}
      intro={
        lang === 'en'
          ? {
              roles: ['Web & App', 'Full-Stack', 'AI Systems'],
              headline: ['Engineered web, app', '& AI integration', 'built to scale.'],
              description:
                'Jovan Sebastian William, Software Engineer & problem solver across web, apps, and AI integration — turning complex bottlenecks into sharp UIs, fast APIs, and secure, scalable data systems.',
            }
          : {
              roles: ['Web & App', 'Full-Stack', 'AI Systems'],
              headline: ['Rekayasa web, app,', '& AI integration', 'siap skala besar.'],
              description:
                'Jovan Sebastian William, Software Engineer & problem solver untuk web, app, dan AI integration — memecah masalah kompleks menjadi UI presisi, API cepat, serta sistem data aman siap skala.',
            }
      }
      portrait={{
        src: '/jovan-cutout.png',
        alt:
          lang === 'en'
            ? 'Jovan Sebastian William — Web & App Developer'
            : 'Jovan Sebastian William — Web & App Developer Indonesia',
        width: 523,
        height: 1063,
      }}
      books={BOOKS_BY_LANG[lang]}
      bookCard={{
        href: '#projects',
        open: lang === 'en' ? 'Open case study' : 'Buka studi kasus',
        close: lang === 'en' ? 'Close and view next project' : 'Tutup dan lihat proyek berikutnya',
        folio: '01',
      }}
      letter={LETTER_BY_LANG[lang]}
      socialLinks={[
        { label: 'GitHub', href: SEO_CONFIG.social.github },
        { label: 'LinkedIn', href: SEO_CONFIG.social.linkedin },
        { label: 'Email', href: `mailto:${SEO_CONFIG.email}` },
      ]}
      motion={{
        cursor: {
          readLabel: lang === 'en' ? 'Open' : 'Buka',
        },
      }}
      locale={lang === 'en' ? 'en-US' : 'id-ID'}
      snow
    />
  );
}
