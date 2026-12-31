'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { GalleryItem } from '@/types';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

interface ProjectGalleryProps {
  gallery: GalleryItem[];
  title: string;
  lang?: 'id' | 'en';
}

export default function ProjectGallery({
  gallery,
  title,
  lang = 'id',
}: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIndex = gallery.length > 0 ? selectedIndex % gallery.length : 0;
  const activeItem = gallery[safeIndex];

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  }, [gallery.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  }, [gallery.length]);

  // Keyboard shortcuts strictly active while lightbox is open (prevents hijacking normal page scroll/keys)
  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setLightboxOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, handleNext, handlePrev]);

  if (!gallery || gallery.length === 0 || !activeItem) {
    return null;
  }

  const counter = `${String(safeIndex + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`;
  const isPortrait = activeItem.aspectRatio === '9/16';
  const isFourThree = activeItem.aspectRatio === '4/3';

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Main Active Screenshot Frame — sibling interactive controls, zero nested buttons */}
      <div className="relative group rounded-2xl overflow-hidden border border-[#93c5fd]/20 bg-[#050d1a] shadow-[0_28px_64px_-24px_rgba(2,6,16,0.92)]">
        {/* Specular top hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-10 h-[1px] z-20 bg-gradient-to-r from-transparent via-[#93c5fd]/45 to-transparent"
        />

        <div
          className={`relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden ${
            isPortrait || isFourThree
              ? 'bg-[radial-gradient(62%_75%_at_50%_45%,rgba(26,56,105,0.34),rgba(5,13,26,0.98))]'
              : 'bg-[#050d1a]'
          }`}
        >
          {/* Dedicated full-frame zoom trigger button */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={
              lang === 'en'
                ? `Expand screenshot ${safeIndex + 1}: ${activeItem.alt}`
                : `Perbesar tangkapan layar ${safeIndex + 1}: ${activeItem.alt}`
            }
            className="absolute inset-0 z-10 w-full h-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6ea8fe] flex items-center justify-center"
          >
            {isPortrait ? (
              <span className="relative block h-[88%] aspect-[617/981] rounded-[1.15rem] overflow-hidden border border-[#93c5fd]/28 bg-[#081426] shadow-[0_24px_56px_-14px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
                <Image
                  key={activeItem.url}
                  src={activeItem.url}
                  alt={activeItem.alt || `${title} screenshot ${safeIndex + 1}`}
                  fill
                  priority={safeIndex === 0}
                  quality={92}
                  className="object-contain"
                  sizes="(max-width: 768px) 60vw, 380px"
                />
              </span>
            ) : isFourThree ? (
              <span className="relative block h-[92%] max-w-[92%] aspect-[4/3] rounded-xl overflow-hidden border border-[#93c5fd]/22 bg-[#081426] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
                <Image
                  key={activeItem.url}
                  src={activeItem.url}
                  alt={activeItem.alt || `${title} screenshot ${safeIndex + 1}`}
                  fill
                  priority={safeIndex === 0}
                  quality={92}
                  className="object-contain"
                  sizes="(max-width: 768px) 92vw, 900px"
                />
              </span>
            ) : (
              <Image
                key={activeItem.url}
                src={activeItem.url}
                alt={activeItem.alt || `${title} screenshot ${safeIndex + 1}`}
                fill
                priority={safeIndex === 0}
                quality={90}
                className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1152px"
              />
            )}
          </button>

          {/* Subtle top-right expand button (sibling, not nested inside main button) */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={lang === 'en' ? 'Open fullscreen view' : 'Buka tampilan layar penuh'}
            className="absolute top-3.5 right-3.5 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#081426]/82 hover:bg-[#102442] text-[#d6e3f4] hover:text-white border border-[#93c5fd]/25 hover:border-[#6ea8fe]/60 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#6ea8fe] cursor-pointer shadow-lg"
          >
            <Expand className="w-4 h-4" />
          </button>

          {/* Prev / Next Navigation Controls (always visible at low opacity on touch, crisp on hover) */}
          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={lang === 'en' ? 'Previous screenshot' : 'Tangkapan layar sebelumnya'}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#081426]/82 hover:bg-[#102442] text-[#d6e3f4] hover:text-white border border-[#93c5fd]/25 hover:border-[#6ea8fe]/60 backdrop-blur-md opacity-85 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#6ea8fe] cursor-pointer shadow-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label={lang === 'en' ? 'Next screenshot' : 'Tangkapan layar berikutnya'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#081426]/82 hover:bg-[#102442] text-[#d6e3f4] hover:text-white border border-[#93c5fd]/25 hover:border-[#6ea8fe]/60 backdrop-blur-md opacity-85 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#6ea8fe] cursor-pointer shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Clean footer strip beneath screenshot: active caption & tabular slide counter */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 bg-[#0a182e]/95 border-t border-[#93c5fd]/14 text-xs">
          <p className="text-[#b8cae2] truncate">
            {activeItem.caption || activeItem.alt}
          </p>
          <span className="font-mono tabular-nums text-[#6ea8fe] font-medium shrink-0">
            {counter}
          </span>
        </div>
      </div>

      {/* Clean Thumbnail Switcher Rail (no text stamped over tiny screenshots) */}
      {gallery.length > 1 && (
        <div
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-3"
          role="group"
          aria-label={lang === 'en' ? 'Gallery thumbnails' : 'Pilihan tangkapan layar'}
        >
          {gallery.map((item, idx) => {
            const isActive = safeIndex === idx;
            return (
              <button
                key={item.id || idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-pressed={isActive}
                aria-label={`${idx + 1}. ${item.alt}`}
                className={`group/thumb relative aspect-[16/10] rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ea8fe] ${
                  isActive
                    ? 'border-[#6ea8fe] ring-2 ring-[#6ea8fe]/28 opacity-100 shadow-[0_8px_22px_-8px_rgba(110,168,254,0.45)]'
                    : 'border-[#93c5fd]/16 hover:border-[#93c5fd]/45 bg-[#050d1a] opacity-60 hover:opacity-95'
                }`}
              >
                <Image
                  src={item.url}
                  alt={item.alt}
                  fill
                  className={`${
                    item.aspectRatio === '9/16'
                      ? 'object-contain p-1 bg-[#061121]'
                      : 'object-cover object-top'
                  } transition-transform duration-300 group-hover/thumb:scale-[1.03]`}
                  sizes="(max-width: 768px) 33vw, 20vw"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt || title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#040b16]/95 backdrop-blur-xl"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-6xl max-h-[92vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Header */}
            <div className="w-full flex items-center justify-between gap-4 pb-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-2.5 py-1 rounded-full text-xs font-mono tabular-nums bg-[#0d1d35] text-[#6ea8fe] border border-[#93c5fd]/20 shrink-0">
                  {counter}
                </span>
                <span className="text-sm font-medium text-[#f1f5fa] truncate">
                  {activeItem.alt}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0d1d35] hover:bg-[#13294b] text-[#d6e3f4] hover:text-white border border-[#93c5fd]/25 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
                aria-label={lang === 'en' ? 'Close fullscreen preview' : 'Tutup tampilan layar penuh'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Image Stage */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[76vh] rounded-2xl overflow-hidden border border-[#93c5fd]/20 bg-[#050d1a]">
              <Image
                src={activeItem.url}
                alt={activeItem.alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#081426]/90 text-white hover:bg-[#13294b] border border-[#93c5fd]/30 transition-all active:scale-95 cursor-pointer shadow-xl focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
                    aria-label={lang === 'en' ? 'Previous screenshot' : 'Sebelumnya'}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#081426]/90 text-white hover:bg-[#13294b] border border-[#93c5fd]/30 transition-all active:scale-95 cursor-pointer shadow-xl focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
                    aria-label={lang === 'en' ? 'Next screenshot' : 'Berikutnya'}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {activeItem.caption && (
              <p className="mt-3.5 text-sm text-[#a5b8d4] text-center max-w-3xl leading-relaxed">
                {activeItem.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
