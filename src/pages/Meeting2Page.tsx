import React from 'react';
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
  InteractiveProtractorVisualizer,
  InteractiveTriangleVisualizer,
} from '../components/GeometricVisuals';
import { BismillahGate } from '../components/BismillahGate';
import { InspirationBanner } from '../components/InspirationBanner';
import { Meeting2LockedView } from '../components/Meeting2LockedView';
import { YoutubeVideoSection } from '../components/YoutubeVideoSection';
import { useLearning } from '../context/LearningContext';

export const Meeting2Page: React.FC = () => {
  const { state, completeActivity, setCurrentPage, isMeeting2Unlocked, isMeeting3Unlocked } = useLearning();

  if (!isMeeting2Unlocked) {
    return <Meeting2LockedView />;
  }

  const isTriDone = state.completedActivities.includes('materi_p2_segitiga');
  const isAngleDone = state.completedActivities.includes('materi_p2_sudut');

  return (
    <div className="space-y-10">
      {/* Header Banner */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
              Pertemuan 2 · Materi Bangun Datar Kelas VII
            </span>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
              PERTEMUAN 2 – MENJELAJAHI SEGITIGA DAN EKSPLORASI SUDUT
            </h1>
            <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#294836]">
              Kenali jenis-jenis segitiga berdasarkan panjang sisi dan besar sudutnya, sifat jumlah sudut dalam 180°,
              serta busur eksplorasi sudut (lancip, siku-siku, tumpul, lurus, dan refleks).
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-3 text-center">
            <div className="text-xs font-semibold text-[#0D6ECD]">Progres Materi</div>
            <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">
              {(isTriDone ? 1 : 0) + (isAngleDone ? 1 : 0)}/2 Selesai
            </div>
          </div>
        </div>
      </section>

      {/* Adab Sebelum Belajar: Bismillah */}
      <BismillahGate title="Pertemuan 2 – Segitiga & Eksplorasi Sudut" />

      {/* Ayat Pembuka Awal Materi & Kaitannya */}
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-gradient-to-br from-white via-[#FFF6C7]/55 to-[#EAF5FF]/60 p-6 sm:p-7 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
          Ayat Pembuka Awal Materi & Kaitannya dengan Geometri
        </div>
        <p className="font-arabic text-2xl sm:text-3xl text-right leading-loose text-[#0A2616]">
          سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى ۝ الَّذِي خَلَقَ فَسَوَّىٰ ۝ وَالَّذِي قَدَّرَ فَهَدَىٰ
        </p>
        <p className="text-sm sm:text-base font-bold text-[#0A2616]">
          “Sucikanlah nama Tuhanmu Yang Maha Tinggi, yang menciptakan dan menyempurnakan (penciptaan-Nya), dan yang
          menentukan kadar (masing-masing) dan memberi petunjuk.”
          <span className="ml-2 text-xs font-semibold text-[#426352]">(QS. Al-A’la [87]: 1–3 · Kemenag RI)</span>
        </p>
        <div className="rounded-2xl bg-white border border-[#2599FF] p-4 text-sm leading-relaxed text-[#1F3B2B]">
          <strong className="text-[#0D6ECD]">Kaitannya dengan Materi Pertemuan 2:</strong> Allah SWT menciptakan dan
          menyempurnakan setiap bentuk dengan kadar yang serasi. Dalam materi <strong>segitiga</strong> dan{' '}
          <strong>sudut</strong>, keserasian kadar sudut (seperti jumlah ketiga sudut dalam segitiga yang selalu tepat
          180°) membuat konstruksi atap pelana dan pucuk bintang masjid kokoh dan seimbang.
        </div>
      </section>

      {/* VIDEO PEMBELAJARAN YOUTUBE */}
      <YoutubeVideoSection meeting="p2" />

      {/* 1. MATERI SEGITIGA */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-[#087F2E]">01. Materi Pokok Pertama</span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Bangun Datar Segitiga
            </h2>
          </div>
          {isTriDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087F2E]">
              <CheckCircle2 className="h-4 w-4" /> Materi Segitiga Tuntas (+10 XP)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#1F3B2B] leading-relaxed">
          <div className="space-y-3">
            <div>
              <h3 className="font-display text-base font-bold text-[#0A2616]">Pengertian & Unsur Segitiga</h3>
              <p className="mt-1">
                <strong>Segitiga</strong> adalah bangun datar tertutup yang dibentuk oleh <strong>3 sisi</strong> berupa
                ruas garis lurus dan memiliki <strong>3 titik sudut</strong>. Jumlah besar ketiga sudut dalam segitiga
                selalu tepat <strong>180°</strong>.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0A2616]">Jenis Berdasarkan Panjang Sisi</h3>
              <ul className="mt-1 list-disc pl-5 space-y-1">
                <li><strong>Segitiga Sama Sisi:</strong> Ketiga sisinya sama panjang, ketiga sudutnya 60°.</li>
                <li><strong>Segitiga Sama Kaki:</strong> Memiliki 2 sisi sama panjang dan 2 sudut alas sama besar.</li>
                <li><strong>Segitiga Sembarang:</strong> Ketiga sisi berbeda panjang dan ketiga sudut berbeda besar.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h3 className="font-display text-base font-bold text-[#0A2616]">Jenis Berdasarkan Besar Sudut</h3>
              <ul className="mt-1 list-disc pl-5 space-y-1">
                <li><strong>Segitiga Lancip:</strong> Ketiga sudutnya berukuran kurang dari 90°.</li>
                <li><strong>Segitiga Siku-Siku:</strong> Salah satu sudutnya berukuran tepat 90°.</li>
                <li><strong>Segitiga Tumpul:</strong> Salah satu sudutnya berukuran lebih dari 90° (antara 90° dan 180°).</li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl border border-[#47FF75] bg-[#E8FFEE] p-3.5">
                <div className="text-xs font-semibold text-[#087F2E]">Rumus Keliling</div>
                <div className="font-mono font-bold text-[#0A2616]">K = a + b + c</div>
              </div>
              <div className="rounded-xl border border-[#FFDE59] bg-[#FFF6C7] p-3.5">
                <div className="text-xs font-semibold text-[#6E4E00]">Rumus Luas</div>
                <div className="font-mono font-bold text-[#0A2616]">L = ½ × a × t</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-[#0A2616] mb-3">
            Visualisasi Interaktif Segitiga (Pilih Keenam Jenisnya)
          </h3>
          <InteractiveTriangleVisualizer />
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={isTriDone}
            onClick={() => completeActivity('materi_p2_segitiga', 'Menyelesaikan Materi Segitiga (Pertemuan 2)', 10)}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
              isTriDone
                ? 'bg-[#E8FFEE] border border-[#47FF75] text-[#087F2E] cursor-default'
                : 'bg-[#47FF75] border border-[#12B83E] text-[#082912] hover:bg-[#2CEB5D] cursor-pointer'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>{isTriDone ? 'Materi Segitiga Sudah Ditandai Selesai' : 'Tandai Materi Segitiga Selesai (+10 XP)'}</span>
          </button>
        </div>
      </section>

      {/* 2. EKSPLORASI SUDUT */}
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-[#6E4E00]">02. Laboratorium Busur Sudut</span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Eksplorasi Jenis-Jenis Sudut & Jumlah Sudut Segitiga 180°
            </h2>
            <p className="mt-1 text-sm text-[#294836]">
              Geser busur derajat di bawah ini untuk membedakan sudut lancip, siku-siku, tumpul, lurus, dan refleks.
            </p>
          </div>
          {isAngleDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087F2E]">
              <CheckCircle2 className="h-4 w-4" /> Eksplorasi Sudut Tuntas (+10 XP)
            </span>
          )}
        </div>

        <InteractiveProtractorVisualizer />

        <div className="flex justify-end">
          <button
            type="button"
            disabled={isAngleDone}
            onClick={() => completeActivity('materi_p2_sudut', 'Menyelesaikan Eksplorasi Sudut (Pertemuan 2)', 10)}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
              isAngleDone
                ? 'bg-[#E8FFEE] border border-[#47FF75] text-[#087F2E] cursor-default'
                : 'bg-[#FFDE59] border border-[#D99B00] text-[#2B2100] hover:bg-[#FFD224] cursor-pointer'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>
              {isAngleDone ? 'Eksplorasi Sudut Sudah Ditandai Selesai' : 'Tandai Eksplorasi Sudut Selesai (+10 XP)'}
            </span>
          </button>
        </div>
      </section>

      {/* 3. CONTOH SOAL */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-bold text-[#087F2E]">03. Contoh Soal & Pembahasan</span>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            Menghitung Keliling, Luas, dan Sudut Segitiga
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Contoh 1 */}
          <div className="rounded-2xl border-2 border-[#47FF75] bg-white p-5 space-y-2.5 text-sm text-[#1F3B2B]">
            <div className="text-xs font-bold uppercase text-[#087F2E]">Contoh 1 (Keliling Segitiga)</div>
            <p className="font-semibold text-[#0A2616]">
              Sebuah segitiga memiliki panjang sisi 6 cm, 8 cm, dan 10 cm. Tentukan keliling segitiga tersebut!
            </p>
            <p><strong>Diketahui:</strong> a = 6 cm, b = 8 cm, c = 10 cm</p>
            <p><strong>Ditanyakan:</strong> Keliling (K)</p>
            <p><strong>Rumus:</strong> K = a + b + c</p>
            <div className="rounded-xl bg-[#E8FFEE] border border-[#47FF75] p-2.5 font-mono text-xs">
              K = 6 + 8 + 10 = 24 cm
            </div>
            <p><strong>Jawaban:</strong> Keliling segitiga adalah <strong>24 cm</strong>.</p>
          </div>

          {/* Contoh 2 */}
          <div className="rounded-2xl border-2 border-[#FFDE59] bg-white p-5 space-y-2.5 text-sm text-[#1F3B2B]">
            <div className="text-xs font-bold uppercase text-[#6E4E00]">Contoh 2 (Ornamen Segitiga Masjid)</div>
            <p className="font-semibold text-[#0A2616]">
              Sebuah ornamen dinding masjid berbentuk segitiga sama sisi dengan panjang sisi 20 cm. Pengrajin ingin
              memasang bingkai di sekeliling ornamen tersebut. Tentukan panjang bingkai yang diperlukan!
            </p>
            <p><strong>Diketahui:</strong> Segitiga sama sisi, s = 20 cm</p>
            <p><strong>Ditanyakan:</strong> Panjang bingkai (Keliling)</p>
            <p><strong>Rumus:</strong> K = 3 × s</p>
            <div className="rounded-xl bg-[#FFF6C7] border border-[#FFDE59] p-2.5 font-mono text-xs">
              K = 3 × 20 cm = 60 cm
            </div>
            <p><strong>Jawaban:</strong> Panjang bingkai yang diperlukan adalah <strong>60 cm</strong>.</p>
          </div>

          {/* Contoh 3 */}
          <div className="rounded-2xl border-2 border-[#2599FF] bg-white p-5 space-y-2.5 text-sm text-[#1F3B2B]">
            <div className="text-xs font-bold uppercase text-[#0D6ECD]">Contoh 3 (Sudut & Luas Segitiga)</div>
            <p className="font-semibold text-[#0A2616]">
              Sebuah panji segitiga memiliki sudut 75° dan 55°, dengan alas 16 cm dan tinggi 9 cm. Tentukan sudut
              ketiga dan luas panji tersebut!
            </p>
            <p><strong>Diketahui:</strong> ∠A = 75°, ∠B = 55°, a = 16 cm, t = 9 cm</p>
            <p><strong>Ditanyakan:</strong> ∠C dan Luas (L)</p>
            <p><strong>Rumus:</strong> ∠C = 180° − (∠A + ∠B), L = ½ × a × t</p>
            <div className="rounded-xl bg-[#EAF5FF] border border-[#2599FF] p-2.5 font-mono text-xs">
              ∠C = 180° − 130° = 50°{'\n'}
              L = ½ × 16 × 9 = 72 cm²
            </div>
            <p><strong>Jawaban:</strong> Sudut ketiga <strong>50°</strong> dan luas <strong>72 cm²</strong>.</p>
          </div>
        </div>
      </section>

      {/* 4. MATEMATIKA DALAM CAHAYA AL-QUR'AN */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-gradient-to-br from-[#EAF5FF] via-white to-[#E8FFEE] p-6 sm:p-8 space-y-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
            04. Integrasi Nilai Al-Qur’an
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
              <strong className="block text-[#0A2616] mb-1">Hubungan dengan Segitiga & Sudut</strong>
              <p>
                Keseimbangan pada segitiga sama sisi (ketiga sudut 60°) dan ketetapan jumlah sudut 180° mencerminkan
                keserasian hukum ciptaan Allah SWT.
              </p>
            </div>
          </div>
        </div>
      </section>

      <InspirationBanner compact />

      {/* 5. AKSI LANJUT PERTEMUAN 2 */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[#0A2616]">Langkah Berikutnya setelah Pertemuan 2</h3>
          <p className="text-sm text-[#294836]">
            Selesaikan Kuis Pertemuan 2 (10 soal) dan tandai selesai kedua materi di atas untuk membuka{' '}
            <strong>Pertemuan 3 (Segi Banyak)</strong>!
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setCurrentPage('quiz2')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2599FF] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Kuis Pertemuan 2</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('meeting3')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
              isMeeting3Unlocked
                ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912] hover:bg-[#2CEB5D]'
                : 'bg-[#FFDE59] border border-[#D99B00] text-[#2B2100] hover:bg-[#FFD224]'
            }`}
          >
            {!isMeeting3Unlocked && <Lock className="h-4 w-4" />}
            <span>{isMeeting3Unlocked ? 'Lanjut ke Pertemuan 3' : 'Pertemuan 3 (Terkunci)'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('reflection')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#12B83E] bg-[#E8FFEE] px-4 py-2.5 text-sm font-bold text-[#087F2E] hover:bg-[#47FF75] hover:text-[#082912] transition-colors cursor-pointer"
          >
            <MessageSquareHeart className="h-4 w-4" />
            <span>Refleksi Pertemuan 2</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('missions')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-[#EAF5FF] px-4 py-2.5 text-sm font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white transition-colors cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Misi Geometri</span>
          </button>
        </div>
      </section>
    </div>
  );
};
