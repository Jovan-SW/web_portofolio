'use client';

import { motion, type Variants } from 'framer-motion';
import { Cpu, Layers, Mail, ShieldCheck } from 'lucide-react';
import { caveCardVariants } from '@/components/ui/bento';
import { GlassmorphismProfileCard } from '@/components/ui/profile-card-1';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { useLanguage } from '@/context/LanguageContext';
import { SEO_CONFIG } from '@/data/seo-keywords';
import CaveFireflyCanvas from '@/components/ui/CaveFireflyCanvas';
import IceMistCanvas from '@/components/ui/IceMistCanvas';
import LogoMarquee, { Logo } from '@/components/ui/logo-marquee';

const morphProfileVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 16,
    y: 22,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.78,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const morphNarrativeVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -16,
    y: 22,
    scale: 0.965,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.82,
      delay: 0.08,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const TECH_LOGOS_ROW_1: Logo[] = [
  { src: '/tech/react.svg', alt: 'React' },
  { src: '/tech/nextjs.svg', alt: 'Next.js' },
  { src: '/tech/typescript.svg', alt: 'TypeScript' },
  { src: '/tech/tailwind.svg', alt: 'Tailwind CSS' },
  { src: '/tech/docker.svg', alt: 'Docker' },
  { src: '/tech/postgresql.svg', alt: 'PostgreSQL' },
  { src: '/tech/github.svg', alt: 'GitHub' },
  { src: '/tech/vercel.svg', alt: 'Vercel' },
  { src: '/tech/supabase.svg', alt: 'Supabase' },
];

const TECH_LOGOS_ROW_2: Logo[] = [
  { src: '/tech/python.svg', alt: 'Python' },
  { src: '/tech/nodejs.svg', alt: 'Node.js' },
  { src: '/tech/javascript.svg', alt: 'JavaScript' },
  { src: '/tech/laravel.svg', alt: 'Laravel' },
  { src: '/tech/fastapi.svg', alt: 'FastAPI' },
  { src: '/tech/vue.svg', alt: 'Vue.js' },
  { src: '/tech/git.svg', alt: 'Git' },
  { src: '/tech/prisma.svg', alt: 'Prisma' },
  { src: '/tech/vite.svg', alt: 'Vite' },
];

