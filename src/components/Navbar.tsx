import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Lock, Menu, X } from 'lucide-react';
import {
  IslamicArchIcon,
  IslamicAvatarIcon,
  IslamicBookIcon,
  IslamicCalcIcon,
  IslamicCrescentIcon,
  IslamicFlashCardIcon,
  IslamicGameIcon,
  IslamicLanternIcon,
  IslamicMailIcon,
  IslamicMosqueIcon,
  IslamicScrollChartIcon,
  IslamicStarIcon,
} from './IslamicIcons';
import { useLearning } from '../context/LearningContext';
import { PageId } from '../types/learning';

interface NavItem {
  id: PageId;
  label: string;
  shortLabel?: string;
  compactLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Beranda', icon: IslamicMosqueIcon },
  { id: 'meeting1', label: 'Pertemuan 1', compactLabel: 'Pert. 1', icon: IslamicBookIcon },
  { id: 'meeting2', label: 'Pertemuan 2', compactLabel: 'Pert. 2', icon: IslamicBookIcon },
  { id: 'meeting3', label: 'Pertemuan 3', compactLabel: 'Pert. 3', icon: IslamicBookIcon },
  { id: 'explore', label: 'Eksplorasi Bangun Datar', shortLabel: 'Eksplorasi', icon: IslamicArchIcon },
  { id: 'calculator', label: 'Kalkulator Geometri', shortLabel: 'Kalkulator', icon: IslamicCalcIcon },
  { id: 'missions', label: 'Misi Geometri', shortLabel: 'Misi', icon: IslamicStarIcon },
  { id: 'games', label: 'Game Geometri', shortLabel: 'Game', icon: IslamicGameIcon },
];

const SECONDARY_NAV_ITEMS: NavItem[] = [
  { id: 'guide', label: 'Petunjuk', icon: IslamicLanternIcon },
  { id: 'objectives', label: 'Tujuan Pembelajaran', icon: IslamicArchIcon },
  { id: 'wisdom', label: 'Kartu Hikmah', icon: IslamicCrescentIcon },
  { id: 'flashcards', label: 'Flash Card Geometri', icon: IslamicFlashCardIcon },
  { id: 'history', label: 'Sejarah Geometri Islam', icon: IslamicMosqueIcon },
  { id: 'scores', label: 'Rekap Nilai', icon: IslamicScrollChartIcon },
  { id: 'reflection', label: 'Refleksi', icon: IslamicBookIcon },
  { id: 'contact', label: 'Kontak & Saran', icon: IslamicMailIcon },
];

const ALL_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Beranda', icon: IslamicMosqueIcon },
  { id: 'guide', label: 'Petunjuk', icon: IslamicLanternIcon },
  { id: 'objectives', label: 'Tujuan Pembelajaran', icon: IslamicArchIcon },
  { id: 'meeting1', label: 'Pertemuan 1', icon: IslamicBookIcon },
  { id: 'meeting2', label: 'Pertemuan 2', icon: IslamicBookIcon },
  { id: 'meeting3', label: 'Pertemuan 3', icon: IslamicBookIcon },
  { id: 'explore', label: 'Eksplorasi Bangun Datar', icon: IslamicArchIcon },
  { id: 'calculator', label: 'Kalkulator Geometri', icon: IslamicCalcIcon },
  { id: 'missions', label: 'Misi Geometri', icon: IslamicStarIcon },
  { id: 'games', label: 'Game Geometri Islami', icon: IslamicGameIcon },
  { id: 'wisdom', label: 'Kartu Hikmah', icon: IslamicCrescentIcon },
  { id: 'flashcards', label: 'Flash Card Geometri', icon: IslamicFlashCardIcon },
  { id: 'history', label: 'Sejarah Geometri Islam', icon: IslamicMosqueIcon },
  { id: 'scores', label: 'Rekap Nilai', icon: IslamicScrollChartIcon },
  { id: 'reflection', label: 'Refleksi', icon: IslamicBookIcon },
  { id: 'contact', label: 'Kontak & Saran', icon: IslamicMailIcon },
];

