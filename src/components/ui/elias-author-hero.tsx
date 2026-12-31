'use client';

/**
 * Elias: an editorial portfolio hero. A giant outlined name, a cut-out portrait, an interactive 3D hardcover
 * case-study carousel, a self-writing note pad, an ink splash intro, and an ink-spotlight cursor.
 *
 * Adapted for Next.js + Framer Motion + Tailwind CSS v4.
 */

import {
  createContext,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode, SVGProps } from 'react';
import {
  animate,
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { MotionStyle, Transition } from 'framer-motion';
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import HeroSnowCanvas from './HeroSnowCanvas';
import './elias-author-hero.css';

const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ');

/* ------------------------------ Props ------------------------------ */

export interface EliasNavItem {
  /** Visible label of the link */
  label: string;
  /** Link target */
  href: string;
  /** Marks the current page (renders aria-current="page" and the accent colour) */
  active?: boolean;
}

export interface EliasBook {
  /** Small label under the card, e.g. "Case Study 01" */
  label: string;
  /** Project title shown in the preview and used for accessible labels */
  title: string;
  /** Optional legacy cover lines */
  coverLines?: string[];
  /** Topics / stack listed next to the label */
  topics: string[];
  /** Optional legacy illustration preset */
  art?: 'sunrise' | 'lamp' | 'path' | 'days';
  /** Optional legacy colour palette */
  colors?: { cover: string; type: string; spine: string };
  /** Project preview screenshot URL */
  image?: string;
  /** Accessible alt text for the project screenshot */
  imageAlt?: string;
  /** Eyebrow tag, e.g. "14 Days · D2C" */
  chapter: string;
  /** Short highlight title */
  chapterTitle: string;
  /** Brief project summary */
  text: string;
  /** Link target for opening the case study */
  href?: string;
}

export interface EliasLetter {
  /** Small heading on the sheet and accessible name of the letter */
  eyebrow: string;
  /** Greeting line, e.g. "Note to the next build," */
  greeting: string;
  /** Label of the stamp that presses when a letter is finished */
  stamp: string;
  /** Word printed in the postmark, above the date */
  postmark: string;
  /** The monogram pressed into the wax seal */
  seal: string;
  /** Caption shown with the sealed envelope */
  sealing: string;
  /** The notes typed out one after another */
  messages: string[];
  /** Word before the letter counter, e.g. "Note" (renders "Note 01 / 04") */
  counter: string;
}

export interface EliasSocialLink {
  /** Visible label */
  label: string;
  /** Link target, opens in a new tab unless mailto */
  href: string;
}

export interface EliasMotion {
  /** When each part starts revealing, in seconds after the splash opens */
  delays: {
    nav: number;
    first: number;
    last: number;
    portrait: number;
    book: number;
    pad: number;
    intro: number;
    socials: number;
  };
  /** Gap between one letter of the name rising and the next, in seconds */
  letterStagger: number;
  /** How far each layer drifts as the cursor crosses the hero, in px */
  depth: { portrait: number; first: number; last: number };
  /** The self-writing letter, in seconds */
  letter: {
    perCharacter: number;
    pauseAfterPunctuation: number;
    beforeSeal: number;
    press: number;
    sealHold: number;
  };
  /** How far the book turns toward the cursor, in degrees */
  bookTilt: number;
  /** How far the cover swings open on hover, in degrees */
  bookOpen: number;
  /** How long each book rests before the next slides in, in seconds */
  bookCycle: number;
  /** The ink spotlight: radius in px and the delay before it opens, in seconds */
  spotlight: { radius: number; readyAfter: number };
  /** The custom cursor sizes in px and the label shown over the book */
  cursor: { dot: number; ring: number; disc: number; readLabel: string };
}

export interface EliasSplash {
  /** When the outlines start tracing, in seconds */
  drawAt: number;
  /** How long an outline takes to trace, in seconds */
  drawDuration: number;
  /** When the light sweeps in to fill the letters, in seconds */
  floodAt: number;
  /** How long the sweep takes, in seconds */
  floodDuration: number;
  /** When the ink page opens onto the hero, in seconds */
  openAt: number;
  /** How long the opening takes, in seconds */
  openDuration: number;
  /** The longest the splash waits for the display font, in seconds */
  fontTimeout: number;
}

type Overrides<T> = { [K in keyof T]?: T[K] extends object ? Partial<T[K]> : T[K] };

export interface EliasProps {
  /** Section id for anchor scrolling. Default: 'home' */
  sectionId?: string;
  /** Full accessible name for the h1 & section aria-label (defaults to `${name.first} ${name.last}`) */
  fullName?: string;
  /** Wordmark in the navbar and where it links. Default: empty */
  brand?: { name: string; href: string };
  /** Navbar links: the first group sits left of the wordmark, the second to its right. Default: none */
  navLinks?: { left: EliasNavItem[]; right: EliasNavItem[] };
  /** The navbar's call-to-action button. Default: not shown */
  navCta?: { label: string; href: string };
  /** The status note at the navbar's left edge (label and detail). Default: empty */
  navStatus?: { label: string; detail: string };
  /** Optional editorial control rendered cleanly in the navbar (e.g. language switcher) */
  navExtra?: ReactNode;
  /** The two giant name lines: the first in the accent colour, the second in ink. Default: empty */
  name?: { first: string; last: string };
  /** Roles, the hand-broken headline lines and the description under them. Default: empty */
  intro?: { roles: string[]; headline: string[]; description: string };
  /** The cut-out portrait (transparent, cropped at the waist); omit to render without one */
  portrait?: { src: string; alt: string; width: number; height: number };
  /** Books shown one at a time in the book card; omit to hide the card. Default: none */
  books?: EliasBook[];
  /** Link and labels shared by the book card. Default: empty */
  bookCard?: { href: string; open: string; close: string; folio: string };
  /** The self-writing letter pad; omit to hide it */
  letter?: EliasLetter;
  /** Social links at the bottom. Default: none */
  socialLinks?: EliasSocialLink[];
  /** Overrides for the motion dials (delays, depth, timings). Default: the original design values */
  motion?: Overrides<EliasMotion>;
  /** Overrides for the opening splash timings. Default: the original design values */
  splash?: Partial<EliasSplash>;
  /** Forces reduced motion on or off; by default the visitor's prefers-reduced-motion setting is used */
  reducedMotion?: boolean;
  /** Locale used for date formatting (e.g. 'id-ID' or 'en-US'). Default: 'en-US' */
  locale?: string;
  /** Enables lightweight continuous snowfall inside the hero section */
  snow?: boolean;
  /** Extra classes for the outer wrapper */
  className?: string;
}

/* ----------------------------- Defaults ----------------------------- */

const EASE = [0.16, 1, 0.3, 1] as const;

const DEFAULT_MOTION: EliasMotion = {
  delays: { nav: 0, first: 0.1, last: 0.25, portrait: 0.4, book: 0.6, pad: 0.7, intro: 0.8, socials: 1.15 },
  letterStagger: 0.055,
  depth: { portrait: 14, first: 6, last: 9 },
  letter: { perCharacter: 0.06, pauseAfterPunctuation: 0.32, beforeSeal: 1.4, press: 0.8, sealHold: 4.5 },
  bookTilt: 14,
  bookOpen: 34,
  bookCycle: 4.2,
  spotlight: { radius: 145, readyAfter: 2.1 },
  cursor: { dot: 10, ring: 44, disc: 72, readLabel: 'Click' },
};

const DEFAULT_SPLASH: EliasSplash = {
  drawAt: 0.1,
  drawDuration: 0.75,
  floodAt: 0.7,
  floodDuration: 0.65,
  openAt: 1.4,
  openDuration: 0.85,
  fontTimeout: 1.2,
};

const MEDIA = {
  finePointer: '(hover: hover) and (pointer: fine)',
  composition: '(min-width: 1024px) and (min-aspect-ratio: 5/4)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};

interface EliasContextValue {
  SECTION_ID: string;
  FULL_NAME: string;
  BRAND: { name: string; href: string };
  NAV_LINKS: { left: EliasNavItem[]; right: EliasNavItem[] };
  NAV_CTA: { label: string; href: string } | undefined;
  NAV_STATUS: { label: string; detail: string };
  NAV_EXTRA: ReactNode;
  NAME: { first: string; last: string };
  INTRO: { roles: string[]; headline: string[]; description: string };
  IMAGES: { portrait: { src: string; alt: string; width: number; height: number } | undefined };
  BOOKS: EliasBook[];
  BOOK_CARD: { href: string; open: string; close: string; folio: string };
  LETTER: EliasLetter;
  SOCIAL_LINKS: EliasSocialLink[];
  MOTION: EliasMotion;
  SPLASH: EliasSplash;
  REDUCED: boolean | undefined;
  LOCALE: string;
  SNOW: boolean;
}

const EMPTY_LETTER: EliasLetter = {
  eyebrow: '',
  greeting: '',
  stamp: '',
  postmark: '',
  seal: '',
  sealing: '',
  messages: [],
  counter: '',
};

const EliasContext = createContext<EliasContextValue | null>(null);

const useElias = () => {
  const value = useContext(EliasContext);
  if (!value) throw new Error('Elias parts must render inside <Elias>');
  return value;
};

const useReduce = () => {
  const { REDUCED } = useElias();
  const system = useReducedMotion();
  return REDUCED ?? system;
};

/* ----------------------------- Parts ----------------------------- */

const IntroContext = createContext(true);
const useIntroStarted = () => useContext(IntroContext);

const OnScreenContext = createContext(true);
const useHeroOnScreen = () => useContext(OnScreenContext);

const useMediaQuery = (query: string) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
};

const reveal = (reduceMotion: boolean | null, delay: number, duration = 1): Transition => {
  return reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };
};

