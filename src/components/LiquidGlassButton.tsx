import { motion } from 'motion/react';
import type { MouseEvent } from 'react';
import { useState } from 'react';
import type { BioActionItem } from '../config/profile';
import { trackBioLinkClick } from '../utils/analytics';
import {
  LocationPinIcon,
  MinimalArrowIcon,
  StarReviewIcon,
  WhatsAppIcon,
} from './Icons';

interface LiquidGlassButtonProps {
  action: BioActionItem;
  index: number;
}

const ACTION_ICONS = {
  whatsapp: WhatsAppIcon,
  location: LocationPinIcon,
  reviews: StarReviewIcon,
} as const;

export function LiquidGlassButton({ action, index }: LiquidGlassButtonProps) {
  const Icon = ACTION_ICONS[action.id];
  const isPrimary = action.variant === 'champagne';
  const [pointerGlow, setPointerGlow] = useState<{
    x: number;
    y: number;
    active: boolean;
  }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handlePointerMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointerGlow({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setPointerGlow((prev) => ({ ...prev, active: false }));
  };

  const handleClick = () => {
    trackBioLinkClick(action.analyticsEvent, action.title, action.href);
  };

  return (
    <motion.a
      href={action.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-label={`${action.title} — ${action.subtitle}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: 0.28 + index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={[
        'group relative flex w-full items-center justify-between gap-3 overflow-hidden px-4 py-3.5',
        'min-h-[64px] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A572]',
        'chroma-glass-edge',
        isPrimary ? 'liquid-glass-champagne' : 'liquid-glass-card',
      ].join(' ')}
    >
      {/* Pointer-responsive liquid refraction highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointerGlow.active ? 1 : 0,
          background: `radial-gradient(220px circle at ${pointerGlow.x}% ${pointerGlow.y}%, rgba(255, 252, 245, 0.55), rgba(214, 190, 150, 0.18) 45%, transparent 72%)`,
        }}
      />

      {/* Delicate animated champagne shimmer on the primary WhatsApp CTA */}
      {isPrimary && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <span className="animate-champagne-shimmer absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        </span>
      )}

      {/* Subtle internal top specular reflection */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
      />

      <span className="relative z-10 flex min-w-0 items-center gap-3.5">
        <span
          className={[
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] transition-transform duration-200 ease-out group-hover:scale-[1.04] group-active:scale-95',
            isPrimary
              ? 'bg-gradient-to-br from-[#FBF7F0]/95 via-[#EBDAC0]/80 to-[#C5A572]/38 text-[#4B3D31] shadow-[inset_0_1px_1px_rgba(255,255,255,0.92),0_4px_12px_-4px_rgba(89,74,61,0.22)] ring-1 ring-white/80'
              : 'bg-gradient-to-br from-white/90 to-[#EDE3D6]/75 text-[#594A3D] shadow-[inset_0_1px_1px_rgba(255,255,255,0.92),0_4px_10px_-4px_rgba(89,74,61,0.12)] ring-1 ring-white/75',
          ].join(' ')}
        >
          <Icon className="h-[19px] w-[19px]" />
        </span>

        <span className="min-w-0 text-left">
          <span
            className={[
              'block truncate text-[14.5px] leading-tight tracking-[-0.01em]',
              isPrimary
                ? 'font-semibold text-[#202020]'
                : 'font-medium text-[#202020]',
            ].join(' ')}
          >
            {action.title}
          </span>
          <span
            className={[
              'mt-0.5 block truncate text-[12px] leading-tight',
              isPrimary ? 'text-[#594A3D]' : 'text-[#594A3D]/85',
            ].join(' ')}
          >
            {action.subtitle}
          </span>
        </span>
      </span>

      <span
        aria-hidden="true"
        className={[
          'relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-out group-hover:translate-x-0.5',
          isPrimary
            ? 'text-[#594A3D]'
            : 'text-[#594A3D]/75 group-hover:text-[#594A3D]',
        ].join(' ')}
      >
        <MinimalArrowIcon className="h-[17px] w-[17px]" />
      </span>
    </motion.a>
  );
}
