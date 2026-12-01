import React, { useState } from 'react';
import { ArrowRight, BookOpenCheck, CheckCircle2, Lock, Unlock } from 'lucide-react';
import { IslamicArchIcon } from '../components/IslamicIcons';
import {
  InteractivePolygonVisualizer,
  InteractiveRectangleVisualizer,
  InteractiveSquareVisualizer,
  InteractiveTriangleVisualizer,
} from '../components/GeometricVisuals';
import { useLearning } from '../context/LearningContext';

type ShapeTab = 'persegi' | 'persegi_panjang' | 'segitiga' | 'segi_banyak';

const SHAPE_META: Record<
  ShapeTab,
  {
    name: string;
    subtitle: string;
    definition: string;
    sides: string;
    vertices: string;
    angleType: string;
    formulas: string[];
    properties: string[];
  }
> = {
  persegi: {
    name: 'Persegi',
    subtitle: 'Segi empat beraturan bersisi sama',
    definition:
      'Persegi adalah bangun datar segi empat tertutup yang seluruh keempat sisinya sama panjang dan keempat sudutnya siku-siku (90°).',
    sides: '4 sisi sama panjang',
    vertices: '4 titik sudut',
    angleType: '4 sudut siku-siku (masing-masing 90°, total 360°)',
    formulas: ['Keliling: K = 4 × s', 'Luas: L = s × s = s²'],
    properties: [
      'Keempat sisinya sama panjang dan sisi berhadapan sejajar.',
      'Semua sudut dalamnya tepat 90°.',
      'Kedua diagonalnya sama panjang dan berpotongan tegak lurus (90°).',
      'Memiliki 4 sumbu simetri lipat dan 4 simetri putar.',
    ],
  },
  persegi_panjang: {
    name: 'Persegi Panjang',
    subtitle: 'Segi empat dengan dua pasang sisi berhadapan sama panjang',
    definition:
      'Persegi panjang adalah bangun datar segi empat yang memiliki dua pasang sisi berhadapan sama panjang dan sejajar, serta empat sudut siku-siku.',
    sides: '4 sisi (2 panjang, 2 lebar)',
    vertices: '4 titik sudut',
    angleType: '4 sudut siku-siku (masing-masing 90°, total 360°)',
    formulas: ['Keliling: K = 2 × (p + l)', 'Luas: L = p × l'],
    properties: [
      'Dua pasang sisi berhadapan sama panjang dan sejajar.',
      'Keempat sudutnya tepat 90°.',
      'Kedua diagonalnya sama panjang dan saling membagi dua sama panjang.',
      'Memiliki 2 sumbu simetri lipat dan 2 simetri putar.',
    ],
  },
  segitiga: {
    name: 'Segitiga',
    subtitle: 'Bangun datar tiga sisi dengan jumlah sudut 180°',
    definition:
      'Segitiga adalah bangun datar tertutup yang dibentuk oleh tiga ruas garis lurus yang bertemu di tiga titik sudut.',
    sides: '3 sisi lurus',
    vertices: '3 titik sudut',
    angleType: 'Lancip (<90°), Siku-siku (90°), atau Tumpul (>90°); total selalu 180°',
    formulas: ['Keliling: K = a + b + c', 'Luas: L = ½ × alas × tinggi'],
    properties: [
      'Berdasarkan sisi: sama sisi, sama kaki, dan sembarang.',
      'Berdasarkan sudut: segitiga lancip, segitiga siku-siku, dan segitiga tumpul.',
      'Jumlah besar ketiga sudut dalam segitiga selalu tepat 180°.',
      'Jumlah panjang dua sisi mana pun selalu lebih besar dari sisi ketiganya.',
    ],
  },
  segi_banyak: {
    name: 'Segi Banyak (Poligon)',
    subtitle: 'Bangun datar tertutup bersisi lurus',
    definition:
      'Segi banyak adalah bangun datar tertutup yang seluruh sisinya berupa ruas garis lurus, seperti segitiga, segi empat, segi lima, segi enam, dan segi delapan.',
    sides: 'Minimal 3 sisi lurus (n sisi)',
    vertices: 'Sama dengan jumlah sisi (n titik sudut)',
    angleType: 'Beragam sesuai banyak sisi (beraturan: semua sudut dalam sama besar)',
    formulas: [
      'Keliling umum: jumlah seluruh panjang sisinya',
      'Keliling segi banyak beraturan: K = n × s',
    ],
    properties: [
      'Segi banyak beraturan memiliki semua sisi sama panjang dan semua sudut sama besar.',
      'Segi banyak tidak beraturan memiliki sisi atau sudut yang tidak seragam.',
      'Bangun bersisi lengkung seperti lingkaran atau bulan sabit bukan termasuk segi banyak.',
      'Segi enam dan segi delapan beraturan sering dipakai pada pola keramik masjid.',
    ],
  },
};

