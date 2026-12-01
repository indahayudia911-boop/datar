import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Lock, Play } from 'lucide-react';
import {
  IslamicArchIcon,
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
} from '../components/IslamicIcons';
import { InteractiveMosqueHero } from '../components/GeometricVisuals';
import { InspirationBanner } from '../components/InspirationBanner';
import { useLearning } from '../context/LearningContext';

interface HomePageProps {
  onReplayIntro?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onReplayIntro }) => {
  const {
    state,
    setCurrentPage,
    currentLevel,
    nextLevel,
    levelProgressPercent,
    overallProgressPercent,
    isMeeting2Unlocked,
    isMeeting3Unlocked,
  } = useLearning();

  const missionDoneCount = ['misi_1', 'misi_2', 'misi_3', 'misi_4', 'misi_5'].filter((id) =>
    state.completedActivities.includes(id)
  ).length;

  const p1PartsDone =
    (state.completedActivities.includes('materi_p1_persegi') ? 1 : 0) +
    (state.completedActivities.includes('materi_p1_persegipanjang') ? 1 : 0) +
    (state.completedActivities.includes('kuis_1') ? 1 : 0);

  const p2PartsDone =
    (state.completedActivities.includes('materi_p2_segitiga') ? 1 : 0) +
    (state.completedActivities.includes('materi_p2_sudut') ? 1 : 0) +
    (state.completedActivities.includes('kuis_2') ? 1 : 0);

  const p3PartsDone =
    (state.completedActivities.includes('materi_p3_segibanyak') ||
    state.completedActivities.includes('materi_p2_segibanyak')
      ? 1
      : 0) +
    (state.completedActivities.includes('materi_p3_ornamen') ? 1 : 0) +
    (state.completedActivities.includes('kuis_3') ? 1 : 0);

  return (
    <div className="space-y-10">
      {/* HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-10 shadow-xs"
      >
        {/* Subtle rotating Islamic star geometric watermark */}
        <motion.svg
          viewBox="0 0 180 180"
          className="pointer-events-none absolute -left-14 -bottom-14 h-44 w-44 text-[#47FF75]/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        >
          <rect x="35" y="35" width="110" height="110" rx="6" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <rect
            x="35"
            y="35"
            width="110"
            height="110"
            rx="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            transform="rotate(45 90 90)"
          />
        </motion.svg>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#087F2E]">
                <span>Media Pembelajaran Matematika Kelas VII SMP</span>
                <span aria-hidden="true">·</span>
                <span>Terintegrasi Nilai Islam</span>
              </div>
              <motion.div
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'top center' }}
                className="inline-flex items-center gap-1 rounded-xl bg-[#FFDE59] border border-[#D99B00] px-2.5 py-1 text-[#2B2100]"
                aria-hidden="true"
              >
                <IslamicLanternIcon className="h-4 w-4" />
                <IslamicCrescentIcon className="h-3.5 w-3.5" />
              </motion.div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight text-[#0A2616] text-balance">
              Selamat Datang di Dunia Geometri Islami
            </h1>

            <p className="text-base sm:text-lg font-semibold text-[#0D6ECD]">
              “Mengenal Bentuk, Memahami Ukuran, Menemukan Keindahan Ciptaan Allah.”
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[#294836]">
              Pernahkah kamu memperhatikan ubin lantai masjid, jendela kaca berbingkai kayu, atau ornamen bintang yang rapi?
              Semua keindahan itu tersusun dari bangun datar seperti persegi, persegi panjang, segitiga, dan segi banyak.
              Mari kita jelajahi konsep matematika sambil meneladani nilai ketelitian, kejujuran, dan rasa syukur.
            </p>

            {/* Ayat Al-Qur'an Singkat */}
            <div className="rounded-2xl border-2 border-[#FFDE59] bg-[#FFF6C7]/55 p-4 sm:p-5">
              <p className="font-arabic text-2xl sm:text-3xl text-right leading-loose text-[#0A2616]">
                إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ
              </p>
              <p className="mt-2 text-sm font-semibold text-[#087F2E]">
                “Sesungguhnya Kami menciptakan segala sesuatu menurut ukuran.”
              </p>
              <p className="mt-1 text-xs text-[#426352]">
                QS. Al-Qamar (54): 49 · Terjemahan Kementerian Agama RI
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setCurrentPage('meeting1')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3.5 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer shadow-xs"
              >
                <span>Mulai Belajar</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('guide')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-5 py-3.5 text-sm font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white transition-colors cursor-pointer"
              >
                <IslamicLanternIcon className="h-4 w-4" />
                <span>Petunjuk Penggunaan</span>
              </button>
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D99B00] bg-[#FFDE59] px-4 py-3.5 text-xs font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Animasi Pembuka</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <InteractiveMosqueHero />
          </div>
        </div>
      </motion.section>

      {/* PESAN INSPIRASI ISLAMI */}
      <InspirationBanner />

      {/* PERJALANAN BELAJARMU */}
      <section aria-labelledby="journey-heading" className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 id="journey-heading" className="font-display text-2xl font-bold text-[#0A2616]">
              Perjalanan Belajarmu
            </h2>
            <p className="text-sm text-[#294836]">
              Kumpulkan XP dari materi, misi, kuis, dan refleksi untuk naik level serta meraih semua lencana!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCurrentPage('scores')}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#2599FF] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
          >
            <IslamicStarIcon className="h-4 w-4" />
            <span>Lihat Profil & Rekap Nilai</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-4">
            <div className="text-xs font-semibold text-[#087F2E]">Level Saat Ini</div>
            <div className="mt-1 font-display text-lg font-bold text-[#0A2616]">
              Lv.{currentLevel.level} · {currentLevel.name}
            </div>
            <p className="mt-1 text-xs text-[#294836]">{currentLevel.description}</p>
          </div>

          <div className="rounded-2xl border border-[#FFDE59] bg-[#FFF6C7] p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6E4E00]">
              <span>Total XP</span>
              <span className="tabular-nums">{nextLevel ? `Target Lv.${nextLevel.level}: ${nextLevel.minXp}` : 'Maksimal'}</span>
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#0A2616] tabular-nums">
              {state.xp} XP
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white border border-[#D99B00]/30">
              <div
                className="h-full rounded-full bg-[#47FF75] transition-all duration-300"
                style={{ width: `${levelProgressPercent}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-4">
            <div className="text-xs font-semibold text-[#0D6ECD]">Progress Belajar</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#0A2616] tabular-nums">
              {overallProgressPercent}%
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white border border-[#2599FF]/30">
              <div
                className="h-full rounded-full bg-[#2599FF] transition-all duration-300"
                style={{ width: `${overallProgressPercent}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white border-2 border-[#47FF75] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#087F2E]">Misi Selesai</span>
              <span className="font-mono text-base font-bold text-[#0A2616] tabular-nums">{missionDoneCount}/5</span>
            </div>
            <div className="my-2 border-t border-[#E8FFEE]" />
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#6E4E00]">Lencana Diperoleh</span>
              <span className="font-mono text-base font-bold text-[#0A2616] tabular-nums">{state.unlockedBadges.length}/8</span>
            </div>
          </div>
        </div>
      </section>

      {/* TIGA KARTU PERTEMUAN UTAMA */}
      <section aria-labelledby="meetings-heading" className="space-y-5">
        <div>
          <h2 id="meetings-heading" className="font-display text-2xl font-bold text-[#0A2616]">
            Materi Utama Pembelajaran (3 Pertemuan)
          </h2>
          <p className="text-sm text-[#294836]">
            Ikuti pembelajaran secara berurutan mulai dari Pertemuan 1, lanjutkan ke Pertemuan 2, lalu buka Pertemuan 3!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Kartu Pertemuan 1 */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-[#47FF75] bg-white p-6 hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
                  Pertemuan 1 · {p1PartsDone}/3 Tuntas
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8FFEE]">
                  <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
                    <rect x="6" y="10" width="16" height="16" rx="2" fill="#47FF75" stroke="#087F2E" strokeWidth="2.2" />
                    <rect x="20" y="22" width="22" height="14" rx="2" fill="#2599FF" stroke="#0D6ECD" strokeWidth="2.2" />
                  </svg>
                </div>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#0A2616]">
                Persegi dan Persegi Panjang
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#294836]">
                Kuis pembuka dasar, pengertian, sifat sisi dan sudut 90°, diagonal, keliling, luas, tadabbur QS.
                Al-Qamar: 49, dan kuis 10 soal.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCurrentPage('meeting1')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-4 py-2.5 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
              >
                <IslamicBookIcon className="h-4 w-4" />
                <span>Pelajari Sekarang</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('quiz1')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#47FF75] bg-[#E8FFEE] px-3.5 py-2.5 text-sm font-bold text-[#087F2E] hover:bg-[#47FF75] hover:text-[#082912] transition-colors cursor-pointer"
              >
                <span>Kuis 1</span>
              </button>
            </div>
          </div>

          {/* Kartu Pertemuan 2 */}
          <div
            className={`flex flex-col justify-between rounded-3xl border-2 p-6 transition-shadow ${
              isMeeting2Unlocked
                ? 'border-[#2599FF] bg-white hover:shadow-md'
                : 'border-[#FFDE59] bg-white'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                    isMeeting2Unlocked ? 'text-[#0D6ECD]' : 'text-[#6E4E00]'
                  }`}
                >
                  {!isMeeting2Unlocked && <Lock className="h-3.5 w-3.5" />}
                  <span>
                    {isMeeting2Unlocked
                      ? `Pertemuan 2 · ${p2PartsDone}/3 Tuntas`
                      : 'Pertemuan 2 · Terkunci'}
                  </span>
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5FF]">
                  <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
                    <polygon points="24,8 8,38 40,38" fill="#FFDE59" stroke="#D99B00" strokeWidth="2.4" />
                    <path d="M18,38 A6,6 0 0,1 22,31" fill="none" stroke="#0D6ECD" strokeWidth="2" />
                  </svg>
                </div>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#0A2616]">
                Segitiga dan Eksplorasi Sudut
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#294836]">
                Jelajahi 6 jenis segitiga, sifat jumlah sudut 180°, laboratorium busur derajat interaktif, rumus
                keliling & luas segitiga, dan kuis 10 soal.
              </p>
              {!isMeeting2Unlocked && (
                <div className="mt-3 rounded-xl border border-[#FFDE59] bg-[#FFF6C7] px-3.5 py-2.5 text-xs font-semibold text-[#4A3400]">
                  Selesaikan Materi Persegi, Persegi Panjang, dan Kuis Pertemuan 1 untuk membuka pertemuan ini.
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCurrentPage('meeting2')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                  isMeeting2Unlocked
                    ? 'bg-[#2599FF] text-white hover:bg-[#0D82EB]'
                    : 'bg-[#FFDE59] text-[#2B2100] border border-[#D99B00] hover:bg-[#FFD224]'
                }`}
              >
                {isMeeting2Unlocked ? <IslamicBookIcon className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                <span>{isMeeting2Unlocked ? 'Pelajari Sekarang' : 'Lihat Syarat Buka'}</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('quiz2')}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                  isMeeting2Unlocked
                    ? 'border-[#2599FF] bg-[#EAF5FF] text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white'
                    : 'border-[#E8FFEE] bg-white text-[#426352]'
                }`}
              >
                {!isMeeting2Unlocked && <Lock className="h-3.5 w-3.5" />}
                <span>Kuis 2</span>
              </button>
            </div>
          </div>

          {/* Kartu Pertemuan 3 */}
          <div
            className={`flex flex-col justify-between rounded-3xl border-2 p-6 transition-shadow ${
              isMeeting3Unlocked
                ? 'border-[#47FF75] bg-white hover:shadow-md'
                : 'border-[#FFDE59] bg-white'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                    isMeeting3Unlocked ? 'text-[#087F2E]' : 'text-[#6E4E00]'
                  }`}
                >
                  {!isMeeting3Unlocked && <Lock className="h-3.5 w-3.5" />}
                  <span>
                    {isMeeting3Unlocked
                      ? `Pertemuan 3 · ${p3PartsDone}/3 Tuntas`
                      : 'Pertemuan 3 · Terkunci'}
                  </span>
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8FFEE]">
                  <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
                    <polygon
                      points="24,6 40,15 40,33 24,42 8,33 8,15"
                      fill="#47FF75"
                      stroke="#087F2E"
                      strokeWidth="2.4"
                    />
                    <polygon points="24,14 33,24 24,34 15,24" fill="#FFDE59" stroke="#D99B00" strokeWidth="1.8" />
                  </svg>
                </div>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#0A2616]">
                Segi Banyak & Ornamen Islam
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#294836]">
                Kuasai segi banyak beraturan & tak beraturan, rumus sudut (n−2)×180°, pola sarang lebah QS. An-Nahl: 68,
                ornamen bintang masjid, dan kuis 10 soal.
              </p>
              {!isMeeting3Unlocked && (
                <div className="mt-3 rounded-xl border border-[#FFDE59] bg-[#FFF6C7] px-3.5 py-2.5 text-xs font-semibold text-[#4A3400]">
                  Selesaikan seluruh materi & kuis Pertemuan 1 dan Pertemuan 2 untuk membuka Pertemuan 3.
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCurrentPage('meeting3')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                  isMeeting3Unlocked
                    ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912] hover:bg-[#2CEB5D]'
                    : 'bg-[#FFDE59] text-[#2B2100] border border-[#D99B00] hover:bg-[#FFD224]'
                }`}
              >
                {isMeeting3Unlocked ? <IslamicBookIcon className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                <span>{isMeeting3Unlocked ? 'Pelajari Sekarang' : 'Lihat Syarat Buka'}</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('quiz3')}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                  isMeeting3Unlocked
                    ? 'border-[#12B83E] bg-[#E8FFEE] text-[#087F2E] hover:bg-[#47FF75] hover:text-[#082912]'
                    : 'border-[#E8FFEE] bg-white text-[#426352]'
                }`}
              >
                {!isMeeting3Unlocked && <Lock className="h-3.5 w-3.5" />}
                <span>Kuis 3</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* JELAJAHI SEMUA FITUR */}
      <section aria-labelledby="features-heading" className="space-y-5">
        <div>
          <h2 id="features-heading" className="font-display text-2xl font-bold text-[#0A2616]">
            Laboratorium & Aktivitas Belajar Lainnya
          </h2>
          <p className="text-sm text-[#294836]">
            Semua fitur interaktif di bawah ini siap kamu gunakan untuk memperdalam pemahaman geometri.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              page: 'explore' as const,
              title: 'Eksplorasi Bangun Datar',
              desc: 'Ubah ukuran persegi, persegi panjang, segitiga, dan segi banyak secara langsung.',
              icon: IslamicArchIcon,
              bg: 'bg-[#E8FFEE]',
              iconColor: 'text-[#087F2E]',
            },
            {
              page: 'calculator' as const,
              title: 'Kalkulator Geometri',
              desc: 'Hitung keliling & luas lengkap dengan rumus dan langkah penyelesaian.',
              icon: IslamicCalcIcon,
              bg: 'bg-[#EAF5FF]',
              iconColor: 'text-[#0D6ECD]',
            },
            {
              page: 'games' as const,
              title: 'Arena Game Geometri Islami',
              desc: 'Mainkan Peta Petualangan, Puzzle Ornamen Islami, dan Drag & Drop Bangun Datar!',
              icon: IslamicGameIcon,
              bg: 'bg-[#FFDE59]',
              iconColor: 'text-[#2B2100]',
            },
            {
              page: 'missions' as const,
              title: 'Misi Penjelajah Geometri',
              desc: 'Selesaikan 5 misi seru menemukan bentuk geometri pada arsitektur masjid.',
              icon: IslamicStarIcon,
              bg: 'bg-[#FFDE59]',
              iconColor: 'text-[#2B2100]',
            },
            {
              page: 'flashcards' as const,
              title: 'Flash Card Geometri',
              desc: 'Balik kartu interaktif untuk menghafal rumus, sifat bangun, dan contoh Islami.',
              icon: IslamicFlashCardIcon,
              bg: 'bg-[#EAF5FF]',
              iconColor: 'text-[#0D6ECD]',
            },
            {
              page: 'wisdom' as const,
              title: 'Kartu Hikmah & Tadabbur',
              desc: 'Temukan makna ayat Al-Qur’an, tafsir terpercaya, dan hikmah belajar.',
              icon: IslamicCrescentIcon,
              bg: 'bg-[#E8FFEE]',
              iconColor: 'text-[#087F2E]',
            },
            {
              page: 'history' as const,
              title: 'Sejarah Geometri Islam',
              desc: 'Kenali Al-Khwarizmi, Banu Musa, Abu al-Wafa’, dan ornamen masjid.',
              icon: IslamicMosqueIcon,
              bg: 'bg-[#EAF5FF]',
              iconColor: 'text-[#0D6ECD]',
            },
            {
              page: 'objectives' as const,
              title: 'Tujuan Pembelajaran',
              desc: 'Lihat target kompetensi kelas VII dan nilai karakter Islami.',
              icon: IslamicLanternIcon,
              bg: 'bg-[#FFDE59]',
              iconColor: 'text-[#2B2100]',
            },
            {
              page: 'reflection' as const,
              title: 'Refleksi Diri',
              desc: 'Catat pemahaman, rasa syukur, dan hikmah setelah belajar.',
              icon: IslamicBookIcon,
              bg: 'bg-[#E8FFEE]',
              iconColor: 'text-[#087F2E]',
            },
            {
              page: 'scores' as const,
              title: 'Rekap Nilai & Lencana',
              desc: 'Pantau grafik skor kuis, XP, level, dan ekspor data CSV.',
              icon: IslamicScrollChartIcon,
              bg: 'bg-[#EAF5FF]',
              iconColor: 'text-[#0D6ECD]',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => setCurrentPage(item.page)}
                className="group rounded-2xl border-2 border-[#E8FFEE] bg-white p-5 text-left hover:border-[#2599FF] hover:shadow-sm transition-all cursor-pointer"
              >
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.bg} ${item.iconColor}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#0A2616] group-hover:text-[#0D6ECD]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#294836]">{item.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* KONTAK, KRITIK & SARAN */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-[#EAF5FF] p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#2599FF] text-[#0D6ECD]">
              <IslamicMailIcon className="h-7 w-7" />
            </div>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#0A2616]">
                Ada Masalah dengan Website atau Ingin Memberi Kritik & Saran?
              </h2>
              <p className="mt-1 text-sm text-[#1F3B2B]">
                Hubungi kami melalui{' '}
                <a
                  href="mailto:indahayudia911@gmail.com"
                  className="font-mono font-bold text-[#0D6ECD] hover:underline"
                >
                  indahayudia911@gmail.com
                </a>{' '}
                atau kirim masukan langsung melalui halaman Kontak & Saran.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCurrentPage('contact')}
            className="inline-flex shrink-0 items-center gap-2 self-start md:self-center rounded-xl bg-[#2599FF] px-5 py-3 text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
          >
            <IslamicMailIcon className="h-4 w-4" />
            <span>Buka Halaman Kontak</span>
          </button>
        </div>
      </section>
    </div>
  );
};
