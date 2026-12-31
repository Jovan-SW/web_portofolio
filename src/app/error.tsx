'use client';

import { useEffect } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  useEffect(() => {
    console.error('Unhandled application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#081426] text-[#f1f5fa] flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-md w-full p-8 sm:p-10 rounded-2xl sm:rounded-3xl bg-[#0d1d35]/85 border border-[#93c5fd]/18 backdrop-blur-xl shadow-2xl text-center flex flex-col items-center">
        <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-rose-400/50 to-transparent pointer-events-none" />

        <div className="w-14 h-14 rounded-2xl bg-rose-950/40 border border-rose-500/35 flex items-center justify-center text-rose-300 shadow-inner mb-6">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <span className="font-mono text-xs font-bold tracking-widest uppercase text-rose-300/90 mb-2">
          {isEn ? 'System Notice • Error Recovered' : 'Pemberitahuan Sistem • Pemulihan Galat'}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-3">
          {isEn ? 'Temporary Disruption' : 'Terjadi Gangguan Sementara'}
        </h1>
        <p className="text-sm text-[#b4c6de] font-serif-contemporary leading-relaxed mb-8">
          {isEn
            ? 'An unexpected error occurred while rendering this page. Please try reloading or return to the homepage.'
            : 'Aplikasi mengalami hambatan saat merender halaman ini. Silakan coba muat ulang atau kembali ke beranda.'}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6ea8fe] text-[#081426] font-bold text-sm hover:bg-[#93c5fd] transition-all shadow-lg active:scale-[0.98] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{isEn ? 'Try Again' : 'Coba Lagi'}</span>
          </button>
          <Link
            href="/"
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#102442] hover:bg-[#13294b] border border-[#93c5fd]/22 text-[#f1f5fa] text-sm font-semibold transition-all active:scale-[0.98]"
          >
            <Home className="w-4 h-4" />
            <span>{isEn ? 'Home' : 'Beranda'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
