import React from 'react';
import Image from 'next/image';
import logoCmLight from '../public/assets/logo-cm-light.png';

interface BrandMarkProps {
  className?: string;
  priority?: boolean;
  size?: 'header' | 'footer';
}

export function BrandMark({
  className = '',
  priority = false,
  size = 'header',
}: BrandMarkProps) {
  const heightClass =
    size === 'footer'
      ? 'h-6 sm:h-9'
      : 'h-6 min-[375px]:h-7 sm:h-9';

  return (
    <span className={`inline-flex items-center shrink-0 select-none ${className}`}>
      <Image
        src={logoCmLight}
        alt="Creative Monk — Digital Marketing & Branding Agency"
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        sizes="(max-width: 640px) 110px, 150px"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  );
}
