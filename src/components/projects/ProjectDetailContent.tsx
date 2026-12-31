'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedProjectBySlug, getLocalizedProjects } from '@/data/projects';
import { Project, ProjectRepository } from '@/types';
import ProjectGallery from '@/components/projects/ProjectGallery';
import { GithubIcon } from '@/components/ui/Icons';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  FileCheck2,
  Film,
  LayoutDashboard,
  Lightbulb,
  AlertCircle,
  Mic,
  Scissors,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  UploadCloud,
  Users,
  Zap,
} from 'lucide-react';
import Footer from '@/components/layout/Footer';

interface Props {
  slug: string;
  initialProject: Project;
}

const getRepoUrl = (repo: ProjectRepository | string | null | undefined): string | null => {
  if (!repo) return null;
  if (typeof repo === 'string') return repo;
  if (typeof repo === 'object' && repo.url) return repo.url;
  return null;
};

const renderFeatureIcon = (name: string) => {
  const cls = 'w-[18px] h-[18px]';
  switch (name) {
    case 'SlidersHorizontal':
      return <SlidersHorizontal className={cls} />;
    case 'Search':
      return <Search className={cls} />;
    case 'ShoppingBag':
      return <ShoppingBag className={cls} />;
    case 'Film':
      return <Film className={cls} />;
    case 'Bookmark':
      return <Bookmark className={cls} />;
    case 'Scissors':
      return <Scissors className={cls} />;
    case 'Users':
      return <Users className={cls} />;
    case 'Zap':
      return <Zap className={cls} />;
    case 'CalendarCheck':
      return <Calendar className={cls} />;
    case 'Star':
      return <Star className={cls} />;
    case 'UploadCloud':
      return <UploadCloud className={cls} />;
    case 'FileCheck2':
      return <FileCheck2 className={cls} />;
    case 'LayoutDashboard':
      return <LayoutDashboard className={cls} />;
    case 'Bot':
      return <Bot className={cls} />;
    case 'Mic':
      return <Mic className={cls} />;
    case 'ShieldCheck':
      return <ShieldCheck className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
};

const parseNumberedPoints = (text?: string) => {
  if (!text) return [];
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const cleaned = line.replace(/^\d+\.\s*/, '');
      const colonIndex = cleaned.indexOf(':');
      if (colonIndex !== -1) {
        return {
          title: cleaned.slice(0, colonIndex).trim(),
          detail: cleaned.slice(colonIndex + 1).trim(),
        };
      }
      return {
        title: '',
        detail: cleaned,
      };
    });
};

