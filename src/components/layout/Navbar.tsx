'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { TranslationKey } from '@/data/translations';

const emptySubscribe = () => () => {};

interface NavItem {
  id: string;
  key: TranslationKey;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', key: 'nav.home', href: '#home' },
  { id: 'about', key: 'nav.about', href: '#about' },
  { id: 'projects', key: 'nav.projects', href: '#projects' },
  { id: 'contact', key: 'nav.contact', href: '#contact' },
];

export default function Navbar() {
  const router = useRouter();
  const { lang, setLang, t } = useLanguage();
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      const heroEl = document.getElementById('home');
      const threshold = heroEl ? Math.max(heroEl.offsetHeight - 120, 320) : window.innerHeight * 0.8;
      const shouldShow = y > threshold;
      setShowNavbar(shouldShow);
      if (!shouldShow) setMobileOpen(false);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver to sync active section indicator
    const sectionIds = ['home', 'about', 'projects', 'contact'];
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          let cleanId = entry.target.id;
          if (cleanId === 'project') cleanId = 'projects';
          if (cleanId === 'hero') cleanId = 'home';
          setActiveSection(cleanId);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: '-25% 0px -55% 0px',
      threshold: 0,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const legacyProject = document.getElementById('project');
    if (legacyProject) observer.observe(legacyProject);

    const legacyHero = document.getElementById('hero');
    if (legacyHero) observer.observe(legacyHero);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    let element = document.getElementById(targetId);
    if (!element && targetId === 'home') {
      element = document.getElementById('hero');
    }
    if (!element && targetId === 'projects') {
      element = document.getElementById('project');
    }
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(targetId);
      setMobileOpen(false);
    } else {
      router.push(`/${href}`);
      setMobileOpen(false);
    }
  };

  return (
    <header
      aria-hidden={!showNavbar}
      inert={!showNavbar}
      className={`fixed top-4 sm:top-6 inset-x-0 mx-auto z-50 max-w-6xl px-4 sm:px-8 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        showNavbar ? 'translate-y-0 opacity-100' : '-translate-y-16 opacity-0'
      }`}
    >
      <nav
        aria-label={lang === 'en' ? 'Main Navigation' : 'Navigasi Utama'}
        className={`${showNavbar ? 'pointer-events-auto' : 'pointer-events-none'} relative w-full flex items-center justify-between px-5 sm:px-8 py-3 sm:py-3.5 rounded-xl transition-all duration-300 ease-out border ${
          isScrolled
            ? 'bg-[#081426]/92 backdrop-blur-2xl border-[#93c5fd]/20 shadow-[0_14px_40px_rgba(2,6,16,0.8),inset_0_1px_0_rgba(224,242,254,0.12)]'
            : 'bg-[#081426]/84 backdrop-blur-xl border-[#93c5fd]/16 shadow-[0_10px_35px_rgba(2,6,16,0.65),inset_0_1px_0_rgba(224,242,254,0.1)]'
        }`}
      >
        {/* Subtle top crystal glare highlight line */}
        <div className="absolute top-0 inset-x-6 sm:inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

        {/* Left: Brand Identity with Satoshi Font (Tegas & Bold) */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-lg py-1 px-1 transition-transform active:scale-[0.98] cursor-pointer"
          aria-label={lang === 'en' ? 'Jovan Sebastian William - Home' : 'Jovan Sebastian William - Beranda'}
        >
          <span
            className="text-base sm:text-lg font-black tracking-tight bg-gradient-to-r from-sky-400 via-sky-200 to-slate-400 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:via-white group-hover:to-slate-300 transition-all drop-shadow-[0_2px_10px_rgba(56,189,248,0.25)]"
            style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
          >
            <span className="hidden sm:inline">JOVANSW.DEV</span>
            <span className="sm:hidden font-mono">JOVAN S.W</span>
          </span>
        </a>

        {/* Right: Desktop Navigation Links & Language Switcher */}
        <div className="hidden md:flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1 sm:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  onMouseEnter={() => setHoveredTab(item.id)}
                  onMouseLeave={() => setHoveredTab(null)}
                  style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
                  className={`relative px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer select-none ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {/* Floating Soft Aura Indicator on Hover */}
                  {hoveredTab === item.id && isMounted && (
                    <motion.span
                      layoutId="navbar-hover-glow"
                      className="absolute inset-0 rounded-lg bg-[#13294b]/85 backdrop-blur-sm"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    />
                  )}

                  {/* Subtle Clean Active Indicator */}
                  {isActive && !hoveredTab && isMounted && (
                    <motion.span
                      layoutId="navbar-active-box"
                      className="absolute inset-0 rounded-lg bg-[#102442]/80 border border-[#93c5fd]/16"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}

                  <span className="relative z-10">{t(item.key)}</span>
                </a>
              );
            })}
          </div>

          {/* Language Switcher Pill (Desktop) */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0d1d35]/95 border border-[#93c5fd]/20 backdrop-blur-md shadow-inner">
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold transition-all cursor-pointer ${
                lang === 'id'
                  ? 'bg-[#6ea8fe] text-[#081426] shadow-sm'
                  : 'text-[#93a7c4] hover:text-white'
              }`}
              title="Ganti ke Bahasa Indonesia"
              aria-label="Bahasa Indonesia"
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#6ea8fe] text-[#081426] shadow-sm'
                  : 'text-[#93a7c4] hover:text-white'
              }`}
              title="Switch to English"
              aria-label="English Language"
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile Actions: Language Switcher & Hamburger Toggle */}
        <div className="md:hidden flex items-center gap-2">
          {/* Compact Language Toggle for Mobile Bar */}
          <div className="flex items-center p-0.5 rounded-lg bg-[#0d1d35]/95 border border-[#93c5fd]/20">
            <button
              type="button"
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="px-2 py-1 rounded text-xs font-mono font-bold text-[#f1f5fa] hover:text-white"
              title="Ganti Bahasa / Switch Language"
            >
              {lang.toUpperCase()}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg border border-[#93c5fd]/20 bg-[#0d1d35]/95 hover:bg-[#13294b] text-[#f1f5fa] hover:text-white transition-all active:scale-95 focus:outline-none cursor-pointer"
            aria-label={
              lang === 'en'
                ? mobileOpen
                  ? 'Close Menu'
                  : 'Open Menu'
                : mobileOpen
                  ? 'Tutup Menu'
                  : 'Buka Menu'
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Sheet - Deep Midnight Navy Crystal Box */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pointer-events-auto mt-2 p-3 rounded-xl bg-[#081426]/95 backdrop-blur-2xl border border-[#93c5fd]/20 shadow-[0_20px_50px_rgba(2,6,16,0.85),inset_0_1px_0_rgba(224,242,254,0.1)] flex flex-col gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all active:scale-[0.98] ${
                    isActive
                      ? 'bg-[#13294b]/90 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-[#0f203a]/80'
                  }`}
                >
                  <span>{t(item.key)}</span>
                </a>
              );
            })}

            {/* Mobile Language Selector inside drawer */}
            <div className="pt-2 mt-1 border-t border-[#93c5fd]/15 flex items-center justify-between px-3 py-1.5">
              <span className="text-xs font-medium text-[#93a7c4] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'id' ? 'Pilihan Bahasa' : 'Language Choice'}</span>
              </span>
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#0d1d35] border border-[#93c5fd]/20">
                <button
                  type="button"
                  onClick={() => setLang('id')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${
                    lang === 'id' ? 'bg-[#6ea8fe] text-[#081426]' : 'text-[#93a7c4]'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${
                    lang === 'en' ? 'bg-[#6ea8fe] text-[#081426]' : 'text-[#93a7c4]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
