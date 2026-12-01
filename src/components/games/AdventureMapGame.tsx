import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Lock, MapPin, RotateCcw, Sparkles } from 'lucide-react';
import { PerseveranceBanner } from '../PerseveranceBanner';
import { useLearning } from '../../context/LearningContext';
import { playGameTone } from '../../utils/gameAudio';

interface LocationChallenge {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface MapLocation {
  id: 'masjid' | 'taman' | 'istana' | 'kota';
  activityId: string;
  name: string;
  shapeFocus: string;
  subtitle: string;
  x: number;
  y: number;
  accentBg: string;
  accentBorder: string;
  story: string;
  challenges: LocationChallenge[];
}

const MAP_LOCATIONS: MapLocation[] = [
  {
    id: 'masjid',
    activityId: 'game_map_masjid',
    name: 'Masjid Persegi',
    shapeFocus: 'Persegi',
    subtitle: 'Gerbang Pertama · 4 Sisi Sama Panjang',
    x: 115,
    y: 225,
    accentBg: 'bg-[#E8FFEE]',
    accentBorder: 'border-[#12B83E]',
    story:
      'Kamu tiba di Masjid Persegi! Lantai serambinya dilapisi ubin keramik berbentuk persegi agar saf salat jamaah tersusun lurus dan rapat.',
    challenges: [
      {
        question:
          'Sebuah ubin keramik di Masjid Persegi memiliki panjang sisi 30 cm. Berapakah keliling satu ubin tersebut?',
        options: ['60 cm', '90 cm', '120 cm', '900 cm'],
        correctIndex: 2,
        explanation: 'Keliling persegi dihitung dengan K = 4 × sisi = 4 × 30 cm = 120 cm.',
      },
      {
        question:
          'Dua diagonal pada bingkai jendela persegi di masjid berpotongan di tengah. Bagaimana besar sudut perpotongannya?',
        options: ['45° (lancip)', '60° (sama sisi)', '90° (tegak lurus)', '180° (lurus)'],
        correctIndex: 2,
        explanation: 'Salah satu sifat istimewa persegi adalah kedua diagonalnya berpotongan tegak lurus membentuk sudut 90°.',
      },
    ],
  },
  {
    id: 'taman',
    activityId: 'game_map_taman',
    name: 'Taman Persegi Panjang',
    shapeFocus: 'Persegi Panjang',
    subtitle: 'Pos Kedua · Dua Pasang Sisi Sejajar',
    x: 315,
    y: 110,
    accentBg: 'bg-[#EAF5FF]',
    accentBorder: 'border-[#2599FF]',
    story:
      'Selamat datang di Taman Persegi Panjang! Di sini terdapat kolam wudu dan hamparan rumput hijau yang dibatasi jalan setapak simetris.',
    challenges: [
      {
        question:
          'Kolam ikan di Taman Persegi Panjang berukuran panjang 8 meter dan lebar 5 meter. Berapakah luas kolam tersebut?',
        options: ['13 m²', '26 m²', '40 m²', '64 m²'],
        correctIndex: 2,
        explanation: 'Luas persegi panjang = panjang × lebar = 8 m × 5 m = 40 m².',
      },
      {
        question:
          'Penjaga taman ingin memasang lampu di sekeliling papan pengumuman berukuran panjang 120 cm dan lebar 80 cm. Berapa panjang tepi sekelilingnya?',
        options: ['200 cm', '320 cm', '400 cm', '960 cm'],
        correctIndex: 2,
        explanation: 'Keliling persegi panjang = 2 × (p + l) = 2 × (120 + 80) = 2 × 200 = 400 cm.',
      },
    ],
  },
  {
    id: 'istana',
    activityId: 'game_map_istana',
    name: 'Istana Segitiga',
    shapeFocus: 'Segitiga & Sudut 180°',
    subtitle: 'Pos Ketiga · Keseimbangan 3 Sisi',
    x: 525,
    y: 225,
    accentBg: 'bg-[#FFF6C7]',
    accentBorder: 'border-[#D99B00]',
    story:
      'Menara Istana Segitiga menjulang megah! Setiap atap pelana dan penyangga lengkungnya memanfaatkan kekuatan bentuk segitiga.',
    challenges: [
      {
        question:
          'Hiasan atap Istana Segitiga memiliki dua sudut masing-masing 50° dan 60°. Berapakah besar sudut ketiganya?',
        options: ['50°', '60°', '70°', '80°'],
        correctIndex: 2,
        explanation: 'Jumlah sudut segitiga selalu 180°. Jadi sudut ketiga = 180° - (50° + 60°) = 180° - 110° = 70°.',
      },
      {
        question:
          'Jika panjang ketiga sisi sebuah segitiga hias pada gerbang istana masing-masing 9 cm, 9 cm, dan 9 cm, disebut apakah segitiga tersebut?',
        options: ['Segitiga sembarang', 'Segitiga sama kaki', 'Segitiga sama sisi', 'Segitiga tumpul'],
        correctIndex: 2,
        explanation: 'Karena ketiga sisinya sama panjang (9 cm), segitiga ini disebut segitiga sama sisi (dan ketiga sudutnya 60°).',
      },
    ],
  },
  {
    id: 'kota',
    activityId: 'game_map_kota',
    name: 'Kota Segi Banyak',
    shapeFocus: 'Segi Banyak (Poligon)',
    subtitle: 'Tujuan Akhir · Ornamen Bintang & Poligon',
    x: 715,
    y: 115,
    accentBg: 'bg-[#E8FFEE]',
    accentBorder: 'border-[#12B83E]',
    story:
      'Kamu mencapai Kota Segi Banyak! Seluruh alun-alun kota dihiasi mozaik segi enam seperti sarang lebah (QS. An-Nahl: 68) dan bintang segi delapan Rub el Hizb.',
    challenges: [
      {
        question:
          'Sebuah keramik segi enam beraturan (heksagon) di alun-alun kota memiliki panjang setiap sisi 7 cm. Berapakah keliling keramik itu?',
        options: ['35 cm', '42 cm', '49 cm', '56 cm'],
        correctIndex: 1,
        explanation: 'Segi enam beraturan punya 6 sisi sama panjang: K = 6 × 7 cm = 42 cm.',
      },
      {
        question:
          'Manakah di antara bentuk berikut yang BUKAN termasuk bangun segi banyak (poligon)?',
        options: ['Segi lima beraturan', 'Segi delapan bintang', 'Lingkaran penuh', 'Persegi panjang'],
        correctIndex: 2,
        explanation: 'Segi banyak seluruh sisinya berupa garis lurus tertutup. Lingkaran memiliki sisi lengkung sehingga bukan segi banyak.',
      },
    ],
  },
];

interface AdventureMapGameProps {
  muted: boolean;
}

export const AdventureMapGame: React.FC<AdventureMapGameProps> = ({ muted }) => {
  const { state, completeActivity } = useLearning();
  const [selectedLocId, setSelectedLocId] = useState<MapLocation['id']>('masjid');
  const [stepIdx, setStepIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const completedMapIds = new Set(state.completedActivities);

  const isLocationUnlocked = (index: number): boolean => {
    if (index === 0) return true;
    return completedMapIds.has(MAP_LOCATIONS[index - 1].activityId);
  };

  const clearedCount = MAP_LOCATIONS.filter((l) => completedMapIds.has(l.activityId)).length;
  const activeLocIndex = MAP_LOCATIONS.findIndex((l) => l.id === selectedLocId);
  const activeLoc = MAP_LOCATIONS[activeLocIndex];
  const isActiveCleared = completedMapIds.has(activeLoc.activityId);
  const currentChallenge = activeLoc.challenges[stepIdx];

  const handleSelectLocation = (loc: MapLocation, index: number) => {
    if (!isLocationUnlocked(index)) {
      playGameTone('error', muted);
      setLockedNotice(
        `Lokasi "${loc.name}" masih terkunci! Selesaikan tantangan di "${MAP_LOCATIONS[index - 1].name}" terlebih dahulu untuk membuka jalur ini.`
      );
      return;
    }
    setLockedNotice(null);
    setSelectedLocId(loc.id);
    setStepIdx(0);
    setPickedOption(null);
    setFeedback('idle');
  };

  const handleSubmitStep = (optionIndex: number) => {
    if (feedback === 'correct') return;
    setPickedOption(optionIndex);
    if (optionIndex === currentChallenge.correctIndex) {
      setFeedback('correct');
      const isLastStep = stepIdx === activeLoc.challenges.length - 1;
      if (isLastStep) {
        playGameTone('unlock', muted);
        completeActivity(activeLoc.activityId, `Menaklukkan ${activeLoc.name} (Peta Petualangan)`, 10);
      } else {
        playGameTone('snap', muted);
      }
    } else {
      setFeedback('wrong');
      playGameTone('error', muted);
    }
  };

  const handleNextStepOrLocation = () => {
    if (stepIdx < activeLoc.challenges.length - 1) {
      setStepIdx((s) => s + 1);
      setPickedOption(null);
      setFeedback('idle');
    } else if (activeLocIndex < MAP_LOCATIONS.length - 1) {
      const nextLoc = MAP_LOCATIONS[activeLocIndex + 1];
      setSelectedLocId(nextLoc.id);
      setStepIdx(0);
      setPickedOption(null);
      setFeedback('idle');
      setLockedNotice(null);
    }
  };

  const handleReplayLocation = () => {
    setStepIdx(0);
    setPickedOption(null);
    setFeedback('idle');
  };

  return (
    <div className="space-y-6">
      {/* Header & Progress */}
      <div className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8FFEE] border border-[#47FF75] text-[#087F2E]">
            <Compass className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Peta Petualangan Geometri Islami
            </h2>
            <p className="text-sm text-[#294836]">
              Jelajahi 4 negeri geometri mulai dari Masjid Persegi hingga Kota Segi Banyak. Selesaikan misi di setiap
              tempat untuk membuka lokasi berikutnya!
            </p>
          </div>
        </div>
        <div className="shrink-0 rounded-2xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5 text-center">
          <div className="text-[11px] font-bold text-[#0D6ECD]">Lokasi Terbuka</div>
          <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">
            {clearedCount}/{MAP_LOCATIONS.length} Selesai
          </div>
        </div>
      </div>

      {/* Interactive SVG World Map */}
      <div className="rounded-3xl border-2 border-[#2599FF] bg-white p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#294836]">
          <span className="inline-flex items-center gap-1.5 text-[#0D6ECD]">
            <MapPin className="h-4 w-4" />
            Klik lokasi yang sudah terbuka pada peta di bawah ini
          </span>
          <span className="tabular-nums text-[#087F2E]">+10 XP setiap lokasi ditaklukkan</span>
        </div>

        <div className="overflow-x-auto rounded-2xl border-2 border-[#EAF5FF] bg-gradient-to-br from-[#EAF5FF] via-white to-[#E8FFEE] p-2">
          <svg
            viewBox="0 0 830 330"
            className="w-full min-w-[620px] h-auto select-none"
            role="img"
            aria-label="Peta Dunia Islami: Masjid Persegi, Taman Persegi Panjang, Istana Segitiga, dan Kota Segi Banyak"
          >
            {/* Decorative hills & oasis islands */}
            <ellipse cx="120" cy="245" rx="95" ry="52" fill="#E8FFEE" stroke="#47FF75" strokeWidth="2" />
            <ellipse cx="315" cy="130" rx="95" ry="52" fill="#EAF5FF" stroke="#2599FF" strokeWidth="2" />
            <ellipse cx="525" cy="245" rx="95" ry="52" fill="#FFF6C7" stroke="#FFDE59" strokeWidth="2" />
            <ellipse cx="715" cy="135" rx="95" ry="52" fill="#E8FFEE" stroke="#12B83E" strokeWidth="2" />

            {/* Compass Rose top-left */}
            <g transform="translate(52, 54)" opacity="0.85">
              <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#2599FF" strokeWidth="1.8" />
              <polygon points="0,-17 4,-4 17,0 4,4 0,17 -4,4 -17,0 -4,-4" fill="#FFDE59" stroke="#D99B00" strokeWidth="1" />
              <text x="0" y="-25" textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">U</text>
            </g>

            {/* Winding Adventure Path connecting 4 stations */}
            <path
              d="M 115 225 Q 210 175 315 110 T 525 225 T 715 115"
              fill="none"
              stroke="#D99B00"
              strokeWidth="6"
              strokeDasharray="10 8"
              strokeLinecap="round"
            />
            {/* Highlight completed path segments */}
            {completedMapIds.has('game_map_masjid') && (
              <path
                d="M 115 225 Q 210 175 315 110"
                fill="none"
                stroke="#12B83E"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
            {completedMapIds.has('game_map_taman') && (
              <path
                d="M 315 110 Q 420 140 525 225"
                fill="none"
                stroke="#2599FF"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
            {completedMapIds.has('game_map_istana') && (
              <path
                d="M 525 225 Q 620 190 715 115"
                fill="none"
                stroke="#12B83E"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}

            {/* 4 Landmarks */}
            {MAP_LOCATIONS.map((loc, idx) => {
              const unlocked = isLocationUnlocked(idx);
              const cleared = completedMapIds.has(loc.activityId);
              const selected = selectedLocId === loc.id;

              return (
                <g
                  key={loc.id}
                  transform={`translate(${loc.x}, ${loc.y})`}
                  onClick={() => handleSelectLocation(loc, idx)}
                  className="cursor-pointer"
                >
                  {/* Selection halo */}
                  {selected && (
                    <circle
                      cx="0"
                      cy="0"
                      r="48"
                      fill="none"
                      stroke="#2599FF"
                      strokeWidth="3.5"
                      strokeDasharray="6 4"
                    />
                  )}

                  {/* Landmark Base Circle */}
                  <circle
                    cx="0"
                    cy="0"
                    r="38"
                    fill={!unlocked ? '#FFF6C7' : cleared ? '#47FF75' : '#FFFFFF'}
                    stroke={!unlocked ? '#D99B00' : cleared ? '#087F2E' : '#2599FF'}
                    strokeWidth="3"
                  />

                  {/* Unique Geometric Landmark Illustration inside circle */}
                  {loc.id === 'masjid' && (
                    <g>
                      <path d="M-16,-2 C-16,-18 16,-18 16,-2 Z" fill="#FFDE59" stroke="#0A2616" strokeWidth="1.6" />
                      <rect x="-18" y="-2" width="36" height="22" fill="#2599FF" stroke="#0A2616" strokeWidth="1.6" />
                      <rect x="-6" y="7" width="12" height="13" fill="#FFFFFF" stroke="#0A2616" strokeWidth="1.3" />
                    </g>
                  )}
                  {loc.id === 'taman' && (
                    <g>
                      <rect x="-22" y="-12" width="44" height="26" rx="2" fill="#47FF75" stroke="#0A2616" strokeWidth="1.6" />
                      <rect x="-13" y="-6" width="26" height="14" fill="#2599FF" stroke="#FFFFFF" strokeWidth="1.3" />
                      <circle cx="-18" cy="-16" r="4" fill="#12B83E" />
                      <circle cx="18" cy="-16" r="4" fill="#12B83E" />
                    </g>
                  )}
                  {loc.id === 'istana' && (
                    <g>
                      <polygon points="0,-24 -20,16 20,16" fill="#FFDE59" stroke="#0A2616" strokeWidth="1.8" />
                      <polygon points="-16,16 -24,16 -20,-4" fill="#2599FF" stroke="#0A2616" strokeWidth="1.3" />
                      <polygon points="16,16 24,16 20,-4" fill="#2599FF" stroke="#0A2616" strokeWidth="1.3" />
                      <polygon points="0,-6 -6,16 6,16" fill="#FFFFFF" stroke="#0A2616" strokeWidth="1.2" />
                    </g>
                  )}
                  {loc.id === 'kota' && (
                    <g>
                      <polygon
                        points="0,-22 15,-15 22,0 15,15 0,22 -15,15 -22,0 -15,-15"
                        fill="#2599FF"
                        stroke="#0A2616"
                        strokeWidth="1.6"
                      />
                      <polygon
                        points="0,-13 11,-6.5 11,6.5 0,13 -11,6.5 -11,-6.5"
                        fill="#FFDE59"
                        stroke="#0A2616"
                        strokeWidth="1.3"
                      />
                    </g>
                  )}

                  {/* Status Badge Corner */}
                  <circle
                    cx="26"
                    cy="-26"
                    r="11"
                    fill={cleared ? '#087F2E' : !unlocked ? '#D99B00' : '#2599FF'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text x="26" y="-22" textAnchor="middle" className="text-[11px] font-bold fill-white">
                    {cleared ? '✓' : !unlocked ? '🔒' : idx + 1}
                  </text>

                  {/* Location Label */}
                  <rect x="-74" y="44" width="148" height="24" rx="8" fill="#FFFFFF" stroke={selected ? '#2599FF' : '#47FF75'} strokeWidth="1.5" />
                  <text x="0" y="60" textAnchor="middle" className="text-[11px] font-bold fill-[#0A2616]">
                    {idx + 1}. {loc.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {lockedNotice && (
          <div className="rounded-2xl border-2 border-[#D99B00] bg-[#FFF6C7] px-4 py-3 flex items-center gap-2.5 text-sm font-bold text-[#4A3400]">
            <Lock className="h-5 w-5 shrink-0" />
            <span>{lockedNotice}</span>
          </div>
        )}
      </div>

      {/* Active Location Quest Panel */}
      <div className={`rounded-3xl border-2 ${activeLoc.accentBorder} bg-white p-6 sm:p-8 space-y-5`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#0D6ECD]">
              <span>{activeLoc.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span>Fokus: {activeLoc.shapeFocus}</span>
            </div>
            <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Misi di {activeLoc.name}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {isActiveCleared && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#E8FFEE] border border-[#12B83E] px-3 py-1.5 text-xs font-bold text-[#087F2E]">
                <CheckCircle2 className="h-4 w-4" />
                Lokasi Tuntas
              </span>
            )}
            <span className="rounded-xl bg-[#EAF5FF] border border-[#2599FF] px-3 py-1.5 font-mono text-xs font-bold text-[#0D6ECD] tabular-nums">
              Tantangan {stepIdx + 1}/{activeLoc.challenges.length}
            </span>
          </div>
        </div>

        <p className="rounded-2xl border border-[#E8FFEE] bg-[#E8FFEE]/55 p-4 text-sm leading-relaxed text-[#1F3B2B]">
          {activeLoc.story}
        </p>

        {/* Challenge Question */}
        <div className="space-y-4">
          <div className="font-display text-base sm:text-lg font-bold text-[#0A2616]">
            {currentChallenge.question}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentChallenge.options.map((opt, idx) => {
              const isPicked = pickedOption === idx;
              const isRightOption = idx === currentChallenge.correctIndex;
              let btnStyle =
                'border-[#EAF5FF] bg-white hover:border-[#2599FF] hover:bg-[#EAF5FF]/50 text-[#0A2616]';
              if (feedback === 'correct' && isRightOption) {
                btnStyle = 'border-[#12B83E] bg-[#47FF75] text-[#082912]';
              } else if (feedback === 'wrong' && isPicked) {
                btnStyle = 'border-red-500 bg-red-50 text-red-900';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={feedback === 'correct'}
                  onClick={() => handleSubmitStep(idx)}
                  className={`min-h-[48px] rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition-all cursor-pointer flex items-center gap-3 ${btnStyle}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#0D6ECD] font-mono text-xs">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        {feedback === 'correct' && (
          <div className="rounded-2xl border-2 border-[#12B83E] bg-[#E8FFEE] p-5 space-y-3">
            <div className="flex items-center gap-2 font-display text-base font-bold text-[#087F2E]">
              <Sparkles className="h-5 w-5" />
              <span>
                {stepIdx === activeLoc.challenges.length - 1
                  ? `Alhamdulillah! ${activeLoc.name} Berhasil Ditaklukkan!`
                  : 'Benar! Lanjut ke Tantangan Berikutnya'}
              </span>
            </div>
            <p className="text-sm text-[#1F3B2B] leading-relaxed">{currentChallenge.explanation}</p>
            <div className="flex flex-wrap gap-3">
              {stepIdx < activeLoc.challenges.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNextStepOrLocation}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-2.5 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] cursor-pointer"
                >
                  <span>Tantangan Berikutnya</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : activeLocIndex < MAP_LOCATIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNextStepOrLocation}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2599FF] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0D82EB] cursor-pointer"
                >
                  <span>Lanjut ke {MAP_LOCATIONS[activeLocIndex + 1].name}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-xl bg-[#FFDE59] border border-[#D99B00] px-4 py-2 text-sm font-bold text-[#2B2100]">
                    Seluruh Peta Petualangan Geometri Telah Terbuka!
                  </span>
                  <button
                    type="button"
                    onClick={handleReplayLocation}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-white px-4 py-2 text-sm font-bold text-[#0D6ECD] hover:bg-[#EAF5FF] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Main Ulang Lokasi Ini</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {feedback === 'wrong' && (
          <div className="space-y-3">
            <div className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-800">
              Jawaban belum tepat. Perhatikan kembali sifat atau rumus {activeLoc.shapeFocus}, lalu coba pilih jawaban lain!
            </div>
            <PerseveranceBanner seedIndex={activeLocIndex + stepIdx} />
          </div>
        )}
      </div>
    </div>
  );
};
