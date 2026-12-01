import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';

interface IslamicWelcomeIntroProps {
  visible: boolean;
  onClose: () => void;
}

export const IslamicWelcomeIntro: React.FC<IslamicWelcomeIntroProps> = ({ visible, onClose }) => {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [visible, onClose]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="islamic-welcome-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          role="dialog"
          aria-modal="true"
          aria-label="Animasi Pembuka Geometri Islami"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2599FF]/20 via-[#FFFFFF] to-[#47FF75]/25 p-4"
        >
          {/* Subtle rotating background Islamic star mandala */}
          <motion.svg
            viewBox="0 0 320 320"
            className="pointer-events-none absolute h-[460px] w-[460px] text-[#2599FF]/15"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            <rect x="60" y="60" width="200" height="200" rx="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <rect
              x="60"
              y="60"
              width="200"
              height="200"
              rx="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              transform="rotate(45 160 160)"
            />
            <circle cx="160" cy="160" r="126" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
          </motion.svg>

          {/* Left swaying Islamic Lantern */}
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1, rotate: [-4, 4, -4] }}
            transition={{
              y: { duration: 0.8 },
              opacity: { duration: 0.8 },
              rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{ transformOrigin: 'top center' }}
            className="pointer-events-none absolute left-6 sm:left-16 top-0 hidden xs:block sm:block"
          >
            <svg viewBox="0 0 60 130" className="h-28 w-14 text-[#087F2E]" aria-hidden="true">
              <line x1="30" y1="0" x2="30" y2="34" stroke="#087F2E" strokeWidth="2" />
              <circle cx="30" cy="38" r="4" fill="none" stroke="#087F2E" strokeWidth="2" />
              <path d="M18 48 L42 48 L36 42 L24 42 Z" fill="#FFDE59" stroke="#087F2E" strokeWidth="2" />
              <path d="M15 48 L45 48 L49 78 L40 102 L20 102 L11 78 Z" fill="#FFF6C7" stroke="#087F2E" strokeWidth="2.2" />
              <circle cx="30" cy="74" r="7" fill="#FFDE59" />
              <line x1="30" y1="48" x2="30" y2="102" stroke="#087F2E" strokeWidth="1.4" />
              <path d="M22 102 L38 102 L30 114 Z" fill="#47FF75" stroke="#087F2E" strokeWidth="2" />
            </svg>
          </motion.div>

          {/* Right swaying Islamic Lantern */}
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1, rotate: [4, -4, 4] }}
            transition={{
              y: { duration: 0.8, delay: 0.15 },
              opacity: { duration: 0.8, delay: 0.15 },
              rotate: { duration: 4.3, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{ transformOrigin: 'top center' }}
            className="pointer-events-none absolute right-6 sm:right-16 top-0 hidden xs:block sm:block"
          >
            <svg viewBox="0 0 60 130" className="h-28 w-14 text-[#2599FF]" aria-hidden="true">
              <line x1="30" y1="0" x2="30" y2="34" stroke="#2599FF" strokeWidth="2" />
              <circle cx="30" cy="38" r="4" fill="none" stroke="#2599FF" strokeWidth="2" />
              <path d="M18 48 L42 48 L36 42 L24 42 Z" fill="#FFDE59" stroke="#2599FF" strokeWidth="2" />
              <path d="M15 48 L45 48 L49 78 L40 102 L20 102 L11 78 Z" fill="#EAF5FF" stroke="#2599FF" strokeWidth="2.2" />
              <circle cx="30" cy="74" r="7" fill="#FFDE59" />
              <line x1="30" y1="48" x2="30" y2="102" stroke="#2599FF" strokeWidth="1.4" />
              <path d="M22 102 L38 102 L30 114 Z" fill="#2599FF" stroke="#0D6ECD" strokeWidth="2" />
            </svg>
          </motion.div>

          {/* Skip button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Lewati animasi pembuka"
            className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#2599FF] bg-white px-3.5 py-2 text-xs font-bold text-[#2599FF] hover:bg-[#EAF5FF] transition-colors cursor-pointer"
          >
            <span>Lewati</span>
            <X className="h-3.5 w-3.5" />
          </button>

          {/* Center Welcome Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative w-full max-w-xl rounded-3xl border-2 border-[#2599FF] bg-white p-7 sm:p-10 text-center shadow-xl space-y-5"
          >
            {/* Animated Rub el Hizb + Mosque Emblem */}
            <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
              <motion.svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-24 w-24"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                <rect x="20" y="20" width="60" height="60" rx="6" fill="#FFDE59" fillOpacity="0.55" stroke="#D99B00" strokeWidth="2" />
                <rect
                  x="20"
                  y="20"
                  width="60"
                  height="60"
                  rx="6"
                  fill="#47FF75"
                  fillOpacity="0.4"
                  stroke="#087F2E"
                  strokeWidth="2"
                  transform="rotate(45 50 50)"
                />
              </motion.svg>
              <motion.svg
                viewBox="0 0 48 48"
                className="relative h-12 w-12 text-[#0A2616]"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                aria-hidden="true"
              >
                <path d="M12 24 C12 13, 36 13, 36 24 Z" fill="#47FF75" stroke="#087F2E" strokeWidth="2.2" />
                <line x1="24" y1="6" x2="24" y2="14" stroke="#087F2E" strokeWidth="2.2" />
                <circle cx="24" cy="6" r="2.2" fill="#FFDE59" stroke="#D99B00" strokeWidth="0.8" />
                <rect x="10" y="24" width="28" height="16" rx="2" fill="#FFFFFF" stroke="#087F2E" strokeWidth="2.2" />
                <path d="M20 40 V31 C20 28.5, 28 28.5, 28 31 V40" fill="#2599FF" stroke="#0D6ECD" strokeWidth="1.8" />
              </motion.svg>
            </div>

            {/* Arabic Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.55 }}
              className="space-y-1.5"
            >
              <p className="font-arabic text-3xl sm:text-4xl font-bold text-[#087F2E] leading-relaxed">
                بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
              </p>
              <p className="font-arabic text-xl sm:text-2xl text-[#2599FF]">
                السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ
              </p>
            </motion.div>

            {/* Title & Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="space-y-2"
            >
              <div className="inline-block rounded-lg bg-[#FFDE59] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#2B2100]">
                Selamat Datang, Hamba Allah
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A2616]">
                GEOMETRI ISLAMI
              </h2>
              <p className="text-sm text-[#294836]">
                Menjelajahi keindahan bangun datar dalam perspektif Islam dengan hati yang bersih dan penuh rasa syukur.
              </p>
            </motion.div>

            {/* Auto-advance progress bar + Start button */}
            <div className="space-y-3 pt-1">
              <div className="mx-auto h-2 w-48 overflow-hidden rounded-full bg-[#EAF5FF]">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 4.3, ease: 'linear' }}
                  className="h-full rounded-full bg-[#2599FF]"
                />
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer shadow-xs"
              >
                <span>Masuk & Mulai Belajar</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
