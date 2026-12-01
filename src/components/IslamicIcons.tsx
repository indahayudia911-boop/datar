import React from 'react';

interface IconProps {
  className?: string;
}

/** 1. Ikon Profil Hamba Allah (Peci/Kubah & Bulan Sabit) */
export const IslamicAvatarIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
    <circle cx="18" cy="18" r="16" fill="#E8FFEE" stroke="#087F2E" strokeWidth="1.8" />
    {/* Crescent */}
    <path d="M27 7.5 A4.5 4.5 0 1 0 30 12.5 A3.3 3.3 0 1 1 27 7.5 Z" fill="#FFDE59" stroke="#D99B00" strokeWidth="0.9" />
    {/* Shoulders / Gamis */}
    <path d="M8.5 29 C9.5 23.5, 26.5 23.5, 27.5 29" fill="#47FF75" stroke="#087F2E" strokeWidth="1.2" />
    {/* Head */}
    <circle cx="18" cy="17" r="5" fill="#FFF6C7" stroke="#087F2E" strokeWidth="1.4" />
    {/* Peci / Kufi Cap */}
    <path d="M13 15.5 C13 11.5, 23 11.5, 23 15.5 Z" fill="#2599FF" stroke="#0A2616" strokeWidth="1.1" />
    <line x1="14.5" y1="14.2" x2="21.5" y2="14.2" stroke="#FFDE59" strokeWidth="1.2" />
  </svg>
);

/** 2. Ikon Masjid Kubah & Bulan Sabit (Beranda / Sejarah) */
export const IslamicMosqueIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <line x1="14" y1="2.5" x2="14" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="14" cy="2.5" r="1.4" fill="#FFDE59" stroke="#D99B00" strokeWidth="0.6" />
    <path d="M7 13 C7 7, 21 7, 21 13 Z" fill="#FFDE59" fillOpacity="0.85" stroke="currentColor" strokeWidth="1.8" />
    <rect x="5" y="13" width="18" height="11" rx="2" fill="#FFFFFF" fillOpacity="0.6" stroke="currentColor" strokeWidth="1.8" />
    <path d="M11.5 24 V18.5 C11.5 16.8, 16.5 16.8, 16.5 18.5 V24" fill="none" stroke="currentColor" strokeWidth="1.7" />
  </svg>
);

/** 3. Ikon Rub el Hizb / Bintang Delapan Islami (Misi / Lencana / Hikmah) */
export const IslamicStarIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <rect x="6.5" y="6.5" width="15" height="15" rx="1.5" fill="#FFDE59" fillOpacity="0.7" stroke="currentColor" strokeWidth="1.7" />
    <rect
      x="6.5"
      y="6.5"
      width="15"
      height="15"
      rx="1.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      transform="rotate(45 14 14)"
    />
    <circle cx="14" cy="14" r="3" fill="currentColor" />
  </svg>
);

/** 4. Ikon Lentera / Fanus Islami (Petunjuk / Inspirasi) */
export const IslamicLanternIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <circle cx="14" cy="4" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M10 8 L18 8 L16 5.5 L12 5.5 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9 8.5 L19 8.5 L20.5 16 L17.5 22.5 L10.5 22.5 L7.5 16 Z" fill="#FFDE59" fillOpacity="0.85" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    <line x1="14" y1="8.5" x2="14" y2="22.5" stroke="currentColor" strokeWidth="1.4" />
    <line x1="9" y1="24.5" x2="19" y2="24.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/** 5. Ikon Mushaf / Kitab di Atas Rehal (Materi & Refleksi) */
export const IslamicBookIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    {/* Open Quran pages */}
    <path d="M4 8 C8 6.5, 11.5 7.5, 14 10 C16.5 7.5, 20 6.5, 24 8 V19 C20 17.5, 16.5 18.5, 14 20.5 C11.5 18.5, 8 17.5, 4 19 Z" fill="#47FF75" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    <line x1="14" y1="10" x2="14" y2="20.5" stroke="currentColor" strokeWidth="1.5" />
    {/* Rehal stand */}
    <path d="M8 24.5 L14 20.5 L20 24.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** 6. Ikon Gerbang Mihrab & Geometri (Eksplorasi / Tujuan) */
export const IslamicArchIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path d="M6 24 V13 C6 7.5, 14 4, 14 4 C14 4, 22 7.5, 22 13 V24 Z" fill="#2599FF" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <polygon points="14,10 17.5,14 14,18 10.5,14" fill="#FFDE59" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/** 7. Ikon Abakus / Hitungan Geometri Islami (Kalkulator) */
export const IslamicCalcIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <rect x="5" y="4.5" width="18" height="19" rx="3" fill="#2599FF" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.7" />
    <rect x="8.5" y="7.5" width="11" height="4" rx="1" fill="#FFDE59" stroke="currentColor" strokeWidth="1.3" />
    <polygon points="10.5,16.5 13,14 13,19" fill="currentColor" />
    <rect x="15.5" y="14.5" width="4" height="4" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="11" cy="20.5" r="1.1" fill="currentColor" />
    <circle cx="17.5" cy="20.5" r="1.1" fill="currentColor" />
  </svg>
);

/** 8. Ikon Bulan Sabit & Bintang (Motivasi / Nilai) */
export const IslamicCrescentIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      d="M16.5 5.5 A9 9 0 1 0 22.5 19.5 A7 7 0 1 1 16.5 5.5 Z"
      fill="#FFDE59"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <polygon
      points="20.5,6.5 21.6,9 24.3,9 22.1,10.6 22.9,13.2 20.5,11.6 18.1,13.2 18.9,10.6 16.7,9 19.4,9"
      fill="#FFDE59"
      stroke="currentColor"
      strokeWidth="1.1"
    />
  </svg>
);

/** 9. Ikon Gulungan Ilmu & Grafik (Rekap Nilai) */
export const IslamicScrollChartIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <rect x="5" y="4.5" width="18" height="19" rx="2.5" fill="#47FF75" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.7" />
    <line x1="9.5" y1="19" x2="9.5" y2="14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="14" y1="19" x2="14" y2="10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="18.5" y1="19" x2="18.5" y2="12" stroke="#D99B00" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

/** 10. Ikon Surat & Segel Bintang Islami (Kontak, Kritik & Saran) */
export const IslamicMailIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <rect x="3.5" y="6.5" width="21" height="15" rx="2.5" fill="#2599FF" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.7" />
    <path d="M4.5 7.5 L14 15.5 L23.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    <circle cx="21" cy="20" r="3.5" fill="#FFDE59" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

/** 11. Ikon Permainan & Bintang Geometri Islami (Game Edukatif) */
export const IslamicGameIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <rect x="3.5" y="7" width="21" height="14" rx="5" fill="#FFDE59" fillOpacity="0.6" stroke="currentColor" strokeWidth="1.7" />
    <path d="M9.5 11.5 V16.5 M7 14 H12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <polygon points="18,11 20.5,14 18,17 15.5,14" fill="#47FF75" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="21" cy="14" r="1.2" fill="#2599FF" />
  </svg>
);

/** 12. Ikon Kartu Hafalan Islami (Flash Card) */
export const IslamicFlashCardIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <rect x="4" y="7" width="15" height="17" rx="2.5" fill="#EAF5FF" stroke="currentColor" strokeWidth="1.6" />
    <rect x="9" y="4" width="15" height="17" rx="2.5" fill="#FFDE59" fillOpacity="0.8" stroke="currentColor" strokeWidth="1.7" />
    <polygon points="16.5,8.5 19.5,12.5 16.5,16.5 13.5,12.5" fill="#47FF75" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);
