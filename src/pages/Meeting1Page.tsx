import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  MessageSquareHeart,
  Sparkles,
} from 'lucide-react';
import {
  InteractiveRectangleVisualizer,
  InteractiveSquareVisualizer,
} from '../components/GeometricVisuals';
import { BismillahGate } from '../components/BismillahGate';
import { InspirationBanner } from '../components/InspirationBanner';
import { IslamicMosqueIcon } from '../components/IslamicIcons';
import { MatchMakingQuiz } from '../components/MatchMakingQuiz';
import { YoutubeVideoSection } from '../components/YoutubeVideoSection';
import { useLearning } from '../context/LearningContext';

export const Meeting1Page: React.FC = () => {
  const { state, completeActivity, setCurrentPage, isMeeting2Unlocked } = useLearning();
  const [selectedMosqueItem, setSelectedMosqueItem] = useState<'ubin' | 'jendela' | 'pintu' | 'kaligrafi'>('ubin');

  const isSquareDone = state.completedActivities.includes('materi_p1_persegi');
  const isRectDone = state.completedActivities.includes('materi_p1_persegipanjang');

  const mosqueSpotDetails = {
    ubin: {
      title: 'Ubin Lantai Musala (Persegi)',
      desc: 'Ubin keramik berbentuk persegi dengan keempat sisi sama panjang disusun rapat tanpa celah agar jamaah nyaman melangkah dan meluruskan saf salat.',
    },
    jendela: {
      title: 'Jendela Masjid (Persegi)',
      desc: 'Kisi-kisi jendela kayu masjid berbentuk persegi dengan sudut 90° di keempat pojoknya membuat cahaya masuk secara simetris dan rapi.',
    },
    pintu: {
      title: 'Pintu Utama Masjid (Persegi Panjang)',
      desc: 'Pintu masjid tinggi menjulang berbentuk persegi panjang: sisi tegak (tinggi) lebih panjang daripada sisi datar (lebar), dan sudutnya siku-siku agar tertutup rapat.',
    },
    kaligrafi: {
      title: 'Bingkai Kaligrafi Dinding (Persegi Panjang)',
      desc: 'Bingkai kaligrafi berbentuk persegi panjang memiliki dua pasang sisi berhadapan yang sejajar dan sama panjang.',
    },
  };

  return (
    <div className="space-y-10">
      {/* Header Banner */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
              Pertemuan 1 · Materi Bangun Datar Kelas VII
            </span>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
              PERTEMUAN 1 – MENGENAL PERSEGI DAN PERSEGI PANJANG
            </h1>
            <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#294836]">
              Pelajari sifat, unsur, visualisasi interaktif, contoh soal kontekstual Islami, dan tadabbur Al-Qur’an
              mengenai persegi dan persegi panjang.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-3 text-center">
            <div className="text-xs font-semibold text-[#087F2E]">Progres Materi</div>
            <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">
              {(isSquareDone ? 1 : 0) + (isRectDone ? 1 : 0)}/2 Selesai
            </div>
          </div>
        </div>
      </section>

      {/* Adab Sebelum Belajar: Bismillah */}
      <BismillahGate title="Pertemuan 1 – Persegi & Persegi Panjang" />

      {/* Ayat Pembuka Awal Materi & Kaitannya */}
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-gradient-to-br from-white via-[#FFF6C7]/55 to-[#E8FFEE]/60 p-6 sm:p-7 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
          Ayat Pembuka Awal Materi & Kaitannya dengan Geometri
        </div>
        <p className="font-arabic text-2xl sm:text-3xl text-right leading-loose text-[#0A2616]">
          وَخَلَقَ كُلَّ شَيْءٍ فَقَدَّرَهُ تَقْدِيرًا
        </p>
        <p className="text-sm sm:text-base font-bold text-[#0A2616]">
          “Dan Dia telah menciptakan segala sesuatu, lalu Dia menetapkan ukuran-ukurannya dengan serapi-rapinya.”
          <span className="ml-2 text-xs font-semibold text-[#426352]">(QS. Al-Furqan [25]: 2 · Kemenag RI)</span>
        </p>
        <div className="rounded-2xl bg-white border border-[#47FF75] p-4 text-sm leading-relaxed text-[#1F3B2B]">
          <strong className="text-[#087F2E]">Kaitannya dengan Materi Pertemuan 1:</strong> Ayat ini mengingatkan kita
          bahwa Allah menciptakan segala sesuatu dengan ukuran yang rapi dan teratur. Ketika kita mempelajari bangun
          <strong> persegi</strong> dan <strong>persegi panjang</strong>, kita belajar memahami keteraturan panjang sisi
          serta ketepatan sudut 90° agar suatu benda atau bangunan tersusun rapi dan kokoh.
        </div>
      </section>

      {/* 00. KUIS PEMBUKA MATCH MAKING */}
      <MatchMakingQuiz />

      {/* VIDEO PEMBELAJARAN YOUTUBE */}
      <YoutubeVideoSection meeting="p1" />

      {/* 1. PENGANTAR ISLAMI */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-bold text-[#0D6ECD]">01. Pengantar Islami</span>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            Menemukan Persegi dan Persegi Panjang di Lingkungan Masjid
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#294836]">
            Ketika kamu melangkah masuk ke sebuah musala atau masjid, perhatikanlah sekelilingmu dengan cermat! Di lantai,
            ubin keramik tersusun rapi membentuk pola persegi sehingga membantu jamaah meluruskan saf salat. Di dinding,
            terdapat pintu masjid, jendela, dan bingkai kaligrafi berbentuk persegi panjang yang kokoh dan simetris.
            Klik salah satu bagian pada ilustrasi masjid di bawah ini untuk melihat bentuk geometrinya!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 rounded-2xl bg-[#EAF5FF]/55 border-2 border-[#2599FF] p-4">
            <svg viewBox="0 0 420 240" className="w-full h-auto" role="img" aria-label="Interior Masjid dengan Bentuk Persegi dan Persegi Panjang">
              {/* Wall */}
              <rect x="20" y="15" width="380" height="150" rx="8" fill="#FFFFFF" stroke="#47FF75" strokeWidth="2.2" />

              {/* Pintu Masjid (Persegi Panjang) */}
              <g onClick={() => setSelectedMosqueItem('pintu')} className="cursor-pointer">
                <rect
                  x="50"
                  y="45"
                  width="64"
                  height="120"
                  fill={selectedMosqueItem === 'pintu' ? '#2599FF' : '#EAF5FF'}
                  stroke="#0D6ECD"
                  strokeWidth={selectedMosqueItem === 'pintu' ? '3.5' : '2'}
                />
                <text
                  x="82"
                  y="108"
                  textAnchor="middle"
                  className={`text-[10px] font-bold ${selectedMosqueItem === 'pintu' ? 'fill-white' : 'fill-[#0D6ECD]'}`}
                >
                  Pintu
                </text>
              </g>

              {/* Jendela Persegi */}
              <g onClick={() => setSelectedMosqueItem('jendela')} className="cursor-pointer">
                <rect
                  x="145"
                  y="55"
                  width="64"
                  height="64"
                  fill={selectedMosqueItem === 'jendela' ? '#47FF75' : '#E8FFEE'}
                  stroke="#087F2E"
                  strokeWidth={selectedMosqueItem === 'jendela' ? '3.5' : '2'}
                />
                <line x1="177" y1="55" x2="177" y2="119" stroke="#087F2E" strokeWidth="1.5" />
                <line x1="145" y1="87" x2="209" y2="87" stroke="#087F2E" strokeWidth="1.5" />
                <text x="177" y="136" textAnchor="middle" className="text-[10px] font-bold fill-[#087F2E]">
                  Jendela
                </text>
              </g>

              {/* Bingkai Kaligrafi (Persegi Panjang) */}
              <g onClick={() => setSelectedMosqueItem('kaligrafi')} className="cursor-pointer">
                <rect
                  x="245"
                  y="48"
                  width="125"
                  height="62"
                  fill={selectedMosqueItem === 'kaligrafi' ? '#FFDE59' : '#FFF6C7'}
                  stroke="#D99B00"
                  strokeWidth={selectedMosqueItem === 'kaligrafi' ? '3.5' : '2'}
                />
                <text x="307" y="84" textAnchor="middle" className="font-arabic text-base font-bold fill-[#2B2100]">
                  سُبْحَانَ اللّٰهِ
                </text>
                <text x="307" y="126" textAnchor="middle" className="text-[10px] font-bold fill-[#6E4E00]">
                  Bingkai Kaligrafi
                </text>
              </g>

              {/* Lantai Keramik Persegi */}
              <g onClick={() => setSelectedMosqueItem('ubin')} className="cursor-pointer">
                <rect x="20" y="165" width="380" height="60" rx="6" fill="#E8FFEE" stroke="#087F2E" strokeWidth="2" />
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <rect
                    key={i}
                    x={36 + i * 44}
                    y="175"
                    width="38"
                    height="38"
                    fill={selectedMosqueItem === 'ubin' ? '#47FF75' : i % 2 === 0 ? '#FFFFFF' : '#FFDE59'}
                    stroke="#087F2E"
                    strokeWidth={selectedMosqueItem === 'ubin' ? '2.5' : '1.4'}
                  />
                ))}
              </g>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'ubin', label: 'Ubin Lantai' },
                  { id: 'jendela', label: 'Jendela' },
                  { id: 'pintu', label: 'Pintu Masjid' },
                  { id: 'kaligrafi', label: 'Bingkai Kaligrafi' },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSelectedMosqueItem(btn.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    selectedMosqueItem === btn.id
                      ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912]'
                      : 'bg-[#E8FFEE] text-[#087F2E] hover:bg-[#47FF75]/60'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
            <div className="rounded-2xl border-2 border-[#47FF75] bg-white p-5">
              <h3 className="font-display text-lg font-bold text-[#0A2616]">
                {mosqueSpotDetails[selectedMosqueItem].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#294836]">
                {mosqueSpotDetails[selectedMosqueItem].desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MATERI PERSEGI */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-[#087F2E]">02. Materi Pokok Pertama</span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Bangun Datar Persegi
            </h2>
          </div>
          {isSquareDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087F2E]">
              <CheckCircle2 className="h-4 w-4" /> Materi Persegi Tuntas (+10 XP)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4 text-sm sm:text-base text-[#1F3B2B] leading-relaxed">
            <div>
              <h3 className="font-display text-base font-bold text-[#0A2616]">Pengertian Persegi</h3>
              <p className="mt-1">
                <strong>Persegi</strong> adalah bangun datar segi empat yang memiliki empat sisi sama panjang dan empat
                sudut siku-siku (masing-masing besarnya 90°).
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0A2616]">Unsur & Sifat-Sifat Persegi</h3>
              <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm">
                <li>Memiliki <strong>4 sisi</strong> yang semuanya sama panjang (AB = BC = CD = DA = s).</li>
                <li>Memiliki <strong>4 titik sudut</strong> (A, B, C, D), dengan besar setiap sudut tepat <strong>90°</strong> (jumlah sudut 360°).</li>
                <li>Sisi-sisi yang berhadapan saling sejajar (AB // DC dan AD // BC).</li>
                <li>Memiliki <strong>2 diagonal</strong> yang sama panjang, saling membagi dua sama panjang, dan berpotongan <strong>tegak lurus (90°)</strong>.</li>
                <li>Memiliki 4 sumbu simetri lipat dan 4 tingkat simetri putar.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            {/* Diagram Keterangan Persegi */}
            <div className="rounded-2xl bg-white border-2 border-[#E8FFEE] p-4 flex items-center justify-around">
              <svg viewBox="0 0 180 160" className="w-40 h-auto" aria-label="Diagram bagian-bagian persegi ABCD">
                <rect x="40" y="30" width="100" height="100" fill="#E8FFEE" stroke="#087F2E" strokeWidth="2.5" />
                <line x1="40" y1="30" x2="140" y2="130" stroke="#D99B00" strokeWidth="1.8" strokeDasharray="4 3" />
                <line x1="140" y1="30" x2="40" y2="130" stroke="#D99B00" strokeWidth="1.8" strokeDasharray="4 3" />
                <rect x="40" y="30" width="10" height="10" fill="none" stroke="#2599FF" strokeWidth="1.8" />
                <text x="28" y="26" className="text-xs font-bold fill-[#0A2616]">A</text>
                <text x="145" y="26" className="text-xs font-bold fill-[#0A2616]">B</text>
                <text x="145" y="142" className="text-xs font-bold fill-[#0A2616]">C</text>
                <text x="28" y="142" className="text-xs font-bold fill-[#0A2616]">D</text>
                <text x="90" y="22" textAnchor="middle" className="text-[11px] font-bold fill-[#087F2E]">sisi (s)</text>
              </svg>
              <div className="space-y-2.5 text-sm">
                <div className="rounded-xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-2.5">
                  <div className="text-xs font-semibold text-[#087F2E]">Rumus Keliling</div>
                  <div className="font-mono font-bold text-[#0A2616]">K = 4 × s</div>
                </div>
                <div className="rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5">
                  <div className="text-xs font-semibold text-[#0D6ECD]">Rumus Luas</div>
                  <div className="font-mono font-bold text-[#0A2616]">L = s × s = s²</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-[#0A2616] mb-3">
            Visualisasi Interaktif Persegi (Geser Slider untuk Menguji)
          </h3>
          <InteractiveSquareVisualizer />
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={isSquareDone}
            onClick={() => completeActivity('materi_p1_persegi', 'Menyelesaikan Materi Persegi (Pertemuan 1)', 10)}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
              isSquareDone
                ? 'bg-[#E8FFEE] border border-[#47FF75] text-[#087F2E] cursor-default'
                : 'bg-[#47FF75] border border-[#12B83E] text-[#082912] hover:bg-[#2CEB5D] cursor-pointer'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>{isSquareDone ? 'Materi Persegi Sudah Ditandai Selesai' : 'Tandai Materi Persegi Selesai (+10 XP)'}</span>
          </button>
        </div>
      </section>

      {/* 3. MATERI PERSEGI PANJANG */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-[#0D6ECD]">03. Materi Pokok Kedua</span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Bangun Datar Persegi Panjang
            </h2>
          </div>
          {isRectDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087F2E]">
              <CheckCircle2 className="h-4 w-4" /> Materi Persegi Panjang Tuntas (+10 XP)
            </span>
          )}
        </div>

        <div className="rounded-2xl border-2 border-[#FFDE59] bg-[#FFF6C7]/55 p-4 space-y-2">
          <div className="text-xs font-bold uppercase text-[#6E4E00]">Ayat Pengantar Sub-Materi Persegi Panjang</div>
          <p className="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#0A2616]">
            وَأَوْفُوا الْكَيْلَ إِذَا كِلْتُمْ وَزِنُوا بِالْقِسْطَاسِ الْمُسْتَقِيمِ
          </p>
          <p className="text-xs sm:text-sm font-semibold text-[#0A2616]">
            “Dan sempurnakanlah takaran apabila kamu menakar, dan timbanglah dengan neraca yang benar.” (QS. Al-Isra’ [17]: 35)
          </p>
          <p className="text-xs sm:text-sm text-[#294836]">
            <strong>Kaitan dengan Materi:</strong> Pada persegi panjang, ukuran panjang (<em>p</em>) dan lebar (<em>l</em>)
            berbeda sehingga menuntut ketelitian dan kejujuran dalam mengukur setiap pasangan sisi yang berhadapan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4 text-sm sm:text-base text-[#1F3B2B] leading-relaxed">
            <div>
              <h3 className="font-display text-base font-bold text-[#0A2616]">Pengertian Persegi Panjang</h3>
              <p className="mt-1">
                <strong>Persegi panjang</strong> adalah bangun datar segi empat yang memiliki dua pasang sisi berhadapan
                sama panjang dan sejajar, serta keempat sudutnya siku-siku (90°).
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0A2616]">Unsur & Sifat-Sifat Persegi Panjang</h3>
              <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm">
                <li>Memiliki <strong>4 sisi</strong>: dua sisi panjang (<em>p</em>) yang saling berhadapan & sama panjang, serta dua sisi lebar (<em>l</em>) yang berhadapan & sama panjang.</li>
                <li>Sisi-sisi yang berhadapan sejajar (PQ // SR dan PS // QR).</li>
                <li>Memiliki <strong>4 titik sudut</strong> yang masing-masing besarnya tepat <strong>90°</strong> (jumlah sudut 360°).</li>
                <li>Memiliki <strong>2 diagonal</strong> yang sama panjang dan saling membagi dua sama panjang.</li>
                <li>Memiliki 2 sumbu simetri lipat dan 2 tingkat simetri putar.</li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-white border-2 border-[#EAF5FF] p-4 flex items-center justify-around">
            <svg viewBox="0 0 200 150" className="w-44 h-auto" aria-label="Diagram bagian persegi panjang PQRS">
              <rect x="25" y="35" width="145" height="80" fill="#EAF5FF" stroke="#2599FF" strokeWidth="2.5" />
              <line x1="25" y1="35" x2="170" y2="115" stroke="#D99B00" strokeWidth="1.8" strokeDasharray="4 3" />
              <line x1="170" y1="35" x2="25" y2="115" stroke="#D99B00" strokeWidth="1.8" strokeDasharray="4 3" />
              <text x="14" y="30" className="text-xs font-bold fill-[#0A2616]">P</text>
              <text x="174" y="30" className="text-xs font-bold fill-[#0A2616]">Q</text>
              <text x="174" y="128" className="text-xs font-bold fill-[#0A2616]">R</text>
              <text x="14" y="128" className="text-xs font-bold fill-[#0A2616]">S</text>
              <text x="97" y="26" textAnchor="middle" className="text-[11px] font-bold fill-[#087F2E]">panjang (p)</text>
              <text x="176" y="78" className="text-[11px] font-bold fill-[#0D6ECD]">l</text>
            </svg>
            <div className="space-y-2.5 text-sm">
              <div className="rounded-xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-2.5">
                <div className="text-xs font-semibold text-[#087F2E]">Rumus Keliling</div>
                <div className="font-mono font-bold text-[#0A2616]">K = 2 × (p + l)</div>
              </div>
              <div className="rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5">
                <div className="text-xs font-semibold text-[#0D6ECD]">Rumus Luas</div>
                <div className="font-mono font-bold text-[#0A2616]">L = p × l</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-[#0A2616] mb-3">
            Visualisasi Interaktif Persegi Panjang
          </h3>
          <InteractiveRectangleVisualizer />
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={isRectDone}
            onClick={() =>
              completeActivity('materi_p1_persegipanjang', 'Menyelesaikan Materi Persegi Panjang (Pertemuan 1)', 10)
            }
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
              isRectDone
                ? 'bg-[#E8FFEE] border border-[#47FF75] text-[#087F2E] cursor-default'
                : 'bg-[#2599FF] text-white hover:bg-[#0D82EB] cursor-pointer'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>
              {isRectDone
                ? 'Materi Persegi Panjang Sudah Ditandai Selesai'
                : 'Tandai Materi Persegi Panjang Selesai (+10 XP)'}
            </span>
          </button>
        </div>
      </section>

      {/* 4. CONTOH SOAL */}
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-bold text-[#6E4E00]">04. Contoh Soal & Pembahasan</span>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            Berlatih Menghitung Keliling dan Luas
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contoh 1: Soal Biasa */}
          <div className="rounded-2xl border-2 border-[#47FF75] bg-white p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wide text-[#087F2E]">Contoh Soal 1 (Dasar)</div>
            <p className="font-semibold text-[#0A2616]">
              Sebuah persegi memiliki panjang sisi 8 cm. Tentukan keliling dan luasnya!
            </p>
            <div className="space-y-1.5 text-sm text-[#1F3B2B] pt-1">
              <p><strong>Diketahui:</strong> Panjang sisi (s) = 8 cm</p>
              <p><strong>Ditanyakan:</strong> Keliling (K) dan Luas (L)</p>
              <p><strong>Rumus:</strong> K = 4 × s dan L = s × s</p>
              <div className="rounded-xl bg-[#E8FFEE] border border-[#47FF75] p-3 font-mono text-xs sm:text-sm space-y-1">
                <div>K = 4 × 8 cm = 32 cm</div>
                <div>L = 8 cm × 8 cm = 64 cm²</div>
              </div>
              <p><strong>Jawaban Akhir:</strong> Keliling persegi adalah <strong>32 cm</strong> dan luasnya <strong>64 cm²</strong>.</p>
            </div>
          </div>

          {/* Contoh 2: Kontekstual Islami */}
          <div className="rounded-2xl border-2 border-[#2599FF] bg-white p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wide text-[#0D6ECD]">Contoh Soal 2 (Kontekstual Islami)</div>
            <p className="font-semibold text-[#0A2616]">
              Sebuah lantai musala berbentuk persegi memiliki panjang sisi 12 meter. Pengurus musala ingin memasang
              pembatas dekoratif di sepanjang tepi lantai dan memasang keramik pada seluruh permukaannya. Tentukan panjang
              pembatas yang diperlukan dan luas lantai yang akan dipasangi keramik!
            </p>
            <div className="space-y-1.5 text-sm text-[#1F3B2B] pt-1">
              <p><strong>Diketahui:</strong> Bentuk lantai = persegi, sisi (s) = 12 m</p>
              <p><strong>Ditanyakan:</strong> Panjang pembatas tepi (Keliling) dan luas keramik (Luas)</p>
              <p><strong>Rumus:</strong> K = 4 × s dan L = s × s</p>
              <div className="rounded-xl bg-[#EAF5FF] border border-[#2599FF] p-3 font-mono text-xs sm:text-sm space-y-1">
                <div>Panjang pembatas (K) = 4 × 12 m = 48 m</div>
                <div>Luas lantai (L) = 12 m × 12 m = 144 m²</div>
              </div>
              <p>
                <strong>Jawaban Akhir:</strong> Panjang pembatas tepi yang diperlukan adalah <strong>48 meter</strong>,
                dan luas lantai yang dipasangi keramik adalah <strong>144 m²</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MATEMATIKA DALAM CAHAYA AL-QUR'AN */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-gradient-to-br from-[#E8FFEE] via-white to-[#FFF6C7] p-6 sm:p-8 space-y-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
            05. Integrasi Nilai Al-Qur’an
          </span>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            MATEMATIKA DALAM CAHAYA AL-QUR’AN
          </h2>
        </div>

        <div className="rounded-2xl bg-white border-2 border-[#47FF75] p-5 sm:p-6 space-y-4">
          <p className="font-arabic text-3xl text-right leading-loose text-[#0A2616]">
            إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ
          </p>
          <div className="text-sm font-bold text-[#087F2E]">QS. Al-Qamar (54): 49</div>
          <p className="text-base font-semibold text-[#0A2616]">
            Terjemahan: “Sesungguhnya Kami menciptakan segala sesuatu menurut ukuran.”
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm text-[#1F3B2B] leading-relaxed">
            <div className="rounded-xl bg-[#E8FFEE]/60 p-4 border border-[#47FF75]">
              <strong className="block text-[#0A2616] mb-1">Konteks & Ringkasan Tafsir</strong>
              <p>
                Ayat ini menegaskan kekuasaan Allah SWT yang menciptakan seluruh alam semesta menurut ukuran, ketetapan,
                dan keseimbangan yang tepat (<em>qadar</em>), bukan secara acak.
              </p>
              <p className="mt-2 text-xs font-semibold text-[#087F2E]">
                Sumber: Tafsir Kementerian Agama RI & Tafsir Ibnu Katsir
              </p>
            </div>
            <div className="rounded-xl bg-[#EAF5FF]/70 p-4 border border-[#2599FF]">
              <strong className="block text-[#0A2616] mb-1">Hubungan dengan Pembelajaran & Refleksi</strong>
              <p>
                Al-Qur’an tidak mengajarkan rumus luas atau keliling persegi secara langsung. Namun pesan ayat ini
                menginspirasi kita menghargai <strong>keteraturan dan ketelitian ukuran</strong>. Pada persegi dan persegi
                panjang, kesesuaian ukuran sisi dan sudut 90° membuat bangunan musala berdiri rapi dan kokoh.
              </p>
            </div>
          </div>
        </div>
      </section>

      <InspirationBanner compact />

      {/* 6. AKSI LANJUT PERTEMUAN 1 */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[#0A2616]">Langkah Berikutnya setelah Pertemuan 1</h3>
          <p className="text-sm text-[#294836]">
            Buka Kartu Hikmah, uji pemahamanmu melalui Kuis Pertemuan 1 (10 soal), lalu tuliskan refleksimu!
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setCurrentPage('wisdom')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D99B00] bg-[#FFDE59] px-4 py-2.5 text-sm font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Kartu Hikmah</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('history')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-white px-4 py-2.5 text-sm font-bold text-[#0D6ECD] hover:bg-[#EAF5FF] transition-colors cursor-pointer"
          >
            <IslamicMosqueIcon className="h-4 w-4" />
            <span>Sejarah Geometri Islam</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('quiz1')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-2.5 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Kuis Pertemuan 1</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('reflection')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5 text-sm font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white transition-colors cursor-pointer"
          >
            <MessageSquareHeart className="h-4 w-4" />
            <span>Isi Refleksi</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('meeting2')}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
              isMeeting2Unlocked
                ? 'border-[#12B83E] bg-[#E8FFEE] text-[#087F2E] hover:bg-[#47FF75] hover:text-[#082912]'
                : 'border-[#D99B00] bg-[#FFF6C7] text-[#4A3400] hover:bg-[#FFDE59]'
            }`}
          >
            {!isMeeting2Unlocked && <Lock className="h-4 w-4" />}
            <span>{isMeeting2Unlocked ? 'Lanjut ke Pertemuan 2' : 'Pertemuan 2 (Terkunci)'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