const AuthorInkFilters = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg width="0" height="0" aria-hidden focusable="false" className="absolute" {...props}>
      <filter id="ea-ink-duotone" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
        />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.031 0.078 0.431 0.945" />
          <feFuncG type="table" tableValues="0.078 0.176 0.659 0.961" />
          <feFuncB type="table" tableValues="0.149 0.329 0.996 0.980" />
        </feComponentTransfer>
      </filter>

      <filter id="ea-ink-outline">
        <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
        <feComposite in="SourceGraphic" in2="inside" operator="out" />
      </filter>

      {/* Luxury luminous studio rim-light + tight sapphire backlight + grounded shadow */}
      <filter id="ea-portrait-luxury" x="-24%" y="-16%" width="148%" height="136%" colorInterpolationFilters="sRGB">
        {/* Grounded deep navy studio shadow */}
        <feOffset in="SourceAlpha" dx="0" dy="18" result="shadowShift" />
        <feGaussianBlur in="shadowShift" stdDeviation="16" result="shadowBlur" />
        <feFlood floodColor="#020612" floodOpacity="0.65" result="shadowTint" />
        <feComposite in="shadowTint" in2="shadowBlur" operator="in" result="shadow" />

        {/* Wide atmospheric sapphire backlight hugging the organic silhouette */}
        <feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="auraDilate" />
        <feGaussianBlur in="auraDilate" stdDeviation="18" result="auraWideBlur" />
        <feFlood floodColor="#2563eb" floodOpacity="0.42" result="auraWideTint" />
        <feComposite in="auraWideTint" in2="auraWideBlur" operator="in" result="auraWide" />

        {/* Tight luminous sapphire-ice contour glow ("nyala dikit" & refined) */}
        <feGaussianBlur in="auraDilate" stdDeviation="7" result="auraTightBlur" />
        <feFlood floodColor="#6ea8fe" floodOpacity="0.56" result="auraTightTint" />
        <feComposite in="auraTightTint" in2="auraTightBlur" operator="in" result="auraTight" />

        {/* Directional top-left silver-ice key rim (crisp hair, glasses & shoulder edge) */}
        <feOffset in="SourceAlpha" dx="-2.4" dy="-1.8" result="shiftTL" />
        <feComposite in="shiftTL" in2="SourceAlpha" operator="out" result="rimTLMask" />
        <feGaussianBlur in="rimTLMask" stdDeviation="0.65" result="rimTLSoft" />
        <feFlood floodColor="#eef6ff" floodOpacity="0.96" result="rimTLColor" />
        <feComposite in="rimTLColor" in2="rimTLSoft" operator="in" result="rimTL" />

        {/* Opposite-side luminous sapphire rim */}
        <feOffset in="SourceAlpha" dx="2" dy="0.8" result="shiftR" />
        <feComposite in="shiftR" in2="SourceAlpha" operator="out" result="rimRMask" />
        <feGaussianBlur in="rimRMask" stdDeviation="0.75" result="rimRSoft" />
        <feFlood floodColor="#7cc0ff" floodOpacity="0.82" result="rimRColor" />
        <feComposite in="rimRColor" in2="rimRSoft" operator="in" result="rimR" />

        {/* Subtle inner rim catchlight wrapping onto dark knit edges */}
        <feOffset in="SourceAlpha" dx="1.8" dy="1.4" result="innerShift" />
        <feComposite in="SourceAlpha" in2="innerShift" operator="out" result="innerRimMask" />
        <feGaussianBlur in="innerRimMask" stdDeviation="0.9" result="innerRimSoft" />
        <feFlood floodColor="#dbeafe" floodOpacity="0.34" result="innerRimColor" />
        <feComposite in="innerRimColor" in2="innerRimSoft" operator="in" result="innerRimClipped" />
        <feComposite in="innerRimClipped" in2="SourceAlpha" operator="in" result="innerRim" />

        <feMerge>
          <feMergeNode in="shadow" />
          <feMergeNode in="auraWide" />
          <feMergeNode in="auraTight" />
          <feMergeNode in="rimR" />
          <feMergeNode in="rimTL" />
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="innerRim" />
        </feMerge>
      </filter>

      {/* Hair-thin luminous sapphire-silver contour echo */}
      <filter id="ea-portrait-wire" x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius="1.55" result="outer" />
        <feComposite in="outer" in2="SourceAlpha" operator="out" result="ring" />
        <feGaussianBlur in="ring" stdDeviation="1.2" result="ringGlow" />
        <feFlood floodColor="#93c5fd" floodOpacity="0.95" result="wireTint" />
        <feComposite in="wireTint" in2="ring" operator="in" result="wireSharp" />
        <feFlood floodColor="#60a5fa" floodOpacity="0.65" result="wireGlowTint" />
        <feComposite in="wireGlowTint" in2="ringGlow" operator="in" result="wireSoft" />
        <feMerge>
          <feMergeNode in="wireSoft" />
          <feMergeNode in="wireSharp" />
        </feMerge>
      </filter>
    </svg>
  );
};

type InkButtonProps = {
  label: string;
  icon?: 'right' | 'up-right';
  href?: string;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
};

const InkButton = ({ label, icon = 'right', href, disabled = false, onClick, className }: InkButtonProps) => {
  const Arrow = icon === 'up-right' ? ArrowUpRightIcon : ArrowRightIcon;
  const classes = cn('ea-cta', icon === 'up-right' && 'ea-cta-diagonal', className);

  const content = (
    <>
      <span className="ea-cta-label">{label}</span>
      <span aria-hidden className="ea-cta-mark">
        <Arrow className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2} />
        <Arrow className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2} />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} disabled={disabled} onClick={onClick}>
      {content}
    </button>
  );
};

