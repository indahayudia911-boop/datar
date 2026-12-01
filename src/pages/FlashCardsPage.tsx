import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { FlashCardShapeDiagram } from '../components/FlashCardShapeDiagram';
import { IslamicFlashCardIcon } from '../components/IslamicIcons';
import { useLearning } from '../context/LearningContext';
import { FLASH_CARDS_20 } from '../data/flashcards';
import { downloadFlashCardPng } from '../utils/flashcardDownload';

export const FlashCardsPage: React.FC = () => {
  const { state, completeActivity } = useLearning();
  const [filter, setFilter] = useState<'all' | 'p1' | 'p2' | 'p3'>('all');
  const [orderIds, setOrderIds] = useState<string[]>(() => FLASH_CARDS_20.map((c) => c.id));
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFormulaOnFront, setShowFormulaOnFront] = useState(true);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const visibleCards = useMemo(() => {
    const ordered = orderIds
      .map((id) => FLASH_CARDS_20.find((c) => c.id === id)!)
      .filter(Boolean);
    if (filter === 'all') return ordered;
    return ordered.filter((c) => c.category === filter);
  }, [filter, orderIds]);

  const currentCard = visibleCards[Math.min(cardIndex, visibleCards.length - 1)] || visibleCards[0];
  const isCurrentMastered = currentCard ? masteredIds.includes(currentCard.id) : false;
  const isRewardUnlocked = state.completedActivities.includes('flashcard_mastery');

  const handleFilterChange = (nextFilter: 'all' | 'p1' | 'p2' | 'p3') => {
    setFilter(nextFilter);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handleShuffle = () => {
    const shuffled = [...orderIds];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setOrderIds(shuffled);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handleToggleMastered = () => {
    if (!currentCard) return;
    setMasteredIds((prev) => {
      const next = prev.includes(currentCard.id)
        ? prev.filter((id) => id !== currentCard.id)
        : [...prev, currentCard.id];
      if (next.length >= 5) {
        completeActivity('flashcard_mastery', 'Menguasai Minimal 5 Flash Card Geometri Islami', 15);
      }
      return next;
    });
  };

  const handleDownloadCard = () => {
    if (!currentCard) return;
    downloadFlashCardPng(currentCard);
    setDownloadToast(`Gambar Flash Card #${currentCard.number} (${currentCard.term}) berhasil diunduh!`);
    window.setTimeout(() => setDownloadToast(null), 3500);
  };

  const goPrev = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + visibleCards.length) % visibleCards.length);
  };

  const goNext = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % visibleCards.length);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFDE59] border border-[#D99B00] text-[#2B2100]">
              <IslamicFlashCardIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
                20 Kartu Hafalan Rumus & Konsep · Pertemuan 1, 2 & 3
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
                Flash Card Rumus & Geometri Islami
              </h1>
              <p className="mt-1 text-sm sm:text-base text-[#294836]">
                Pelajari <strong>20 kartu</strong> lengkap dengan gambar bangun, rumus utama, sifat, dan contoh Islami.
                Kamu juga bisa mengunduh gambar setiap kartu sebagai file <strong>PNG</strong> untuk belajar offline!
              </p>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5 text-center">
            <div className="text-[11px] font-bold text-[#0D6ECD]">Kartu Dikuasai</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">
              {masteredIds.length}/{FLASH_CARDS_20.length} Hafal
            </div>
          </div>
        </div>

        {/* Filter, Formula Toggle & Shuffle Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'Semua Kartu (20)' },
                { id: 'p1', label: 'P1 · Persegi & P. Panjang (10)' },
                { id: 'p2', label: 'P2 · Segitiga & Sudut (7)' },
                { id: 'p3', label: 'P3 · Segi Banyak (3)' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`rounded-xl border-2 px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#12B83E] bg-[#47FF75] text-[#082912]'
                      : 'border-[#EAF5FF] bg-white text-[#1F3B2B] hover:border-[#2599FF]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFormulaOnFront((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white transition-colors cursor-pointer"
            >
              {showFormulaOnFront ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{showFormulaOnFront ? 'Sembunyikan Rumus Depan' : 'Tampilkan Rumus Depan'}</span>
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D99B00] bg-[#FFDE59] px-4 py-2 text-xs sm:text-sm font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
            >
              <Shuffle className="h-4 w-4" />
              <span>Acak Urutan</span>
            </button>
          </div>
        </div>

        {isRewardUnlocked && (
          <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-bold text-[#087F2E]">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>Alhamdulillah! Bonus +15 XP latihan Flash Card sudah tercatat di profilmu.</span>
          </div>
        )}

        {downloadToast && (
          <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0D6ECD]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{downloadToast}</span>
          </div>
        )}
      </section>

      {/* Active Interactive Flip Card */}
      {currentCard && (
        <section className="mx-auto max-w-3xl space-y-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#294836] px-1">
            <span>
              Kartu <span className="font-mono tabular-nums">{cardIndex + 1}</span> dari{' '}
              <span className="font-mono tabular-nums">{visibleCards.length}</span> (No. #{currentCard.number})
            </span>
            <span className="text-[#0D6ECD]">
              {isFlipped ? 'Sisi Belakang · Penjelasan & Contoh Islami' : 'Sisi Depan · Klik Kartu untuk Membalik'}
            </span>
          </div>

          <motion.div
            key={`${currentCard.id}-${isFlipped ? 'back' : 'front'}`}
            initial={{ opacity: 0.75, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsFlipped((f) => !f);
              }
            }}
            className={`min-h-[340px] rounded-3xl border-2 p-7 sm:p-10 flex flex-col justify-between gap-6 shadow-sm cursor-pointer transition-colors ${
              isFlipped
                ? 'border-[#12B83E] bg-gradient-to-br from-[#E8FFEE] via-white to-[#FFF6C7]/70'
                : 'border-[#2599FF] bg-white hover:border-[#0D6ECD]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-lg bg-[#EAF5FF] border border-[#2599FF] px-3 py-1 text-xs font-bold text-[#0D6ECD]">
                #{currentCard.number} · {currentCard.categoryLabel}
              </span>
              {isCurrentMastered && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#47FF75] border border-[#12B83E] px-2.5 py-1 text-xs font-bold text-[#082912]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Sudah Paham
                </span>
              )}
            </div>

            {!isFlipped ? (
              <div className="text-center space-y-4 py-1">
                <FlashCardShapeDiagram shapeType={currentCard.shapeType} />
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A2616]">
                  {currentCard.term}
                </h2>
                <p className="mx-auto max-w-lg text-sm sm:text-base font-medium text-[#294836]">
                  {currentCard.questionPrompt}
                </p>
                {showFormulaOnFront && (
                  <div className="mx-auto max-w-xl rounded-2xl border-2 border-[#2599FF] bg-[#EAF5FF] px-4 py-3 font-mono text-sm sm:text-base font-bold text-[#0D6ECD]">
                    Rumus: {currentCard.formula}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
                  {currentCard.term}
                </h2>
                <div className="rounded-2xl border-2 border-[#2599FF] bg-[#EAF5FF] px-4 py-3 font-mono text-sm sm:text-base font-bold text-[#0D6ECD] text-center">
                  Rumus: {currentCard.formula}
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#1F3B2B]">
                  <strong className="text-[#0A2616]">Penjelasan Singkat:</strong> {currentCard.summary}
                </p>
                <div className="rounded-2xl border border-[#D99B00] bg-[#FFF6C7]/75 p-3.5 text-xs sm:text-sm text-[#4A3400]">
                  <strong>Contoh Islami:</strong> {currentCard.islamicExample}
                </div>
              </div>
            )}

            <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#0D6ECD] pt-1">
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{isFlipped ? 'Klik kartu untuk kembali ke sisi depan' : 'Klik kartu untuk melihat penjelasan lengkap'}</span>
            </div>
          </motion.div>

          {/* Navigation, Download PNG & Mastery Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5 text-sm font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#2599FF] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
              >
                <span>Berikutnya</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadCard}
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#2599FF] bg-white px-4 py-2.5 text-sm font-bold text-[#0D6ECD] hover:bg-[#EAF5FF] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Download Gambar (PNG)</span>
              </button>
              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D99B00] bg-[#FFDE59] px-4 py-2.5 text-sm font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Balik Kartu</span>
              </button>
              <button
                type="button"
                onClick={handleToggleMastered}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                  isCurrentMastered
                    ? 'border-[#12B83E] bg-[#E8FFEE] text-[#087F2E]'
                    : 'border-[#12B83E] bg-[#47FF75] text-[#082912] hover:bg-[#2CEB5D]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{isCurrentMastered ? 'Sudah Paham ✓' : 'Tandai Paham'}</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Quick Deck Index (20 Cards) */}
      <section className="rounded-3xl border-2 border-[#EAF5FF] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-[#0A2616]">
            Daftar Cepat 20 Flash Card (Klik untuk Pilih atau Unduh)
          </h3>
          <span className="text-xs font-semibold text-[#426352]">
            Menampilkan {visibleCards.length} kartu
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {visibleCards.map((c, idx) => {
            const active = idx === cardIndex;
            const mastered = masteredIds.includes(c.id);
            return (
              <div
                key={c.id}
                className={`rounded-xl border-2 p-3 transition-all flex flex-col justify-between gap-2 ${
                  active
                    ? 'border-[#2599FF] bg-[#EAF5FF]'
                    : mastered
                    ? 'border-[#47FF75] bg-[#E8FFEE]'
                    : 'border-[#EAF5FF] bg-white hover:border-[#2599FF]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex(idx);
                    setIsFlipped(false);
                  }}
                  className="text-left cursor-pointer w-full"
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] font-bold text-[#0D6ECD]">
                    <span className="font-mono">#{c.number}</span>
                    {mastered && <CheckCircle2 className="h-3.5 w-3.5 text-[#087F2E] shrink-0" />}
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-[#0A2616] line-clamp-1">{c.term}</div>
                  <div className="mt-1 font-mono text-[10px] font-semibold text-[#294836] truncate">
                    {c.formula}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => downloadFlashCardPng(c)}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#2599FF]/50 bg-white px-2 py-1 text-[11px] font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white transition-colors cursor-pointer"
                >
                  <Download className="h-3 w-3" />
                  <span>Unduh PNG</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
