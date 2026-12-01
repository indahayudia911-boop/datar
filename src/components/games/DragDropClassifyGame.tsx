import React, { useState } from 'react';
import { CheckCircle2, GripVertical, Layers, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { PerseveranceBanner } from '../PerseveranceBanner';
import { useLearning } from '../../context/LearningContext';
import { playGameTone } from '../../utils/gameAudio';

type DndMode = 'nama' | 'rumus' | 'sifat';

interface ShapeVisualProps {
  kind: 'persegi' | 'persegi_panjang' | 'segitiga_samasisi' | 'segitiga_siku' | 'segi_enam' | 'segi_lima' | 'segi_delapan';
}

const MiniShapeSvg: React.FC<ShapeVisualProps> = ({ kind }) => {
  return (
    <svg viewBox="0 0 90 70" className="h-16 w-20 mx-auto" aria-hidden="true">
      {kind === 'persegi' && <rect x="22" y="12" width="46" height="46" fill="#E8FFEE" stroke="#087F2E" strokeWidth="2.5" />}
      {kind === 'persegi_panjang' && (
        <rect x="10" y="17" width="70" height="36" fill="#EAF5FF" stroke="#0D6ECD" strokeWidth="2.5" />
      )}
      {kind === 'segitiga_samasisi' && (
        <polygon points="45,10 17,58 73,58" fill="#FFF6C7" stroke="#D99B00" strokeWidth="2.5" />
      )}
      {kind === 'segitiga_siku' && (
        <g>
          <polygon points="20,12 20,58 70,58" fill="#E8FFEE" stroke="#087F2E" strokeWidth="2.5" />
          <rect x="20" y="48" width="10" height="10" fill="none" stroke="#2599FF" strokeWidth="1.8" />
        </g>
      )}
      {kind === 'segi_lima' && (
        <polygon
          points="45,9 70,27 60,57 30,57 20,27"
          fill="#EAF5FF"
          stroke="#2599FF"
          strokeWidth="2.5"
        />
      )}
      {kind === 'segi_enam' && (
        <polygon
          points="45,8 68,21 68,49 45,62 22,49 22,21"
          fill="#FFDE59"
          stroke="#6E4E00"
          strokeWidth="2.5"
        />
      )}
      {kind === 'segi_delapan' && (
        <polygon
          points="45,8 61,15 68,35 61,55 45,62 29,55 22,35 29,15"
          fill="#47FF75"
          stroke="#087F2E"
          strokeWidth="2.5"
        />
      )}
    </svg>
  );
};

// MODE 1: Seret Nama ke Gambar
const NAME_TARGETS = [
  { id: 't_sq', kind: 'persegi' as const, clue: '4 sisi sama panjang, 4 sudut 90°', expectedChip: 'c_sq' },
  { id: 't_rect', kind: 'persegi_panjang' as const, clue: '2 pasang sisi berhadapan sama panjang', expectedChip: 'c_rect' },
  { id: 't_tri_eq', kind: 'segitiga_samasisi' as const, clue: '3 sisi sama panjang, sudut 60°', expectedChip: 'c_tri_eq' },
  { id: 't_tri_r', kind: 'segitiga_siku' as const, clue: 'Memiliki satu sudut tegak lurus 90°', expectedChip: 'c_tri_r' },
  { id: 't_hex', kind: 'segi_enam' as const, clue: '6 sisi lurus menyerupai sarang lebah', expectedChip: 'c_hex' },
];

const NAME_CHIPS = [
  { id: 'c_tri_r', label: 'Segitiga Siku-Siku' },
  { id: 'c_hex', label: 'Segi Enam Beraturan' },
  { id: 'c_sq', label: 'Persegi' },
  { id: 'c_tri_eq', label: 'Segitiga Sama Sisi' },
  { id: 'c_rect', label: 'Persegi Panjang' },
];

// MODE 2: Pasangkan Rumus dengan Bangun
const FORMULA_TARGETS = [
  { id: 'f_sq', kind: 'persegi' as const, title: 'Persegi (sisi = s)', expectedChip: 'fc_sq' },
  { id: 'f_rect', kind: 'persegi_panjang' as const, title: 'Persegi Panjang (p & l)', expectedChip: 'fc_rect' },
  { id: 'f_tri', kind: 'segitiga_samasisi' as const, title: 'Segitiga (alas a, tinggi t)', expectedChip: 'fc_tri' },
  { id: 'f_oct', kind: 'segi_delapan' as const, title: 'Segi Delapan Beraturan (8 sisi s)', expectedChip: 'fc_oct' },
];

const FORMULA_CHIPS = [
  { id: 'fc_tri', label: 'K = a + b + c  |  L = ½ × a × t' },
  { id: 'fc_oct', label: 'K = 8 × s (Keliling Poligon)' },
  { id: 'fc_rect', label: 'K = 2 × (p + l)  |  L = p × l' },
  { id: 'fc_sq', label: 'K = 4 × s  |  L = s × s' },
];

// MODE 3: Kelompokkan Berdasarkan Sifat
interface GroupItem {
  id: string;
  label: string;
  kind: ShapeVisualProps['kind'];
  expectedBucket: 'segi_empat' | 'segitiga' | 'poligon_atas';
}

const GROUP_BUCKETS = [
  {
    id: 'segi_empat' as const,
    title: 'Kelompok Segi Empat (Sudut 90°)',
    desc: '4 sisi, 4 titik sudut siku-siku, jumlah sudut 360°',
    border: 'border-[#12B83E]',
    bg: 'bg-[#E8FFEE]/60',
  },
  {
    id: 'segitiga' as const,
    title: 'Kelompok Segitiga (Jumlah Sudut 180°)',
    desc: '3 sisi lurus dan 3 titik sudut',
    border: 'border-[#2599FF]',
    bg: 'bg-[#EAF5FF]/60',
  },
  {
    id: 'poligon_atas' as const,
    title: 'Segi Banyak > 4 Sisi',
    desc: 'Poligon tertutup dengan 5 sisi lurus atau lebih',
    border: 'border-[#D99B00]',
    bg: 'bg-[#FFF6C7]/60',
  },
];

const GROUP_ITEMS: GroupItem[] = [
  { id: 'g_sq', label: 'Persegi', kind: 'persegi', expectedBucket: 'segi_empat' },
  { id: 'g_tri_r', label: 'Segitiga Siku-Siku', kind: 'segitiga_siku', expectedBucket: 'segitiga' },
  { id: 'g_pent', label: 'Segi Lima Beraturan', kind: 'segi_lima', expectedBucket: 'poligon_atas' },
  { id: 'g_rect', label: 'Persegi Panjang', kind: 'persegi_panjang', expectedBucket: 'segi_empat' },
  { id: 'g_hex', label: 'Segi Enam Beraturan', kind: 'segi_enam', expectedBucket: 'poligon_atas' },
  { id: 'g_tri_eq', label: 'Segitiga Sama Sisi', kind: 'segitiga_samasisi', expectedBucket: 'segitiga' },
];

interface DragDropClassifyGameProps {
  muted: boolean;
}

export const DragDropClassifyGame: React.FC<DragDropClassifyGameProps> = ({ muted }) => {
  const { state, completeActivity } = useLearning();
  const [mode, setMode] = useState<DndMode>('nama');
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);
  const [draggedChipId, setDraggedChipId] = useState<string | null>(null);

  // Target assignments for Mode 1 & 2: targetId -> chipId
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  // Bucket assignments for Mode 3: itemId -> bucketId
  const [bucketMap, setBucketMap] = useState<Record<string, 'segi_empat' | 'segitiga' | 'poligon_atas'>>({});
  const [checked, setChecked] = useState(false);

  const switchMode = (nextMode: DndMode) => {
    setMode(nextMode);
    setSelectedChipId(null);
    setDraggedChipId(null);
    setAssignments({});
    setBucketMap({});
    setChecked(false);
  };

  const resetCurrent = () => {
    setSelectedChipId(null);
    setDraggedChipId(null);
    setAssignments({});
    setBucketMap({});
    setChecked(false);
  };

  const activeTargets = mode === 'nama' ? NAME_TARGETS : FORMULA_TARGETS;
  const activeChips = mode === 'nama' ? NAME_CHIPS : FORMULA_CHIPS;
  const usedChipIds = new Set(Object.values(assignments));

  const assignChipToTarget = (chipId: string, targetId: string) => {
    if (checked) return;
    const next: Record<string, string> = {};
    for (const [tId, cId] of Object.entries(assignments)) {
      if (cId !== chipId && tId !== targetId) {
        next[tId] = cId;
      }
    }
    next[targetId] = chipId;
    setAssignments(next);
    setSelectedChipId(null);
    setDraggedChipId(null);
    playGameTone('snap', muted);
  };

  const assignItemToBucket = (itemId: string, bucketId: 'segi_empat' | 'segitiga' | 'poligon_atas') => {
    if (checked) return;
    setBucketMap((prev) => ({ ...prev, [itemId]: bucketId }));
    setSelectedChipId(null);
    setDraggedChipId(null);
    playGameTone('snap', muted);
  };

  const totalRequired = mode === 'sifat' ? GROUP_ITEMS.length : activeTargets.length;
  const currentAssignedCount = mode === 'sifat' ? Object.keys(bucketMap).length : Object.keys(assignments).length;

  const correctCount =
    mode === 'sifat'
      ? GROUP_ITEMS.filter((item) => bucketMap[item.id] === item.expectedBucket).length
      : activeTargets.filter((t) => assignments[t.id] === t.expectedChip).length;

  const handleCheck = () => {
    setChecked(true);
    setSelectedChipId(null);
    if (correctCount === totalRequired) {
      playGameTone('success', muted);
      const actId = mode === 'nama' ? 'game_dnd_nama' : mode === 'rumus' ? 'game_dnd_rumus' : 'game_dnd_sifat';
      const label =
        mode === 'nama'
          ? 'Menuntaskan Drag & Drop Nama Bangun Datar'
          : mode === 'rumus'
          ? 'Menuntaskan Drag & Drop Rumus Bangun Datar'
          : 'Menuntaskan Drag & Drop Pengelompokan Sifat Bangun';
      completeActivity(actId, label, 15);
    } else {
      playGameTone('error', muted);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Sub-Mode Selector */}
      <div className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5FF] border border-[#2599FF] text-[#0D6ECD]">
              <Layers className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
                Drag & Drop Bangun Datar
              </h2>
              <p className="text-sm text-[#294836]">
                Seret kartu ke kotak tujuan (atau klik kartu lalu klik kotaknya). Pilih 1 dari 3 mode tantangan di bawah ini!
              </p>
            </div>
          </div>
          <div className="shrink-0 rounded-2xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-2.5 text-center">
            <div className="text-[11px] font-bold text-[#087F2E]">Terpasang</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">
              {currentAssignedCount}/{totalRequired}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {(
            [
              { id: 'nama', label: '1. Seret Nama ke Gambar', act: 'game_dnd_nama' },
              { id: 'rumus', label: '2. Pasangkan Rumus & Bangun', act: 'game_dnd_rumus' },
              { id: 'sifat', label: '3. Kelompokkan Berdasarkan Sifat', act: 'game_dnd_sifat' },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            const done = state.completedActivities.includes(tab.act);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchMode(tab.id)}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#12B83E] bg-[#47FF75] text-[#082912]'
                    : 'border-[#EAF5FF] bg-white text-[#1F3B2B] hover:border-[#2599FF]'
                }`}
              >
                {done && <CheckCircle2 className="h-4 w-4 text-[#087F2E] shrink-0" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MODE 1 & MODE 2 LAYOUT */}
      {(mode === 'nama' || mode === 'rumus') && (
        <div className="space-y-6">
          {/* Draggable Chips Bank */}
          <div className="rounded-3xl border-2 border-[#FFDE59] bg-[#FFF6C7]/45 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6E4E00]">
                {mode === 'nama' ? 'Kartu Nama Bangun Datar (Seret / Klik)' : 'Kartu Rumus Geometri (Seret / Klik)'}
              </span>
              {selectedChipId && !checked && (
                <span className="text-xs font-bold text-[#0D6ECD]">
                  Kartu terpilih: {activeChips.find((c) => c.id === selectedChipId)?.label} — klik gambar yang sesuai!
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {activeChips.map((chip) => {
                const isUsed = usedChipIds.has(chip.id);
                const isSelected = selectedChipId === chip.id;
                return (
                  <div
                    key={chip.id}
                    draggable={!isUsed && !checked}
                    onDragStart={(e) => {
                      if (isUsed || checked) return;
                      setDraggedChipId(chip.id);
                      setSelectedChipId(chip.id);
                      e.dataTransfer.setData('text/plain', chip.id);
                    }}
                    onDragEnd={() => setDraggedChipId(null)}
                    onClick={() => {
                      if (isUsed || checked) return;
                      setSelectedChipId((prev) => (prev === chip.id ? null : chip.id));
                    }}
                    role="button"
                    tabIndex={isUsed ? -1 : 0}
                    onKeyDown={(e) => {
                      if (!isUsed && !checked && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        setSelectedChipId((prev) => (prev === chip.id ? null : chip.id));
                      }
                    }}
                    className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
                      isUsed
                        ? 'border-[#47FF75] bg-[#E8FFEE] text-[#087F2E] opacity-55 cursor-default'
                        : isSelected
                        ? 'border-[#2599FF] bg-[#2599FF] text-white shadow-sm cursor-grab'
                        : 'border-[#D99B00] bg-white text-[#0A2616] hover:bg-[#FFDE59] cursor-grab'
                    }`}
                  >
                    <GripVertical className="h-4 w-4 opacity-60 shrink-0" />
                    <span className={mode === 'rumus' ? 'font-mono' : ''}>{chip.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Drop Target Cards */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${mode === 'nama' ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-4`}>
            {activeTargets.map((target) => {
              const assignedChipId = assignments[target.id];
              const assignedChip = activeChips.find((c) => c.id === assignedChipId);
              const isCorrect = checked && assignedChipId === target.expectedChip;
              const isWrong = checked && assignedChipId !== target.expectedChip;

              return (
                <div
                  key={target.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const cid = e.dataTransfer.getData('text/plain') || draggedChipId;
                    if (cid) assignChipToTarget(cid, target.id);
                  }}
                  onClick={() => {
                    if (selectedChipId && !checked) {
                      assignChipToTarget(selectedChipId, target.id);
                    } else if (assignedChipId && !checked) {
                      // Click filled drop zone to remove
                      const next = { ...assignments };
                      delete next[target.id];
                      setAssignments(next);
                    }
                  }}
                  className={`rounded-2xl border-2 bg-white p-5 space-y-3 transition-all ${
                    checked ? 'cursor-default' : 'cursor-pointer'
                  } ${
                    isCorrect
                      ? 'border-[#12B83E] bg-[#E8FFEE]/70'
                      : isWrong
                      ? 'border-red-400 bg-red-50'
                      : selectedChipId
                      ? 'border-[#2599FF] border-dashed hover:bg-[#EAF5FF]/50'
                      : 'border-[#EAF5FF]'
                  }`}
                >
                  <MiniShapeSvg kind={target.kind} />
                  <div className="text-center text-xs font-semibold text-[#294836]">
                    {'clue' in target ? target.clue : target.title}
                  </div>

                  {/* Drop Slot */}
                  <div
                    className={`min-h-[46px] rounded-xl border-2 px-3 py-2 flex items-center justify-center text-center text-xs sm:text-sm font-bold ${
                      assignedChip
                        ? isCorrect
                          ? 'border-[#12B83E] bg-[#47FF75] text-[#082912]'
                          : isWrong
                          ? 'border-red-500 bg-white text-red-700'
                          : 'border-[#2599FF] bg-[#EAF5FF] text-[#0D6ECD]'
                        : 'border-dashed border-[#2599FF]/50 bg-[#EAF5FF]/25 text-[#426352]'
                    }`}
                  >
                    {assignedChip ? (
                      <span className={`flex items-center gap-1.5 ${mode === 'rumus' ? 'font-mono text-xs' : ''}`}>
                        {checked && (isCorrect ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />)}
                        <span>{assignedChip.label}</span>
                      </span>
                    ) : (
                      <span>Letakkan kartu di sini</span>
                    )}
                  </div>

                  {isWrong && (
                    <div className="text-center text-xs font-bold text-[#087F2E]">
                      Seharusnya: {activeChips.find((c) => c.id === target.expectedChip)?.label}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 3: KELOMPOKKAN BERDASARKAN SIFAT */}
      {mode === 'sifat' && (
        <div className="space-y-6">
          {/* Unassigned Shape Cards */}
          <div className="rounded-3xl border-2 border-[#FFDE59] bg-[#FFF6C7]/45 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6E4E00]">
                Bangun Datar yang Akan Dikelompokkan (Seret / Klik lalu Pilih Kotak Kelompok)
              </span>
              {selectedChipId && !checked && (
                <span className="text-xs font-bold text-[#0D6ECD]">
                  Terpilih: {GROUP_ITEMS.find((i) => i.id === selectedChipId)?.label} — klik kotak kelompok di bawah!
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {GROUP_ITEMS.map((item) => {
                const placedBucket = bucketMap[item.id];
                const isSelected = selectedChipId === item.id;
                return (
                  <div
                    key={item.id}
                    draggable={!checked}
                    onDragStart={(e) => {
                      if (checked) return;
                      setDraggedChipId(item.id);
                      setSelectedChipId(item.id);
                      e.dataTransfer.setData('text/plain', item.id);
                    }}
                    onDragEnd={() => setDraggedChipId(null)}
                    onClick={() => {
                      if (checked) return;
                      setSelectedChipId((prev) => (prev === item.id ? null : item.id));
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (!checked && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        setSelectedChipId((prev) => (prev === item.id ? null : item.id));
                      }
                    }}
                    className={`rounded-2xl border-2 p-2.5 text-center transition-all ${
                      checked ? 'cursor-default' : 'cursor-grab'
                    } ${
                      isSelected
                        ? 'border-[#2599FF] bg-[#EAF5FF] ring-2 ring-[#2599FF]/30'
                        : placedBucket
                        ? 'border-[#47FF75] bg-[#E8FFEE] opacity-60'
                        : 'border-[#D99B00] bg-white hover:border-[#2599FF]'
                    }`}
                  >
                    <MiniShapeSvg kind={item.kind} />
                    <div className="mt-1 text-xs font-bold text-[#0A2616]">{item.label}</div>
                    {placedBucket && (
                      <div className="text-[10px] font-bold text-[#087F2E] mt-0.5">Sudah masuk kelompok</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 Property Buckets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GROUP_BUCKETS.map((bucket) => {
              const itemsInBucket = GROUP_ITEMS.filter((it) => bucketMap[it.id] === bucket.id);
              return (
                <div
                  key={bucket.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const iid = e.dataTransfer.getData('text/plain') || draggedChipId;
                    if (iid) assignItemToBucket(iid, bucket.id);
                  }}
                  onClick={() => {
                    if (selectedChipId && !checked) {
                      assignItemToBucket(selectedChipId, bucket.id);
                    }
                  }}
                  className={`rounded-3xl border-2 ${bucket.border} ${bucket.bg} p-5 min-h-[220px] flex flex-col justify-between gap-4 transition-all ${
                    selectedChipId && !checked ? 'ring-2 ring-[#2599FF]/35 cursor-pointer' : ''
                  }`}
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0A2616]">{bucket.title}</h3>
                    <p className="text-xs text-[#294836] mt-0.5">{bucket.desc}</p>
                  </div>

                  <div className="flex-1 space-y-2">
                    {itemsInBucket.length === 0 ? (
                      <div className="h-24 rounded-2xl border-2 border-dashed border-[#2599FF]/40 bg-white/70 flex items-center justify-center text-xs font-semibold text-[#426352] px-3 text-center">
                        Seret atau klik bangun datar ke kelompok ini
                      </div>
                    ) : (
                      itemsInBucket.map((it) => {
                        const ok = checked && it.expectedBucket === bucket.id;
                        const wrong = checked && it.expectedBucket !== bucket.id;
                        return (
                          <div
                            key={it.id}
                            className={`rounded-xl border-2 px-3 py-2 flex items-center justify-between gap-2 text-xs font-bold ${
                              ok
                                ? 'border-[#12B83E] bg-[#47FF75] text-[#082912]'
                                : wrong
                                ? 'border-red-500 bg-red-50 text-red-800'
                                : 'border-[#2599FF] bg-white text-[#0A2616]'
                            }`}
                          >
                            <span>{it.label}</span>
                            {checked ? (
                              ok ? <CheckCircle2 className="h-4 w-4 text-[#087F2E]" /> : <XCircle className="h-4 w-4 text-red-600" />
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const next = { ...bucketMap };
                                  delete next[it.id];
                                  setBucketMap(next);
                                }}
                                className="text-[11px] font-bold text-[#0D6ECD] hover:underline cursor-pointer"
                              >
                                Keluarkan
                              </button>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Action / Verification Bar */}
      {!checked ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={resetCurrent}
            disabled={currentAssignedCount === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5 text-sm font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white disabled:opacity-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Ulangi Mode Ini</span>
          </button>

          <button
            type="button"
            disabled={currentAssignedCount < totalRequired}
            onClick={handleCheck}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-colors ${
              currentAssignedCount === totalRequired
                ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912] hover:bg-[#2CEB5D] cursor-pointer'
                : 'bg-[#FFF6C7] border border-[#FFDE59] text-[#6E4E00] cursor-not-allowed'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {currentAssignedCount === totalRequired
                ? 'Periksa Jawaban Drag & Drop'
                : `Pasangkan Semua (${currentAssignedCount}/${totalRequired})`}
            </span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div
            className={`rounded-2xl border-2 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              correctCount === totalRequired ? 'border-[#12B83E] bg-[#E8FFEE]' : 'border-[#D99B00] bg-[#FFF6C7]'
            }`}
          >
            <div className="flex items-start gap-3">
              <Sparkles className="h-6 w-6 shrink-0 text-[#087F2E] mt-0.5" />
              <div>
                <div className="font-display text-lg font-bold text-[#0A2616]">
                  {correctCount === totalRequired
                    ? `Luar Biasa! Semua ${totalRequired} Pasangan Benar (+15 XP)!`
                    : `Skor Drag & Drop: ${correctCount}/${totalRequired} Benar`}
                </div>
                <p className="text-sm text-[#1F3B2B]">
                  {correctCount === totalRequired
                    ? 'Pemahamanmu tentang bentuk, rumus, dan sifat bangun datar sangat kuat. Coba mode lainnya di atas!'
                    : 'Beberapa pasangan masih keliru. Lihat pembetulan di atas, lalu tekan Main Lagi untuk mencoba hingga sempurna!'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={resetCurrent}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#FFDE59] border border-[#D99B00] px-4 py-2.5 text-sm font-bold text-[#2B2100] hover:bg-[#FFD224] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Main Lagi</span>
            </button>
          </div>

          {correctCount < totalRequired && <PerseveranceBanner seedIndex={correctCount + 2} />}
        </div>
      )}
    </div>
  );
};