type MaskedWordProps = {
  text: string;
  delay: number;
  from: 'below' | 'above';
  reverse?: boolean;
};

const measureKerning = (element: HTMLElement, text: string) => {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return [];
  const style = getComputedStyle(element);
  const shown = style.textTransform === 'uppercase' ? text.toUpperCase() : text;
  context.font = `${style.fontWeight} 100px ${style.fontFamily}`;
  const width = (value: string) => context.measureText(value).width;

  return [...shown].map((letter, index) => {
    const next = shown[index + 1];
    return next ? (width(letter + next) - width(letter) - width(next)) / 100 : 0;
  });
};

const MaskedWord = ({ text, delay, from, reverse = false }: MaskedWordProps) => {
  const { MOTION } = useElias();
  const [kerning, setKerning] = useState<number[]>([]);
  const wordRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReduce();
  const started = useIntroStarted();

  const letters = [...text];
  const offset = from === 'below' ? '105%' : '-105%';

  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active && wordRef.current) setKerning(measureKerning(wordRef.current, text));
    });
    return () => {
      active = false;
    };
  }, [text]);

  return (
    <span ref={wordRef} aria-hidden className="inline-block whitespace-nowrap">
      {letters.map((letter, index) => {
        const order = reverse ? letters.length - 1 - index : index;
        return (
          <span
            key={`${letter}-${index}`}
            className="ea-letter-mask inline-block"
            style={kerning[index] ? { marginRight: `${kerning[index]}em` } : undefined}
          >
            <m.span
              className="inline-block"
              initial={{ transform: `translateY(${offset})` }}
              animate={started ? { transform: 'translateY(0%)' } : undefined}
              transition={reveal(reduceMotion, delay + order * MOTION.letterStagger, 1.05)}
            >
              {letter}
            </m.span>
          </span>
        );
      })}
    </span>
  );
};

type CursorMode = 'dot' | 'link' | 'read';

const TRAIL_SPRING = { stiffness: 420, damping: 34, mass: 0.5 };

const modeFor = (target: EventTarget | null): CursorMode => {
  if (!(target instanceof Element)) return 'dot';
  if (target.closest('.ea-showcase-dots')) return 'link';
  if (target.closest('.ea-book-frame')) return 'read';
  if (target.closest('a, button')) return 'link';
  return 'dot';
};

const InkCursor = () => {
  const [mode, setMode] = useState<CursorMode>('dot');
  const rootRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<CursorMode>('dot');

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const visible = useMotionValue(0);
  const trailX = useSpring(x, TRAIL_SPRING);
  const trailY = useSpring(y, TRAIL_SPRING);

  const { MOTION } = useElias();
  const { dot, ring, disc, readLabel } = MOTION.cursor;

  useEffect(() => {
    const hero = rootRef.current?.parentElement;
    if (!hero) return;

    const handleMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const next = modeFor(event.target);

      x.set(event.clientX - rect.left);
      y.set(event.clientY - rect.top);
      visible.set(1);

      if (next !== modeRef.current) {
        modeRef.current = next;
        setMode(next);
      }
    };

    const handleLeave = () => visible.set(0);

    hero.addEventListener('pointermove', handleMove, { passive: true });
    hero.addEventListener('pointerleave', handleLeave);

    return () => {
      hero.removeEventListener('pointermove', handleMove);
      hero.removeEventListener('pointerleave', handleLeave);
    };
  }, [x, y, visible]);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 z-[60] overflow-hidden">
      <m.div className="absolute top-0 left-0" style={{ x: trailX, y: trailY, opacity: visible }}>
        <m.div
          className="border-ea-accent absolute rounded-full border-[1.5px]"
          style={{ width: ring, height: ring, left: -ring / 2, top: -ring / 2 }}
          initial={{ transform: 'scale(0.2)', opacity: 0 }}
          animate={mode === 'link' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0.2)', opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
        <m.div
          className="bg-ea-accent text-ea-page absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase"
          style={{ width: disc, height: disc, left: -disc / 2, top: -disc / 2 }}
          initial={{ transform: 'scale(0)', opacity: 0 }}
          animate={mode === 'read' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0)', opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {readLabel}
        </m.div>
      </m.div>

      <m.div className="absolute top-0 left-0" style={{ x, y, opacity: visible }}>
        <m.div
          className="bg-ea-accent ring-ea-page absolute rounded-full ring-2"
          style={{ width: dot, height: dot, left: -dot / 2, top: -dot / 2 }}
          animate={{ transform: mode === 'dot' ? 'scale(1)' : mode === 'link' ? 'scale(0.5)' : 'scale(0)' }}
          transition={{ duration: 0.3, ease: EASE }}
        />
      </m.div>
    </div>
  );
};

const SWEEP_EASE = [0.76, 0, 0.24, 1] as const;
const FLOOD = { fromRadius: 70, toRadius: 760 };

type InkSplashProps = { onOpen: () => void };

const InkSplash = ({ onOpen }: InkSplashProps) => {
  const { INTRO, NAME, SPLASH } = useElias();
  const [tracing, setTracing] = useState(false);
  const [done, setDone] = useState(false);
  const openedRef = useRef(false);

  const clipId = useId();
  const hole = useMotionValue(0);
  const holeEdge = useTransform(hole, (value) => value - 1);
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`;
  const wipeId = useId();

  const open = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    onOpen();

    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24;
    animate(hole, radius, { duration: SPLASH.openDuration, ease: SWEEP_EASE }).then(() => setDone(true));
  }, [hole, onOpen, SPLASH.openDuration]);

  useEffect(() => {
    let active = true;
    const timeout = new Promise((resolve) => window.setTimeout(resolve, SPLASH.fontTimeout * 1000));
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true);
    });
    return () => {
      active = false;
    };
  }, [SPLASH.fontTimeout]);

  useEffect(() => {
    if (!tracing) return;
    const timer = window.setTimeout(open, SPLASH.openAt * 1000);
    return () => window.clearTimeout(timer);
  }, [tracing, open, SPLASH.openAt]);

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    window.addEventListener('keydown', open);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener('keydown', open);
    };
  }, [done, open]);

  if (done) return null;

  return (
    <m.div
      aria-hidden
      className="ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-svh w-full flex-col"
      style={{ maskImage, WebkitMaskImage: maskImage }}
      onPointerDown={open}
    >
      <div className="ea-wrap flex h-19 shrink-0 items-center">
        <m.p
          className="text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase"
          initial={{ opacity: 0 }}
          animate={tracing ? { opacity: 1 } : undefined}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {INTRO.roles.map((role, index) => (
            <Fragment key={role}>
              {index > 0 && <span className="text-ea-accent">/</span>}
              <span>{role}</span>
            </Fragment>
          ))}
        </m.p>
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 23 1000 414" className="ea-splash-name font-ea-display font-black">
          <defs>
            <clipPath id={wipeId}>
              <m.rect
                x={0}
                y={0}
                width={1000}
                height={440}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={tracing ? { scaleX: 1 } : undefined}
                transition={{ delay: SPLASH.drawAt, duration: SPLASH.drawDuration, ease: EASE }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <m.circle
                cx={0}
                cy={230}
                r={FLOOD.fromRadius}
                initial={{ x: -260, scale: 1 }}
                animate={tracing ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius } : undefined}
                transition={{ delay: SPLASH.floodAt, duration: SPLASH.floodDuration, ease: SWEEP_EASE }}
              />
            </clipPath>
          </defs>

          <g clipPath={`url(#${wipeId})`} filter="url(#ea-ink-outline)" textAnchor="middle">
            <text x={500} y={248} fontSize={255} letterSpacing="0.02em" fill="var(--color-ea-accent)">
              {NAME.first.toUpperCase()}
            </text>
            <text x={500} y={418} fontSize={192} letterSpacing="0.02em" fill="var(--color-ea-ink)">
              {NAME.last.toUpperCase()}
            </text>
          </g>

          <g clipPath={`url(#${clipId})`} textAnchor="middle">
            <text x={500} y={248} fontSize={255} letterSpacing="0.02em" fill="var(--color-ea-accent)">
              {NAME.first.toUpperCase()}
            </text>
            <text x={500} y={418} fontSize={192} letterSpacing="0.02em" fill="var(--color-ea-ink)">
              {NAME.last.toUpperCase()}
            </text>
          </g>
        </svg>
      </div>
    </m.div>
  );
};

