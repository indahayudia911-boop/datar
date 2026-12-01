import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { IslamicCrescentIcon, IslamicLanternIcon } from './IslamicIcons';
import { INSPIRATION_MESSAGES } from '../data/curriculum';

interface InspirationBannerProps {
  compact?: boolean;
}

export const InspirationBanner: React.FC<InspirationBannerProps> = ({ compact = false }) => {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * INSPIRATION_MESSAGES.length));
  const msg = INSPIRATION_MESSAGES[index];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % INSPIRATION_MESSAGES.length);
  };

  return (
    <section
      aria-label="Pesan Inspirasi Islami"
      className={`relative overflow-hidden rounded-3xl border-2 border-[#FFDE59] bg-gradient-to-br from-[#FFFFFF] via-[#FFF6C7] to-[#E8FFEE] ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      }`}
    >
      {/* Subtle geometric crescent & star decoration */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-[#FFDE59]/75"
      >
        <polygon points="60,10 73,42 108,42 80,62 90,96 60,76 30,96 40,62 12,42 47,42" fill="currentColor" />
      </svg>

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFDE59] border border-[#D99B00] text-[#2B2100]">
            <IslamicLanternIcon className="h-7 w-7" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#087F2E]">
              <span>Pesan Inspirasi Islami</span>
              <span aria-hidden="true">·</span>
              <span>{msg.theme}</span>
            </div>
            <p className={`mt-1 font-display font-semibold text-[#0A2616] leading-snug ${compact ? 'text-base' : 'text-lg'}`}>
              “{msg.quote}”
            </p>
            <p className="mt-1.5 text-sm text-[#294836] flex items-center gap-1.5">
              <IslamicCrescentIcon className="h-4 w-4 text-[#B87D00] shrink-0" />
              <span>{msg.subtext}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start sm:self-center rounded-xl border-2 border-[#2599FF] bg-white px-4 py-2.5 text-xs font-bold text-[#2599FF] hover:bg-[#EAF5FF] transition-colors cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Pesan Lainnya</span>
        </button>
      </div>
    </section>
  );
};
