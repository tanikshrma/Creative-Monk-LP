'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onConsultationClick: () => void;
  onLogoClick: () => void;
}

const NAV_LINKS = [
  { label: 'Reviews', href: '#reviews' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const;

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2px] w-full bg-[#FF4D00] origin-left"
    />
  );
}

const emptySubscribe = () => () => {};

export function Header({ onConsultationClick, onLogoClick }: HeaderProps) {
  const isMounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onLogoClick();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/92 backdrop-blur-md border-b border-black/[0.08]">
      <div className="max-w-[1280px] mx-auto px-3.5 min-[375px]:px-4 sm:px-8 h-[62px] sm:h-[70px] flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Single brand logo linking back to the top of this landing page */}
        <Link
          href="/"
          onClick={handleLogoClick}
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00] rounded-[2px]"
          aria-label="Creative Monk — Go to home"
        >
          <BrandMark priority />
        </Link>

        {/* Zone 2: Minimal spaced monospace navigation (desktop) */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-10 font-mono text-[12.5px] font-medium tracking-[0.12em] text-[#2A2A2A]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#FF4D00] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#FF4D00] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00] rounded-[2px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single sharp orange CTA visible cleanly on both mobile and desktop */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onConsultationClick}
            className="inline-flex items-center gap-1.5 px-2.5 min-[375px]:px-3 sm:px-4 py-1.5 sm:py-2 min-h-[34px] sm:min-h-[38px] font-mono text-[10px] min-[375px]:text-[10.5px] sm:text-[11.5px] font-semibold tracking-[0.04em] sm:tracking-[0.07em] text-[#0F0F0F] bg-[#FF4D00] hover:bg-[#E84500] active:scale-[0.99] rounded-[2px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F0F0F]"
          >
            <span className="sm:hidden">Free Consultation</span>
            <span className="hidden sm:inline">Get a Free Consultation</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Subtle brand orange scroll hairline */}
      {isMounted ? (
        <ScrollProgressBar />
      ) : (
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-[#FF4D00] origin-left scale-x-0"
        />
      )}
    </header>
  );
}
