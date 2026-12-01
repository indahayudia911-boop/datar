import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { IslamicLanternIcon } from './IslamicIcons';

interface BismillahGateProps {
  title: string;
  subtitle?: string;
  onStart?: () => void;
  defaultOpen?: boolean;
}

export const BismillahGate: React.FC<BismillahGateProps> = ({
  title,
  subtitle = 'Segala sesuatu yang baik hendaknya diawali dengan menyebut nama Allah agar ilmu yang dipelajari membawa keberkahan.',
  onStart,
  defaultOpen = false,
}) => {
  const [saidBismillah, setSaidBismillah] = useState(defaultOpen);

  if (saidBismillah) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#47FF75] bg-[#E8FFEE] px-4 py-3 text-sm">
        <div className="flex items-center gap-2.5 text-[#087F2E] font-bold">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Alhamdulillah, belajar telah diawali dengan membaca Bismillah.</span>
        </div>
        <span className="font-arabic text-lg font-bold text-[#0A2616]">
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border-2 border-[#FFDE59] bg-gradient-to-br from-[#FFFFFF] via-[#FFF6C7] to-[#E8FFEE] p-5 sm:p-6 text-center space-y-3">
      <div className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
        Adab Sebelum Belajar · {title}
      </div>
      <p className="font-arabic text-2xl sm:text-3xl font-bold text-[#0A2616] leading-loose">
        بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
      </p>
      <p className="text-sm font-bold text-[#087F2E]">
        “Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.”
      </p>
      <p className="mx-auto max-w-xl text-xs sm:text-sm text-[#294836]">{subtitle}</p>
      <div className="pt-1">
        <button
          type="button"
          onClick={() => {
            setSaidBismillah(true);
            onStart?.();
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer shadow-xs"
        >
          <IslamicLanternIcon className="h-5 w-5" />
          <span>Ucapkan Bismillah & Mulai</span>
        </button>
      </div>
    </div>
  );
};
