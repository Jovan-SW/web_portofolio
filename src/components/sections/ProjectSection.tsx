'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocalizedProjects } from '@/data/projects';
import { useLanguage } from '@/context/LanguageContext';
import { Project, ProjectRepository } from '@/types';
import { CardStack, CardStackItem } from '@/components/ui/card-stack';
import {
  ExternalLink,
  ArrowRight,
  Clock,
  Code2,
} from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import CaveFireflyCanvas from '@/components/ui/CaveFireflyCanvas';
import IceMistCanvas from '@/components/ui/IceMistCanvas';

type PortfolioCardItem = CardStackItem & {
  project: Project;
};

// Helper to safely get repository URL
const getRepoUrl = (repo: ProjectRepository | string | null | undefined): string | null => {
  if (!repo) return null;
  if (typeof repo === 'string') return repo;
  if (typeof repo === 'object' && repo.url) return repo.url;
  return null;
};

export default function ProjectSection() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const localizedProjects = getLocalizedProjects(lang);

  // Map the featured projects to CardStackItem format with updated categories
  const cardItems: PortfolioCardItem[] = localizedProjects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.tagline || project.summary,
    imageSrc: project.media?.thumbnail?.url || '/projects/jovixAi/thumbnail.png',
    href: `/projects/${project.slug}`,
    tag: project.category,
    project,
  }));

  const safeActiveIndex = activeIndex < cardItems.length ? activeIndex : 0;
  const activeProject = cardItems[safeActiveIndex]?.project || localizedProjects[0];
  const activeRepoUrl = getRepoUrl(activeProject.links?.repository);

  return (
    <section
      id="projects"
      aria-label={lang === 'en' ? 'Projects Section' : 'Bagian Proyek'}
      className="py-14 sm:py-24 relative overflow-hidden"
    >
      {/* 3D Glacial Ice Fog Mist Effect on Scroll */}
      <IceMistCanvas />
      {/* Ambient Cave Fireflies Effect */}
      <CaveFireflyCanvas />

      {/* Anchor alias for backwards compatibility */}
      <div id="project" className="absolute -top-24 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-6 sm:mb-14">
          <h2
            className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-2 sm:mb-4"
            style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
          >
            {t('projects.sectionTitle')}
          </h2>

          <p className="max-w-2xl text-xs sm:text-lg text-white font-normal leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] [text-shadow:0_1px_3px_rgba(0,0,0,1),0_2px_14px_rgba(0,0,0,0.9)] font-serif-contemporary">
            {t('projects.sectionSubtitle')}
          </p>
        </div>

        {/* 3D Card Stack Component — Symmetrical 3-Card Stage (1 Left, 1 Center, 1 Right; 4th Tucked Cleanly Behind) */}
        <div className="w-full mb-8 sm:mb-12">
          <CardStack<PortfolioCardItem>
            items={cardItems}
            initialIndex={0}
            maxVisible={3}
            cardWidth={isMobile ? 305 : 560}
            cardHeight={isMobile ? 230 : 350}
            overlap={isMobile ? 0.38 : 0.46}
            spreadDeg={isMobile ? 7 : 11.5}
            perspectivePx={isMobile ? 850 : 1200}
            depthPx={isMobile ? 70 : 130}
            tiltXDeg={isMobile ? 8 : 10}
            activeLiftPx={isMobile ? 12 : 22}
            activeScale={isMobile ? 1.02 : 1.03}
            inactiveScale={isMobile ? 0.92 : 0.93}
            springStiffness={280}
            springDamping={28}
            loop={true}
            autoAdvance={false}
            showDots={true}
            lang={lang}
            onChangeIndex={(index) => setActiveIndex(index)}
            renderCard={(item, { active }) => {
              const { project } = item;
              const repoUrl = getRepoUrl(project.links?.repository);
              const projectUrl = `/projects/${project.slug}`;

              return (
                <div className="relative h-full w-full rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-b from-[#102442] via-[#0b1930] to-[#081426] flex flex-col justify-between p-2.5 sm:p-4 border-2 border-[#93c5fd]/30 shadow-2xl">
                  {/* Background Screenshot Image */}
                  <div className="absolute inset-0 z-0">
                    {project.media?.thumbnail?.url ? (
                      <Image
                        src={project.media.thumbnail.url}
                        alt={project.title}
                        fill
                        className={`object-cover ${
                          project.id === 'proj-jovix-ai' ? 'object-left-top' : 'object-top'
                        } filter brightness-[0.72] contrast-[1.08]`}
                        sizes="(max-width: 768px) 310px, 560px"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#0d1d35]" />
                    )}
                    {/* Midnight navy contrast scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a]/88 via-[#081426]/50 to-[#081426]/25" />
                  </div>

                  {/* Top Header inside Card */}
                  <div className="relative z-10 flex items-center justify-between gap-1.5 sm:gap-2">
                    <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold bg-[#081426]/85 backdrop-blur-md text-[#f1f5fa] border border-[#93c5fd]/25 shadow-md">
                      {project.category}
                    </span>

                    <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold bg-[#081426]/85 backdrop-blur-md text-[#f1f5fa] border border-[#93c5fd]/25 shadow-md">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#93c5fd]" />
                      <span>{project.timeline.duration || (lang === 'en' ? '2 Weeks' : '2 Minggu')}</span>
                    </span>
                  </div>

                  {/* Bottom Content inside Card with Midnight Navy Glass Container */}
                  <div className="relative z-10 flex flex-col p-2.5 sm:p-4 rounded-lg sm:rounded-xl bg-[#081426]/88 backdrop-blur-md border border-[#93c5fd]/20 shadow-xl">
                    <h3 className="text-sm sm:text-2xl font-black text-white tracking-tight mb-0.5 sm:mb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] [text-shadow:0_1px_3px_rgba(0,0,0,1)] group-hover:text-sky-100 transition-colors line-clamp-1">
                      {project.title}
                    </h3>

                    <p className="text-slate-200 text-[10.5px] sm:text-sm line-clamp-1 sm:line-clamp-2 mb-2 sm:mb-3 leading-relaxed font-normal drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                      {project.tagline || project.summary}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-2 sm:mb-3">
                      {project.techStack?.slice(0, 3).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-1.5 sm:px-2.5 py-0.5 rounded text-[9.5px] sm:text-[11px] font-mono font-semibold bg-[#102442] text-[#f1f5fa] border border-[#93c5fd]/22 backdrop-blur-sm shadow-sm"
                        >
                          {tech.name}
                        </span>
                      ))}
                      {(project.techStack?.length || 0) > 3 && (
                        <span className="px-1 sm:px-1.5 py-0.5 rounded text-[9.5px] sm:text-[11px] font-mono font-medium bg-[#0f203a] text-[#93a7c4] border border-[#93c5fd]/15">
                          +{(project.techStack?.length || 0) - 3}
                        </span>
                      )}
                    </div>

                    {/* Action Bar */}
                    <div className="pt-2 sm:pt-2.5 border-t border-[#93c5fd]/15 flex items-center justify-between gap-2 sm:gap-3">
                      <Link
                        href={projectUrl}
                        className="group/btn inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-md sm:rounded-lg bg-[#2563eb] hover:bg-[#3b82f6] text-white text-[10px] sm:text-xs font-bold shadow-md shadow-blue-600/30 transition-all cursor-pointer"
                        onClick={(e) => {
                          if (!active) {
                            e.preventDefault();
                          }
                        }}
                      >
                        <span>{t('projects.viewCaseStudyShort')}</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>

                      <div className="flex items-center gap-1.5 sm:gap-2">
                        {repoUrl && (
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1 sm:p-1.5 rounded-md sm:rounded-lg bg-[#102442] hover:bg-[#19355e] text-slate-100 hover:text-white border border-[#93c5fd]/22 transition-colors shadow-sm"
                            aria-label="GitHub Repository"
                            title={lang === 'en' ? 'Open GitHub Repository' : 'Buka Repositori GitHub'}
                          >
                            <GithubIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          </a>
                        )}
                        {project.links?.demo && (
                          <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1 sm:p-1.5 rounded-md sm:rounded-lg bg-[#102442] hover:bg-[#19355e] text-slate-100 hover:text-white border border-[#93c5fd]/22 transition-colors shadow-sm"
                            aria-label="Live Demo"
                            title={lang === 'en' ? 'Open Live Demo' : 'Buka Live Demo'}
                          >
                            <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </div>

        {/* Synchronized Active Project Detail & Metrics Bar (Midnight Navy Sapphire Glass) */}
        <div className="mt-8 group relative w-full rounded-2xl sm:rounded-3xl p-[1px] bg-gradient-to-b from-[#93c5fd]/26 via-[#93c5fd]/10 to-transparent hover:from-[#6ea8fe]/65 hover:via-[#6ea8fe]/22 hover:to-transparent transition-colors duration-300">
          <div className="relative rounded-[calc(1rem-1px)] sm:rounded-[calc(1.5rem-1px)] overflow-hidden bg-[#0d1d35]/85 hover:bg-[#102442]/92 transition-all duration-300 card-3d-glass border border-[#93c5fd]/16 hover:border-[#6ea8fe]/45 border-b-2 border-b-[#040b16]/80 p-6 sm:p-8">
            {/* Specular Top Rim Glint Hairline */}
            <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#93c5fd]/45 to-transparent pointer-events-none z-30 group-hover:via-[#6ea8fe]/80 transition-colors duration-300" />

            {/* Subtle Sapphire Corner Accents */}
            <div className="absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#6ea8fe]/60 rounded-tl-sm pointer-events-none group-hover:border-[#93c5fd] transition-colors duration-300 z-30" />
            <div className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#6ea8fe]/60 rounded-br-sm pointer-events-none group-hover:border-[#93c5fd] transition-colors duration-300 z-30" />
            <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#6ea8fe]/65 group-hover:bg-[#93c5fd] pointer-events-none transition-colors duration-300 z-30" />
            <div className="absolute bottom-3 left-3 w-1.5 h-1.5 rounded-full bg-[#6ea8fe]/65 group-hover:bg-[#93c5fd] pointer-events-none transition-colors duration-300 z-30" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              {/* Left 2 Cols: Architectural Highlight & Project Info */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#081426]/70 text-[#93c5fd] border border-[#93c5fd]/25 shadow-sm transition-colors">
                    {String(safeActiveIndex + 1).padStart(2, '0')} / {String(cardItems.length).padStart(2, '0')} · {activeProject.category}
                  </span>
                  <span className="text-xs text-[#6ea8fe]/60">•</span>
                  <span className="text-xs text-slate-300 font-medium">{activeProject.role}</span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#f1f5fa] tracking-tight mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                    {activeProject.title}
                  </h3>
                  <p className="font-serif-contemporary text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                    {activeProject.description || activeProject.summary}
                  </p>
                </div>

                {/* Architecture callout */}
                {activeProject.architectureOverview && (
                  <div className="group/arch p-4 rounded-xl bg-[#081426]/72 hover:bg-[#0a1930]/90 border border-[#93c5fd]/16 hover:border-[#6ea8fe]/45 flex items-start gap-3 transition-all duration-300 shadow-[0_4px_16px_rgba(2,6,16,0.35)]">
                    <Code2 className="w-4 h-4 text-[#6ea8fe] flex-shrink-0 mt-0.5 transition-all duration-300" />
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <strong className="text-[#f1f5fa] font-semibold">{t('projects.architectureTitle')}</strong>{' '}
                      <span>{activeProject.architectureOverview}</span>
                    </p>
                  </div>
                )}

                {/* Action row */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/projects/${activeProject.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6ea8fe] hover:bg-[#93c5fd] text-[#081426] text-sm font-semibold shadow-lg shadow-[#040b16]/45 transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>{t('projects.viewCaseStudy')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {activeProject.links?.demo && (
                    <a
                      href={activeProject.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#081426]/70 hover:bg-[#13294b] text-slate-200 hover:text-white text-sm font-medium border border-[#93c5fd]/20 hover:border-[#6ea8fe]/50 transition-all shadow-md"
                    >
                      <span>{t('projects.liveDemo')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {activeRepoUrl && (
                    <a
                      href={activeRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#081426]/70 hover:bg-[#13294b] text-slate-200 hover:text-white text-sm font-medium border border-[#93c5fd]/20 hover:border-[#6ea8fe]/50 transition-all shadow-md"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>{t('projects.github')}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right 1 Col: Quantifiable Metrics Highlight */}
              <div className="space-y-3 lg:border-l lg:border-[#93c5fd]/15 lg:pl-8">
                <span className="text-xs font-semibold text-[#93a7c4] uppercase tracking-wider block mb-2 font-mono">
                  {t('projects.metricsHeader')}
                </span>

                {activeProject.metrics?.map((metric, mIdx) => (
                  <div
                    key={mIdx}
                    className="group/metric p-3.5 rounded-xl bg-[#081426]/72 hover:bg-[#0b1c36]/92 border border-[#93c5fd]/16 hover:border-[#6ea8fe]/45 flex items-center justify-between transition-all duration-300 shadow-[0_4px_16px_rgba(2,6,16,0.35)] cursor-default"
                  >
                    <div>
                      <span className="text-xs text-[#93a7c4] font-medium block">
                        {metric.label}
                      </span>
                      <strong className="text-sm font-bold text-[#f1f5fa] font-mono">
                        {metric.value}
                      </strong>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-[#6ea8fe] shadow-[0_0_8px_rgba(110,168,254,0.75)] transition-all duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
