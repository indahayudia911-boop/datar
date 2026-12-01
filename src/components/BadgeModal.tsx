import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { IslamicStarIcon } from './IslamicIcons';
import { useLearning } from '../context/LearningContext';

export const BadgeModal: React.FC = () => {
  const { newlyUnlockedBadge, dismissBadgeModal } = useLearning();

  if (!newlyUnlockedBadge) return null;

  const accentBg =
    newlyUnlockedBadge.color === 'green'
      ? 'bg-[#E8FFEE] border-[#47FF75] text-[#087F2E]'
      : newlyUnlockedBadge.color === 'blue'
      ? 'bg-[#EAF5FF] border-[#2599FF] text-[#2599FF]'
      : 'bg-[#FFDE59] border-[#D99B00] text-[#2B2100]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-modal-title"
    >
      <div className="relative w-full max-w-md rounded-3xl bg-white border-2 border-[#47FF75] p-7 text-center shadow-xl animate-[fadeIn_0.2s_ease-out]">
        <button
          onClick={dismissBadgeModal}
          aria-label="Tutup pemberitahuan lencana"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#087F2E] hover:bg-[#E8FFEE] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl border-2 ${accentBg}`}>
          <IslamicStarIcon className="h-12 w-12" />
        </div>

        <p className="text-xs font-bold tracking-wide text-[#087F2E] uppercase">
          Lencana Prestasi Baru Terbuka
        </p>
        <h3 id="badge-modal-title" className="mt-1 font-display text-2xl font-bold text-[#0A2616]">
          {newlyUnlockedBadge.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#294836]">
          {newlyUnlockedBadge.description}
        </p>

        <div className="mt-4 rounded-2xl bg-[#FFF6C7] border border-[#FFDE59] px-4 py-3 text-xs font-bold text-[#4A3400] flex items-center justify-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#087F2E] shrink-0" />
          <span>{newlyUnlockedBadge.criteria}</span>
        </div>

        <button
          onClick={dismissBadgeModal}
          className="mt-6 w-full rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
        >
          Alhamdulillah, Lanjutkan Belajar!
        </button>
      </div>
    </div>
  );
};
