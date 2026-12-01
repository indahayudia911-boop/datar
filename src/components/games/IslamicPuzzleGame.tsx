import React, { useState } from 'react';
import { CheckCircle2, Puzzle, RotateCcw, Sparkles } from 'lucide-react';
import { PerseveranceBanner } from '../PerseveranceBanner';
import { useLearning } from '../../context/LearningContext';
import { playGameTone } from '../../utils/gameAudio';

type PuzzleTemplateId = 'rub_el_hizb' | 'gerbang_poligon';

interface PuzzleSlot {
  slotId: string;
  acceptType: string;
  label: string;
  fill: string;
  stroke: string;
  renderSvg: (filled: boolean, highlighted: boolean) => React.ReactNode;
}

interface PuzzlePiece {
  pieceId: string;
  type: string;
  title: string;
  hint: string;
  color: string;
  previewSvg: React.ReactNode;
}

interface ShapeExplanation {
  shapeName: string;
  count: string;
  role: string;
  properties: string;
}

interface PuzzleTemplate {
  id: PuzzleTemplateId;
  activityId: string;
  title: string;
  subtitle: string;
  islamicContext: string;
  slots: PuzzleSlot[];
  pieces: PuzzlePiece[];
  explanations: ShapeExplanation[];
}

const PUZZLE_TEMPLATES: PuzzleTemplate[] = [
  {
    id: 'rub_el_hizb',
    activityId: 'game_puzzle_1',
    title: 'Ornamen 1: Bintang Rub el Hizb & Bingkai Masjid',
    subtitle: 'Susun 6 potongan bangun datar menjadi ornamen bintang Islami klasik',
    islamicContext:
      'Pola Rub el Hizb adalah bintang bersudut delapan yang sering digunakan sebagai penanda ayat Al-Qur’an dan hiasan dinding masjid di dunia Islam.',
    slots: [
      {
        slotId: 'pilar_kiri',
        acceptType: 'persegi_panjang',
        label: 'Pilar Kiri (Persegi Panjang)',
        fill: '#2599FF',
        stroke: '#0D6ECD',
        renderSvg: (filled, highlighted) => (
          <rect
            x="28"
            y="60"
            width="44"
            height="240"
            rx="4"
            fill={filled ? '#2599FF' : highlighted ? '#EAF5FF' : '#F8FAFC'}
            stroke={filled ? '#0A2616' : highlighted ? '#2599FF' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'pilar_kanan',
        acceptType: 'persegi_panjang',
        label: 'Pilar Kanan (Persegi Panjang)',
        fill: '#2599FF',
        stroke: '#0D6ECD',
        renderSvg: (filled, highlighted) => (
          <rect
            x="288"
            y="60"
            width="44"
            height="240"
            rx="4"
            fill={filled ? '#2599FF' : highlighted ? '#EAF5FF' : '#F8FAFC'}
            stroke={filled ? '#0A2616' : highlighted ? '#2599FF' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'persegi_tegak',
        acceptType: 'persegi_tegak',
        label: 'Persegi Pusat (Tegak)',
        fill: '#47FF75',
        stroke: '#087F2E',
        renderSvg: (filled, highlighted) => (
          <rect
            x="120"
            y="120"
            width="120"
            height="120"
            fill={filled ? '#47FF75' : highlighted ? '#E8FFEE' : '#F8FAFC'}
            fillOpacity={filled ? 0.85 : 1}
            stroke={filled ? '#087F2E' : highlighted ? '#12B83E' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'persegi_miring',
        acceptType: 'persegi_miring',
        label: 'Persegi Miring 45°',
        fill: '#FFDE59',
        stroke: '#D99B00',
        renderSvg: (filled, highlighted) => (
          <rect
            x="120"
            y="120"
            width="120"
            height="120"
            transform="rotate(45 180 180)"
            fill={filled ? '#FFDE59' : highlighted ? '#FFF6C7' : '#F8FAFC'}
            fillOpacity={filled ? 0.78 : 1}
            stroke={filled ? '#D99B00' : highlighted ? '#D99B00' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'segitiga_atas',
        acceptType: 'segitiga_mahkota',
        label: 'Mahkota Segitiga Atas',
        fill: '#FFDE59',
        stroke: '#D99B00',
        renderSvg: (filled, highlighted) => (
          <polygon
            points="180,22 128,84 232,84"
            fill={filled ? '#FFDE59' : highlighted ? '#FFF6C7' : '#F8FAFC'}
            stroke={filled ? '#0A2616' : highlighted ? '#D99B00' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'segitiga_bawah',
        acceptType: 'segitiga_alas',
        label: 'Segitiga Penyeimbang Bawah',
        fill: '#47FF75',
        stroke: '#087F2E',
        renderSvg: (filled, highlighted) => (
          <polygon
            points="180,338 128,276 232,276"
            fill={filled ? '#47FF75' : highlighted ? '#E8FFEE' : '#F8FAFC'}
            stroke={filled ? '#0A2616' : highlighted ? '#12B83E' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
    ],
    pieces: [
      {
        pieceId: 'pc_sq_tegak',
        type: 'persegi_tegak',
        title: 'Persegi Tegak',
        hint: '4 sisi sama panjang, posisi tegak di tengah bintang',
        color: '#47FF75',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <rect x="12" y="12" width="36" height="36" fill="#47FF75" stroke="#087F2E" strokeWidth="2.5" />
          </svg>
        ),
      },
      {
        pieceId: 'pc_sq_miring',
        type: 'persegi_miring',
        title: 'Persegi Putar 45°',
        hint: 'Persegi yang diputar 45° membentuk bintang delapan',
        color: '#FFDE59',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <rect
              x="15"
              y="15"
              width="30"
              height="30"
              transform="rotate(45 30 30)"
              fill="#FFDE59"
              stroke="#D99B00"
              strokeWidth="2.5"
            />
          </svg>
        ),
      },
      {
        pieceId: 'pc_rect_1',
        type: 'persegi_panjang',
        title: 'Pilar Persegi Panjang A',
        hint: 'Tiang bingkai samping kiri atau kanan',
        color: '#2599FF',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <rect x="22" y="6" width="16" height="48" rx="2" fill="#2599FF" stroke="#0A2616" strokeWidth="2.2" />
          </svg>
        ),
      },
      {
        pieceId: 'pc_rect_2',
        type: 'persegi_panjang',
        title: 'Pilar Persegi Panjang B',
        hint: 'Tiang bingkai samping kiri atau kanan',
        color: '#2599FF',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <rect x="22" y="6" width="16" height="48" rx="2" fill="#2599FF" stroke="#0A2616" strokeWidth="2.2" />
          </svg>
        ),
      },
      {
        pieceId: 'pc_tri_top',
        type: 'segitiga_mahkota',
        title: 'Segitiga Mahkota Atas',
        hint: 'Ujung lancip menghadap ke atas kubah',
        color: '#FFDE59',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <polygon points="30,10 10,48 50,48" fill="#FFDE59" stroke="#0A2616" strokeWidth="2.2" />
          </svg>
        ),
      },
      {
        pieceId: 'pc_tri_bot',
        type: 'segitiga_alas',
        title: 'Segitiga Alas Bawah',
        hint: 'Ujung lancip menghadap ke bawah',
        color: '#47FF75',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <polygon points="30,50 10,12 50,12" fill="#47FF75" stroke="#087F2E" strokeWidth="2.2" />
          </svg>
        ),
      },
    ],
    explanations: [
      {
        shapeName: 'Persegi (2 buah, salah satunya diputar 45°)',
        count: '2 bangun',
        role: 'Membentuk pusat bintang Rub el Hizb bersudut delapan.',
        properties: 'Memiliki 4 sisi sama panjang dan 4 sudut siku-siku 90°. Perputaran 45° menciptakan simetri radial yang indah.',
      },
      {
        shapeName: 'Persegi Panjang (2 buah pilar)',
        count: '2 bangun',
        role: 'Menjadi bingkai tegak kanan dan kiri seperti tiang mihrab masjid.',
        properties: 'Memiliki 2 pasang sisi berhadapan sama panjang dan sejajar dengan sudut 90°.',
      },
      {
        shapeName: 'Segitiga Sama Kaki (2 buah)',
        count: '2 bangun',
        role: 'Menjadi mahkota atas dan penyeimbang bawah ornamen.',
        properties: 'Memiliki 3 sisi dengan dua sisi miring sama panjang serta jumlah sudut dalam tepat 180°.',
      },
    ],
  },
  {
    id: 'gerbang_poligon',
    activityId: 'game_puzzle_2',
    title: 'Ornamen 2: Mozaik Gerbang Poligon',
    subtitle: 'Gabungkan segi enam, segi delapan, persegi, dan segitiga menjadi gerbang Islami',
    islamicContext:
      'Ornamen gerbang masjid memadukan poligon beraturan seperti segi enam (pola sarang lebah) dan segi delapan agar tampak kokoh dan serasi.',
    slots: [
      {
        slotId: 'mahkota_segidelapan',
        acceptType: 'segi_delapan',
        label: 'Mahkota Segi Delapan',
        fill: '#FFDE59',
        stroke: '#D99B00',
        renderSvg: (filled, highlighted) => (
          <polygon
            points="180,22 208,34 220,62 208,90 180,102 152,90 140,62 152,34"
            fill={filled ? '#FFDE59' : highlighted ? '#FFF6C7' : '#F8FAFC'}
            stroke={filled ? '#0A2616' : highlighted ? '#D99B00' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'pusat_segienam',
        acceptType: 'segi_enam',
        label: 'Heksagon Pusat (Segi Enam)',
        fill: '#2599FF',
        stroke: '#0D6ECD',
        renderSvg: (filled, highlighted) => (
          <polygon
            points="180,118 242,154 242,226 180,262 118,226 118,154"
            fill={filled ? '#2599FF' : highlighted ? '#EAF5FF' : '#F8FAFC'}
            stroke={filled ? '#0A2616' : highlighted ? '#2599FF' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'ubin_kiri',
        acceptType: 'persegi_ubin',
        label: 'Persegi Penopang Kiri',
        fill: '#47FF75',
        stroke: '#087F2E',
        renderSvg: (filled, highlighted) => (
          <rect
            x="38"
            y="246"
            width="76"
            height="76"
            fill={filled ? '#47FF75' : highlighted ? '#E8FFEE' : '#F8FAFC'}
            stroke={filled ? '#087F2E' : highlighted ? '#12B83E' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'ubin_kanan',
        acceptType: 'persegi_ubin',
        label: 'Persegi Penopang Kanan',
        fill: '#47FF75',
        stroke: '#087F2E',
        renderSvg: (filled, highlighted) => (
          <rect
            x="246"
            y="246"
            width="76"
            height="76"
            fill={filled ? '#47FF75' : highlighted ? '#E8FFEE' : '#F8FAFC'}
            stroke={filled ? '#087F2E' : highlighted ? '#12B83E' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'siku_kiri',
        acceptType: 'segitiga_kiri',
        label: 'Segitiga Siku-Siku Kiri',
        fill: '#FFDE59',
        stroke: '#D99B00',
        renderSvg: (filled, highlighted) => (
          <polygon
            points="38,240 110,240 110,165"
            fill={filled ? '#FFDE59' : highlighted ? '#FFF6C7' : '#F8FAFC'}
            stroke={filled ? '#0A2616' : highlighted ? '#D99B00' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
      {
        slotId: 'siku_kanan',
        acceptType: 'segitiga_kanan',
        label: 'Segitiga Siku-Siku Kanan',
        fill: '#FFDE59',
        stroke: '#D99B00',
        renderSvg: (filled, highlighted) => (
          <polygon
            points="322,240 250,240 250,165"
            fill={filled ? '#FFDE59' : highlighted ? '#FFF6C7' : '#F8FAFC'}
            stroke={filled ? '#0A2616' : highlighted ? '#D99B00' : '#94A3B8'}
            strokeWidth={filled ? 2.5 : 2}
            strokeDasharray={filled ? undefined : '6 4'}
          />
        ),
      },
    ],
    pieces: [
      {
        pieceId: 'p2_hex',
        type: 'segi_enam',
        title: 'Segi Enam (Heksagon)',
        hint: '6 sisi sama panjang untuk bagian tengah mozaik',
        color: '#2599FF',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <polygon points="30,6 50,18 50,42 30,54 10,42 10,18" fill="#2599FF" stroke="#0A2616" strokeWidth="2.2" />
          </svg>
        ),
      },
      {
        pieceId: 'p2_oct',
        type: 'segi_delapan',
        title: 'Segi Delapan (Oktagon)',
        hint: '8 sisi sama panjang untuk mahkota atas gerbang',
        color: '#FFDE59',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <polygon
              points="30,6 47,13 54,30 47,47 30,54 13,47 6,30 13,13"
              fill="#FFDE59"
              stroke="#0A2616"
              strokeWidth="2.2"
            />
          </svg>
        ),
      },
      {
        pieceId: 'p2_sq1',
        type: 'persegi_ubin',
        title: 'Persegi Pondasi A',
        hint: 'Ubin persegi di sudut bawah kiri atau kanan',
        color: '#47FF75',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <rect x="12" y="12" width="36" height="36" fill="#47FF75" stroke="#087F2E" strokeWidth="2.2" />
          </svg>
        ),
      },
      {
        pieceId: 'p2_sq2',
        type: 'persegi_ubin',
        title: 'Persegi Pondasi B',
        hint: 'Ubin persegi di sudut bawah kiri atau kanan',
        color: '#47FF75',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <rect x="12" y="12" width="36" height="36" fill="#47FF75" stroke="#087F2E" strokeWidth="2.2" />
          </svg>
        ),
      },
      {
        pieceId: 'p2_tri_l',
        type: 'segitiga_kiri',
        title: 'Segitiga Siku-Siku Kiri',
        hint: 'Sudut 90° menghadap ke sisi tengah kanan',
        color: '#FFDE59',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <polygon points="10,48 48,48 48,12" fill="#FFDE59" stroke="#0A2616" strokeWidth="2.2" />
          </svg>
        ),
      },
      {
        pieceId: 'p2_tri_r',
        type: 'segitiga_kanan',
        title: 'Segitiga Siku-Siku Kanan',
        hint: 'Sudut 90° menghadap ke sisi tengah kiri',
        color: '#FFDE59',
        previewSvg: (
          <svg viewBox="0 0 60 60" className="h-12 w-12">
            <polygon points="50,48 12,48 12,12" fill="#FFDE59" stroke="#0A2616" strokeWidth="2.2" />
          </svg>
        ),
      },
    ],
    explanations: [
      {
        shapeName: 'Segi Enam Beraturan (Heksagon)',
        count: '1 bangun',
        role: 'Menjadi pusat mozaik gerbang karena mampu menutup bidang dengan rapat tanpa celah.',
        properties: 'Memiliki 6 sisi sama panjang dan 6 sudut dalam yang masing-masing besarnya 120°.',
      },
      {
        shapeName: 'Segi Delapan Beraturan (Oktagon)',
        count: '1 bangun',
        role: 'Berada di puncak atas gerbang sebagai mahkota simetris.',
        properties: 'Memiliki 8 sisi lurus sama panjang dan 8 titik sudut yang melambangkan keseimbangan arah.',
      },
      {
        shapeName: 'Persegi (2 buah) & Segitiga Siku-Siku (2 buah)',
        count: '4 bangun',
        role: 'Menjadi pondasi dan penopang miring sisi kanan-kiri gerbang.',
        properties: 'Persegi memiliki sudut kokoh 90°, sedangkan segitiga siku-siku memberi penyangga diagonal yang stabil.',
      },
    ],
  },
];

interface IslamicPuzzleGameProps {
  muted: boolean;
}

export const IslamicPuzzleGame: React.FC<IslamicPuzzleGameProps> = ({ muted }) => {
  const { state, completeActivity } = useLearning();
  const [templateId, setTemplateId] = useState<PuzzleTemplateId>('rub_el_hizb');
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [draggedPieceId, setDraggedPieceId] = useState<string | null>(null);
  // Map: slotId -> pieceId
  const [placedSlots, setPlacedSlots] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const template = PUZZLE_TEMPLATES.find((t) => t.id === templateId)!;
  const placedPieceIds = new Set(Object.values(placedSlots));
  const placedCount = Object.keys(placedSlots).length;
  const isCompleted = placedCount === template.slots.length;
  const isAlreadyRewarded = state.completedActivities.includes(template.activityId);

  const handleSwitchTemplate = (id: PuzzleTemplateId) => {
    setTemplateId(id);
    setPlacedSlots({});
    setSelectedPieceId(null);
    setDraggedPieceId(null);
    setErrorMsg(null);
  };

  const tryPlacePieceInSlot = (pieceId: string, slot: PuzzleSlot) => {
    if (placedSlots[slot.slotId]) return;
    const piece = template.pieces.find((p) => p.pieceId === pieceId);
    if (!piece) return;

    if (piece.type === slot.acceptType) {
      const nextPlaced = { ...placedSlots, [slot.slotId]: piece.pieceId };
      setPlacedSlots(nextPlaced);
      setSelectedPieceId(null);
      setDraggedPieceId(null);
      setErrorMsg(null);

      if (Object.keys(nextPlaced).length === template.slots.length) {
        playGameTone('success', muted);
        completeActivity(template.activityId, `Menyelesaikan Puzzle ${template.title}`, 15);
      } else {
        playGameTone('snap', muted);
      }
    } else {
      playGameTone('error', muted);
      setMistakes((m) => m + 1);
      setErrorMsg(
        `Potongan "${piece.title}" belum pas dengan area "${slot.label}". Perhatikan bentuk dan jumlah sisinya!`
      );
    }
  };

  const handleReset = () => {
    setPlacedSlots({});
    setSelectedPieceId(null);
    setDraggedPieceId(null);
    setErrorMsg(null);
  };

  const activePieceId = draggedPieceId || selectedPieceId;
  const activePieceObj = template.pieces.find((p) => p.pieceId === activePieceId);

  return (
    <div className="space-y-6">
      {/* Header & Template Switcher */}
      <div className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF6C7] border border-[#FFDE59] text-[#6E4E00]">
              <Puzzle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
                Puzzle Geometri Islami
              </h2>
              <p className="text-sm text-[#294836]">
                Seret (atau klik lalu klik target) potongan bangun datar untuk menyusun pola ornamen Islami yang utuh!
              </p>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-[#12B83E] bg-[#E8FFEE] px-4 py-2.5 text-center">
            <div className="text-[11px] font-bold text-[#087F2E]">Potongan Terpasang</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">
              {placedCount}/{template.slots.length}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {PUZZLE_TEMPLATES.map((tpl) => {
            const active = tpl.id === templateId;
            const done = state.completedActivities.includes(tpl.activityId);
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSwitchTemplate(tpl.id)}
                className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#12B83E] bg-[#47FF75] text-[#082912]'
                    : 'border-[#EAF5FF] bg-white text-[#1F3B2B] hover:border-[#2599FF]'
                }`}
              >
                {done && <CheckCircle2 className="h-4 w-4 text-[#087F2E]" />}
                <span>{tpl.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Puzzle Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: SVG Ornament Board */}
        <div className="lg:col-span-7 rounded-3xl border-2 border-[#2599FF] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-[#0A2616]">
                Papan Ornamen Islami
              </h3>
              <p className="text-xs text-[#294836]">{template.islamicContext}</p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-3 py-2 text-xs font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Ulangi</span>
            </button>
          </div>

          <div className="rounded-2xl border-2 border-[#EAF5FF] bg-gradient-to-br from-[#FFF6C7]/45 via-white to-[#E8FFEE]/55 p-4 flex items-center justify-center">
            <svg
              viewBox="0 0 360 360"
              className="w-full max-w-[360px] h-auto select-none"
              role="img"
              aria-label={`Papan Puzzle ${template.title}`}
            >
              {/* Subtle Islamic frame background */}
              <rect x="8" y="8" width="344" height="344" rx="22" fill="#FFFFFF" stroke="#47FF75" strokeWidth="2" />

              {template.slots.map((slot) => {
                const isFilled = Boolean(placedSlots[slot.slotId]);
                const isHighlighted = Boolean(activePieceObj && !isFilled && activePieceObj.type === slot.acceptType);
                return (
                  <g
                    key={slot.slotId}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const pid = e.dataTransfer.getData('text/plain') || draggedPieceId;
                      if (pid) tryPlacePieceInSlot(pid, slot);
                    }}
                    onClick={() => {
                      if (selectedPieceId) {
                        tryPlacePieceInSlot(selectedPieceId, slot);
                      }
                    }}
                    className={!isFilled ? 'cursor-pointer' : 'cursor-default'}
                  >
                    <title>{slot.label}</title>
                    {slot.renderSvg(isFilled, isHighlighted)}
                  </g>
                );
              })}

              {/* Center decorative jewel once completed */}
              {isCompleted && (
                <g>
                  <circle cx="180" cy="180" r="18" fill="#FFFFFF" stroke="#087F2E" strokeWidth="2.5" />
                  <polygon points="180,167 184,176 193,180 184,184 180,193 176,184 167,180 176,176" fill="#D99B00" />
                </g>
              )}
            </svg>
          </div>

          {errorMsg && (
            <div className="space-y-3">
              <div className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-xs sm:text-sm font-bold text-red-800">
                {errorMsg}
              </div>
              <PerseveranceBanner seedIndex={mistakes} />
            </div>
          )}
        </div>

        {/* Right: Tray of Flat-Shape Pieces */}
        <div className="lg:col-span-5 rounded-3xl border-2 border-[#47FF75] bg-white p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#0A2616]">
              Potongan Bangun Datar
            </h3>
            <p className="text-xs text-[#294836]">
              Seret potongan ke pola ornamen, atau klik potongan lalu klik bayangan bentuk yang cocok di papan sebelah.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {template.pieces.map((piece) => {
              const isUsed = placedPieceIds.has(piece.pieceId);
              const isSelected = selectedPieceId === piece.pieceId;

              return (
                <div
                  key={piece.pieceId}
                  draggable={!isUsed}
                  onDragStart={(e) => {
                    if (isUsed) return;
                    setDraggedPieceId(piece.pieceId);
                    setSelectedPieceId(piece.pieceId);
                    e.dataTransfer.setData('text/plain', piece.pieceId);
                  }}
                  onDragEnd={() => setDraggedPieceId(null)}
                  onClick={() => {
                    if (isUsed) return;
                    setSelectedPieceId((prev) => (prev === piece.pieceId ? null : piece.pieceId));
                  }}
                  role="button"
                  tabIndex={isUsed ? -1 : 0}
                  onKeyDown={(e) => {
                    if (!isUsed && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedPieceId((prev) => (prev === piece.pieceId ? null : piece.pieceId));
                    }
                  }}
                  className={`rounded-2xl border-2 p-3 flex items-center gap-3.5 transition-all ${
                    isUsed
                      ? 'border-[#47FF75] bg-[#E8FFEE] opacity-65 cursor-default'
                      : isSelected
                      ? 'border-[#2599FF] bg-[#EAF5FF] ring-2 ring-[#2599FF]/30 cursor-grab'
                      : 'border-[#EAF5FF] bg-white hover:border-[#2599FF] cursor-grab'
                  }`}
                >
                  <div className="shrink-0 rounded-xl border border-[#EAF5FF] bg-white p-1.5">
                    {piece.previewSvg}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#0A2616] truncate">{piece.title}</span>
                      {isUsed && (
                        <span className="text-[11px] font-bold text-[#087F2E] shrink-0">Terpasang ✓</span>
                      )}
                    </div>
                    <p className="text-xs text-[#294836] mt-0.5">{piece.hint}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Completion Explanation Card */}
      {isCompleted && (
        <section className="rounded-3xl border-2 border-[#12B83E] bg-gradient-to-br from-[#E8FFEE] via-white to-[#FFF6C7] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#47FF75] border border-[#12B83E] text-[#082912]">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
                  Ornamen Islami Selesai Disusun! {isAlreadyRewarded ? '(+15 XP Tercatat)' : '(+15 XP)'}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
                  Penjelasan Bangun Datar yang Digunakan
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#FFDE59] border border-[#D99B00] px-4 py-2.5 text-sm font-bold text-[#2B2100] hover:bg-[#FFD224] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Susun Ulang Puzzle</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {template.explanations.map((exp, idx) => (
              <div key={idx} className="rounded-2xl border-2 border-[#47FF75] bg-white p-5 space-y-2">
                <div className="text-xs font-bold text-[#0D6ECD]">{exp.count}</div>
                <h4 className="font-display text-base font-bold text-[#0A2616]">{exp.shapeName}</h4>
                <p className="text-xs sm:text-sm text-[#1F3B2B] leading-relaxed">
                  <strong>Peran dalam Ornamen:</strong> {exp.role}
                </p>
                <p className="text-xs text-[#294836] leading-relaxed border-t border-[#E8FFEE] pt-2">
                  <strong>Sifat Geometri:</strong> {exp.properties}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
