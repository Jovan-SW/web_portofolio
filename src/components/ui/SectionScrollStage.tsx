'use client';

import React, { useId, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { MotionStyle } from 'framer-motion';

const MORPH_SPRING = {
  stiffness: 135,
  damping: 26,
  mass: 0.4,
};

interface HeroScrollStageProps {
  children: React.ReactNode;
}

/**
 * Scroll-driven Hero Morphing Stage.
 * - At rest (scrollY = 0): transform is 'none' and --ea-morph is 0 so the fixed splash
 *   screen and custom cursor coordinates remain 100% exact.
 * - On scroll toward About:
 *   1) Drives CSS custom property `--ea-morph` (0 -> 1) with zero React re-renders so Hero
 *      elements (JOVAN / WILLIAM typography, portrait + halo, intro, bottle, showcase)
 *      part and converge smoothly into the About section below.
 *   2) Morphs the Hero shell from full-bleed viewport into a sapphire-rimmed floating crystal
 *      monolith receding in depth as About's morphing aperture rises to meet it.
 */
export function HeroScrollStage({ children }: HeroScrollStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, MORPH_SPRING);

  const heroTransform = useTransform(smoothProgress, (v) => {
    if (prefersReduced || v <= 0.001) return 'none';
    const c = Math.min(Math.max(v, 0), 1);
    const scale = 1 - c * 0.056;
    const translateY = c * 42;
    return `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
  });

  const heroRadius = useTransform(smoothProgress, (v) => {
    if (prefersReduced || v <= 0.001) return '0px';
    const c = Math.min(Math.max(v, 0), 1);
    const r = Math.min(c * 46, 34);
    return `0px 0px ${r.toFixed(1)}px ${r.toFixed(1)}px`;
  });

  const heroOpacity = useTransform(smoothProgress, [0, 0.72, 1], [1, 0.84, 0.3]);
  const rimOpacity = useTransform(smoothProgress, [0, 0.14, 0.85, 1], [0, 0.75, 0.85, 0.25]);
  const veilOpacity = useTransform(smoothProgress, [0, 0.2, 0.88], [0, 0.32, 0.94]);
  const morphVar = useTransform(smoothProgress, (v) =>
    prefersReduced ? 0 : Math.min(Math.max(v, 0), 1)
  );

  const shellStyle = (
    prefersReduced
      ? undefined
      : {
          transform: heroTransform,
          borderRadius: heroRadius,
          opacity: heroOpacity,
          transformOrigin: 'center bottom',
          willChange: 'transform, opacity',
          '--ea-morph': morphVar,
        }
  ) as MotionStyle | undefined;

  return (
    <div ref={containerRef} className="relative z-10 bg-[#081426] overflow-x-clip">
      <motion.div style={shellStyle} className="relative overflow-hidden">
        {children}

        {/* Luminous sapphire frame contour emerging as Hero morphs from full-bleed into a crystal panel */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: rimOpacity }}
            className="pointer-events-none absolute inset-0 z-40 rounded-[inherit] border border-[#6ea8fe]/35 shadow-[inset_0_-1px_0_rgba(186,220,255,0.35)]"
          />
        )}
      </motion.div>

      {/* Atmospheric midnight-navy dissolve veil blending Hero snow seamlessly into About mist */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: veilOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-60 z-30 bg-gradient-to-b from-transparent via-[#081426]/65 to-[#081426]"
        />
      )}
    </div>
  );
}

interface SectionScrollStageProps {
  children: React.ReactNode;
  variant?: 'curtain' | 'flow';
  tone?: 'base' | 'elevated';
  className?: string;
}

/**
 * Scroll-scrubbed transition stage for sections below the Hero.
 * - 'curtain' (Hero -> About): True morphing aperture transition. An organic curved sapphire
 *   liquid crest swells across the Hero/About seam at mid-scroll while About unfolds smoothly
 *   from a sapphire-framed inset portal into full-bleed width, fusing Hero's depth into About.
 * - 'flow' (subsequent sections): Silky spring-damped settle with expanding sapphire horizon beam.
 */
export function SectionScrollStage({
  children,
  variant = 'flow',
  tone = 'base',
  className = '',
}: SectionScrollStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const arcStrokeId = useId();
  const arcFillId = useId();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: variant === 'curtain' ? ['start end', 'start 0.14'] : ['start 0.96', 'start 0.32'],
  });

  const smoothProgress = useSpring(scrollYProgress, MORPH_SPRING);

  const stageTransform = useTransform(smoothProgress, (v) => {
    if (prefersReduced || v >= 0.996) return 'none';
    const c = Math.min(Math.max(v, 0), 1);
    const inv = 1 - c;
    const yOffset = variant === 'curtain' ? inv * 40 : inv * 26;
    const scale = variant === 'curtain' ? 0.956 + c * 0.044 : 0.986 + c * 0.014;
    return `translate3d(0, ${yOffset.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
  });

  // Morphing aperture clip-path: inset sapphire-rounded portal smoothly unfolding to full-bleed
  const curtainClip = useTransform(smoothProgress, (v) => {
    if (prefersReduced || variant !== 'curtain' || v >= 0.992) return 'none';
    const c = Math.min(Math.max(v, 0), 1);
    const inv = 1 - c;
    const insetX = (inv * 3.4).toFixed(2);
    const radius = (inv * 38).toFixed(1);
    return `inset(0% ${insetX}% 0% ${insetX}% round ${radius}px ${radius}px 0px 0px)`;
  });

  const stageOpacity = useTransform(
    smoothProgress,
    [0, 0.45, 1],
    variant === 'curtain' ? [0.64, 0.94, 1] : [0.58, 0.9, 1]
  );

  // Bell-curved liquid morph crest locked pixel-for-pixel to About's expanding width
  const crestScaleY = useTransform(smoothProgress, [0, 0.42, 0.88, 1], [0.12, 1, 0.16, 0]);
  const crestScaleX = useTransform(smoothProgress, (v) => {
    const c = Math.min(Math.max(v, 0), 1);
    return 1 - (1 - c) * 0.068;
  });
  const crestOpacity = useTransform(smoothProgress, [0, 0.2, 0.55, 0.95, 1], [0, 0.95, 0.9, 0.15, 0]);

  const seamScaleX = useTransform(smoothProgress, [0, 0.82, 1], [0.18, 0.96, 1]);
  const seamOpacity = useTransform(smoothProgress, [0, 0.45, 1], [0.2, 0.88, 0.52]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.16, 0.65, 0.24]);
  const portalRimOpacity = useTransform(smoothProgress, [0, 0.5, 0.92, 1], [0.55, 0.72, 0.18, 0]);

  const surfaceBackground =
    tone === 'elevated'
      ? 'bg-gradient-to-b from-[#0b1b33] via-[#09162b] to-[#081426]'
      : 'bg-[#081426]';

  return (
    <div
      ref={stageRef}
      className={`relative ${variant === 'curtain' ? 'z-20' : 'z-10'} overflow-x-clip ${className}`}
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                transform: stageTransform,
                opacity: stageOpacity,
                transformOrigin: 'center top',
                willChange: 'transform, opacity',
              }
        }
        className="relative"
      >
        {/* Sculpted curved sapphire liquid crest locked pixel-for-pixel to About's expanding top edge */}
        {variant === 'curtain' && !prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: crestScaleX,
              scaleY: crestScaleY,
              opacity: crestOpacity,
              transformOrigin: 'center bottom',
              willChange: 'transform, opacity',
            }}
            className="pointer-events-none absolute -top-14 sm:-top-20 inset-x-0 z-30 h-14 sm:h-20"
          >
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-full block">
              <defs>
                <linearGradient id={arcFillId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#12294b" stopOpacity="0.92" />
                  <stop offset="55%" stopColor="#0c1d37" stopOpacity="0.98" />
                  <stop offset="100%" stopColor="#0b1b33" stopOpacity="1" />
                </linearGradient>
                <linearGradient id={arcStrokeId} x1="0" y1="0" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6ea8fe" stopOpacity="0" />
                  <stop offset="28%" stopColor="#6ea8fe" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#dbeafe" stopOpacity="0.95" />
                  <stop offset="72%" stopColor="#6ea8fe" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#6ea8fe" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M 0 80 Q 720 -18 1440 80 L 1440 80 L 0 80 Z" fill={`url(#${arcFillId})`} />
              <path
                d="M 0 80 Q 720 -18 1440 80"
                fill="none"
                stroke={`url(#${arcStrokeId})`}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </motion.div>
        )}

        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  clipPath: variant === 'curtain' ? curtainClip : undefined,
                  willChange: variant === 'curtain' ? 'clip-path' : undefined,
                }
          }
          className={`relative ${surfaceBackground} ${
            variant === 'curtain' ? 'shadow-[0_-28px_80px_rgba(3,9,20,0.92)]' : ''
          }`}
        >
          {/* Expanding luminous sapphire horizon hairline */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReduced
                ? undefined
                : {
                    scaleX: seamScaleX,
                    opacity: seamOpacity,
                  }
            }
            className="pointer-events-none absolute top-0 inset-x-0 z-30 h-[1px] origin-center bg-gradient-to-r from-transparent via-[#6ea8fe]/75 to-transparent"
          />

          {/* Soft glowing side/top portal rim while About unfolds out of the morphing aperture */}
          {variant === 'curtain' && !prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: portalRimOpacity }}
              className="pointer-events-none absolute inset-x-[3.4%] top-0 h-52 z-20 rounded-t-[34px] border-t border-x border-[#93c5fd]/28"
            />
          )}

          {/* Ambient sapphire crown aura pulsing gently at the Hero -> About junction */}
          {variant === 'curtain' && (
            <motion.div
              aria-hidden="true"
              style={prefersReduced ? { opacity: 0.24 } : { opacity: glowOpacity }}
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-20 w-[min(92%,920px)] h-32 sm:h-40 rounded-full blur-3xl bg-[radial-gradient(ellipse_at_top,rgba(110,168,254,0.34)_0%,rgba(37,99,235,0.1)_55%,transparent_100%)]"
            />
          )}

          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