export const Navbar: React.FC = () => {
  const { state, currentPage, setCurrentPage, currentLevel, isMeeting2Unlocked, isMeeting3Unlocked } = useLearning();
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isSecondaryActive = SECONDARY_NAV_ITEMS.some((item) => item.id === currentPage);

  const navigate = (id: PageId) => {
    setCurrentPage(id);
    setMoreOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#2599FF]/25 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2599FF] rounded-xl"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2599FF] text-white shadow-xs">
            <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
              <polygon
                points="16,3 20,11 29,11 23,16 29,21 20,21 16,29 12,21 3,21 9,16 3,11 12,11"
                fill="#FFDE59"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
              <circle cx="16" cy="16" r="4" fill="#47FF75" />
            </svg>
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0A2616]">
            GEOMETRI ISLAMI
          </span>
        </button>

        {/* Desktop Primary Links + More Menu */}
        <nav aria-label="Menu Utama" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            const isLocked =
              (item.id === 'meeting2' && !isMeeting2Unlocked) ||
              (item.id === 'meeting3' && !isMeeting3Unlocked);
            const lockHint =
              item.id === 'meeting2' && !isMeeting2Unlocked
                ? 'Selesaikan Pertemuan 1 untuk membuka'
                : item.id === 'meeting3' && !isMeeting3Unlocked
                ? 'Selesaikan Pertemuan 1 & 2 untuk membuka'
                : undefined;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                title={lockHint}
                className={`inline-flex items-center gap-1 rounded-xl px-2 xl:px-2.5 py-2 text-xs xl:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#47FF75] text-[#082912] shadow-xs'
                    : 'text-[#1F3B2B] hover:bg-[#FFDE59]/55 hover:text-[#0A2616]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="hidden xl:inline">{item.shortLabel || item.label}</span>
                <span className="xl:hidden">{item.compactLabel || item.shortLabel || item.label}</span>
                {isLocked && (
                  <Lock className="h-3.5 w-3.5 text-[#7A5700] shrink-0" aria-label="Terkunci" />
                )}
              </button>
            );
          })}

          {/* Dropdown Menu Lainnya */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs xl:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSecondaryActive || moreOpen
                  ? 'bg-[#2599FF] text-white shadow-xs'
                  : 'text-[#1F3B2B] hover:bg-[#EAF5FF] hover:text-[#0D6ECD]'
              }`}
            >
              <span className="hidden xl:inline">Menu Lainnya</span>
              <span className="xl:hidden">Lainnya</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border-2 border-[#2599FF]/35 bg-white p-2 shadow-lg">
                {SECONDARY_NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors cursor-pointer text-left ${
                        active
                          ? 'bg-[#47FF75] text-[#082912]'
                          : 'text-[#1F3B2B] hover:bg-[#FFDE59]/45 hover:text-[#0A2616]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Student Profile Chip + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate('scores')}
            title="Lihat Profil Perjalanan Belajar & Rekap Nilai"
            className="flex items-center gap-2 rounded-xl border-2 border-[#2599FF]/40 bg-white px-2.5 py-1.5 text-left hover:bg-[#EAF5FF] transition-colors cursor-pointer"
          >
            <IslamicAvatarIcon className="h-8 w-8 shrink-0" />
            <div className="hidden sm:block leading-tight">
              <div className="max-w-[115px] truncate text-xs font-bold text-[#0A2616]">
                {state.studentName || 'Hamba Allah'}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D6ECD] tabular-nums">
                <span>Lv.{currentLevel.level}</span>
                <span aria-hidden="true">·</span>
                <span>{state.xp} XP</span>
              </div>
            </div>
            <span className="sm:hidden text-xs font-bold text-[#0D6ECD] tabular-nums">{state.xp} XP</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border-2 border-[#2599FF]/40 bg-white text-[#2599FF] hover:bg-[#EAF5FF] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#2599FF]/25 bg-white px-4 py-4 max-h-[80vh] overflow-y-auto shadow-lg">
          <div className="mb-3 flex items-center justify-between rounded-2xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-3">
            <div className="flex items-center gap-3">
              <IslamicAvatarIcon className="h-9 w-9 shrink-0" />
              <div>
                <div className="text-sm font-bold text-[#0A2616]">
                  {state.studentName || 'Hamba Allah'}
                </div>
                <div className="text-xs font-bold text-[#087F2E]">
                  Level {currentLevel.level}: {currentLevel.name} · {state.xp} XP
                </div>
              </div>
            </div>
            <IslamicStarIcon className="h-6 w-6 text-[#087F2E]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {ALL_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-sm font-bold transition-colors text-left cursor-pointer ${
                    active
                      ? 'bg-[#47FF75] text-[#082912]'
                      : 'bg-white border border-[#EAF5FF] text-[#0A2616] hover:bg-[#FFDE59]/45'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {((item.id === 'meeting2' && !isMeeting2Unlocked) ||
                    (item.id === 'meeting3' && !isMeeting3Unlocked)) && (
                    <Lock className="h-3.5 w-3.5 text-[#7A5700] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