type NavLinkProps = { label: string; href: string; active?: boolean; step: number };

const NavLink = ({ label, href, active = false, step }: NavLinkProps) => {
  const { MOTION } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();

  return (
    <m.li
      initial={{ opacity: 0, transform: 'translateY(8px)' }}
      animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.nav + 0.15 + step * 0.08, 0.8)}
    >
      <a
        href={href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'ea-nav-link inline-flex min-h-11 items-center gap-2 font-medium uppercase',
          active ? 'text-ea-accent' : 'text-ea-ink'
        )}
      >
        <span className="ea-roll">
          <span>{label}</span>
          <span aria-hidden>{label}</span>
        </span>
      </a>
    </m.li>
  );
};

const HeroNavbar = () => {
  const { BRAND, MOTION, NAV_CTA, NAV_EXTRA, NAV_LINKS, NAV_STATUS } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const { left, right } = NAV_LINKS;

  return (
    <header className="ea-wrap relative z-10">
      <nav aria-label="Hero Navigation" className="ea-nav">
        <a
          href={BRAND.href}
          className="ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.04em] uppercase"
        >
          <m.span
            className="block"
            initial={{ transform: 'translateY(105%)' }}
            animate={started ? { transform: 'translateY(0%)' } : undefined}
            transition={reveal(reduceMotion, MOTION.delays.nav, 0.9)}
          >
            {BRAND.name}
          </m.span>
        </a>

        <m.div
          className="ea-nav-left-meta"
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduceMotion, MOTION.delays.nav + 0.45, 0.8)}
        >
          {NAV_EXTRA && <div className="ea-nav-extra">{NAV_EXTRA}</div>}
          {(NAV_STATUS.label || NAV_STATUS.detail) && (
            <p className="ea-nav-status">
              <span aria-hidden className="ea-nav-status-dot" />
              {NAV_STATUS.label}
              <span aria-hidden className="text-ea-accent">
                ·
              </span>
              <span className="text-ea-ink">{NAV_STATUS.detail}</span>
            </p>
          )}
        </m.div>

        <ul className="ea-nav-left">
          {left.map((link, index) => (
            <NavLink key={link.label} {...link} step={left.length - 1 - index} />
          ))}
        </ul>

        <ul className="ea-nav-right">
          {right.map((link, index) => (
            <NavLink key={link.label} {...link} step={index} />
          ))}
        </ul>

        <m.div
          className="ea-nav-cta"
          initial={{ opacity: 0, transform: 'translateY(8px)' }}
          animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
          transition={reveal(reduceMotion, MOTION.delays.nav + 0.15 + right.length * 0.08, 0.8)}
        >
          {NAV_CTA && <InkButton label={NAV_CTA.label} href={NAV_CTA.href} icon="up-right" />}
        </m.div>
      </nav>
    </header>
  );
};

const WRITTEN = {
  hidden: { opacity: 0, transform: 'translateY(0.45em)', clipPath: 'inset(0% 0% 100% 0%)' },
  shown: { opacity: 1, transform: 'translateY(0em)', clipPath: 'inset(-20% -5% -35% -5%)' },
};

const AuthorIntro = () => {
  const { INTRO, MOTION } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const start = MOTION.delays.intro;

  return (
    <div className="ea-intro">
      <m.p
        className="ea-intro-roles text-ea-ink font-medium uppercase"
        initial={WRITTEN.hidden}
        animate={started ? WRITTEN.shown : undefined}
        transition={reveal(reduceMotion, start, 0.9)}
      >
        {INTRO.roles.map((role, index) => (
          <Fragment key={role}>
            {index > 0 && (
              <span aria-hidden className="text-ea-accent">
                /
              </span>
            )}
            <span>{role}</span>
          </Fragment>
        ))}
      </m.p>

      <p className="ea-intro-headline text-ea-ink font-medium">
        {INTRO.headline.map((line, index) => (
          <m.span
            key={line}
            className="block"
            initial={WRITTEN.hidden}
            animate={started ? WRITTEN.shown : undefined}
            transition={reveal(reduceMotion, start + 0.1 + index * 0.09, 1)}
          >
            {line}
          </m.span>
        ))}
      </p>

      <m.hr
        className="ea-intro-rule bg-ea-accent origin-left border-0"
        initial={{ transform: 'scaleX(0)' }}
        animate={started ? { transform: 'scaleX(1)' } : undefined}
        transition={reveal(reduceMotion, start + 0.45, 0.9)}
      />

      <m.p
        className="ea-intro-description text-ea-muted font-normal"
        initial={{ opacity: 0, transform: 'translateY(10px)' }}
        animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
        transition={reveal(reduceMotion, start + 0.55, 0.9)}
      >
        {INTRO.description}
      </m.p>
    </div>
  );
};

const SocialLinks = () => {
  const { MOTION, SOCIAL_LINKS } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const enter = (step: number) => reveal(reduceMotion, MOTION.delays.socials + step * 0.07, 0.8);

  return (
    <ul
      aria-label="Social links"
      className="ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]"
    >
      {SOCIAL_LINKS.map((link, index) => {
        const isExternal = link.href.startsWith('http');
        return (
          <Fragment key={link.label}>
            {index > 0 && (
              <m.li
                aria-hidden
                className="text-ea-accent"
                initial={{ opacity: 0 }}
                animate={started ? { opacity: 1 } : undefined}
                transition={enter(index * 2 - 1)}
              >
                /
              </m.li>
            )}
            <m.li
              initial={{ opacity: 0, transform: 'translateY(8px)' }}
              animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
              transition={enter(index * 2)}
            >
              <a
                href={link.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                className="ea-link inline-flex min-h-11 items-center"
              >
                {link.label}
              </a>
            </m.li>
          </Fragment>
        );
      })}
    </ul>
  );
};

type Stage = 'typing' | 'pressing' | 'sealing';

const tomorrowLabel = (locale = 'en-US') => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
};

const pad = (value: number) => String(value).padStart(2, '0');

type SealedBottleProps = { date: string };

/**
 * Curved blown-glass neck and shoulder bridge that sits flush atop the main bottle chamber
 * with horizontal-tangent outer contours so the glass neck flows seamlessly into the shoulders.
 */
