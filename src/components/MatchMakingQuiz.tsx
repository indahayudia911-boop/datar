import React, { useMemo, useState } from 'react';
import { CheckCircle2, Link2, RotateCcw, Sparkles, Unlink, XCircle } from 'lucide-react';
import { PerseveranceBanner } from './PerseveranceBanner';
import { useLearning } from '../context/LearningContext';

interface MatchPair {
  id: string;
  leftTitle: string;
  leftTag: string;
  rightText: string;
  explanation: string;
}

const MATCH_PAIRS: MatchPair[] = [
  {
    id: 'p1',
    leftTitle: 'Sisi (Garis Lurus Tepi)',
    leftTag: 'Prasyarat Dasar 1 · Unsur Garis',
    rightText: 'Ruas garis lurus yang membatasi bagian tepi luar sebuah bangun',
    explanation:
      'Sebelum mengenal persegi dan persegi panjang, kita perlu memahami bahwa garis lurus pembatas tepi bangun disebut sisi.',
  },
  {
    id: 'p2',
    leftTitle: 'Sudut Tegak Lurus (Pojok L)',
    leftTag: 'Prasyarat Dasar 2 · Bentuk Pojok',
    rightText: 'Pertemuan dua garis pada pojok bangun yang tegak lurus seperti huruf L (90°)',
    explanation:
      'Mengenali pojok tegak lurus (seperti pojok buku atau ubin) adalah bekal paling dasar sebelum mempelajari sudut 90° pada bangun datar.',
  },
];

// Deterministic swapped order for right column
const RIGHT_ORDER = ['p2', 'p1'];

const PAIR_BADGE_STYLES = [
  'bg-[#2599FF] text-white border-[#0D6ECD]',
  'bg-[#47FF75] text-[#082912] border-[#12B83E]',
];

