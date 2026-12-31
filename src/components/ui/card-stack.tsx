"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, SquareArrowOutUpRight } from "lucide-react";
import Link from "next/link";

function cn(...classes: Array<string | undefined | null | false>) {
  return classes.filter(Boolean).join(" ");
}

export type CardStackItem = {
  id: string | number;
  title: string;
  description?: string;
  imageSrc?: string;
  href?: string;
  ctaLabel?: string;
  tag?: string;
};

export type CardStackProps<T extends CardStackItem> = {
  items: T[];

  /** Selected index on mount */
  initialIndex?: number;

  /** How many cards are visible around the active (odd recommended) */
  maxVisible?: number;

  /** Card sizing */
  cardWidth?: number;
  cardHeight?: number;

  /** How much cards overlap each other (0..0.8). Higher = more overlap */
  overlap?: number;

  /** Total fan angle (deg). Higher = wider arc */
  spreadDeg?: number;

  /** 3D / depth feel */
  perspectivePx?: number;
  depthPx?: number;
  tiltXDeg?: number;

  /** Active emphasis */
  activeLiftPx?: number;
  activeScale?: number;
  inactiveScale?: number;

  /** Motion */
  springStiffness?: number;
  springDamping?: number;

  /** Behavior */
  loop?: boolean;
  autoAdvance?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;

  /** UI */
  showDots?: boolean;
  lang?: "id" | "en";
  className?: string;

  /** Hooks */
  onChangeIndex?: (index: number, item: T) => void;

  /** Custom renderer (optional) */
  renderCard?: (item: T, state: { active: boolean }) => React.ReactNode;
};

function wrapIndex(n: number, len: number) {
  if (len <= 0) return 0;
  return ((n % len) + len) % len;
}

/** Minimal signed offset from active index to i, with wrapping (for loop behavior). */
function signedOffset(i: number, active: number, len: number, loop: boolean) {
  const raw = i - active;
  if (!loop || len <= 1) return raw;

  // consider wrapped alternative
  const alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}

