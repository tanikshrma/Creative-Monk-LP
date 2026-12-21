import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { CONTACT_INFO, type GoogleReview } from '@/lib/agency-data';

interface ReviewCardProps {
  review: GoogleReview;
  variant?: 'mobile' | 'desktop';
}

export const ReviewCard = React.memo(function ReviewCard({
  review,
  variant = 'desktop',
}: ReviewCardProps) {
  const paddingClass =
    variant === 'mobile'
      ? 'py-6 px-7'
      : 'p-5 lg:py-7 lg:px-8';

  const quoteClass =
    variant === 'mobile'
      ? 'text-[14.5px] leading-[1.68] text-[#222226]'
      : 'text-[14.5px] lg:text-[15px] leading-[1.68] text-[#222226]';

  return (
    <div
      className={`h-full bg-[#F2F2F2]/80 backdrop-blur-sm border border-black/[0.09] rounded-[2px] ${paddingClass} flex flex-col justify-between transition-colors duration-200 hover:bg-white hover:border-black/[0.16]`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-5 lg:mb-6">
          <div
            className="flex items-center gap-1 shrink-0"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star
                key={i}
                className="w-3.5 h-3.5 text-[#FF4D00] fill-[#FF4D00]"
                aria-hidden="true"
              />
            ))}
            <span className="ml-1.5 font-mono text-[12px] font-medium text-[#1F1F1F] tabular-nums">
              {review.rating}.0
            </span>
          </div>
          <a
            href={CONTACT_INFO.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] lg:text-[11.5px] text-[#525252] hover:text-[#D43B00] transition-colors whitespace-nowrap"
          >
            <span>{review.source}</span>
            <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <blockquote className={quoteClass}>
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="mt-6 lg:mt-7 pt-4 lg:pt-5 border-t border-black/[0.08] flex items-center gap-3.5">
        <div
          aria-hidden="true"
          className="w-9 h-9 rounded-[2px] bg-white border border-black/[0.1] flex items-center justify-center font-mono text-[12px] font-semibold text-[#0F0F0F] shrink-0"
        >
          {review.initials}
        </div>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-[#0F0F0F] truncate">
            {review.reviewerName}
          </p>
          <a
            href={CONTACT_INFO.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11.5px] text-[#525252] hover:text-[#D43B00] transition-colors"
          >
            Verified on Google
          </a>
        </div>
      </footer>
    </div>
  );
});
