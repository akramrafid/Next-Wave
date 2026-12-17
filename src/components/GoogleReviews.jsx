'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';
import {
  GOOGLE_RATING_SUMMARY,
  GOOGLE_REVIEWS,
  REVIEW_TOPICS,
} from '../data/googleReviews';

const STAR_LEVELS = [
  { stars: 5, pct: 100 },
  { stars: 4, pct: 0 },
  { stars: 3, pct: 0 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

const StarIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="text-[#076C96] shrink-0"
  >
    <path d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.51L12 17.1l-5.84 3.08 1.11-6.51-4.72-4.6 6.53-.95L12 2.2z" />
  </svg>
);

const GoogleBadgeMark = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
    <path
      d="M21.8 12.23c0-.72-.06-1.42-.18-2.09H12v3.96h5.5c-.24 1.28-.96 2.36-2.04 3.09v2.57h3.3c1.93-1.78 3.04-4.4 3.04-7.53z"
      fill="currentColor"
      className="text-[#0E9ED9]"
    />
    <path
      d="M12 22.2c2.76 0 5.08-.92 6.77-2.48l-3.3-2.57c-.92.61-2.09.98-3.47.98-2.66 0-4.92-1.8-5.73-4.22H2.86v2.65A10.2 10.2 0 0 0 12 22.2z"
      fill="currentColor"
      className="text-[#12803E]"
    />
    <path
      d="M6.27 13.91a6.13 6.13 0 0 1 0-3.82V7.44H2.86a10.2 10.2 0 0 0 0 9.12l3.41-2.65z"
      fill="currentColor"
      className="text-[#076C96]"
    />
    <path
      d="M12 5.87c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.82 14.76 1.8 12 1.8A10.2 10.2 0 0 0 2.86 7.44l3.41 2.65C7.08 7.67 9.34 5.87 12 5.87z"
      fill="currentColor"
      className="text-[#091345]"
    />
  </svg>
);

function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const isLong = review.text.length > 210;
  const displayText = !expanded && isLong ? `${review.text.slice(0, 210).trimEnd()}…` : review.text;

  return (
    <article className="bg-white border-r border-b border-[#CCCCCC] p-7 sm:p-8 flex-1 flex flex-col justify-between gap-5">
      <div>
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#091345] text-white font-poppins font-semibold text-xs flex items-center justify-center shrink-0 overflow-hidden border border-[#CCCCCC]/70">
              {review.avatar && !imgFailed ? (
                <img
                  src={review.avatar}
                  alt={review.name}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{review.initials}</span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-poppins font-semibold text-sm text-[#262626] leading-snug truncate">
                  {review.name}
                </h3>
                {review.badge && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-[2px] bg-[#0E9ED9]/10 text-[#076C96] font-poppins text-xs font-medium">
                    {review.badge}
                  </span>
                )}
              </div>
              <p className="font-sans text-xs text-[#666666] mt-0.5 truncate">{review.reviewCount}</p>
            </div>
          </div>

          <GoogleBadgeMark size={18} />
        </div>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon key={star} size={15} />
            ))}
          </div>
          <span className="font-sans text-xs text-[#666666]">{review.timeAgo}</span>
        </div>

        <p className="font-sans text-sm text-[#262626]/85 leading-relaxed [text-wrap:pretty]">
          “{displayText}”
          {isLong && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="ml-1.5 font-poppins font-semibold text-xs text-[#076C96] hover:text-[#055475] underline underline-offset-2"
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </p>
      </div>

      <div className="pt-4 border-t border-[#CCCCCC]/60 flex items-center justify-between text-xs font-sans text-[#666666]">
        <span>Verified on Google</span>
        <span className="font-poppins font-semibold text-[#076C96] tabular-nums">5.0 / 5</span>
      </div>
    </article>
  );
}

const GoogleReviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef(null);
  const total = GOOGLE_REVIEWS.length;

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
  };

  const visibleIndices = [
    activeIndex,
    (activeIndex + 1) % total,
    (activeIndex + 2) % total,
  ];

  return (
    <section
      id="reviews"
      className="bg-[#F7F7F7] text-[#262626] w-full py-20 md:py-28 relative border-b border-[#CCCCCC]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="max-w-[1560px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-poppins font-semibold text-[#262626] tracking-[-0.02em]">
            Google Reviews
          </h2>
          <p className="text-[#262626]/75 text-sm sm:text-base max-w-[44ch] font-sans leading-relaxed [text-wrap:pretty]">
            Verified 5.0-star feedback from businesses and partners working with {GOOGLE_RATING_SUMMARY.businessName}.
          </p>
        </div>

        {/* Architectural GMB 5.0 Summary Strip (36 Reviews) */}
        <div className="bg-white border border-[#CCCCCC] grid grid-cols-1 lg:grid-cols-12 mb-10">
          {/* Score Block */}
          <div className="lg:col-span-4 p-7 sm:p-8 lg:border-r border-b lg:border-b-0 border-[#CCCCCC] flex items-center gap-6">
            <div>
              <div className="font-poppins font-semibold text-5xl text-[#262626] tabular-nums tracking-[-0.03em] leading-none">
                {GOOGLE_RATING_SUMMARY.rating}
              </div>
              <div className="flex items-center gap-1 mt-2.5" aria-label="5.0 out of 5 stars on Google">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon key={star} size={16} />
                ))}
              </div>
            </div>

            <div className="border-l border-[#CCCCCC] pl-6 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <GoogleBadgeMark size={18} />
                <span className="font-poppins font-semibold text-sm text-[#262626]">
                  Google Business Profile
                </span>
              </div>
              <p className="font-poppins font-semibold text-base text-[#076C96] tabular-nums">
                {GOOGLE_RATING_SUMMARY.reviewCount} Five-Star Reviews
              </p>
              <p className="font-sans text-xs text-[#666666] mt-0.5">
                {GOOGLE_RATING_SUMMARY.businessName} · Chattogram
              </p>
            </div>
          </div>

          {/* 5-Star Distribution + GMB Mention Topics */}
          <div className="lg:col-span-5 p-7 sm:p-8 lg:border-r border-b lg:border-b-0 border-[#CCCCCC] flex flex-col justify-center gap-4">
            <div className="space-y-1.5" aria-label="100% five-star rating breakdown">
              {STAR_LEVELS.map(({ stars, pct }) => (
                <div key={stars} className="flex items-center gap-3">
                  <span className="font-poppins text-xs font-medium text-[#666666] w-3 tabular-nums">
                    {stars}
                  </span>
                  <div className="flex-1 h-2 bg-[#F7F7F7] border border-[#CCCCCC]/60 overflow-hidden">
                    <div
                      className="h-full bg-[#076C96]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {REVIEW_TOPICS.map((topic) => (
                <span
                  key={topic.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-[#F7F7F7] border border-[#CCCCCC]/80 font-sans text-xs text-[#262626]"
                >
                  <span>{topic.label}</span>
                  <span className="font-poppins font-semibold text-[#076C96] tabular-nums">
                    {topic.count}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Direct GMB Actions */}
          <div className="lg:col-span-3 p-7 sm:p-8 flex flex-col justify-center gap-3 bg-[#F7F7F7]/50">
            <a
              href={GOOGLE_RATING_SUMMARY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#262626] hover:bg-[#076C96] text-white px-5 py-3.5 rounded-[2px] font-poppins font-semibold text-xs uppercase tracking-[0.12em] transition-colors duration-150 min-h-[46px]"
            >
              <span>Read All {GOOGLE_RATING_SUMMARY.reviewCount} Reviews</span>
              <ArrowUpRightIcon size={15} />
            </a>

            <a
              href={GOOGLE_RATING_SUMMARY.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F7F7F7] text-[#262626] border border-[#CCCCCC] hover:border-[#262626] px-5 py-3 rounded-[2px] font-poppins font-semibold text-xs uppercase tracking-[0.12em] transition-colors duration-150 min-h-[46px]"
            >
              <GoogleBadgeMark size={15} />
              <span>Write a Review</span>
            </a>
          </div>
        </div>

        {/* Verified Reviews 3-Column Carousel */}
        <div
          className="border-t border-l border-[#CCCCCC] grid grid-cols-1 md:grid-cols-3"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {visibleIndices.map((idx, slot) => (
            <div key={GOOGLE_REVIEWS[idx].id} className={slot > 0 ? 'hidden md:flex flex-col' : 'flex flex-col'}>
              <ReviewCard review={GOOGLE_REVIEWS[idx]} />
            </div>
          ))}
        </div>

        {/* Navigation Controls & Progress Dashes */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-[#666666] tabular-nums">
            Showing featured verified reviews ({activeIndex + 1} of {total}) · {GOOGLE_RATING_SUMMARY.reviewCount} total on Google
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Google review"
              className="w-11 h-11 rounded-[2px] bg-white hover:bg-[#262626] text-[#262626] hover:text-white border border-[#CCCCCC] hover:border-[#262626] flex items-center justify-center transition-colors"
            >
              <ChevronLeftIcon size={18} />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Select featured review">
              {GOOGLE_REVIEWS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View review by ${item.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className="py-3 px-0.5 flex items-center justify-center"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-all duration-200 ${
                        isActive ? 'w-7 bg-[#076C96]' : 'w-3 bg-[#CCCCCC] hover:bg-[#666666]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Google review"
              className="w-11 h-11 rounded-[2px] bg-white hover:bg-[#262626] text-[#262626] hover:text-white border border-[#CCCCCC] hover:border-[#262626] flex items-center justify-center transition-colors"
            >
              <ChevronRightIcon size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