export function CardStack<T extends CardStackItem>({
  items,
  initialIndex = 0,
  maxVisible = 7,

  cardWidth = 520,
  cardHeight = 320,

  overlap = 0.48,
  spreadDeg = 48,

  perspectivePx = 1100,
  depthPx = 140,
  tiltXDeg = 12,

  activeLiftPx = 22,
  activeScale = 1.03,
  inactiveScale = 0.94,

  springStiffness = 280,
  springDamping = 28,

  loop = true,
  autoAdvance = false,
  intervalMs = 2800,
  pauseOnHover = true,

  showDots = true,
  lang = "id",
  className,

  onChangeIndex,
  renderCard,
}: CardStackProps<T>) {
  const reduceMotion = useReducedMotion();
  const len = items.length;

  const [active, setActive] = React.useState(() =>
    wrapIndex(initialIndex, len),
  );
  const [prevLen, setPrevLen] = React.useState(len);
  const [hovering, setHovering] = React.useState(false);

  // keep active in bounds if items change
  if (prevLen !== len) {
    setPrevLen(len);
    setActive((a) => wrapIndex(a, len));
  }

  React.useEffect(() => {
    if (!len) return;
    onChangeIndex?.(active, items[active]!);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const maxOffset = Math.max(0, Math.floor(maxVisible / 2));

  const cardSpacing = Math.max(10, Math.round(cardWidth * (1 - overlap)));
  const stepDeg = maxOffset > 0 ? spreadDeg / maxOffset : 0;

  const canGoPrev = loop || active > 0;
  const canGoNext = loop || active < len - 1;

  const prev = React.useCallback(() => {
    if (!len) return;
    if (!canGoPrev) return;
    setActive((a) => wrapIndex(a - 1, len));
  }, [canGoPrev, len]);

  const next = React.useCallback(() => {
    if (!len) return;
    if (!canGoNext) return;
    setActive((a) => wrapIndex(a + 1, len));
  }, [canGoNext, len]);

  // keyboard navigation (when container focused)
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  // autoplay
  React.useEffect(() => {
    if (!autoAdvance) return;
    if (reduceMotion) return;
    if (!len) return;
    if (pauseOnHover && hovering) return;

    const id = window.setInterval(
      () => {
        if (loop || active < len - 1) next();
      },
      Math.max(700, intervalMs),
    );

    return () => window.clearInterval(id);
  }, [
    autoAdvance,
    intervalMs,
    hovering,
    pauseOnHover,
    reduceMotion,
    len,
    loop,
    active,
    next,
  ]);

  if (!len) return null;

  const activeItem = items[active]!;
  const isExternalHref = activeItem.href?.startsWith("http");

  return (
    <div
      className={cn("w-full", className)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Stage */}
      <div
        className="relative w-full"
        style={{ height: Math.max(290, cardHeight + 50) }}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {/* background wash / spotlight (unique feel) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-4 mx-auto h-40 w-[70%] rounded-full bg-black/5 blur-3xl dark:bg-white/5"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-32 w-[76%] rounded-full bg-black/10 blur-3xl dark:bg-black/30"
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 flex items-end justify-center"
          style={{
            perspective: `${perspectivePx}px`,
          }}
        >
          <AnimatePresence initial={false}>
            {items.map((item, i) => {
              const off = signedOffset(i, active, len, loop);
              const abs = Math.abs(off);
              const visible = abs <= maxOffset;

              // Tuck hidden/opposite cards cleanly behind center instead of sticking out asymmetrically
              const rotateZ = visible ? off * stepDeg : 0;
              const x = visible ? off * cardSpacing : 0;
              const y = visible ? abs * 8 : 18;
              const z = visible ? -abs * depthPx : -(maxOffset + 1) * depthPx;

              const isActive = off === 0;

              const scale = visible ? (isActive ? activeScale : inactiveScale) : Math.max(0.8, inactiveScale - 0.08);
              const lift = isActive ? -activeLiftPx : 0;

              const rotateX = isActive ? 0 : tiltXDeg;

              const zIndex = visible ? 100 - abs : 50;

              // drag only on the active card (optimized for mobile swipe feel)
              const dragProps = isActive
                ? {
                    drag: "x" as const,
                    dragConstraints: { left: 0, right: 0 },
                    dragElastic: 0.22,
                    onDragEnd: (
                      _e: MouseEvent | TouchEvent | PointerEvent,
                      info: PanInfo,
                    ) => {
                      if (reduceMotion) return;
                      const travel = info.offset.x;
                      const v = info.velocity.x;
                      const threshold = Math.min(100, cardWidth * 0.18);

                      // swipe logic: smoother flick & drag response
                      if (travel > threshold || v > 400) prev();
                      else if (travel < -threshold || v < -400) next();
                    },
                  }
                : {};

              return (
                <motion.div
                  key={item.id}
                  aria-hidden={!visible}
                  className={cn(
                    "absolute bottom-0 rounded-2xl border-4 border-black/10 dark:border-white/10 overflow-hidden shadow-xl",
                    "will-change-transform select-none",
                    !visible && "pointer-events-none",
                    isActive
                      ? "cursor-grab active:cursor-grabbing"
                      : "cursor-pointer",
                  )}
                  style={{
                    width: cardWidth,
                    maxWidth: "calc(100vw - 32px)",
                    height: cardHeight,
                    zIndex,
                    transformStyle: "preserve-3d",
                  }}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: visible ? 1 : 0,
                          y: y + 40,
                          x,
                          rotateZ,
                          rotateX,
                          scale,
                        }
                  }
                  animate={{
                    opacity: visible ? 1 : 0,
                    x,
                    y: y + lift,
                    rotateZ,
                    rotateX,
                    scale,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: springStiffness,
                    damping: springDamping,
                  }}
                  onClick={() => {
                    if (visible) setActive(i);
                  }}
                  {...dragProps}
                >
                  <div
                    className="h-full w-full"
                    style={{
                      transform: `translateZ(${z}px)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {renderCard ? (
                      renderCard(item, { active: isActive })
                    ) : (
                      <DefaultFanCard item={item} active={isActive} />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Dots & Prev/Next controls centered at bottom */}
      {showDots ? (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            disabled={!canGoPrev}
            aria-label={lang === "en" ? "Previous project" : "Proyek sebelumnya"}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full bg-[#0d1d35]/85 hover:bg-[#13294b] text-[#b8cae2] hover:text-white border border-[#93c5fd]/22 hover:border-[#6ea8fe]/55 transition-all active:scale-95 disabled:opacity-40 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1">
            {items.map((it, idx) => {
              const on = idx === active;
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-current={on ? "true" : undefined}
                  className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
                  aria-label={lang === "en" ? `Go to ${it.title}` : `Pilih ${it.title}`}
                >
                  <span
                    className={cn(
                      "h-2 rounded-full transition-all duration-200",
                      on
                        ? "w-6 bg-[#6ea8fe] shadow-[0_0_12px_rgba(110,168,254,0.65)]"
                        : "w-2 bg-[#93c5fd]/30 hover:bg-[#93c5fd]/65",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            disabled={!canGoNext}
            aria-label={lang === "en" ? "Next project" : "Proyek berikutnya"}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full bg-[#0d1d35]/85 hover:bg-[#13294b] text-[#b8cae2] hover:text-white border border-[#93c5fd]/22 hover:border-[#6ea8fe]/55 transition-all active:scale-95 disabled:opacity-40 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {activeItem.href ? (
            <Link
              href={activeItem.href}
              {...(isExternalHref ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full text-[#93a7c4] hover:text-[#f1f5fa] transition-colors focus-visible:outline-2 focus-visible:outline-[#6ea8fe]"
              aria-label={lang === "en" ? `Open ${activeItem.title}` : `Buka ${activeItem.title}`}
            >
              <SquareArrowOutUpRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function DefaultFanCard({ item }: { item: CardStackItem; active: boolean }) {
  return (
    <div className="relative h-full w-full">
      {/* image */}
      <div className="absolute inset-0">
        {item.imageSrc ? (
          <Image
            src={item.imageSrc}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 500px"
            className="h-full w-full object-cover"
            draggable={false}
            priority
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-sm text-zinc-400">
            No image
          </div>
        )}
      </div>

      {/* subtle gradient overlay at bottom for text readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-5">
        <div className="truncate text-lg font-semibold text-white">
          {item.title}
        </div>
        {item.description ? (
          <div className="mt-1 line-clamp-2 text-sm text-white/80">
            {item.description}
          </div>
        ) : null}
      </div>
    </div>
  );
}