export default function ProjectDetailContent({ slug, initialProject }: Props) {
  const { lang, setLang, t } = useLanguage();

  const project = getLocalizedProjectBySlug(slug, lang) || initialProject;
  const repoUrl = getRepoUrl(project.links?.repository);
  const problemPoints = parseNumberedPoints(project.problemStatement);
  const solutionPoints = parseNumberedPoints(project.solution);
  const otherProjects = getLocalizedProjects(lang).filter((p) => p.slug !== project.slug);

  const primaryStack = project.techStack?.slice(0, 4) || [];

  return (
    <div
      className="min-h-screen bg-[#081426] text-[#f1f5fa] flex flex-col selection:bg-[#6ea8fe] selection:text-[#081426] relative"
      style={{
        backgroundImage:
          'radial-gradient(76% 42% at 50% 0%, rgba(28, 63, 118, 0.28) 0%, rgba(8, 20, 38, 0) 72%)',
      }}
    >
      {/* Top Sticky Editorial Utility Bar */}
      <header className="sticky top-0 z-40 w-full bg-[#081426]/86 backdrop-blur-xl border-b border-[#93c5fd]/14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 min-h-10 px-3 -ml-3 rounded-full text-xs sm:text-sm font-medium text-[#b8cae2] hover:text-[#f1f5fa] hover:bg-[#0f203a]/70 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1" />
            <span>{t('detail.back')}</span>
          </Link>

          {/* Subtle active title in center on md+ */}
          <span
            className="hidden md:block text-xs font-medium text-[#93a7c4] truncate max-w-xs"
            aria-hidden="true"
          >
            {project.title}
          </span>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Unified Midnight-Sapphire ID / EN Toggle */}
            <div
              role="group"
              aria-label={lang === 'en' ? 'Switch language' : 'Pilih bahasa'}
              className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-[#0d1d35] border border-[#93c5fd]/22 font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
                className={`min-h-8 min-w-8 px-2.5 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                  lang === 'id'
                    ? 'bg-[#6ea8fe] text-[#081426]'
                    : 'text-[#93a7c4] hover:text-[#f1f5fa]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-8 min-w-8 px-2.5 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#6ea8fe] text-[#081426]'
                    : 'text-[#93a7c4] hover:text-[#f1f5fa]'
                }`}
              >
                EN
              </button>
            </div>

            {project.links?.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 min-h-9 px-4 rounded-full bg-[#6ea8fe] hover:bg-[#93c5fd] text-[#081426] text-xs font-semibold transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ea8fe]"
              >
                <span>{t('detail.liveDemo')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-20 sm:pb-28 space-y-16 sm:space-y-24">
        {/* =====================================================================
            1. OPENING HERO & ARTIFACT-FIRST SHOWCASE
           ===================================================================== */}
        <section className="space-y-8 sm:space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end">
            {/* Title & Lead */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#93a7c4]">
                <span className="text-[#6ea8fe] font-semibold">{project.category}</span>
                <span aria-hidden="true" className="text-[#93c5fd]/35">
                  ·
                </span>
                <span>{project.timeline.duration || project.timeline.startDate}</span>
                <span aria-hidden="true" className="text-[#93c5fd]/35">
                  ·
                </span>
                <span>{project.role}</span>
              </div>

              <h1
                className="text-3xl sm:text-5xl lg:text-[3.4rem] font-black text-[#f1f5fa] tracking-[-0.03em] leading-[1.06] text-balance"
                style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
              >
                {project.title}
              </h1>

              <p className="font-serif-contemporary text-lg sm:text-xl text-[#c5d6ec] leading-relaxed max-w-[60ch]">
                {project.tagline}
              </p>
            </div>

            {/* Modern High-Craft Action Button Pair */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:justify-end gap-3">
              {project.links?.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-[#6ea8fe] hover:bg-[#93c5fd] text-[#081426] text-sm font-semibold shadow-[0_12px_30px_-10px_rgba(110,168,254,0.5)] transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ea8fe]"
                >
                  <span>{t('detail.visitDemo')}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-full bg-[#0d1d35] hover:bg-[#13294b] text-[#f1f5fa] border border-[#93c5fd]/24 hover:border-[#6ea8fe]/55 text-sm font-medium transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ea8fe]"
                >
                  <GithubIcon className="w-4 h-4 text-[#93c5fd] group-hover:text-white transition-colors" />
                  <span>{t('detail.sourceCode')}</span>
                </a>
              )}
            </div>
          </div>

          {/* Interactive Product Showcase leads immediately in the opening viewport */}
          {project.media?.gallery && project.media.gallery.length > 0 && (
            <ProjectGallery
              key={project.slug}
              gallery={project.media.gallery}
              title={project.title}
              lang={lang}
            />
          )}
        </section>

        {/* =====================================================================
            2. SPECIFICATION & QUANTIFIABLE OUTCOMES LEDGER (Zero Ghost Cards)
           ===================================================================== */}
        <section
          aria-label={t('detail.metricsTitle')}
          className="border-y border-[#93c5fd]/16 divide-y divide-[#93c5fd]/14"
        >
          {/* Metadata Spec Row */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-[#93c5fd]/12 py-6 gap-x-6 gap-y-5 lg:gap-0">
            <div className="lg:pr-6">
              <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#93a7c4]">
                {t('detail.role')}
              </dt>
              <dd className="mt-1.5 text-sm sm:text-[15px] font-semibold text-[#f1f5fa]">
                {project.role}
              </dd>
            </div>
            <div className="lg:px-6">
              <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#93a7c4]">
                {t('detail.team')}
              </dt>
              <dd className="mt-1.5 text-sm sm:text-[15px] font-semibold text-[#f1f5fa]">
                {project.teamSize || 'Solo Creator'}
              </dd>
            </div>
            <div className="pt-5 border-t border-[#93c5fd]/12 lg:pt-0 lg:border-t-0 lg:px-6">
              <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#93a7c4]">
                {t('detail.timeline')}
              </dt>
              <dd className="mt-1.5 text-sm sm:text-[15px] font-semibold text-[#f1f5fa] tabular-nums">
                <span className="whitespace-nowrap">{project.timeline.startDate}</span>
                {' — '}
                <span className="whitespace-nowrap">
                  {project.timeline.endDate || (lang === 'en' ? 'Completed' : 'Selesai')}
                </span>
              </dd>
            </div>
            <div className="pt-5 border-t border-[#93c5fd]/12 lg:pt-0 lg:border-t-0 lg:pl-6">
              <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#93a7c4]">
                {lang === 'en' ? 'Category' : 'Kategori'}
              </dt>
              <dd className="mt-1.5 text-sm sm:text-[15px] font-semibold text-[#6ea8fe]">
                {project.category}
              </dd>
            </div>
          </dl>

          {/* Quantifiable Impact Metrics Row */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#93c5fd]/12 py-7 sm:py-8">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className={`${
                    idx === 0
                      ? 'pb-5 md:pb-0 md:pr-8'
                      : idx === project.metrics!.length - 1
                        ? 'pt-5 md:pt-0 md:pl-8'
                        : 'py-5 md:py-0 md:px-8'
                  }`}
                >
                  <div className="text-2xl sm:text-3xl font-bold text-[#f1f5fa] font-mono tabular-nums tracking-tight">
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#6ea8fe]">{metric.label}</div>
                  {metric.description && (
                    <p className="mt-1.5 text-xs sm:text-sm text-[#93a7c4] leading-relaxed">
                      {metric.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* =====================================================================
            3. EDITORIAL OVERVIEW & ARCHITECTURAL BLUEPRINT
           ===================================================================== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#f1f5fa] tracking-[-0.02em]"
                style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
              >
                {t('detail.overviewTitle')}
              </h2>
              <p className="font-serif-contemporary text-[#d0def0] text-base sm:text-[17px] leading-[1.82] max-w-[68ch]">
                {project.description || project.summary}
              </p>
            </div>

            {project.responsibilities && project.responsibilities.length > 0 && (
              <div className="pt-6 border-t border-[#93c5fd]/14 space-y-3.5">
                <h3 className="text-sm font-semibold text-[#f1f5fa] tracking-tight">
                  {t('detail.responsibilities')}
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#b4c6de]">
                  {project.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-3 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#6ea8fe] shrink-0 mt-1" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {project.architectureOverview && (
            <aside className="lg:col-span-5 rounded-2xl bg-[#0d1d35]/85 border border-[#93c5fd]/18 p-6 sm:p-7 space-y-5 shadow-[0_20px_48px_-24px_rgba(2,6,16,0.85)]">
              <div className="flex items-center gap-2.5 text-[#6ea8fe]">
                <Code2 className="w-5 h-5" />
                <h3 className="text-base font-bold text-[#f1f5fa] tracking-tight">
                  {t('detail.archTitle')}
                </h3>
              </div>

              <p className="font-serif-contemporary text-[#c2d4ea] text-sm sm:text-[15px] leading-[1.78]">
                {project.architectureOverview}
              </p>

              {primaryStack.length > 0 && (
                <div className="pt-4 border-t border-[#93c5fd]/14 flex flex-wrap gap-2">
                  {primaryStack.map((tech) => (
                    <span
                      key={tech.name}
                      className="px-2.5 py-1 rounded-md text-xs font-mono text-[#d0def0] bg-[#081426]/85 border border-[#93c5fd]/18"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              )}
            </aside>
          )}
        </section>

        {/* =====================================================================
            4. PROBLEM & SOLUTION SPLIT (Unified Editorial Ledger)
           ===================================================================== */}
        {(problemPoints.length > 0 || solutionPoints.length > 0) && (
          <section className="space-y-6">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#f1f5fa] tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
            >
              {t('detail.problemSolutionTitle')}
            </h2>

            <div className="rounded-2xl bg-[#0b182e]/85 border border-[#93c5fd]/16 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#93c5fd]/14 overflow-hidden">
              {/* Problem Column */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-2.5 text-rose-300 font-semibold text-sm pb-4 border-b border-[#93c5fd]/12">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{t('detail.frictionTitle')}</span>
                </div>

                <ol className="space-y-5">
                  {problemPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3.5">
                      <span className="font-mono tabular-nums text-xs font-semibold text-rose-300/85 pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="space-y-1">
                        {point.title && (
                          <h3 className="text-sm font-semibold text-[#f1f5fa]">{point.title}</h3>
                        )}
                        <p className="font-serif-contemporary text-[#a8bdd8] text-sm leading-relaxed">
                          {point.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Solution Column */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-2.5 text-[#6ea8fe] font-semibold text-sm pb-4 border-b border-[#93c5fd]/12">
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  <span>{t('detail.solutionApproachTitle')}</span>
                </div>

                <ol className="space-y-5">
                  {solutionPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3.5">
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#6ea8fe] pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="space-y-1">
                        {point.title && (
                          <h3 className="text-sm font-semibold text-[#f1f5fa]">{point.title}</h3>
                        )}
                        <p className="font-serif-contemporary text-[#b8cae2] text-sm leading-relaxed">
                          {point.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}

        {/* =====================================================================
            5. ENGINEERING CHALLENGES (Hairline RFC Rows — Zero Nested Cards)
           ===================================================================== */}
        {project.challenges && project.challenges.length > 0 && (
          <section className="space-y-6">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#f1f5fa] tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
            >
              {t('detail.challengesTitle')}
            </h2>

            <div className="border-y border-[#93c5fd]/16 divide-y divide-[#93c5fd]/14">
              {project.challenges.map((challenge, cIdx) => (
                <article key={cIdx} className="py-7 sm:py-8 space-y-5">
                  <h3 className="text-lg sm:text-xl font-bold text-[#f1f5fa] tracking-tight">
                    {challenge.title}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x divide-[#93c5fd]/12">
                    <div className="md:pr-6 space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-rose-300/90 block">
                        {t('detail.obstacleLabel').replace(/:$/, '')}
                      </span>
                      <p className="font-serif-contemporary text-sm text-[#b4c6de] leading-relaxed">
                        {challenge.problem}
                      </p>
                    </div>

                    <div className="md:px-6 space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#6ea8fe] block">
                        {t('detail.solutionLabel').replace(/:$/, '')}
                      </span>
                      <p className="font-serif-contemporary text-sm text-[#d0def0] leading-relaxed">
                        {challenge.solution}
                      </p>
                    </div>

                    {challenge.result && (
                      <div className="md:pl-6 space-y-1.5">
                        <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-emerald-300/90 block">
                          {t('detail.resultLabel').replace(/:$/, '')}
                        </span>
                        <p className="font-serif-contemporary text-sm text-[#d0def0] leading-relaxed">
                          {challenge.result}
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            6. CORE CAPABILITIES (Editorial 2-Column Index)
           ===================================================================== */}
        {project.features && project.features.length > 0 && (
          <section className="space-y-6">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#f1f5fa] tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
            >
              {t('detail.featuresTitle')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7 pt-6 border-t border-[#93c5fd]/16">
              {project.features.map((feat, fIdx) => (
                <div key={fIdx} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#0d1d35] border border-[#93c5fd]/20 flex items-center justify-center text-[#6ea8fe] shrink-0 mt-0.5">
                    {renderFeatureIcon(feat.icon || '')}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-[#f1f5fa] tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="font-serif-contemporary text-sm text-[#a8bdd8] leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            7. TECHNOLOGY STACK & ARCHITECTURAL RATIONALE (Spec Table)
           ===================================================================== */}
        {project.techStack && project.techStack.length > 0 && (
          <section className="space-y-6">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#f1f5fa] tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
            >
              {t('detail.techTitle')}
            </h2>

            <div className="border-y border-[#93c5fd]/16 divide-y divide-[#93c5fd]/12">
              {project.techStack.map((tech, tIdx) => (
                <div
                  key={tIdx}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-8"
                >
                  <div className="sm:w-56 shrink-0 flex items-center justify-between sm:justify-start gap-2.5">
                    <span className="font-semibold text-sm text-[#f1f5fa]">{tech.name}</span>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#6ea8fe]/85">
                      {tech.category}
                    </span>
                  </div>
                  {tech.purpose && (
                    <p className="text-sm text-[#a8bdd8] leading-relaxed flex-1">{tech.purpose}</p>
                  )}
                </div>
              ))}
            </div>

            {project.tags && project.tags.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-[#93a7c4] mr-1">{t('detail.keywords')}</span>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs font-mono bg-[#0d1d35]/80 text-[#a8bdd8] border border-[#93c5fd]/16"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </section>
        )}

        {/* =====================================================================
            8. ENGINEERING TAKEAWAYS
           ===================================================================== */}
        {project.keyLearnings && project.keyLearnings.length > 0 && (
          <section className="rounded-2xl bg-[#0d1d35]/75 border border-[#93c5fd]/18 p-6 sm:p-8 space-y-4">
            <h2
              className="text-lg sm:text-xl font-bold text-[#f1f5fa] tracking-tight"
              style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
            >
              {t('detail.learningsTitle')}
            </h2>
            <ul className="space-y-3 text-[#c5d6ec] font-serif-contemporary text-sm sm:text-base leading-relaxed">
              {project.keyLearnings.map((learning, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#6ea8fe] shrink-0 mt-1" />
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* =====================================================================
            9. NEXT CASE STUDIES & CLOSING ACTION BAR
           ===================================================================== */}
        <section className="pt-10 border-t border-[#93c5fd]/16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#f1f5fa] tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
            >
              {t('detail.exploreOther')}
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-full bg-[#0d1d35] hover:bg-[#13294b] text-[#d0def0] hover:text-white border border-[#93c5fd]/22 text-xs sm:text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
              >
                <span>{t('detail.allProjects')}</span>
              </Link>
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-1.5 min-h-10 px-4 rounded-full bg-[#6ea8fe] hover:bg-[#93c5fd] text-[#081426] text-xs sm:text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
              >
                <span>{lang === 'en' ? 'Start a Project' : 'Diskusikan Proyek'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              otherProjects.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
            }`}
          >
            {otherProjects.map((other) => (
              <Link
                key={other.id}
                href={`/projects/${other.slug}`}
                className="group flex flex-col rounded-2xl overflow-hidden bg-[#0d1d35]/75 border border-[#93c5fd]/18 hover:border-[#6ea8fe]/50 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_18px_40px_-24px_rgba(2,6,16,0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ea8fe]"
              >
                {other.media?.thumbnail?.url && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050d1a]">
                    <Image
                      src={other.media.thumbnail.url}
                      alt={other.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <span className="text-[11px] font-mono text-[#6ea8fe] block">
                      {other.category} · {other.timeline.duration || other.timeline.startDate}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#f1f5fa] group-hover:text-white transition-colors truncate">
                      {other.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#93a7c4] line-clamp-2 font-serif-contemporary leading-relaxed">
                      {other.tagline}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#081426] border border-[#93c5fd]/22 text-[#6ea8fe] group-hover:bg-[#6ea8fe] group-hover:text-[#081426] group-hover:border-[#6ea8fe] transition-all duration-200 shrink-0 mt-1"
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
