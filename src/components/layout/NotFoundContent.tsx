'use client';

import Link from 'next/link';
import { ArrowLeft, Home, Compass } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SEO_CONFIG } from '@/data/seo-keywords';

export default function NotFoundContent() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <div className="min-h-screen bg-[#081426] text-[#f1f5fa] flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#6ea8fe]/10 rounded-full blur-[90px] pointer-events-none" />

      {/* 404 Glass Card Container */}
      <div className="relative z-10 max-w-md w-full p-8 sm:p-10 rounded-2xl sm:rounded-3xl bg-[#0d1d35]/85 border border-[#93c5fd]/18 backdrop-blur-xl shadow-2xl text-center flex flex-col items-center">
        <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#6ea8fe]/60 to-transparent pointer-events-none" />

        <div className="w-14 h-14 rounded-2xl bg-[#102442] border border-[#93c5fd]/22 flex items-center justify-center text-[#6ea8fe] shadow-inner mb-6">
          <Compass className="w-7 h-7 animate-pulse" />
        </div>

        <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#6ea8fe] mb-2">
          {isEn ? 'Error 404 • Resource Not Found' : 'Galat 404 • Halaman Tidak Ditemukan'}
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-3">
          {isEn ? 'Page Not Found' : 'Halaman Tidak Ditemukan'}
        </h1>
        <p className="text-sm sm:text-base text-[#b4c6de] font-serif-contemporary leading-relaxed mb-8">
          {isEn
            ? 'The link you followed may be mistyped, moved, or no longer available.'
            : 'Tautan yang Anda tuju mungkin salah ketik, sudah dihapus, atau sedang dalam pembaruan arsitektur.'}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <Link
            href="/"
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6ea8fe] text-[#081426] font-bold text-sm hover:bg-[#93c5fd] transition-all shadow-lg active:scale-[0.98]"
          >
            <Home className="w-4 h-4" />
            <span>{isEn ? 'Back to Home' : 'Kembali ke Beranda'}</span>
          </Link>
          <Link
            href="/#projects"
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#102442] hover:bg-[#13294b] border border-[#93c5fd]/22 text-[#f1f5fa] text-sm font-semibold transition-all active:scale-[0.98]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? 'View Projects' : 'Lihat Proyek'}</span>
          </Link>
        </div>
      </div>

      <div className="relative z-10 mt-8 text-xs font-mono text-[#93a7c4]/70">
        {SEO_CONFIG.siteUrl} • {SEO_CONFIG.name}
      </div>
    </div>
  );
}
