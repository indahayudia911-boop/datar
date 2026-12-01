import React from 'react';
import { Lightbulb, Menu, SlidersHorizontal } from 'lucide-react';
import {
  IslamicArchIcon,
  IslamicBookIcon,
  IslamicCalcIcon,
  IslamicCrescentIcon,
  IslamicLanternIcon,
  IslamicMosqueIcon,
  IslamicScrollChartIcon,
  IslamicStarIcon,
} from '../components/IslamicIcons';
import { useLearning } from '../context/LearningContext';

const GUIDE_STEPS = [
  {
    title: '1. Cara Mengakses Menu',
    desc: 'Gunakan bilah navigasi di bagian atas untuk berpindah ke Beranda, Pertemuan 1, Pertemuan 2, Pertemuan 3, Eksplorasi, Kalkulator, Misi, Game, dan menu lainnya pada tombol "Menu Lainnya". Pada ponsel, ketuk ikon garis tiga di pojok kanan atas.',
    icon: Menu,
    bg: 'bg-[#E8FFEE] text-[#087F2E]',
  },
  {
    title: '2. Cara Mempelajari Materi (3 Pertemuan)',
    desc: 'Mulailah dari Pertemuan 1 (Persegi & Persegi Panjang), lanjutkan ke Pertemuan 2 (Segitiga & Sudut), lalu buka Pertemuan 3 (Segi Banyak & Ornamen Islam). Klik "Tandai Materi Selesai" untuk mencatat progres dan meraih XP.',
    icon: IslamicBookIcon,
    bg: 'bg-[#EAF5FF] text-[#0D6ECD]',
  },
  {
    title: '3. Cara Menggunakan Visualisasi Interaktif',
    desc: 'Geser slider panjang, lebar, skala, atau besar sudut pada gambar bangun datar. Kamu bisa menyalakan/mematikan garis diagonal dan memilih jenis segitiga atau segi banyak beraturan/tidak beraturan untuk melihat perubahan keliling dan luas secara langsung.',
    icon: SlidersHorizontal,
    bg: 'bg-[#FFDE59] text-[#2B2100]',
  },
  {
    title: '4. Cara Menggunakan Kalkulator Geometri',
    desc: 'Buka menu Kalkulator Geometri, pilih bangun datar, lalu masukkan ukuran sisi, panjang, lebar, alas, atau tinggi. Klik tombol "Hitung" untuk melihat rumus, langkah penyelesaian bertahap, serta hasil keliling dan luas.',
    icon: IslamicCalcIcon,
    bg: 'bg-[#E8FFEE] text-[#087F2E]',
  },
  {
    title: '5. Cara Menjalankan Misi Geometri',
    desc: 'Di menu Misi Geometri, berperanlah sebagai penjelajah! Klik bagian arsitektur masjid pada gambar interaktif atau selesaikan tantangan arsitek cilik untuk mendapat umpan balik konsep dan hadiah +20 XP per misi.',
    icon: IslamicStarIcon,
    bg: 'bg-[#EAF5FF] text-[#0D6ECD]',
  },
  {
    title: '6. Cara Mengerjakan Kuis Evaluasi',
    desc: 'Masukkan namamu (atau gunakan nama default "Hamba Allah") sebelum memulai Kuis Pertemuan 1, 2, atau 3 (masing-masing 10 soal). Pilih jawaban pilihan ganda atau ketik angka jawaban untuk soal perhitungan, lalu tekan "Periksa Jawaban".',
    icon: IslamicArchIcon,
    bg: 'bg-[#FFDE59] text-[#2B2100]',
  },
  {
    title: '7. Cara Menggunakan Fitur Clue (Petunjuk)',
    desc: 'Jika jawabanmu belum tepat, sistem tidak langsung membocorkan kunci jawaban. Klik tombol "Lihat Petunjuk" (Tahap 1) untuk membaca arahan berpikir agar kamu bisa mencoba menjawab kembali.',
    icon: Lightbulb,
    bg: 'bg-[#E8FFEE] text-[#087F2E]',
  },
  {
    title: '8. Cara Melihat Pembahasan Lengkap',
    desc: 'Apabila masih kesulitan setelah membaca petunjuk, tekan tombol "Lihat Pembahasan" (Tahap 2). Kamu akan melihat uraian Diketahui, Ditanyakan, Rumus, Langkah Penyelesaian, dan Jawaban Akhir sebelum lanjut ke soal berikutnya.',
    icon: IslamicLanternIcon,
    bg: 'bg-[#EAF5FF] text-[#0D6ECD]',
  },
  {
    title: '9. Cara Mengisi Refleksi Diri',
    desc: 'Di akhir pertemuan atau melalui menu Refleksi, tuliskan apa yang kamu pelajari, bagian yang mudah atau sulit, serta hikmah Islami yang kamu rasakan. Tidak ada nilai benar/salah untuk pendapat pribadimu!',
    icon: IslamicCrescentIcon,
    bg: 'bg-[#FFDE59] text-[#2B2100]',
  },
  {
    title: '10. Cara Mendapatkan XP dan Lencana',
    desc: 'XP hanya diberikan dari aktivitas belajar nyata: menuntaskan materi (+10 XP + bonus tuntas), menyelesaikan misi (+20 XP), menuntaskan kuis (+30 XP), membuka Kartu Hikmah (+5 XP), dan mengisi refleksi (+10 XP). XP tidak bisa digandakan dengan mengklik tombol yang sama.',
    icon: IslamicMosqueIcon,
    bg: 'bg-[#E8FFEE] text-[#087F2E]',
  },
  {
    title: '11. Cara Melihat Rekap Nilai',
    desc: 'Buka menu Rekap Nilai (atau klik profilmu di kanan atas navbar) untuk melihat tabel nilai Pertemuan 1, 2, dan 3, rata-rata, jumlah clue, grafik perkembangan, riwayat refleksi, serta mengunduh laporan dalam format CSV.',
    icon: IslamicScrollChartIcon,
    bg: 'bg-[#EAF5FF] text-[#0D6ECD]',
  },
];

export const GuidePage: React.FC = () => {
  const { setCurrentPage } = useLearning();

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
              Panduan Penuntut Ilmu SMP Kelas VII
            </span>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
              Petunjuk Penggunaan GEOMETRI ISLAMI
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#294836]">
              Ikuti panduan singkat berikut agar kamu dapat memanfaatkan seluruh fitur simulasi, misi, kuis, dan
              refleksi dengan maksimal.
            </p>
          </div>
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFDE59] border border-[#D99B00] text-[#2B2100]">
            <IslamicLanternIcon className="h-9 w-9" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {GUIDE_STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="flex items-start gap-4 rounded-2xl border-2 border-[#E8FFEE] bg-white p-5"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${step.bg}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-[#0A2616]">{step.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#294836]">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#2599FF] bg-[#EAF5FF] p-6">
        <div>
          <h3 className="font-display text-lg font-bold text-[#0A2616]">Sudah siap memulai perjalanan belajarmu?</h3>
          <p className="text-sm text-[#1F3B2B]">
            Kenali terlebih dahulu Tujuan Pembelajaran atau langsung masuk ke Pertemuan 1.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setCurrentPage('objectives')}
            className="rounded-xl border border-[#2599FF] bg-white px-4 py-2.5 text-sm font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white transition-colors cursor-pointer"
          >
            Lihat Tujuan Pembelajaran
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('meeting1')}
            className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-2.5 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
          >
            Masuk ke Pertemuan 1
          </button>
        </div>
      </div>
    </div>
  );
};
