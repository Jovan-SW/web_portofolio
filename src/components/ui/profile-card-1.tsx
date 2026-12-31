'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { SEO_CONFIG } from '@/data/seo-keywords';

export interface ProfileSocialLink {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  ariaLabel?: string;
  href?: string;
  onClick?: () => void;
}

export interface ProfileActionButton {
  text: string;
  href?: string;
  onClick?: () => void;
}

export interface GlassmorphismProfileCardProps {
  avatarUrl: string;
  avatarAlt?: string;
  name: string;
  title: string;
  bio: string;
  statusText?: string;
  socialLinks?: ProfileSocialLink[];
  actionButton: ProfileActionButton;
  className?: string;
}

const scrollToTarget = (href?: string) => {
  if (!href) return;
  if (href.startsWith('#')) {
    const targetId = href.slice(1);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  }
  window.location.href = href;
};

/**
 * Midnight-sapphire glassmorphism profile card integrated with the Hero's design system.
 * Social controls and primary CTA render as accessible buttons that smoothly scroll to #contact.
 */
export function GlassmorphismProfileCard({
  avatarUrl,
  avatarAlt,
  name,
  title,
  bio,
  statusText,
  socialLinks = [],
  actionButton,
  className = '',
}: GlassmorphismProfileCardProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <div className={`relative w-full h-full flex flex-col ${className}`}>
      {/* Ambient sapphire depth glow behind the card (strictly navy/sapphire, zero violet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-[28px] -z-10 blur-2xl opacity-35 transition-opacity duration-500 bg-gradient-to-br from-[#6ea8fe]/35 via-[#2563eb]/20 to-[#0d1d35]/30"
      />

      <div
        className="relative flex-1 flex flex-col items-center justify-between text-center p-6 sm:p-8 rounded-3xl border border-[#93c5fd]/20 hover:border-[#6ea8fe]/45 transition-all duration-300 ease-out backdrop-blur-xl bg-gradient-to-b from-[#102442]/88 via-[#0d1d35]/92 to-[#09162b]/95 shadow-[0_20px_52px_-20px_rgba(2,6,16,0.9),inset_0_1px_0_rgba(224,242,254,0.14)]"
      >
        {/* Specular top rim hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#93c5fd]/50 to-transparent"
        />

        <div className="flex flex-col items-center w-full">
          {/* Cropped Headshot Avatar with luminous sapphire ring */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 mb-4 rounded-full p-1 border-2 border-[#6ea8fe]/45 bg-[#081426] shadow-[0_0_28px_rgba(110,168,254,0.22)]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0b1930]">
              <Image
                src={avatarUrl}
                alt={avatarAlt || `${name} portrait`}
                fill
                sizes="112px"
                quality={90}
                className="object-cover object-center"
              />
            </div>
          </div>

          {statusText && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 mb-2.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-[#93c5fd] bg-[#081426]/80 border border-[#93c5fd]/20">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#6ea8fe]" />
              {statusText}
            </span>
          )}

          <h3
            className="text-xl sm:text-2xl font-bold text-[#f1f5fa] tracking-tight leading-snug"
            style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
          >
            {name}
          </h3>
          <p className="mt-1 text-xs sm:text-sm font-mono font-medium text-[#6ea8fe] tracking-wide">
            {title}
          </p>
          <p className="mt-3.5 text-center text-xs sm:text-sm leading-relaxed text-[#93a7c4] max-w-[28ch]">
            {bio}
          </p>
        </div>

        <div className="w-full flex flex-col items-center">
          <div
            aria-hidden="true"
            className="w-2/3 h-px my-5 rounded-full bg-gradient-to-r from-transparent via-[#93c5fd]/25 to-transparent"
          />

          {/* Interactive social buttons jumping smoothly to Contact section */}
          {socialLinks.length > 0 && (
            <div className="flex items-center justify-center gap-3">
              {socialLinks.map((item) => (
                <SocialButton
                  key={item.id}
                  item={item}
                  hoveredItem={hoveredItem}
                  setHoveredItem={setHoveredItem}
                />
              ))}
            </div>
          )}

          <ActionButton action={actionButton} />
        </div>
      </div>
    </div>
  );
}

function SocialButton({
  item,
  hoveredItem,
  setHoveredItem,
}: {
  item: ProfileSocialLink;
  hoveredItem: string | null;
  setHoveredItem: (id: string | null) => void;
}) {
  const Icon = item.icon;
  const isHovered = hoveredItem === item.id;
  const isExternal = Boolean(item.href && /^https?:\/\//i.test(item.href));
  const sharedClass =
    'relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-200 ease-out group overflow-hidden bg-[#081426]/85 hover:bg-[#13294b] border border-[#93c5fd]/20 hover:border-[#6ea8fe]/65 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ea8fe] cursor-pointer shadow-[0_6px_16px_rgba(2,6,16,0.45)]';

  return (
    <div className="relative">
      {item.href ? (
        <a
          href={item.href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          onClick={
            item.href.startsWith('#')
              ? (e) => {
                  e.preventDefault();
                  scrollToTarget(item.href);
                }
              : item.onClick
          }
          onMouseEnter={() => setHoveredItem(item.id)}
          onMouseLeave={() => setHoveredItem(null)}
          onFocus={() => setHoveredItem(item.id)}
          onBlur={() => setHoveredItem(null)}
          aria-label={item.ariaLabel || item.label}
          className={sharedClass}
        >
          <Icon className="w-[18px] h-[18px] transition-colors duration-200 text-[#93a7c4] group-hover:text-[#f1f5fa]" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => (item.onClick ? item.onClick() : scrollToTarget('#contact'))}
          onMouseEnter={() => setHoveredItem(item.id)}
          onMouseLeave={() => setHoveredItem(null)}
          onFocus={() => setHoveredItem(item.id)}
          onBlur={() => setHoveredItem(null)}
          aria-label={item.ariaLabel || item.label}
          className={sharedClass}
        >
          <Icon className="w-[18px] h-[18px] transition-colors duration-200 text-[#93a7c4] group-hover:text-[#f1f5fa]" />
        </button>
      )}

      {/* Floating Tooltip */}
      <div
        role="tooltip"
        className={`absolute -top-11 left-1/2 -translate-x-1/2 z-50 px-2.5 py-1 rounded-lg backdrop-blur-md border text-[11px] font-mono font-medium whitespace-nowrap transition-all duration-200 ease-out pointer-events-none bg-[#081426]/95 text-[#f1f5fa] border-[#93c5fd]/28 shadow-[0_8px_20px_rgba(2,6,16,0.75)] ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
        }`}
      >
        {item.label}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#081426] border-b border-r border-[#93c5fd]/28"
        />
      </div>
    </div>
  );
}

function ActionButton({ action }: { action: ProfileActionButton }) {
  const handleClick = () => {
    if (action.onClick) {
      action.onClick();
    } else {
      scrollToTarget(action.href || '#contact');
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-11 rounded-full font-semibold text-sm transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] group bg-[#6ea8fe] hover:bg-[#93c5fd] text-[#081426] shadow-[0_10px_28px_-8px_rgba(110,168,254,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ea8fe] cursor-pointer"
    >
      <span>{action.text}</span>
      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}

export function Component() {
  const goToContact = () => scrollToTarget('#contact');

  return (
    <GlassmorphismProfileCard
      avatarUrl="/jovan-avatar.png"
      name="Jovan Sebastian William"
      title="Software Engineer · AI Systems"
      bio="End-to-end web, app, and AI integration engineer building fast, secure production software."
      socialLinks={[
        { id: 'github', icon: GithubIcon, label: 'GitHub', href: SEO_CONFIG.social.github },
        { id: 'linkedin', icon: LinkedinIcon, label: 'LinkedIn', href: SEO_CONFIG.social.linkedin },
        { id: 'email', icon: Mail, label: 'Email', href: `mailto:${SEO_CONFIG.email}` },
      ]}
      actionButton={{
        text: 'Contact Me',
        onClick: goToContact,
      }}
    />
  );
}

export default GlassmorphismProfileCard;
