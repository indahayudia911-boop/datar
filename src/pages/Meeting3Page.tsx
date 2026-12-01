import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  MessageSquareHeart,
  Sparkles,
} from 'lucide-react';
import { InteractivePolygonVisualizer } from '../components/GeometricVisuals';
import { BismillahGate } from '../components/BismillahGate';
import { InspirationBanner } from '../components/InspirationBanner';
import { Meeting3LockedView } from '../components/Meeting3LockedView';
import { YoutubeVideoSection } from '../components/YoutubeVideoSection';
import { useLearning } from '../context/LearningContext';

export const Meeting3Page: React.FC = () => {
  const { state, completeActivity, setCurrentPage, isMeeting3Unlocked } = useLearning();
  const [selectedOrnament, setSelectedOrnament] = useState<'bintang' | 'segitiga' | 'heksagon'>('bintang');
  const [polygonSides, setPolygonSides] = useState<number>(6);

  if (!isMeeting3Unlocked) {
    return <Meeting3LockedView />;
  }

  const isPolyDone =
    state.completedActivities.includes('materi_p3_segibanyak') ||
    state.completedActivities.includes('materi_p2_segibanyak');
  const isOrnamentDone = state.completedActivities.includes('materi_p3_ornamen');

  const ornamentInfo = {
    bintang: {
      title: 'Bingkai Segi Delapan (Oktagon) & Dua Persegi 45°',
      desc: 'Ornamen bintang delapan (Rub el Hizb) yang menghiasi mushaf dan kubah masjid dibentuk dari dua persegi sama besar yang diputar 45° sehingga menghasilkan bingkai segi delapan yang sangat simetris.',
    },
    segitiga: {
      title: 'Susunan Segitiga pada Ujung Bintang',
      desc: 'Delapan pucuk bintang pada motif geometris Islam berbentuk segitiga sama kaki yang sama besar dan mengelilingi pusat secara seimbang.',
    },
    heksagon: {
      title: 'Pusat Segi Enam Beraturan (Heksagon)',
      desc: 'Bagian tengah ornamen keramik masjid umumnya berupa segi enam atau segi delapan beraturan yang seluruh sisinya sama panjang sehingga pola dapat disusun rapat tanpa celah.',
    },
  };

  const totalInteriorAngle = (polygonSides - 2) * 180;
  const singleRegularAngle = Math.round((totalInteriorAngle / polygonSides) * 10) / 10;

  return (
    <div className="space-y-10">
      {/* Header Banner */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
              Pertemuan 3 · Materi Bangun Datar Kelas VII
            </span>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
              PERTEMUAN 3 – MENJELAJAHI SEGI BANYAK & ORNAMEN GEOMETRI ISLAM
            </h1>
            <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#294836]">
              Pelajari pengertian segi banyak (poligon), perbedaan segi banyak beraturan dan tidak beraturan, cara
              menghitung keliling serta jumlah sudut dalam poligon, hingga penerapannya pada ornamen bintang dan keramik
              masjid.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-3 text-center">
            <div className="text-xs font-semibold text-[#0D6ECD]">Progres Materi</div>
            <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">
              {(isPolyDone ? 1 : 0) + (isOrnamentDone ? 1 : 0)}/2 Selesai
            </div>
          </div>
        </div>
      </section>

      {/* Adab Sebelum Belajar: Bismillah */}
      <BismillahGate title="Pertemuan 3 – Segi Banyak & Ornamen Geometri Islam" />

      {/* Ayat Pembuka Awal Materi */}
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-gradient-to-br from-white via-[#FFF6C7]/55 to-[#EAF5FF]/60 p-6 sm:p-7 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
          Ayat Pembuka Awal Materi & Kaitannya dengan Segi Banyak
        </div>
        <p className="font-arabic text-2xl sm:text-3xl text-right leading-loose text-[#0A2616]">
          وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ أَنِ اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا وَمِنَ الشَّجَرِ وَمِمَّا يَعْرِشُونَ
        </p>
        <p className="text-sm sm:text-base font-bold text-[#0A2616]">
          “Dan Tuhanmu mengilhamkan kepada lebah: ‘Buatlah sarang di gunung-gunung, di pohon-pohon kayu, dan di
          tempat-tempat yang dibuat manusia.’”
          <span className="ml-2 text-xs font-semibold text-[#426352]">(QS. An-Nahl [16]: 68 · Kemenag RI)</span>
        </p>
        <div className="rounded-2xl bg-white border border-[#2599FF] p-4 text-sm leading-relaxed text-[#1F3B2B]">
          <strong className="text-[#0D6ECD]">Kaitannya dengan Materi Pertemuan 3:</strong> Atas ilham Allah SWT, lebah
          membangun sel-sel sarangnya berbentuk <strong>segi enam beraturan (heksagon)</strong>. Bentuk segi enam ini
          dapat disusun rapat menutupi bidang tanpa celah sedikit pun, hemat bahan lilin, namun sangat kokoh menampung
          madu. Prinsip pengubinan segi banyak inilah yang juga menginspirasi mozaik keramik masjid!
        </div>
      </section>

      {/* VIDEO PEMBELAJARAN YOUTUBE */}
      <YoutubeVideoSection meeting="p3" />

      {/* 1. PENGANTAR ORNAMEN ISLAMI */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-bold text-[#087F2E]">01. Pengantar Islami</span>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            Simetri Segi Banyak dalam Ornamen Masjid & Rub el Hizb
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#294836]">
            Dalam seni dan arsitektur Islam, keindahan ornamen masjid dibangun dari pengulangan pola segi banyak yang
            sangat teratur (segi lima, segi enam, dan segi delapan). Klik bagian pada motif bintang di bawah untuk
            mengamati bentuk penyusunnya!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 flex justify-center rounded-2xl bg-[#E8FFEE]/50 border-2 border-[#47FF75] p-4">
            <svg viewBox="0 0 260 220" className="w-64 h-auto" role="img" aria-label="Motif Bintang Geometri Islam">
              {/* Outer octagon */}
              <polygon
                points="130,15 190,40 215,100 190,160 130,185 70,160 45,100 70,40"
                fill={selectedOrnament === 'bintang' ? '#2599FF' : '#EAF5FF'}
                stroke="#0D6ECD"
                strokeWidth="2.5"
                className="cursor-pointer"
                onClick={() => setSelectedOrnament('bintang')}
              />
              {/* 4 clickable star triangle tips */}
              <polygon
                points="130,15 148,55 112,55"
                fill={selectedOrnament === 'segitiga' ? '#FFDE59' : '#FFF6C7'}
                stroke="#D99B00"
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => setSelectedOrnament('segitiga')}
              />
              <polygon
                points="215,100 175,118 175,82"
                fill={selectedOrnament === 'segitiga' ? '#FFDE59' : '#FFF6C7'}
                stroke="#D99B00"
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => setSelectedOrnament('segitiga')}
              />
              <polygon
                points="130,185 112,145 148,145"
                fill={selectedOrnament === 'segitiga' ? '#FFDE59' : '#FFF6C7'}
                stroke="#D99B00"
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => setSelectedOrnament('segitiga')}
              />
              <polygon
                points="45,100 85,82 85,118"
                fill={selectedOrnament === 'segitiga' ? '#FFDE59' : '#FFF6C7'}
                stroke="#D99B00"
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => setSelectedOrnament('segitiga')}
              />
              {/* Center Hexagon */}
              <polygon
                points="130,66 160,83 160,117 130,134 100,117 100,83"
                fill={selectedOrnament === 'heksagon' ? '#47FF75' : '#FFFFFF'}
                stroke="#087F2E"
                strokeWidth="2.5"
                className="cursor-pointer"
                onClick={() => setSelectedOrnament('heksagon')}
              />
              <text x="130" y="208" textAnchor="middle" className="text-[11px] font-bold fill-[#087F2E]">
                Klik bagian bintang untuk identifikasi bentuk
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'bintang', label: 'Bingkai Segi Delapan' },
                  { id: 'segitiga', label: 'Pucuk Segitiga' },
                  { id: 'heksagon', label: 'Pusat Segi Enam' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedOrnament(item.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    selectedOrnament === item.id
                      ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912]'
                      : 'bg-[#E8FFEE] text-[#087F2E] hover:bg-[#47FF75]/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="rounded-2xl border-2 border-[#47FF75] bg-white p-5">
              <h3 className="font-display text-lg font-bold text-[#0A2616]">
                {ornamentInfo[selectedOrnament].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#294836]">
                {ornamentInfo[selectedOrnament].desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MATERI SEGI BANYAK */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-[#0D6ECD]">02. Materi Pokok Pertama</span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Bangun Datar Segi Banyak (Poligon)
            </h2>
          </div>
          {isPolyDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087F2E]">
              <CheckCircle2 className="h-4 w-4" /> Materi Segi Banyak Tuntas (+10 XP)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#1F3B2B] leading-relaxed">
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-[#0A2616]">Pengertian & Ciri-Ciri Segi Banyak</h3>
            <p>
              <strong>Segi banyak (poligon)</strong> adalah bangun datar tertutup yang seluruh sisinya dibatasi oleh{' '}
              <strong>ruas garis lurus</strong> (minimal 3 sisi). Bangun yang memiliki sisi lengkung seperti{' '}
              <strong>lingkaran</strong> atau <strong>bulan sabit</strong> <em>bukan</em> merupakan segi banyak.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Segi Banyak Beraturan:</strong> Semua sisi sama panjang DAN semua sudut dalam sama besar (contoh:
                segitiga sama sisi, persegi, segi lima beraturan, segi enam beraturan, segi delapan beraturan).
              </li>
              <li>
                <strong>Segi Banyak Tidak Beraturan:</strong> Panjang sisi atau besar sudutnya tidak seluruhnya sama
                (contoh: persegi panjang, trapesium, segitiga sembarang, segi lima tak beraturan).
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-[#0A2616]">Keliling & Strategi Luas Poligon</h3>
            <p>
              Keliling setiap segi banyak selalu dihitung dengan <strong>menjumlahkan panjang seluruh sisinya</strong>.
              Khusus segi banyak beraturan dengan <em>n</em> sisi sepanjang <em>s</em>, rumusnya sangat praktis:
            </p>
            <div className="rounded-xl border border-[#2599FF] bg-[#EAF5FF] p-3.5 font-mono font-bold text-[#0A2616]">
              Keliling Segi Banyak Beraturan: K = n × s
            </div>
            <p className="text-xs sm:text-sm text-[#294836]">
              Untuk menghitung luas segi banyak beraturan (seperti segi enam beraturan), kita dapat membaginya menjadi{' '}
              <em>n</em> buah segitiga yang sama besar dari titik pusat lalu menjumlahkan luas seluruh segitiga
              tersebut.
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-[#0A2616] mb-3">
            Visualisasi Interaktif Segi Banyak (Beraturan & Tidak Beraturan)
          </h3>
          <InteractivePolygonVisualizer />
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={isPolyDone}
            onClick={() => completeActivity('materi_p3_segibanyak', 'Menyelesaikan Materi Segi Banyak (Pertemuan 3)', 10)}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
              isPolyDone
                ? 'bg-[#E8FFEE] border border-[#47FF75] text-[#087F2E] cursor-default'
                : 'bg-[#2599FF] text-white hover:bg-[#0D82EB] cursor-pointer'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>
              {isPolyDone ? 'Materi Segi Banyak Sudah Ditandai Selesai' : 'Tandai Materi Segi Banyak Selesai (+10 XP)'}
            </span>
          </button>
        </div>
      </section>

      {/* 3. JUMLAH SUDUT POLIGON & KONEKSI ORNAMEN */}
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-[#6E4E00]">03. Materi Pokok Kedua</span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Eksplorasi Jumlah Sudut Segi-n & Pola Ubin Masjid
            </h2>
            <p className="mt-1 text-sm text-[#294836]">
              Pilih jumlah sisi (<em>n</em>) di bawah ini untuk melihat bagaimana segi banyak tersusun dari segitiga dan
              berapa jumlah seluruh sudut dalamnya!
            </p>
          </div>
          {isOrnamentDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087F2E]">
              <CheckCircle2 className="h-4 w-4" /> Materi Sudut Poligon Tuntas (+10 XP)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {[3, 4, 5, 6, 8].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPolygonSides(n)}
                  className={`rounded-xl border-2 px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                    polygonSides === n
                      ? 'border-[#12B83E] bg-[#47FF75] text-[#082912]'
                      : 'border-[#EAF5FF] bg-white text-[#1F3B2B] hover:border-[#2599FF]'
                  }`}
                >
                  Segi-{n}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border-2 border-[#2599FF] bg-[#EAF5FF]/60 p-5 space-y-2.5 text-sm text-[#0A2616]">
              <div className="font-mono text-xs font-bold uppercase text-[#0D6ECD]">
                Rumus Jumlah Sudut Dalam Segi-{polygonSides}
              </div>
              <div className="font-mono text-base font-bold">
                Jumlah Sudut = (n − 2) × 180°
              </div>
              <div className="font-mono text-sm text-[#1F3B2B]">
                = ({polygonSides} − 2) × 180° = {polygonSides - 2} × 180° ={' '}
                <strong className="text-[#0D6ECD]">{totalInteriorAngle}°</strong>
              </div>
              <div className="pt-2 border-t border-[#2599FF]/30 text-xs sm:text-sm">
                <strong>Jika Beraturan:</strong> Setiap sudutnya berukuran{' '}
                <span className="font-mono font-bold text-[#087F2E]">
                  {totalInteriorAngle}° ÷ {polygonSides} = {singleRegularAngle}°
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border-2 border-[#FFDE59] bg-[#FFF6C7]/50 p-5 space-y-3 text-sm text-[#1F3B2B]">
            <h3 className="font-display text-base font-bold text-[#0A2616]">
              Mengapa Segi Enam Beraturan Dipilih Lebah & Arsitek Muslim?
            </h3>
            <p className="leading-relaxed">
              Setiap sudut dalam segi enam beraturan besarnya tepat <strong>120°</strong>. Apabila 3 buah ubin segi enam
              bertemu di satu titik pojok, jumlah sudutnya adalah <strong>120° + 120° + 120° = 360°</strong> (satu
              putaran penuh tepat tanpa ruang kosong!).
            </p>
            <p className="leading-relaxed">
              Hal yang sama berlaku pada persegi (4 × 90° = 360°) dan segitiga sama sisi (6 × 60° = 360°). Sebaliknya,
              segi lima beraturan bersudut 108° (tidak membagi habis 360°) sehingga tidak bisa disusun rapat sendirian
              tanpa bentuk pengisi lain.
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={isOrnamentDone}
            onClick={() =>
              completeActivity('materi_p3_ornamen', 'Menyelesaikan Materi Sudut Poligon & Ornamen (Pertemuan 3)', 10)
            }
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
              isOrnamentDone
                ? 'bg-[#E8FFEE] border border-[#47FF75] text-[#087F2E] cursor-default'
                : 'bg-[#FFDE59] border border-[#D99B00] text-[#2B2100] hover:bg-[#FFD224] cursor-pointer'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>
              {isOrnamentDone
                ? 'Materi Sudut Poligon & Ornamen Sudah Ditandai Selesai'
                : 'Tandai Sudut Poligon & Ornamen Selesai (+10 XP)'}
            </span>
          </button>
        </div>
      </section>

      {/* 4. CONTOH SOAL */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-bold text-[#087F2E]">04. Contoh Soal & Pembahasan</span>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            Menghitung Keliling & Sudut Segi Banyak Islami
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Contoh 1 */}
          <div className="rounded-2xl border-2 border-[#2599FF] bg-white p-5 space-y-2.5 text-sm text-[#1F3B2B]">
            <div className="text-xs font-bold uppercase text-[#0D6ECD]">Contoh 1 (Keramik Segi Enam)</div>
            <p className="font-semibold text-[#0A2616]">
              Motif dekorasi keramik musala berbentuk segi enam beraturan dengan panjang tiap sisi 15 cm. Berapa
              keliling motif keramik tersebut?
            </p>
            <p><strong>Diketahui:</strong> Segi enam beraturan (n = 6), s = 15 cm</p>
            <p><strong>Ditanyakan:</strong> Keliling (K)</p>
            <p><strong>Rumus:</strong> K = 6 × s</p>
            <div className="rounded-xl bg-[#EAF5FF] border border-[#2599FF] p-2.5 font-mono text-xs">
              K = 6 × 15 cm = 90 cm
            </div>
            <p><strong>Jawaban:</strong> Keliling motif segi enam adalah <strong>90 cm</strong>.</p>
          </div>

          {/* Contoh 2 */}
          <div className="rounded-2xl border-2 border-[#47FF75] bg-white p-5 space-y-2.5 text-sm text-[#1F3B2B]">
            <div className="text-xs font-bold uppercase text-[#087F2E]">Contoh 2 (Jumlah Sudut Segi Lima)</div>
            <p className="font-semibold text-[#0A2616]">
              Berapa jumlah seluruh sudut dalam pada panel ukiran kayu mimbar berbentuk segi lima (pentagon) serta besar
              tiap sudutnya jika beraturan?
            </p>
            <p><strong>Diketahui:</strong> Banyak sisi (n) = 5</p>
            <p><strong>Ditanyakan:</strong> Jumlah sudut & besar 1 sudut beraturan</p>
            <p><strong>Rumus:</strong> (n − 2) × 180°</p>
            <div className="rounded-xl bg-[#E8FFEE] border border-[#47FF75] p-2.5 font-mono text-xs">
              Total = (5 − 2) × 180° = 540°{'\n'}
              1 Sudut = 540° ÷ 5 = 108°
            </div>
            <p><strong>Jawaban:</strong> Total sudut <strong>540°</strong> dan tiap sudut <strong>108°</strong>.</p>
          </div>

          {/* Contoh 3 */}
          <div className="rounded-2xl border-2 border-[#FFDE59] bg-white p-5 space-y-2.5 text-sm text-[#1F3B2B]">
            <div className="text-xs font-bold uppercase text-[#6E4E00]">Contoh 3 (Bingkai Oktagon Kaligrafi)</div>
            <p className="font-semibold text-[#0A2616]">
              Bingkai ukiran kaligrafi dinding aula berbentuk segi delapan beraturan dengan keliling 160 cm. Berapakah
              panjang setiap sisi bingkai tersebut?
            </p>
            <p><strong>Diketahui:</strong> n = 8, Keliling (K) = 160 cm</p>
            <p><strong>Ditanyakan:</strong> Panjang sisi (s)</p>
            <p><strong>Rumus:</strong> s = K ÷ n</p>
            <div className="rounded-xl bg-[#FFF6C7] border border-[#FFDE59] p-2.5 font-mono text-xs">
              s = 160 ÷ 8 = 20 cm
            </div>
            <p><strong>Jawaban:</strong> Panjang setiap sisi bingkai adalah <strong>20 cm</strong>.</p>
          </div>
        </div>
      </section>

      {/* 5. MATEMATIKA DALAM CAHAYA AL-QUR'AN */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-gradient-to-br from-[#EAF5FF] via-white to-[#E8FFEE] p-6 sm:p-8 space-y-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
            05. Integrasi Nilai Al-Qur’an
          </span>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            MATEMATIKA DALAM CAHAYA AL-QUR’AN
          </h2>
        </div>

        <div className="rounded-2xl bg-white border-2 border-[#2599FF] p-5 sm:p-6 space-y-4">
          <p className="font-arabic text-2xl sm:text-3xl text-right leading-loose text-[#0A2616]">
            الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ
          </p>
          <div className="text-sm font-bold text-[#0D6ECD]">QS. Al-Mulk (67): 3</div>
          <p className="text-base font-semibold text-[#0A2616]">
            Terjemahan: “Yang telah menciptakan tujuh langit berlapis-lapis. Kamu sekali-kali tidak melihat pada ciptaan
            Tuhan Yang Maha Pemurah sesuatu yang tidak seimbang.”
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm text-[#1F3B2B] leading-relaxed">
            <div className="rounded-xl bg-[#EAF5FF]/70 p-4 border border-[#2599FF]">
              <strong className="block text-[#0A2616] mb-1">Konteks & Ringkasan Tafsir</strong>
              <p>
                Tafsir Ibnu Katsir menjelaskan bahwa kata <em>tafawut</em> berarti ketidakseimbangan atau cacat. Langit
                dan seluruh ciptaan Allah tersusun secara rapi, serasi, dan seimbang sempurna.
              </p>
              <p className="mt-2 text-xs font-semibold text-[#0D6ECD]">
                Sumber: Tafsir Ibnu Katsir & Tafsir Kementerian Agama RI
              </p>
            </div>
            <div className="rounded-xl bg-[#E8FFEE]/70 p-4 border border-[#47FF75]">
              <strong className="block text-[#0A2616] mb-1">Hubungan dengan Segi Banyak & Ornamen</strong>
              <p>
                Keseimbangan pada segi enam, segi delapan, dan bintang Islam mencerminkan keindahan keteraturan sisi
                dan sudut yang serasi. Belajar geometri melatih kreativitas sekaligus menumbuhkan rasa kagum kepada
                Allah SWT.
              </p>
            </div>
          </div>
        </div>
      </section>

      <InspirationBanner compact />

      {/* 6. AKSI LANJUT PERTEMUAN 3 */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[#0A2616]">Langkah Berikutnya setelah Pertemuan 3</h3>
          <p className="text-sm text-[#294836]">
            Uji pemahamanmu melalui Kuis Pertemuan 3 (10 soal), tulis Refleksi, atau taklukkan Puzzle Ornamen Islami!
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setCurrentPage('quiz3')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2599FF] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Kuis Pertemuan 3</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('reflection')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#12B83E] bg-[#47FF75] px-4 py-2.5 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
          >
            <MessageSquareHeart className="h-4 w-4" />
            <span>Refleksi Pertemuan 3</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('games')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D99B00] bg-[#FFDE59] px-4 py-2.5 text-sm font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Mainkan Game Geometri</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
