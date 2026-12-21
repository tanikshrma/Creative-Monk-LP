'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {
  CONTACT_INFO,
  GOOGLE_REVIEWS,
  SERVICES,
  TRUST_INDICATORS,
} from '@/lib/agency-data';
import { BrandMark } from './BrandMark';
import { Header } from './Header';
import { EnquiryForm, type SubmissionSuccess } from './EnquiryForm';
import { ReviewCard } from './ReviewCard';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const REVIEWS_PER_PAGE = 3;

export function LandingPageClient() {
  const [selectedService, setSelectedService] = useState<string>('');
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);
  const [reviewPage, setReviewPage] = useState<number>(0);
  const [activeMobileSlide, setActiveMobileSlide] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const mobileSliderRef = useRef<HTMLDivElement | null>(null);
  const sliderRafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > 320;
      setShowBackToTop((prev) => (prev === shouldShow ? prev : shouldShow));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (sliderRafRef.current !== null) {
        window.cancelAnimationFrame(sliderRafRef.current);
      }
    };
  }, []);

  const totalReviewPages = Math.ceil(GOOGLE_REVIEWS.length / REVIEWS_PER_PAGE);
  const visibleReviews = useMemo(
    () =>
      GOOGLE_REVIEWS.slice(
        reviewPage * REVIEWS_PER_PAGE,
        reviewPage * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE
      ),
    [reviewPage]
  );

  const scrollToMobileSlide = useCallback((targetIndex: number) => {
    const container = mobileSliderRef.current;
    if (!container) return;
    const clampedIndex =
      ((targetIndex % GOOGLE_REVIEWS.length) + GOOGLE_REVIEWS.length) %
      GOOGLE_REVIEWS.length;
    const cardEl = container.children[clampedIndex] as HTMLElement | undefined;
    if (cardEl) {
      container.scrollTo({
        left: cardEl.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
      setActiveMobileSlide(clampedIndex);
    }
  }, []);

  const handleMobileSliderScroll = useCallback(() => {
    if (sliderRafRef.current !== null) return;

    sliderRafRef.current = window.requestAnimationFrame(() => {
      sliderRafRef.current = null;
      const container = mobileSliderRef.current;
      if (!container) return;
      const cards = Array.from(container.children) as HTMLElement[];
      if (cards.length === 0) return;

      const scrollCenter = container.scrollLeft + container.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft - container.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - scrollCenter);
        if (dist < closestDistance) {
          closestDistance = dist;
          closestIndex = idx;
        }
      });

      setActiveMobileSlide((prev) => (prev === closestIndex ? prev : closestIndex));
    });
  }, []);

  const scrollToForm = useCallback((serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
      setSubmitted(null);
    }

    const formElement = document.getElementById('enquiry-form');
    if (formElement) {
      formElement.scrollIntoView({
        behavior: 'smooth',
        block: window.innerWidth < 1024 ? 'start' : 'center',
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  }, []);

  const scrollToTop = useCallback(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleHomeLogoClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      e.preventDefault();
      scrollToTop();
    },
    [scrollToTop]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#0F0F0F] relative overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#FF4D00] focus:text-[#0F0F0F] focus:font-mono focus:text-xs focus:font-semibold focus:rounded-[2px]"
        >
          Skip to main content
        </a>

        <Header
          onConsultationClick={() => scrollToForm()}
          onLogoClick={scrollToTop}
        />

        <main id="main-content">
          {/* HERO SECTION — Split-screen with Creative Monk warm peach ambient glow & complete form above the fold */}
          <section className="relative overflow-hidden bg-[#FAFAFA]">
            {/* Signature warm peach-orange ambient washes from Creative Monk light theme */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_12%_18%,rgba(255,77,0,0.16),transparent_68%),radial-gradient(ellipse_48%_52%_at_92%_85%,rgba(255,105,40,0.13),transparent_68%)]"
            />

            <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-16 lg:py-10 lg:min-h-[min(calc(100vh-72px),820px)] flex items-center">
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-11 items-center">
                {/* Left Column: Heavy Archivo Headline, Supporting Copy, 3 Frosted Trust Cards & Studio Contact */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                  className="lg:col-span-6 flex flex-col justify-center min-w-0"
                >
                  <p className="font-mono text-[11.5px] sm:text-[12px] tracking-[0.06em] sm:tracking-[0.08em] text-[#4A4A4F] mb-3.5 sm:mb-5">
                    Strategy · Branding · Performance Marketing
                  </p>

                  <h1 className="font-display font-black text-[clamp(2.25rem,8.8vw,3.45rem)] sm:text-[clamp(2.75rem,5.4vw,3.85rem)] lg:text-[clamp(2.75rem,4.6vw,4.15rem)] leading-[0.98] tracking-[-0.04em] text-[#0F0F0F] text-balance">
                    Let&apos;s Grow Your Business.{' '}
                    <span className="text-[#FF4D00] inline-flex items-baseline">
                      <span>Together.</span>
                      <span
                        aria-hidden="true"
                        className="inline-block w-[0.38em] h-[0.38em] bg-[#FF4D00] ml-2 sm:ml-2.5 shrink-0"
                      />
                    </span>
                  </h1>

                  <p className="mt-4 sm:mt-5 text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4A4A4F] max-w-[48ch]">
                    Creative strategies, powerful branding and digital marketing that help
                    businesses stand out and grow.
                  </p>

                  {/* Three Trust Indicators in signature Creative Monk frosted neutral cards */}
                  <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-2.5 sm:gap-4">
                    {TRUST_INDICATORS.map((metric) => {
                      const isGoogleRating = metric.suffix === '★';

                      return (
                        <div
                          key={metric.label}
                          className="min-w-0 bg-[#F0F0F0]/70 backdrop-blur-sm border border-black/[0.09] rounded-[2px] py-3.5 px-3 sm:p-5"
                        >
                          <div className="font-display font-black text-[23px] min-[375px]:text-[27px] sm:text-[34px] leading-none tracking-[-0.035em] text-[#0F0F0F] tabular-nums flex items-baseline gap-0.5">
                            <span>{metric.value}</span>
                            {isGoogleRating ? (
                              <Star
                                className="w-4 h-4 min-[375px]:w-4.5 min-[375px]:h-4.5 sm:w-5.5 sm:h-5.5 text-[#FF4D00] fill-[#FF4D00] ml-0.5 sm:ml-1 self-center shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <span className="text-[#FF4D00]">{metric.suffix}</span>
                            )}
                          </div>
                          <p className="mt-2 sm:mt-2.5 font-mono text-[9.5px] min-[375px]:text-[10.5px] sm:text-[11px] tracking-[0.03em] sm:tracking-[0.06em] text-[#4A4A4F] leading-snug break-words">
                            {metric.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Direct studio contact line */}
                  <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-[13px] text-[#525252]">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 text-[#1A1A1A] hover:text-[#FF4D00] transition-colors duration-150 font-mono tabular-nums whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#FF4D00] shrink-0" aria-hidden="true" />
                      <span>{CONTACT_INFO.phoneDisplay}</span>
                    </a>
                    <span aria-hidden="true" className="hidden min-[390px]:inline text-black/20">
                      ·
                    </span>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="inline-flex items-center gap-1.5 text-[#1A1A1A] hover:text-[#FF4D00] transition-colors duration-150 font-mono text-[12.5px] break-all sm:break-normal"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#FF4D00] shrink-0" aria-hidden="true" />
                      <span>{CONTACT_INFO.email}</span>
                    </a>
                  </div>
                </motion.div>

                {/* Right Column: Prominent Above-the-Fold Enquiry Form */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO }}
                  className="lg:col-span-6 min-w-0"
                >
                  <EnquiryForm
                    selectedService={selectedService}
                    onServiceChange={setSelectedService}
                    submitted={submitted}
                    onSubmittedChange={setSubmitted}
                    nameInputRef={nameInputRef}
                  />
                </motion.div>
              </div>
            </div>
          </section>

          {/* SECTION 3: CLIENT REVIEWS — Authentic Verified Google Reviews */}
          <section
            id="reviews"
            className="relative overflow-x-clip scroll-mt-20 border-t border-black/[0.08] bg-white py-16 sm:py-20 lg:py-24"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_95%_10%,rgba(255,77,0,0.08),transparent_70%)]"
            />

            <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
                <div className="max-w-2xl">
                  <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#D43B00] mb-3">
                    Client Reviews
                  </p>
                  <h2 className="font-display font-black text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.03] tracking-[-0.035em] text-[#0F0F0F] text-balance">
                    Don&apos;t Just Take Our Word for It.
                  </h2>
                </div>

                {/* Verified Google rating summary linked directly to official Google Reviews page */}
                <div className="flex flex-col md:items-end gap-1.5 shrink-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display font-black text-[28px] leading-none text-[#0F0F0F] tabular-nums">
                      4.4
                    </span>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label="4.4 out of 5 stars on Google"
                    >
                      {[1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="w-4 h-4 text-[#FF4D00] fill-[#FF4D00]"
                          aria-hidden="true"
                        />
                      ))}
                      <Star
                        className="w-4 h-4 text-[#FF4D00] fill-[#FF4D00]/45"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <a
                    href={CONTACT_INFO.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#333333] hover:text-[#D43B00] transition-colors group"
                  >
                    <span>33+ Verified Google Reviews</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#FF4D00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Mobile Swipeable Review Slider (< md) with arrows on card left-center & right-center */}
              <div className="md:hidden relative">
                <button
                  type="button"
                  onClick={() => scrollToMobileSlide(activeMobileSlide - 1)}
                  aria-label="Previous review"
                  className="absolute -left-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 rounded-[2px] border border-black/[0.16] bg-white hover:border-[#FF4D00] hover:text-[#FF4D00] text-[#0F0F0F] shadow-[0_6px_18px_rgba(15,15,15,0.1)] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                <div
                  ref={mobileSliderRef}
                  onScroll={handleMobileSliderScroll}
                  aria-label="Client Google reviews slider"
                  className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {GOOGLE_REVIEWS.map((review) => (
                    <article
                      key={`mobile-${review.id}`}
                      className="w-full shrink-0 snap-center"
                    >
                      <ReviewCard review={review} variant="mobile" />
                    </article>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollToMobileSlide(activeMobileSlide + 1)}
                  aria-label="Next review"
                  className="absolute -right-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 rounded-[2px] border border-black/[0.16] bg-white hover:border-[#FF4D00] hover:text-[#FF4D00] text-[#0F0F0F] shadow-[0_6px_18px_rgba(15,15,15,0.1)] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Desktop & Tablet Three-Column Grid (md+) with arrows on card left-center & right-center */}
              <div className="hidden md:block relative">
                <button
                  type="button"
                  onClick={() =>
                    setReviewPage((prev) => (prev === 0 ? totalReviewPages - 1 : prev - 1))
                  }
                  aria-label="Previous Google reviews"
                  className="absolute -left-4 lg:-left-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-[2px] border border-black/[0.16] bg-white hover:border-[#FF4D00] hover:text-[#FF4D00] text-[#0F0F0F] shadow-[0_6px_20px_rgba(15,15,15,0.1)] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="grid md:grid-cols-3 gap-4 lg:gap-6 items-stretch">
                  {visibleReviews.map((review, idx) => (
                    <motion.article
                      key={review.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: idx * 0.04,
                        ease: EASE_OUT_EXPO,
                      }}
                    >
                      <ReviewCard review={review} variant="desktop" />
                    </motion.article>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setReviewPage((prev) => (prev + 1) % totalReviewPages)
                  }
                  aria-label="Next Google reviews"
                  className="absolute -right-4 lg:-right-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-[2px] border border-black/[0.16] bg-white hover:border-[#FF4D00] hover:text-[#FF4D00] text-[#0F0F0F] shadow-[0_6px_20px_rgba(15,15,15,0.1)] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-7 md:mt-8 flex flex-wrap items-center justify-start md:justify-end gap-x-6 gap-y-2">
                <a
                  href={CONTACT_INFO.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium tracking-[0.05em] text-[#0F0F0F] hover:text-[#D43B00] transition-colors group"
                >
                  <span>View All Google Reviews</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#FF4D00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={CONTACT_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium tracking-[0.05em] text-[#525252] hover:text-[#D43B00] transition-colors group"
                >
                  <span>Write a Review</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#737373] group-hover:text-[#FF4D00] transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </section>

          {/* SECTION 4: OUR SERVICES — All 12 Capabilities in Clean Editorial Rows */}
          <section
            id="services"
            className="relative overflow-hidden scroll-mt-20 border-t border-black/[0.08] bg-[#FAFAFA] py-16 sm:py-20 lg:py-24"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_55%_at_6%_25%,rgba(255,77,0,0.09),transparent_68%)]"
            />

            <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-10">
                <div className="max-w-xl">
                  <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#D43B00] mb-3">
                    Capabilities
                  </p>
                  <h2 className="font-display font-black text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.03] tracking-[-0.035em] text-[#0F0F0F] text-balance">
                    Our Services
                  </h2>
                </div>
                <p className="text-[15px] text-[#4A4A4F] max-w-[44ch] leading-relaxed">
                  Strategy, design, code, and performance built in-house under one roof.
                </p>
              </div>

              <div className="border-t border-black/[0.12] bg-white/55 backdrop-blur-xs rounded-[2px]">
                {SERVICES.map((service) => (
                  <div
                    key={service.index}
                    className="group w-full border-b border-black/[0.12] py-4 sm:py-6 px-3 sm:px-5 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-center hover:bg-white/95 transition-colors duration-150"
                  >
                    <div className="md:col-span-5 flex items-baseline gap-3 sm:gap-4 min-w-0">
                      <span className="font-mono text-[11px] sm:text-[11.5px] text-[#737373] group-hover:text-[#FF4D00] tabular-nums transition-colors duration-150 shrink-0">
                        {service.index}
                      </span>
                      <h3 className="font-display font-black text-[20px] sm:text-[25px] tracking-[-0.03em] text-[#0F0F0F] group-hover:text-[#FF4D00] leading-[1.12] transition-colors duration-150">
                        {service.title}
                      </h3>
                    </div>

                    <div className="md:col-span-7 pl-7 sm:pl-8 md:pl-0">
                      <p className="text-[14px] sm:text-[15px] text-[#4A4A4F] group-hover:text-[#0F0F0F] leading-snug transition-colors duration-150">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 5: FINAL CTA */}
          <section
            id="contact"
            className="scroll-mt-20 border-t border-black/[0.08] bg-white pt-16 pb-14 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20"
          >
            <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className="relative overflow-hidden bg-[#F2F2F2]/75 border border-black/[0.09] rounded-[2px] px-5 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_65%_at_90%_15%,rgba(255,77,0,0.16),transparent_65%),radial-gradient(ellipse_40%_50%_at_8%_90%,rgba(255,105,40,0.1),transparent_70%)]"
                />

                <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-7 sm:gap-8">
                  <div className="max-w-2xl">
                    <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#D43B00] mb-3.5">
                      Start a Conversation
                    </p>
                    <h2 className="font-display font-black text-[clamp(1.9rem,3.8vw,3.25rem)] leading-[1.02] tracking-[-0.038em] text-[#0F0F0F] text-balance">
                      Ready to Take Your Brand to the Next Level?
                      <span
                        aria-hidden="true"
                        className="inline-block w-[0.34em] h-[0.34em] bg-[#FF4D00] ml-2 sm:ml-2.5 align-baseline"
                      />
                    </h2>
                    <p className="mt-4 text-[15px] sm:text-[15.5px] text-[#4A4A4F] leading-relaxed max-w-[52ch]">
                      No lengthy sales decks—just an honest conversation about your business
                      goals and the fastest path to measurable growth.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => scrollToForm()}
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 min-h-[48px] sm:min-h-[50px] font-mono text-[12px] sm:text-[12.5px] font-semibold tracking-[0.1em] text-[#0F0F0F] bg-[#FF4D00] hover:bg-[#E84500] active:scale-[0.99] rounded-[2px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F0F0F]"
                    >
                      <span>START YOUR PROJECT</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>

                    <a
                      href={CONTACT_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] sm:min-h-[50px] font-mono text-[12px] sm:text-[12.5px] font-medium tracking-[0.06em] text-[#0F0F0F] bg-white/85 hover:bg-white border border-black/[0.14] rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Chat on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 text-[#4A4A4F] shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* QUIET AGENCY FOOTER */}
        <footer className="border-t border-black/[0.08] bg-[#FAFAFA] py-12 lg:py-14">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-9 lg:gap-12">
              {/* Brand Column */}
              <div className="md:col-span-5 space-y-4 min-w-0">
                <Link
                  href="/"
                  onClick={handleHomeLogoClick}
                  className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00] rounded-[2px]"
                  aria-label="Creative Monk — Go to home"
                >
                  <BrandMark size="footer" />
                </Link>
                <p className="text-[14.5px] leading-relaxed text-[#4A4A4F] max-w-[38ch]">
                  Helping businesses grow digitally. A full-service creative, branding, and
                  performance marketing studio based in Chandigarh.
                </p>
              </div>

              {/* Contact Details Column */}
              <div className="md:col-span-4 space-y-3.5 min-w-0">
                <h3 className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#525252]">
                  Contact
                </h3>
                <ul className="space-y-3 text-[14px] text-[#1A1A1A]">
                  <li>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="inline-flex items-start gap-2.5 hover:text-[#D43B00] transition-colors break-all sm:break-normal"
                    >
                      <Mail
                        className="w-4 h-4 text-[#FF4D00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{CONTACT_INFO.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="inline-flex items-start gap-2.5 hover:text-[#D43B00] transition-colors font-mono tabular-nums"
                    >
                      <Phone
                        className="w-4 h-4 text-[#FF4D00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{CONTACT_INFO.phoneDisplay}</span>
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5 text-[#4A4A4F]">
                    <MapPin
                      className="w-4 h-4 text-[#FF4D00] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{CONTACT_INFO.address}</span>
                  </li>
                </ul>
              </div>

              {/* Links & Socials Column */}
              <div className="md:col-span-3 space-y-6 min-w-0">
                <div className="space-y-3">
                  <h3 className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#525252]">
                    Follow Us
                  </h3>
                  <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-[14px] text-[#1A1A1A]">
                    {CONTACT_INFO.socials.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[#D43B00] transition-colors group"
                        >
                          <span>{social.label}</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 text-[#6B6B76] group-hover:text-[#FF4D00] transition-colors shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Legal Bar */}
            <div className="mt-10 sm:mt-12 pt-6 border-t border-black/[0.08] font-mono text-[12px] text-[#525252]">
              <span>
                © 2026{' '}
                <a
                  href={CONTACT_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF4D00] hover:text-[#D43B00] transition-colors font-semibold"
                >
                  Creative Monk
                </a>
                . All rights reserved.
              </span>
            </div>
          </div>
        </footer>

        {/* Fixed Bottom-Right Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
              aria-label="Back to top"
              title="Back to top"
              className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-11 h-11 rounded-[2px] bg-[#FF4D00] hover:bg-[#E84500] active:scale-[0.97] text-[#0F0F0F] border border-black/[0.1] shadow-[0_8px_24px_rgba(15,15,15,0.16)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F0F0F]"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