export const ExplorePage: React.FC = () => {
  const { state, completeActivity, setCurrentPage } = useLearning();
  const [activeShape, setActiveShape] = useState<ShapeTab>('persegi');

  const isPersegiStudied =
    state.completedActivities.includes('materi_p1_persegi') ||
    state.completedActivities.includes('eksplor_persegi');
  const isPersegiPanjangStudied =
    state.completedActivities.includes('materi_p1_persegipanjang') ||
    state.completedActivities.includes('eksplor_persegi_panjang');
  const isAdvancedUnlocked = isPersegiStudied && isPersegiPanjangStudied;

  const isCurrentShapeLocked =
    (activeShape === 'segitiga' || activeShape === 'segi_banyak') && !isAdvancedUnlocked;

  const meta = SHAPE_META[activeShape];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8FFEE] text-[#087F2E]">
              <IslamicArchIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
                Laboratorium Visual Interaktif
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
                Eksplorasi Bangun Datar
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-[#294836]">
                Pelajari <strong>Persegi</strong> dan <strong>Persegi Panjang</strong> terlebih dahulu untuk membuka
                eksplorasi <strong>Segitiga</strong> dan <strong>Segi Banyak</strong>.
              </p>
            </div>
          </div>

          {/* Prerequisite Status Box */}
          <div className="shrink-0 rounded-2xl border-2 border-[#FFDE59] bg-[#FFF6C7]/70 px-4 py-3 text-xs space-y-1.5">
            <div className="font-bold text-[#4A3400] flex items-center gap-1.5">
              {isAdvancedUnlocked ? (
                <>
                  <Unlock className="h-3.5 w-3.5 text-[#087F2E]" />
                  <span className="text-[#087F2E]">Semua Bangun Datar Terbuka!</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-[#6E4E00]" />
                  <span>Syarat Buka Segitiga & Segi Banyak:</span>
                </>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-bold ${
                  isPersegiStudied ? 'bg-[#E8FFEE] text-[#087F2E]' : 'bg-white text-[#4A3400]'
                }`}
              >
                {isPersegiStudied ? <CheckCircle2 className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                Persegi
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-bold ${
                  isPersegiPanjangStudied ? 'bg-[#E8FFEE] text-[#087F2E]' : 'bg-white text-[#4A3400]'
                }`}
              >
                {isPersegiPanjangStudied ? <CheckCircle2 className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                Persegi Panjang
              </span>
            </div>
          </div>
        </div>

        {/* 4 Category Cards */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {(
            [
              { id: 'persegi', label: 'Persegi', sub: '4 sisi sama panjang', locked: false, done: isPersegiStudied },
              {
                id: 'persegi_panjang',
                label: 'Persegi Panjang',
                sub: '2 pasang sisi sejajar',
                locked: false,
                done: isPersegiPanjangStudied,
              },
              {
                id: 'segitiga',
                label: 'Segitiga',
                sub: '6 jenis & sudut 180°',
                locked: !isAdvancedUnlocked,
                done: false,
              },
              {
                id: 'segi_banyak',
                label: 'Segi Banyak',
                sub: 'Segi-3 sampai Segi-8',
                locked: !isAdvancedUnlocked,
                done: false,
              },
            ] as const
          ).map((tab) => {
            const active = activeShape === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveShape(tab.id)}
                className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer ${
                  tab.locked
                    ? active
                      ? 'border-[#D99B00] bg-[#FFDE59] text-[#2B2100]'
                      : 'border-[#FFDE59] bg-[#FFF6C7]/55 text-[#4A3400] hover:bg-[#FFF6C7]'
                    : active
                    ? 'border-[#12B83E] bg-[#47FF75] text-[#082912] shadow-xs'
                    : 'border-[#E8FFEE] bg-white hover:border-[#2599FF] hover:bg-[#EAF5FF]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-display text-base font-bold text-[#0A2616]">{tab.label}</div>
                  {tab.locked ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#FFDE59] border border-[#D99B00] px-1.5 py-0.5 text-[10px] font-bold text-[#2B2100]">
                      <Lock className="h-3 w-3" />
                      Kunci
                    </span>
                  ) : tab.done ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#E8FFEE] border border-[#12B83E] px-1.5 py-0.5 text-[10px] font-bold text-[#087F2E]">
                      <CheckCircle2 className="h-3 w-3" />
                      Selesai
                    </span>
                  ) : null}
                </div>
                <div className={`mt-0.5 text-xs ${active ? 'text-[#082912] font-semibold' : 'text-[#294836]'}`}>
                  {tab.locked ? 'Pelajari Persegi & P. Panjang dulu' : tab.sub}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {isCurrentShapeLocked ? (
        /* Locked State View for Segitiga / Segi Banyak */
        <section className="rounded-3xl border-2 border-[#D99B00] bg-white p-8 sm:p-10 text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF6C7] border-2 border-[#FFDE59] text-[#6E4E00]">
            <Lock className="h-8 w-8" />
          </div>
          <div className="max-w-xl mx-auto space-y-2">
            <span className="inline-block rounded-lg bg-[#FFDE59] border border-[#D99B00] px-3 py-1 text-xs font-bold text-[#2B2100]">
              Eksplorasi {meta.name} Masih Terkunci
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0A2616]">
              Pelajari Persegi & Persegi Panjang Terlebih Dahulu
            </h2>
            <p className="text-sm sm:text-base text-[#294836] leading-relaxed">
              Sebelum mengeksplorasi <strong>{meta.name}</strong>, Hamba Allah perlu mempelajari dan menandai selesai
              bangun <strong>Persegi</strong> dan <strong>Persegi Panjang</strong> terlebih dahulu (di laboratorium
              eksplorasi ini atau melalui Pertemuan 1).
            </p>
          </div>

          <div className="max-w-md mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-sm">
            <div
              className={`rounded-2xl border p-3.5 flex items-center gap-2.5 ${
                isPersegiStudied ? 'border-[#47FF75] bg-[#E8FFEE] text-[#087F2E]' : 'border-[#FFDE59] bg-[#FFF6C7] text-[#4A3400]'
              }`}
            >
              {isPersegiStudied ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <Lock className="h-5 w-5 shrink-0" />}
              <div>
                <div className="font-bold">1. Persegi</div>
                <div className="text-xs">{isPersegiStudied ? 'Sudah dipelajari' : 'Belum ditandai selesai'}</div>
              </div>
            </div>
            <div
              className={`rounded-2xl border p-3.5 flex items-center gap-2.5 ${
                isPersegiPanjangStudied ? 'border-[#47FF75] bg-[#E8FFEE] text-[#087F2E]' : 'border-[#FFDE59] bg-[#FFF6C7] text-[#4A3400]'
              }`}
            >
              {isPersegiPanjangStudied ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <Lock className="h-5 w-5 shrink-0" />}
              <div>
                <div className="font-bold">2. Persegi Panjang</div>
                <div className="text-xs">{isPersegiPanjangStudied ? 'Sudah dipelajari' : 'Belum ditandai selesai'}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {!isPersegiStudied && (
              <button
                type="button"
                onClick={() => setActiveShape('persegi')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-2.5 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
              >
                <span>Buka Eksplorasi Persegi</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {!isPersegiPanjangStudied && (
              <button
                type="button"
                onClick={() => setActiveShape('persegi_panjang')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2599FF] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
              >
                <span>Buka Eksplorasi Persegi Panjang</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setCurrentPage('meeting1')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D99B00] bg-[#FFDE59] px-5 py-2.5 text-sm font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
            >
              <span>Pelajari di Pertemuan 1</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Interactive Visualizer */}
          <section className="space-y-4">
            {activeShape === 'persegi' && <InteractiveSquareVisualizer />}
            {activeShape === 'persegi_panjang' && <InteractiveRectangleVisualizer />}
            {activeShape === 'segitiga' && <InteractiveTriangleVisualizer />}
            {activeShape === 'segi_banyak' && <InteractivePolygonVisualizer />}
          </section>

          {/* Mark Studied Bar for Persegi & Persegi Panjang */}
          {(activeShape === 'persegi' || activeShape === 'persegi_panjang') && (
            <section className="rounded-2xl border-2 border-[#47FF75] bg-[#E8FFEE]/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#0A2616]">
                  {activeShape === 'persegi'
                    ? 'Sudah mengamati sifat & visualisasi Persegi?'
                    : 'Sudah mengamati sifat & visualisasi Persegi Panjang?'}
                </h3>
                <p className="text-xs sm:text-sm text-[#294836]">
                  Tandai selesai untuk membuka akses eksplorasi <strong>Segitiga</strong> dan <strong>Segi Banyak</strong>.
                </p>
              </div>
              {activeShape === 'persegi' ? (
                <button
                  type="button"
                  disabled={isPersegiStudied}
                  onClick={() =>
                    completeActivity('eksplor_persegi', 'Mempelajari Persegi di Eksplorasi Bangun Datar', 5)
                  }
                  className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${
                    isPersegiStudied
                      ? 'bg-white border border-[#12B83E] text-[#087F2E] cursor-default'
                      : 'bg-[#47FF75] border border-[#12B83E] text-[#082912] hover:bg-[#2CEB5D] cursor-pointer'
                  }`}
                >
                  <BookOpenCheck className="h-4 w-4" />
                  <span>{isPersegiStudied ? 'Persegi Sudah Dipelajari' : 'Tandai Persegi Dipelajari (+5 XP)'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={isPersegiPanjangStudied}
                  onClick={() =>
                    completeActivity(
                      'eksplor_persegi_panjang',
                      'Mempelajari Persegi Panjang di Eksplorasi Bangun Datar',
                      5
                    )
                  }
                  className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${
                    isPersegiPanjangStudied
                      ? 'bg-white border border-[#12B83E] text-[#087F2E] cursor-default'
                      : 'bg-[#2599FF] text-white hover:bg-[#0D82EB] cursor-pointer'
                  }`}
                >
                  <BookOpenCheck className="h-4 w-4" />
                  <span>
                    {isPersegiPanjangStudied
                      ? 'Persegi Panjang Sudah Dipelajari'
                      : 'Tandai Persegi Panjang Dipelajari (+5 XP)'}
                  </span>
                </button>
              )}
            </section>
          )}

          {/* Detailed Properties Card */}
          <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-bold text-[#0D6ECD]">{meta.subtitle}</span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0A2616]">
                Profil Lengkap: {meta.name}
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#1F3B2B]">{meta.definition}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-4">
                <div className="text-xs font-semibold text-[#087F2E]">Jumlah Sisi</div>
                <div className="mt-1 font-bold text-[#0A2616]">{meta.sides}</div>
              </div>
              <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-4">
                <div className="text-xs font-semibold text-[#0D6ECD]">Titik Sudut</div>
                <div className="mt-1 font-bold text-[#0A2616]">{meta.vertices}</div>
              </div>
              <div className="rounded-2xl border border-[#FFDE59] bg-[#FFF6C7] p-4">
                <div className="text-xs font-semibold text-[#6E4E00]">Jenis & Besar Sudut</div>
                <div className="mt-1 text-sm font-bold text-[#0A2616]">{meta.angleType}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              <div className="rounded-2xl border-2 border-[#47FF75] bg-white p-5">
                <h3 className="font-display text-base font-bold text-[#0A2616] mb-2">Sifat-Sifat Utama</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#1F3B2B]">
                  {meta.properties.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border-2 border-[#2599FF] bg-white p-5">
                <h3 className="font-display text-base font-bold text-[#0A2616] mb-2">Rumus Keliling & Luas</h3>
                <div className="space-y-2.5">
                  {meta.formulas.map((f, i) => (
                    <div key={i} className="rounded-xl bg-[#EAF5FF] border border-[#2599FF] px-4 py-3 font-mono text-sm font-bold text-[#0D6ECD]">
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};
