import React from 'react';
import { IslamicCrescentIcon } from './IslamicIcons';
import { PERSEVERANCE_VERSES } from '../data/curriculum';

interface PerseveranceBannerProps {
  seedIndex?: number;
}

export const PerseveranceBanner: React.FC<PerseveranceBannerProps> = ({ seedIndex = 0 }) => {
  const item = PERSEVERANCE_VERSES[Math.abs(seedIndex) % PERSEVERANCE_VERSES.length];

  return (
    <div className="rounded-2xl border-2 border-[#47FF75] bg-white p-4 space-y-2">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#087F2E]">
        <IslamicCrescentIcon className="h-5 w-5 shrink-0" />
        <span>Motivasi Islami · Jangan Menyerah!</span>
      </div>
      <p className="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#0A2616]">
        {item.arabic}
      </p>
      <p className="text-xs sm:text-sm font-semibold text-[#0A2616]">“{item.translation}”</p>
      <p className="text-[11px] font-semibold text-[#426352]">{item.source}</p>
      <p className="text-xs sm:text-sm text-[#087F2E] font-bold pt-0.5">{item.motivation}</p>
    </div>
  );
};