export const MatchMakingQuiz: React.FC = () => {
  const { state, completeActivity } = useLearning();
  const isAlreadyDone = state.completedActivities.includes('kuis_awal_p1_matching');

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  // Map: leftId -> rightId
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const rightItems = useMemo(() => {
    return RIGHT_ORDER.map((id) => MATCH_PAIRS.find((p) => p.id === id)!);
  }, []);

  const matchedCount = Object.keys(matches).length;

  const handleSelectLeft = (leftId: string) => {
    if (checked) return;
    setSelectedLeftId((prev) => (prev === leftId ? null : leftId));
  };

  const handleSelectRight = (rightId: string) => {
    if (checked) return;
    if (!selectedLeftId) {
      // If right item is already matched and no left is selected, unpair it
      const existingLeft = Object.entries(matches).find(([, r]) => r === rightId)?.[0];
      if (existingLeft) {
        const next = { ...matches };
        delete next[existingLeft];
        setMatches(next);
      }
      return;
    }

    // Remove previous binding to this rightId if any
    const next: Record<string, string> = {};
    for (const [lId, rId] of Object.entries(matches)) {
      if (rId !== rightId && lId !== selectedLeftId) {
        next[lId] = rId;
      }
    }
    next[selectedLeftId] = rightId;
    setMatches(next);
    setSelectedLeftId(null);
  };

  const handleUnpairLeft = (leftId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (checked) return;
    const next = { ...matches };
    delete next[leftId];
    setMatches(next);
  };

  const correctCount = useMemo(() => {
    return MATCH_PAIRS.filter((pair) => matches[pair.id] === pair.id).length;
  }, [matches]);

  const handleCheckAnswers = () => {
    setChecked(true);
    setSelectedLeftId(null);
    if (correctCount === MATCH_PAIRS.length) {
      completeActivity('kuis_awal_p1_matching', 'Menyelesaikan Kuis Match Making Awal Pertemuan 1', 10);
    }
  };

  const handleReset = () => {
    setMatches({});
    setSelectedLeftId(null);
    setChecked(false);
  };

  // Determine slot index for color pairing display
  const getPairIndex = (leftId: string): number => {
    return MATCH_PAIRS.findIndex((p) => p.id === leftId);
  };

  const findLeftForRight = (rightId: string): string | undefined => {
    return Object.entries(matches).find(([, r]) => r === rightId)?.[0];
  };

  return (
    <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFDE59] border border-[#D99B00] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2B2100]">
            <Sparkles className="h-3.5 w-3.5" />
            00. Kuis Pembuka · 2 Soal Prasyarat Dasar
          </span>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            Uji Bekal Dasar Sebelum Masuk Materi (Match Making)
          </h2>
          <p className="mt-1 text-sm text-[#294836]">
            Sebelum mempelajari persegi dan persegi panjang, yuk pastikan kamu sudah menguasai 2 konsep paling dasar
            berikut! Klik satu kartu di <strong>Kolom Kiri</strong>, lalu klik pasangannya di <strong>Kolom Kanan</strong>.
          </p>
        </div>

        <div className="shrink-0 rounded-2xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5 text-center">
          <div className="text-[11px] font-bold text-[#0D6ECD]">Terpasang</div>
          <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">
            {matchedCount}/{MATCH_PAIRS.length} Pasang
          </div>
        </div>
      </div>

      {isAlreadyDone && !checked && (
        <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#087F2E]">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>Kamu sudah menuntaskan Kuis Match Making awal ini (+10 XP). Kamu tetap bisa mengulanginya untuk berlatih!</span>
        </div>
      )}

      {/* Instruction hint */}
      {!checked && (
        <div className="rounded-2xl border border-[#FFDE59] bg-[#FFF6C7]/60 px-4 py-2.5 text-xs sm:text-sm text-[#4A3400] font-medium">
          {selectedLeftId ? (
            <span>
              Sedang memilih: <strong className="text-[#0A2616]">{MATCH_PAIRS.find((p) => p.id === selectedLeftId)?.leftTitle}</strong> — sekarang klik jawaban yang cocok di Kolom Kanan!
            </span>
          ) : (
            <span>Langkah 1: Pilih salah satu kartu konsep di sebelah kiri, lalu pilih ciri/pengertiannya di sebelah kanan.</span>
          )}
        </div>
      )}

      {/* Two-Column Matching Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Column */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#087F2E] px-1">
            Kolom Kiri · Konsep & Istilah
          </div>
          {MATCH_PAIRS.map((item, idx) => {
            const isSelected = selectedLeftId === item.id;
            const pairedRightId = matches[item.id];
            const isPaired = Boolean(pairedRightId);
            const isCorrect = checked && pairedRightId === item.id;
            const isWrong = checked && pairedRightId !== item.id;
            const badgeClass = PAIR_BADGE_STYLES[idx % PAIR_BADGE_STYLES.length];

            return (
              <div
                key={item.id}
                onClick={() => handleSelectLeft(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectLeft(item.id);
                  }
                }}
                className={`rounded-2xl border-2 p-4 transition-all ${
                  checked ? 'cursor-default' : 'cursor-pointer'
                } ${
                  isCorrect
                    ? 'border-[#12B83E] bg-[#E8FFEE]'
                    : isWrong
                    ? 'border-red-400 bg-red-50'
                    : isSelected
                    ? 'border-[#2599FF] bg-[#EAF5FF] ring-2 ring-[#2599FF]/30'
                    : isPaired
                    ? 'border-[#47FF75] bg-white'
                    : 'border-[#E8FFEE] bg-white hover:border-[#2599FF]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#0D6ECD]">
                      {item.leftTag}
                    </span>
                    <div className="font-display text-base font-bold text-[#0A2616]">{item.leftTitle}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {isPaired && (
                      <span className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold ${badgeClass}`}>
                        <Link2 className="h-3.5 w-3.5" />
                        <span>Pasangan #{idx + 1}</span>
                      </span>
                    )}
                    {isPaired && !checked && (
                      <button
                        type="button"
                        onClick={(e) => handleUnpairLeft(item.id, e)}
                        title="Lepas pasangan"
                        className="rounded-lg border border-[#D99B00] bg-[#FFF6C7] p-1.5 text-[#4A3400] hover:bg-[#FFDE59] cursor-pointer"
                      >
                        <Unlink className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {checked && (isCorrect ? <CheckCircle2 className="h-5 w-5 text-[#087F2E]" /> : <XCircle className="h-5 w-5 text-red-600" />)}
                  </div>
                </div>
                {checked && (
                  <p className="mt-2 text-xs leading-relaxed text-[#1F3B2B] border-t border-[#E8FFEE] pt-2">
                    <strong>Penjelasan:</strong> {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD] px-1">
            Kolom Kanan · Sifat, Arti, atau Nilai
          </div>
          {rightItems.map((item) => {
            const pairedLeftId = findLeftForRight(item.id);
            const leftIdx = pairedLeftId ? getPairIndex(pairedLeftId) : -1;
            const pairedLeftItem = pairedLeftId ? MATCH_PAIRS.find((p) => p.id === pairedLeftId) : null;
            const isCorrect = checked && pairedLeftId === item.id;
            const isWrong = checked && Boolean(pairedLeftId) && pairedLeftId !== item.id;
            const badgeClass = leftIdx >= 0 ? PAIR_BADGE_STYLES[leftIdx % PAIR_BADGE_STYLES.length] : '';

            return (
              <button
                key={item.id}
                type="button"
                disabled={checked}
                onClick={() => handleSelectRight(item.id)}
                className={`w-full text-left rounded-2xl border-2 p-4 transition-all ${
                  checked ? 'cursor-default' : 'cursor-pointer'
                } ${
                  isCorrect
                    ? 'border-[#12B83E] bg-[#E8FFEE]'
                    : isWrong
                    ? 'border-red-400 bg-red-50'
                    : selectedLeftId
                    ? 'border-[#2599FF] bg-[#EAF5FF]/50 hover:bg-[#EAF5FF]'
                    : pairedLeftId
                    ? 'border-[#47FF75] bg-white'
                    : 'border-[#EAF5FF] bg-white hover:border-[#2599FF]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-[#0A2616] leading-relaxed">{item.rightText}</p>
                  {pairedLeftItem && (
                    <span className={`shrink-0 inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold ${badgeClass}`}>
                      <span>#{leftIdx + 1} · {pairedLeftItem.leftTitle}</span>
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action / Result Bar */}
      {!checked ? (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            disabled={matchedCount === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5 text-sm font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white disabled:opacity-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Ulangi Pasangan</span>
          </button>

          <button
            type="button"
            disabled={matchedCount < MATCH_PAIRS.length}
            onClick={handleCheckAnswers}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-colors ${
              matchedCount === MATCH_PAIRS.length
                ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912] hover:bg-[#2CEB5D] cursor-pointer'
                : 'bg-[#FFF6C7] border border-[#FFDE59] text-[#6E4E00] cursor-not-allowed'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {matchedCount === MATCH_PAIRS.length
                ? 'Periksa Jawaban Match Making'
                : `Pasangkan Semua (${matchedCount}/${MATCH_PAIRS.length})`}
            </span>
          </button>
        </div>
      ) : (
        <div className="space-y-4 pt-2">
          <div
            className={`rounded-2xl border-2 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              correctCount === MATCH_PAIRS.length
                ? 'border-[#12B83E] bg-[#E8FFEE]'
                : 'border-[#D99B00] bg-[#FFF6C7]'
            }`}
          >
            <div>
              <div className="font-display text-lg font-bold text-[#0A2616]">
                {correctCount === MATCH_PAIRS.length
                  ? 'Masya Allah, Mantap! Kedua Bekal Dasar Sudah Dikuasai!'
                  : `Skor Prasyarat: ${correctCount}/${MATCH_PAIRS.length} Pasangan Benar`}
              </div>
              <p className="text-sm text-[#1F3B2B] mt-0.5">
                {correctCount === MATCH_PAIRS.length
                  ? 'Kamu sudah siap mempelajari Persegi dan Persegi Panjang (+10 XP). Yuk lanjutkan ke materi di bawah!'
                  : 'Pasangannya masih tertukar. Yuk coba pasangkan lagi sebelum melanjutkan materi di bawah ini!'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#FFDE59] border border-[#D99B00] px-4 py-2.5 text-sm font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Coba Match Making Lagi</span>
            </button>
          </div>

          {correctCount < MATCH_PAIRS.length && <PerseveranceBanner seedIndex={correctCount + 1} />}
        </div>
      )}
    </section>
  );
};
