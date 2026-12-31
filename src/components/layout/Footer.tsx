'use client';

import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const router = useRouter();
  const { t } = useLanguage();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push(`/${href}`);
    }
  };

  return (
    <footer className="border-t border-[#93c5fd]/15 bg-[#06101f]/92 backdrop-blur-xl text-[#93a7c4] py-12 text-sm relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#93c5fd]/10">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="text-[#f1f5fa] font-bold text-lg font-mono">
              <span>jovansw<span className="text-[#6ea8fe]">.dev</span></span>
            </div>
            <p className="text-xs text-[#93a7c4]/80 mt-1">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-6 text-xs sm:text-sm font-medium">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="hover:text-[#f1f5fa] transition-colors"
            >
              {t('nav.home')}
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, '#about')}
              className="hover:text-[#f1f5fa] transition-colors"
            >
              {t('nav.about')}
            </a>
            <a
              href="#project"
              onClick={(e) => handleNavClick(e, '#project')}
              className="hover:text-[#f1f5fa] transition-colors"
            >
              {t('nav.projects')}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hover:text-[#f1f5fa] transition-colors"
            >
              {t('nav.contact')}
            </a>
          </div>
        </div>

        {/* Bottom credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#93a7c4]/70">
          <div>
            &copy; 2026 Jovan Sebastian William. {t('footer.copyright')}
          </div>
        </div>
      </div>
    </footer>
  );
}