export default function AboutSection() {
  const { lang, t } = useLanguage();

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const capabilities =
    lang === 'en'
      ? [
          {
            icon: Layers,
            tag: 'UI · API · DB',
            title: 'End-to-End Systems',
            detail: 'Coherent web and app architecture engineered from interface to PostgreSQL.',
          },
          {
            icon: Cpu,
            tag: 'LLM · Workflows',
            title: 'AI Integration',
            detail: 'Practical AI features, prompt pipelines, and automation wired into real products.',
          },
          {
            icon: ShieldCheck,
            tag: 'Type-Safe · RLS',
            title: 'Production Discipline',
            detail: 'Strict TypeScript, database-level access rules, and lean 60fps delivery.',
          },
        ]
      : [
          {
            icon: Layers,
            tag: 'UI · API · DB',
            title: 'Arsitektur End-to-End',
            detail: 'Sistem web & aplikasi utuh dari antarmuka presisi hingga skema PostgreSQL.',
          },
          {
            icon: Cpu,
            tag: 'LLM · Otomasi',
            title: 'AI Integration',
            detail: 'Integrasi model AI dan otomasi alur kerja langsung ke dalam produk nyata.',
          },
          {
            icon: ShieldCheck,
            tag: 'Type-Safe · RLS',
            title: 'Standar Produksi',
            detail: 'TypeScript ketat, kontrol keamanan lapis basis data, dan performa 60fps.',
          },
        ];

  return (
    <section
      id="about"
      aria-label="About Section"
      className="py-14 sm:py-22 md:py-28 relative bg-transparent overflow-hidden"
    >
      {/* 3D Glacial Ice Fog Mist Effect on Scroll */}
      <IceMistCanvas />
      {/* Ambient Cave Fireflies Effect */}
      <CaveFireflyCanvas />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col gap-6 sm:gap-8 md:gap-10">
          {/* =========================================================================
              BAGIAN 1: Left Glassmorphism Profile Card + Right Centered Technical Journey
              ========================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Column: Midnight Sapphire Glassmorphism Profile Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.14, margin: '-20px 0px -20px 0px' }}
              variants={morphProfileVariants}
              className="lg:col-span-4 w-full max-w-sm lg:max-w-none mx-auto flex"
            >
              <GlassmorphismProfileCard
                avatarUrl="/jovan-avatar.png"
                avatarAlt={t('about.photoAlt')}
                name="Jovan Sebastian William"
                title="Software Engineer · AI Systems"
                bio={
                  lang === 'en'
                    ? 'Problem solver across web, apps, and AI integration — turning complex bottlenecks into fast, secure production systems.'
                    : 'Problem solver untuk web, aplikasi, dan AI integration — mengubah tantangan teknis kompleks jadi sistem produksi cepat dan aman.'
                }
                socialLinks={[
                  {
                    id: 'github',
                    icon: GithubIcon,
                    label: 'GitHub',
                    ariaLabel:
                      lang === 'en'
                        ? 'Open Jovan Sebastian William GitHub profile'
                        : 'Buka profil GitHub Jovan Sebastian William',
                    href: SEO_CONFIG.social.github,
                  },
                  {
                    id: 'linkedin',
                    icon: LinkedinIcon,
                    label: 'LinkedIn',
                    ariaLabel:
                      lang === 'en'
                        ? 'Open Jovan Sebastian William LinkedIn profile'
                        : 'Buka profil LinkedIn Jovan Sebastian William',
                    href: SEO_CONFIG.social.linkedin,
                  },
                  {
                    id: 'email',
                    icon: Mail,
                    label: 'Email',
                    ariaLabel:
                      lang === 'en'
                        ? 'Send email to Jovan Sebastian William'
                        : 'Kirim email ke Jovan Sebastian William',
                    href: `mailto:${SEO_CONFIG.email}`,
                  },
                ]}
                actionButton={{
                  text: lang === 'en' ? 'Contact Me' : 'Hubungi Saya',
                  onClick: scrollToContact,
                }}
              />
            </motion.div>

            {/* Right Column: Centered Technical Journey Narrative & Supporting Capabilities */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.14, margin: '-20px 0px -20px 0px' }}
              variants={morphNarrativeVariants}
              className="lg:col-span-8 group relative rounded-3xl p-[1px] bg-gradient-to-b from-[#93c5fd]/28 via-[#93c5fd]/10 to-transparent hover:from-[#6ea8fe]/60 hover:via-[#6ea8fe]/20 transition-colors duration-300 flex"
            >
              <div className="relative flex-1 flex flex-col justify-between items-center text-center rounded-[calc(1.5rem-1px)] overflow-hidden bg-gradient-to-b from-[#102442]/82 via-[#0d1d35]/88 to-[#09162b]/92 border border-[#93c5fd]/16 hover:border-[#6ea8fe]/40 border-b-2 border-b-[#040b16]/80 card-3d-glass p-6 sm:p-8 md:p-10 transition-colors duration-300">
                {/* Specular top glint hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#93c5fd]/50 to-transparent"
                />

                {/* Subtle architectural corner markers */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 left-3.5 w-2.5 h-2.5 border-t-2 border-l-2 border-[#6ea8fe]/55 rounded-tl-sm"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 right-3.5 w-2.5 h-2.5 border-b-2 border-r-2 border-[#6ea8fe]/55 rounded-br-sm"
                />

                {/* Centered Header & Story */}
                <div className="w-full flex flex-col items-center">
                  <div className="inline-flex items-center gap-3 mb-2.5">
                    <span
                      aria-hidden="true"
                      className="w-6 sm:w-8 h-[1px] bg-gradient-to-r from-transparent to-[#6ea8fe]/80"
                    />
                    <span className="text-[10.5px] sm:text-[11px] font-mono tracking-[0.22em] text-[#6ea8fe] font-semibold uppercase">
                      {lang === 'en' ? 'Evolution & Journey' : 'Evolusi & Perjalanan'}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-6 sm:w-8 h-[1px] bg-gradient-to-l from-transparent to-[#6ea8fe]/80"
                    />
                  </div>

                  <h2
                    className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#f1f5fa] leading-tight"
                    style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
                  >
                    Technical Journey
                  </h2>

                  <p className="mt-4 sm:mt-5 max-w-2xl mx-auto font-serif-contemporary text-sm sm:text-[15.5px] md:text-[16px] leading-[1.78] text-slate-200 font-normal">
                    {t('about.description')}
                  </p>
                </div>

                {/* Subtle divider */}
                <div
                  aria-hidden="true"
                  className="w-24 h-px my-6 sm:my-7 bg-gradient-to-r from-transparent via-[#6ea8fe]/55 to-transparent"
                />

                {/* 3 Supporting Core Engineering Capability Pillars */}
                <div className="w-full grid grid-cols-3 gap-2 sm:gap-4">
                  {capabilities.map((cap) => {
                    const CapIcon = cap.icon;
                    return (
                      <div
                        key={cap.title}
                        className="min-w-0 flex flex-col items-center text-center px-2 py-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#081426]/72 hover:bg-[#0a1930]/90 border border-[#93c5fd]/16 hover:border-[#6ea8fe]/45 transition-all duration-200"
                      >
                        <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#102442] border border-[#93c5fd]/22 flex items-center justify-center text-[#6ea8fe] mb-1.5 sm:mb-2.5 shadow-[0_0_16px_rgba(110,168,254,0.16)] shrink-0">
                          <CapIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </div>
                        <span className="text-[8px] sm:text-[10px] font-mono uppercase tracking-[0.06em] sm:tracking-[0.14em] leading-tight text-[#93c5fd]/85 break-words">
                          {cap.tag}
                        </span>
                        <h3 className="mt-1 text-[11px] sm:text-sm font-bold text-[#f1f5fa] tracking-tight leading-snug break-words">
                          {cap.title}
                        </h3>
                        <p className="mt-1 sm:mt-1.5 text-[10px] sm:text-xs leading-[1.45] sm:leading-relaxed text-[#93a7c4] break-words">
                          {cap.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* =========================================================================
              BAGIAN 2: Tech Stack Logo Marquee (2 Baris Berlawanan Arah)
              ========================================================================= */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.14, margin: '-20px 0px -20px 0px' }}
            variants={caveCardVariants}
            custom={0.18}
            className="w-full pt-1 sm:pt-2"
          >
            <div className="flex flex-col gap-3 sm:gap-3.5">
              <span className="text-[10px] sm:text-[11px] font-mono tracking-widest text-[#6ea8fe] font-bold uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] text-center">
                {lang === 'en' ? 'Core Tech Stack & Ecosystem' : 'Ekosistem & Tumpukan Teknologi'}
              </span>
              <LogoMarquee logos={TECH_LOGOS_ROW_1} reverse={false} duration={24} durationOnHover={45} gap={20} />
              <LogoMarquee logos={TECH_LOGOS_ROW_2} reverse={true} duration={24} durationOnHover={45} gap={20} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