const BottleNeckShoulder = () => {
  const glassGradId = useId();
  const glareGradId = useId();
  const rimGradId = useId();

  return (
    <svg
      viewBox="0 0 260 46"
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
      className="ea-bottle-neck-svg"
    >
      <defs>
        <linearGradient id={glassGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b3a68" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#142d53" stopOpacity="0.96" />
          <stop offset="90%" stopColor="#12284a" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#112647" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={glareGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.58" />
          <stop offset="65%" stopColor="#93c5fd" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={rimGradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.34" />
          <stop offset="48%" stopColor="#6ea8fe" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.34" />
        </linearGradient>
      </defs>

      {/* Main blown-glass throat silhouette; bottom tab masks the chamber's center top border */}
      <path
        d="M 1 49.5 L 1 45.5 C 52 45.5 80 35.5 90 7 L 90 0 L 170 0 L 170 7 C 180 35.5 208 45.5 259 45.5 L 259 49.5 Z"
        fill={`url(#${glassGradId})`}
      />

      {/* Inner curved specular glare along the left neck & shoulder slope */}
      <path
        d="M 98 3 C 96 21 82 36 44 43.5"
        fill="none"
        stroke={`url(#${glareGradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Subtle right rim bounce reflection */}
      <path
        d="M 162 4 C 164 21 177 35 212 42.5"
        fill="none"
        stroke="rgba(147, 197, 253, 0.24)"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Sapphire twin-cord collar wrapped around the narrow waist of the neck */}
      <path
        d="M 89.5 11.5 Q 130 14.5 170.5 11.5"
        fill="none"
        stroke={`url(#${rimGradId})`}
        strokeWidth="1.7"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 88.5 15.5 Q 130 18.5 171.5 15.5"
        fill="none"
        stroke="rgba(110, 168, 254, 0.45)"
        strokeWidth="1.1"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx="151" cy="14.2" r="2.6" fill="#6ea8fe" />

      {/* Outer crisp sapphire-ice glass contours meeting the chamber top border at 0-deg tangency */}
      <path
        d="M 0 45.5 C 52 45.5 80 35.5 90 7 L 90 0"
        fill="none"
        stroke="rgba(186, 220, 255, 0.38)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 260 45.5 C 208 45.5 180 35.5 170 7 L 170 0"
        fill="none"
        stroke="rgba(186, 220, 255, 0.38)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};

/**
 * Compact sealed crystal dispatch bottle shown once a note finishes typing:
 * 1) the rolled scroll drops through the glass neck into the chamber,
 * 2) the dark ribbed cork presses into the flared lip,
 * 3) the sapphire JW wax seal stamps onto the shoulder collar,
 * 4) the JKT · ID postmark stamps onto the glass wall before the bottle drifts off.
 */
const SealedBottle = ({ date }: SealedBottleProps) => {
  const { LETTER } = useElias();
  const reduceMotion = useReduce();
  const backGradId = useId();
  const puntGradId = useId();
  const sheenGradId = useId();
  const timing = (delay: number, duration: number) =>
    reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };

  return (
    <span aria-hidden className="ea-sealed-bottle">
      {/* Ribbed cork stopper descending into the crystal lip */}
      <m.span
        className="ea-sealed-cork"
        initial={{ transform: 'translateY(-95%)', opacity: 0 }}
        animate={{ transform: 'translateY(0%)', opacity: 1 }}
        transition={timing(1.05, 0.65)}
      />

      {/* Back crystal glass silhouette */}
      <svg viewBox="0 0 220 236" aria-hidden focusable="false" className="ea-sealed-svg ea-sealed-svg-back">
        <defs>
          <linearGradient id={backGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1c3c6b" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#102443" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#08152b" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id={puntGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Blown-glass bottle silhouette */}
        <path
          d="M 85 22 L 135 22 C 139 22 141 25 141 29 C 141 33 138 35 133 35 L 131 35 L 131 54 C 131 74 176 80 182 114 L 182 198 C 182 214 168 224 150 224 L 70 224 C 52 224 38 214 38 198 L 38 114 C 44 80 89 74 89 54 L 89 35 L 87 35 C 82 35 79 33 79 29 C 79 25 81 22 85 22 Z"
          fill={`url(#${backGradId})`}
          stroke="rgba(186, 220, 255, 0.42)"
          strokeWidth="1.6"
        />

        {/* Thickened arched crystal punt at bottle floor */}
        <path
          d="M 46 208 Q 110 194 174 208 Q 168 220 150 220 L 70 220 Q 52 220 46 208 Z"
          fill={`url(#${puntGradId})`}
        />
      </svg>

      {/* Chamber mask holding the rolled parchment scroll dropping through the neck */}
      <span className="ea-sealed-chamber">
        <m.span
          className="ea-sealed-scroll"
          initial={{ transform: 'translateY(-120%) rotate(-5deg)', opacity: 0.25 }}
          animate={{ transform: 'translateY(0%) rotate(-5deg)', opacity: 1 }}
          transition={timing(0.18, 0.95)}
        >
          <span className="ea-sealed-scroll-ribbon" />
        </m.span>
      </span>

      {/* Front specular glass reflections layered over the scroll */}
      <svg viewBox="0 0 220 236" aria-hidden focusable="false" className="ea-sealed-svg ea-sealed-svg-front">
        <defs>
          <linearGradient id={sheenGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#93c5fd" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left glass lip & curved shoulder specular catchlight */}
        <line x1="87" y1="27.5" x2="112" y2="27.5" stroke="rgba(224, 242, 254, 0.58)" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M 96 42 L 96 55 C 94 74 56 85 50 116 L 50 192"
          fill="none"
          stroke={`url(#${sheenGradId})`}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        {/* Right delicate rim bounce light */}
        <path
          d="M 171 118 L 171 190"
          fill="none"
          stroke="rgba(147, 197, 253, 0.26)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Neck twine collar */}
        <path d="M 88 50 Q 110 54 132 50" fill="none" stroke="#6ea8fe" strokeWidth="2" strokeOpacity="0.82" />
        <path d="M 88 55 Q 110 59 132 55" fill="none" stroke="#93c5fd" strokeWidth="1.2" strokeOpacity="0.52" />
      </svg>

      {/* Domed sapphire wax medallion stamped onto the upper shoulder */}
      <m.span
        className="ea-wax-seal font-ea-display"
        initial={{ transform: 'scale(2.15)', opacity: 0 }}
        animate={{ transform: 'scale(1)', opacity: 1 }}
        transition={timing(1.85, 0.55)}
      >
        {LETTER.seal}
      </m.span>

      {/* Dispatch postmark stamped onto the lower right glass wall */}
      <m.span
        className="ea-postmark"
        initial={{ transform: 'scale(1.65) rotate(-32deg)', opacity: 0 }}
        animate={{ transform: 'scale(1) rotate(-10deg)', opacity: 1 }}
        transition={timing(2.35, 0.55)}
      >
        <span>{LETTER.postmark}</span>
        <span className="ea-postmark-date">{date}</span>
      </m.span>

      {/* Subtle calm water ripples beneath the crystal bottle base */}
      <span className="ea-sealed-ripples" />
    </span>
  );
};

const TomorrowLetter = () => {
  const { LETTER, LOCALE, MOTION } = useElias();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [stage, setStage] = useState<Stage>('typing');
  const waitedRef = useRef({ step: '', ms: 0 });

  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const onScreen = useHeroOnScreen();

  const timing = MOTION.letter;
  const safeIndex = index % LETTER.messages.length;
  const message = LETTER.messages[safeIndex] ?? '';
  const shown = reduceMotion ? message : message.slice(0, typed);
  const finished = shown.length === message.length;
  const swap = reduceMotion ? { duration: 0 } : { duration: 0.75, ease: EASE };

  useEffect(() => {
    if (!started || reduceMotion || !onScreen || !message) return;

    let delay: number;
    let step: () => void;

    if (stage === 'typing' && typed < message.length) {
      const previous = message[typed - 1] ?? '';
      delay = timing.perCharacter + (/[,.—]/.test(previous) ? timing.pauseAfterPunctuation : 0);
      step = () => setTyped((count) => count + 1);
    } else if (stage === 'typing') {
      delay = timing.beforeSeal;
      step = () => setStage('pressing');
    } else if (stage === 'pressing') {
      delay = timing.press;
      step = () => setStage('sealing');
    } else {
      delay = timing.sealHold;
      step = () => {
        setIndex((current) => (current + 1) % LETTER.messages.length);
        setTyped(0);
        setStage('typing');
      };
    }

    const key = `${safeIndex}:${stage}:${typed}`;
    const waited = waitedRef.current.step === key ? waitedRef.current.ms : 0;
    const begun = performance.now() - waited;
    const timer = window.setTimeout(step, Math.max(0, delay * 1000 - waited));

    return () => {
      waitedRef.current = { step: key, ms: performance.now() - begun };
      window.clearTimeout(timer);
    };
  }, [started, reduceMotion, onScreen, safeIndex, stage, typed, message, timing, LETTER.messages.length]);

  return (
    <m.section
      aria-label={LETTER.eyebrow}
      className="ea-pad"
      initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
      animate={started ? { clipPath: 'inset(-16% -10% -14% -10%)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.pad, 1.15)}
    >
      <p className="sr-only">{`${LETTER.greeting} ${LETTER.messages[0] ?? ''}`}</p>

      <div aria-hidden className="ea-pad-inner">
        <AnimatePresence mode="wait" initial={false}>
          {stage !== 'sealing' ? (
            <m.div
              key={`bottle-${safeIndex}`}
              className={cn('ea-bottle-vessel', stage === 'pressing' && 'is-pressing')}
              initial={{ opacity: 0, transform: 'translateY(28px) rotate(-1.2deg)' }}
              animate={{ opacity: 1, transform: 'translateY(0px) rotate(-1.2deg)' }}
              exit={{ opacity: 0, transform: 'translateY(38px) scale(0.94) rotate(-1.2deg)' }}
              transition={swap}
            >
              {/* Sculpted cork stopper, flared glass lip, and curved blown-glass neck */}
              <div className="ea-bottle-top">
                <span className="ea-bottle-cork" />
                <span className="ea-bottle-lip" />
                <BottleNeckShoulder />
              </div>

              {/* Curved crystal glass chamber enclosing the engineering scroll */}
              <div className="ea-bottle-body">
                <span className="ea-bottle-glare-left" />
                <span className="ea-bottle-glare-right" />
                <span className="ea-bottle-bubbles" />

                <div className="ea-bottle-scroll">
                  <p className="ea-letter-eyebrow">{LETTER.eyebrow}</p>
                  <span className={cn('ea-letter-stamp', finished && 'is-ready', stage === 'pressing' && 'is-pressed')}>
                    {LETTER.stamp}
                  </span>
                  <p className="ea-letter-greeting">{LETTER.greeting}</p>
                  <p className="ea-letter-field ea-letter-read">
                    {shown}
                    {stage === 'typing' && !reduceMotion && <span className="ea-letter-caret" />}
                  </p>
                  <p className="ea-letter-meta">
                    <span>
                      {LETTER.counter} {pad(safeIndex + 1)} / {pad(LETTER.messages.length)}
                    </span>
                    <span className="ea-bottle-seal-tag">{LETTER.seal}</span>
                  </p>
                </div>

                {/* Thickened arched glass base floor */}
                <span className="ea-bottle-punt" />
              </div>
            </m.div>
          ) : (
            <m.div
              key={`sealed-bottle-${safeIndex}`}
              className="ea-letter-envelope-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: '70%', rotate: 8 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.6, 0, 0.35, 1] }}
            >
              <p className="ea-letter-eyebrow">
                {LETTER.sealing} · {tomorrowLabel(LOCALE)}
              </p>
              <SealedBottle date={tomorrowLabel(LOCALE)} />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.section>
  );
};

/**
 * Live project showcase card in the hero's top-right slot.
 * Pre-mounts all case study screenshots so crossfade-glide transitions stay instantaneous with zero decode flicker,
 * zooms subtly on hover inside its midnight-sapphire frame, links directly to each case study, and provides
 * synced progress-pill indicators for instant manual switching.
 */
const FeaturedBook = () => {
  const { BOOK_CARD, BOOKS, MOTION } = useElias();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const shownRef = useRef<{ index: number; ms: number } | null>(null);

  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const onScreen = useHeroOnScreen();

  const { delays } = MOTION;
  const safeIndex = index % BOOKS.length;
  const project = BOOKS[safeIndex];
  const activeHref = project.href || BOOK_CARD.href;
  const paused = !started || hovered || focused || Boolean(reduceMotion) || !onScreen;

  const selectProject = (nextIndex: number) => {
    if (nextIndex === safeIndex) return;
    shownRef.current = null;
    setIndex(nextIndex);
  };

  useEffect(() => {
    if (paused || BOOKS.length <= 1) return;

    const shown = shownRef.current?.index === safeIndex ? shownRef.current.ms : 0;
    const begun = performance.now() - shown;

    const timer = window.setTimeout(
      () => {
        shownRef.current = null;
        setIndex((current) => (current + 1) % BOOKS.length);
      },
      Math.max(0, MOTION.bookCycle * 1000 - shown)
    );

    return () => {
      shownRef.current = { index: safeIndex, ms: performance.now() - begun };
      window.clearTimeout(timer);
    };
  }, [paused, safeIndex, BOOKS.length, MOTION.bookCycle]);

  const frameStyle = {
    '--ea-cycle-duration': `${MOTION.bookCycle}s`,
  } as MotionStyle;

  return (
    <figure className="ea-book">
      <m.div
        className={cn('ea-book-frame', paused && 'is-paused')}
        style={frameStyle}
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={started ? { clipPath: 'inset(-24px -24px -48px -24px)' } : undefined}
        transition={reveal(reduceMotion, delays.book, 1.05)}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFocused(false);
          }
        }}
      >
        {/* Main clickable preview area opening the active case study */}
        <Link
          href={activeHref}
          aria-label={`${BOOK_CARD.open}: ${project.title}`}
          className="ea-showcase-link"
        >
          {/* All 3 real screenshots stay mounted and GPU-crossfade smoothly with zero blank flash */}
          {BOOKS.map((item, itemIndex) => {
            const isActive = itemIndex === safeIndex;

            return (
              <m.div
                key={item.title}
                aria-hidden={!isActive}
                className="ea-showcase-slide"
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.035,
                  x: isActive ? '0%' : itemIndex < safeIndex ? '-3.5%' : '3.5%',
                }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.72, ease: EASE }}
                style={{ zIndex: isActive ? 2 : 1 }}
              >
                {item.image && (
                  <Image
                    src={item.image}
                    alt={isActive ? item.imageAlt || item.title : ''}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 94vw"
                    quality={85}
                    priority={itemIndex === 0}
                    loading={itemIndex === 0 ? undefined : 'eager'}
                    className="ea-showcase-img"
                  />
                )}
              </m.div>
            );
          })}

          {/* Subtle bottom scrim holding active project chapter & title without crowding the UI */}
          <span aria-hidden className="ea-showcase-scrim" />

          <div className="ea-showcase-info">
            <m.span
              key={`chapter-${safeIndex}`}
              className="ea-showcase-chapter font-ea-mono"
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: EASE }}
            >
              {project.chapter}
            </m.span>
            <m.span
              key={`title-${safeIndex}`}
              className="ea-showcase-title"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.04, ease: EASE }}
            >
              {project.title}
            </m.span>
          </div>
        </Link>

        {/* Sibling slide switcher pills (outside <Link> so there are zero nested interactive controls) */}
        {BOOKS.length > 1 && (
          <div className="ea-showcase-dots" role="group" aria-label={project.label}>
            {BOOKS.map((item, itemIndex) => {
              const isActive = itemIndex === safeIndex;

              return (
                <button
                  key={item.title}
                  type="button"
                  aria-label={item.title}
                  aria-pressed={isActive}
                  className={cn('ea-showcase-dot', isActive && 'is-active')}
                  onClick={() => selectProject(itemIndex)}
                >
                  <span className="ea-showcase-dot-track">
                    {isActive && (
                      <span key={`progress-${safeIndex}`} className="ea-showcase-dot-fill" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </m.div>

      <figcaption className="ea-book-caption flex items-center gap-3">
        <m.span
          className="ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap"
          initial={{ opacity: 0, transform: 'translateX(-12px)' }}
          animate={started ? { opacity: 1, transform: 'translateX(0px)' } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.45, 0.8)}
        >
          <m.span
            key={safeIndex}
            className="block"
            initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(6px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
          >
            {project.label}
          </m.span>
        </m.span>
        <m.span
          className="ea-book-topics text-ea-muted text-[13px] whitespace-nowrap"
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.6, 0.8)}
        >
          <m.span
            key={safeIndex}
            className="block"
            initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(6px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
          >
            {project.topics.map((topic, position) => (
              <Fragment key={topic}>
                {position > 0 && (
                  <span aria-hidden className="text-ea-accent">
                    {' / '}
                  </span>
                )}
                {topic}
              </Fragment>
            ))}
          </m.span>
        </m.span>
        <m.div
          className="shrink-0"
          initial={{ transform: 'scale(0) rotate(-90deg)' }}
          animate={started ? { transform: 'scale(1) rotate(0deg)' } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.7, 0.7)}
        >
          <Link
            href={activeHref}
            aria-label={`${BOOK_CARD.open}: ${project.title}`}
            className="ea-book-arrow relative block rounded-full after:absolute after:-inset-2"
          >
            <span className="ea-cta-mark ea-cta-diagonal">
              <ArrowUpRightIcon aria-hidden className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2} />
              <ArrowUpRightIcon aria-hidden className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2} />
            </span>
          </Link>
        </m.div>
      </figcaption>
    </figure>
  );
};

const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 };
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 };

const EliasHeroContent = () => {
  const { BOOKS, FULL_NAME, IMAGES, LETTER: letter, MOTION, NAME, REDUCED, SECTION_ID, SNOW } = useElias();

  const [opened, setOpened] = useState(false);
  const [spotReady, setSpotReady] = useState(false);
  const [onScreen, setOnScreen] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const spotOpenRef = useRef(false);

  const reduceMotion = useReduce();
  const finePointer = useMediaQuery(MEDIA.finePointer);
  const composition = useMediaQuery(MEDIA.composition);
  const mediaReduced = useMediaQuery(MEDIA.reducedMotion);
  const prefersReduced = REDUCED ?? mediaReduced;
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const depthX = useSpring(pointerX, DEPTH_SPRING);
  const depthY = useSpring(pointerY, DEPTH_SPRING);
  const firstX = useTransform(depthX, (value) => value * -MOTION.depth.first);
  const firstY = useTransform(depthY, (value) => value * -MOTION.depth.first * 0.4);
  const lastX = useTransform(depthX, (value) => value * -MOTION.depth.last);
  const lastY = useTransform(depthY, (value) => value * -MOTION.depth.last * 0.3);
  const portraitX = useTransform(depthX, (value) => value * MOTION.depth.portrait);
  const portraitEchoX = useTransform(depthX, (value) => value * MOTION.depth.portrait * 0.52);
  const portraitEcho2X = useTransform(depthX, (value) => value * MOTION.depth.portrait * 0.22);

  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotRadius = useMotionValue(0);
  const spotCentreX = useSpring(spotX, SPOT_SPRING);
  const spotCentreY = useSpring(spotY, SPOT_SPRING);
  const spotXVar = useMotionTemplate`${spotCentreX}px`;
  const spotYVar = useMotionTemplate`${spotCentreY}px`;
  const spotRadiusVar = useMotionTemplate`${spotRadius}px`;

  const { delays, spotlight } = MOTION;
  const depthActive = finePointer && !reduceMotion;
  const spotActive = depthActive && composition && spotReady;
  const started = opened || prefersReduced;
  const cursorActive = finePointer && !prefersReduced;

  const portraitRatio = IMAGES.portrait ? IMAGES.portrait.width / IMAGES.portrait.height : 0.5;
  const spotStyle = {
    '--ea-spot-x': spotXVar,
    '--ea-spot-y': spotYVar,
    '--ea-spot-r': spotRadiusVar,
    '--ea-portrait-ratio': portraitRatio,
  } as MotionStyle;

  useEffect(() => {
    if (!started) return;
    const timer = window.setTimeout(() => setSpotReady(true), spotlight.readyAfter * 1000);
    return () => window.clearTimeout(timer);
  }, [started, spotlight.readyAfter]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let visible = true;
    const update = () => setOnScreen(visible && !document.hidden);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    observer.observe(section);
    document.addEventListener('visibilitychange', update);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const handleSplashOpen = useCallback(() => setOpened(true), []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!depthActive) return;

    pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1);

    if (!spotActive || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (!spotOpenRef.current) {
      spotOpenRef.current = true;
      if (spotRadius.get() < 1) {
        spotCentreX.jump(x);
        spotCentreY.jump(y);
      }
      animate(spotRadius, spotlight.radius, { duration: 0.6, ease: EASE });
    }

    spotX.set(x);
    spotY.set(y);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    spotOpenRef.current = false;
    animate(spotRadius, 0, { duration: 0.45, ease: EASE });
  };

  return (
    <section
      ref={sectionRef}
      id={SECTION_ID}
      aria-label={FULL_NAME}
      className={cn(
        'ea-hero bg-ea-page text-ea-ink font-ea-sans relative selection:bg-[#6ea8fe] selection:text-[#081426]',
        cursorActive && 'ea-has-cursor'
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <AuthorInkFilters />
      {SNOW && <HeroSnowCanvas />}
      {cursorActive && <InkCursor />}
      {!prefersReduced && <InkSplash onOpen={handleSplashOpen} />}

      <IntroContext.Provider value={started}>
        <HeroNavbar />

        <div className="ea-wrap ea-stage">
          <m.div ref={canvasRef} className="ea-canvas" style={spotStyle}>
            <div className="ea-figure">
              <div className="ea-layer ea-layer-name ea-layer-base">
                <h1 className="ea-name font-ea-display font-black uppercase">
                  <span className="sr-only">{FULL_NAME}</span>

                  <m.span className="ea-name-first text-ea-accent" style={{ x: firstX, y: firstY }}>
                    <MaskedWord text={NAME.first} delay={delays.first} from="below" />
                  </m.span>
                  <m.span className="ea-name-last text-ea-ink" style={{ x: lastX, y: lastY }}>
                    <MaskedWord text={NAME.last} delay={delays.last} from="above" reverse />
                  </m.span>
                </h1>
              </div>

              {spotActive && (
                <div aria-hidden className="ea-layer ea-layer-name ea-layer-ink">
                  <div className="ea-name font-ea-display font-black uppercase">
                    <m.span className="ea-name-first ea-ink-first" style={{ x: firstX, y: firstY }}>
                      {NAME.first}
                    </m.span>
                    <m.span className="ea-name-last ea-ink-last" style={{ x: lastX, y: lastY }}>
                      {NAME.last}
                    </m.span>
                  </div>
                </div>
              )}

              <div className="ea-layer ea-layer-portrait ea-layer-base">
                {IMAGES.portrait && (
                  <>
                    {/* GPU-composited luminous studio halo, precision orbital rings & subtle ice glints */}
                    <m.div
                      aria-hidden="true"
                      className="ea-portrait-aura"
                      style={{ x: portraitEcho2X }}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={started ? { opacity: 1, scale: 1 } : undefined}
                      transition={reveal(reduceMotion, delays.portrait + 0.12, 1.35)}
                    >
                      <span className="ea-portrait-glow" />
                      <svg viewBox="0 0 420 420" className="ea-portrait-rings" aria-hidden="true">
                        <defs>
                          <linearGradient id="ea-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.72" />
                            <stop offset="50%" stopColor="#6ea8fe" stopOpacity="0.34" />
                            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.08" />
                          </linearGradient>
                          <linearGradient id="ea-ring-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.58" />
                            <stop offset="100%" stopColor="#6ea8fe" stopOpacity="0.06" />
                          </linearGradient>
                        </defs>
                        {/* Outer precision dashed orbit */}
                        <g className="ea-orbit-cw">
                          <circle
                            cx="210"
                            cy="210"
                            r="188"
                            fill="none"
                            stroke="url(#ea-ring-grad)"
                            strokeWidth="1.25"
                            strokeDasharray="3 10"
                          />
                          <circle cx="210" cy="22" r="3" fill="#e0f2fe" />
                          <circle cx="398" cy="210" r="2.2" fill="#6ea8fe" />
                        </g>
                        {/* Inner sleek architectural ring with luminous accent arcs & node */}
                        <g className="ea-orbit-ccw">
                          <circle
                            cx="210"
                            cy="210"
                            r="146"
                            fill="none"
                            stroke="url(#ea-ring-grad-2)"
                            strokeWidth="1"
                          />
                          <path
                            d="M 210 64 A 146 146 0 0 1 336 137"
                            fill="none"
                            stroke="#bae6fd"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            opacity="0.75"
                          />
                          <path
                            d="M 84 283 A 146 146 0 0 1 210 356"
                            fill="none"
                            stroke="#6ea8fe"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            opacity="0.55"
                          />
                          <circle cx="336" cy="137" r="3.4" fill="#eef6ff" />
                          <circle cx="84" cy="283" r="2.6" fill="#7cc0ff" />
                        </g>
                        {/* Subtle 4-point star glints positioned cleanly around silhouette */}
                        <path className="ea-glint ea-glint-1" d="M62 118 L64 111 L66 118 L73 120 L66 122 L64 129 L62 122 L55 120 Z" fill="#e0f2fe" />
                        <path className="ea-glint ea-glint-2" d="M352 94 L353.8 88 L355.6 94 L361.6 95.8 L355.6 97.6 L353.8 103.6 L352 97.6 L346 95.8 Z" fill="#bae6fd" />
                        <path className="ea-glint ea-glint-3" d="M368 272 L369.5 267 L371 272 L376 273.5 L371 275 L369.5 280 L368 275 L363 273.5 Z" fill="#93c5fd" />
                        <path className="ea-glint ea-glint-4" d="M56 268 L57.4 263.5 L58.8 268 L63.3 269.4 L58.8 270.8 L57.4 275.3 L56 270.8 L51.5 269.4 Z" fill="#dbeafe" />
                      </svg>
                    </m.div>

                    {/* Double offset luminous contour echoes for lively editorial depth */}
                    <m.img
                      src={IMAGES.portrait.src}
                      alt=""
                      aria-hidden="true"
                      width={IMAGES.portrait.width}
                      height={IMAGES.portrait.height}
                      decoding="async"
                      className="ea-portrait ea-portrait-echo-2 origin-bottom"
                      style={{ x: portraitEcho2X }}
                      initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
                      animate={started ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
                      transition={reveal(reduceMotion, delays.portrait + 0.14, 1.38)}
                    />
                    <m.img
                      src={IMAGES.portrait.src}
                      alt=""
                      aria-hidden="true"
                      width={IMAGES.portrait.width}
                      height={IMAGES.portrait.height}
                      decoding="async"
                      className="ea-portrait ea-portrait-echo origin-bottom"
                      style={{ x: portraitEchoX }}
                      initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
                      animate={started ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
                      transition={reveal(reduceMotion, delays.portrait + 0.08, 1.35)}
                    />
                    <m.img
                      src={IMAGES.portrait.src}
                      alt={IMAGES.portrait.alt}
                      width={IMAGES.portrait.width}
                      height={IMAGES.portrait.height}
                      fetchPriority="high"
                      decoding="async"
                      className="ea-portrait origin-bottom"
                      style={{ x: portraitX }}
                      initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
                      animate={started ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
                      transition={reveal(reduceMotion, delays.portrait, 1.3)}
                    />
                  </>
                )}
              </div>

              {spotActive && IMAGES.portrait && (
                <div aria-hidden className="ea-layer ea-layer-portrait ea-layer-ink">
                  <m.img
                    src={IMAGES.portrait.src}
                    alt=""
                    width={IMAGES.portrait.width}
                    height={IMAGES.portrait.height}
                    decoding="async"
                    className="ea-portrait ea-ink-portrait"
                    style={{ x: portraitX }}
                  />
                </div>
              )}
            </div>

            <AuthorIntro />
            <OnScreenContext.Provider value={onScreen}>
              {letter.messages.length > 0 && <TomorrowLetter />}
              {BOOKS.length > 0 && <FeaturedBook />}
            </OnScreenContext.Provider>
            <SocialLinks />
          </m.div>
        </div>
      </IntroContext.Provider>
    </section>
  );
};

/* ----------------------------- Root ----------------------------- */

const FILL = { width: '100%' } as const;

const Elias = ({
  sectionId = 'home',
  fullName,
  brand = { name: '', href: '#' },
  navLinks = { left: [], right: [] },
  navCta,
  navStatus = { label: '', detail: '' },
  navExtra,
  name = { first: '', last: '' },
  intro = { roles: [], headline: [], description: '' },
  portrait,
  books = [],
  bookCard = { href: '#', open: 'Open', close: 'Close and show the next book', folio: '1' },
  letter,
  socialLinks = [],
  motion,
  splash,
  reducedMotion,
  locale = 'en-US',
  snow = false,
  className,
}: EliasProps) => {
  const value: EliasContextValue = {
    SECTION_ID: sectionId,
    FULL_NAME: fullName || `${name.first} ${name.last}`.trim(),
    BRAND: brand,
    NAV_LINKS: navLinks,
    NAV_CTA: navCta,
    NAV_STATUS: navStatus,
    NAV_EXTRA: navExtra,
    NAME: name,
    INTRO: intro,
    IMAGES: { portrait },
    BOOKS: books,
    BOOK_CARD: bookCard,
    LETTER: letter ?? EMPTY_LETTER,
    SOCIAL_LINKS: socialLinks,
    MOTION: {
      ...DEFAULT_MOTION,
      ...motion,
      delays: { ...DEFAULT_MOTION.delays, ...motion?.delays },
      depth: { ...DEFAULT_MOTION.depth, ...motion?.depth },
      letter: { ...DEFAULT_MOTION.letter, ...motion?.letter },
      spotlight: { ...DEFAULT_MOTION.spotlight, ...motion?.spotlight },
      cursor: { ...DEFAULT_MOTION.cursor, ...motion?.cursor },
    },
    SPLASH: { ...DEFAULT_SPLASH, ...splash },
    REDUCED: reducedMotion,
    LOCALE: locale,
    SNOW: snow,
  };

  return (
    <EliasContext.Provider value={value}>
      <LazyMotion features={domAnimation}>
        <div data-slot="elias" className={cn('bg-ea-page', className)} style={FILL}>
          <EliasHeroContent />
        </div>
      </LazyMotion>
    </EliasContext.Provider>
  );
};

export { Elias };
export default Elias;
