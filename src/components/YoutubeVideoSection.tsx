import React from 'react';
import { ExternalLink, PlayCircle, Youtube } from 'lucide-react';

interface VideoLinkItem {
  title: string;
  description: string;
  url: string;
  badge: string;
}

const MEETING_VIDEOS: Record<'p1' | 'p2' | 'p3', VideoLinkItem[]> = {
  p1: [
    {
      title: 'Bangun Datar: Persegi dan Persegi Panjang',
      description: 'Penjelasan sifat-sifat, unsur, rumus keliling dan luas persegi serta persegi panjang untuk Kelas VII SMP.',
      url: 'https://www.youtube.com/watch?v=7_AeWMN1_z4',
      badge: 'Video Utama',
    },
    {
      title: 'Segi Empat Kelas 7: Persegi, Persegi Panjang & Contoh Soal',
      description: 'Perbandingan ciri persegi dan persegi panjang disertai pembahasan soal langkah demi langkah.',
      url: 'https://www.youtube.com/watch?v=p4UICZACL6M',
      badge: 'Latihan Soal',
    },
    {
      title: 'Jelajahi Video Lainnya: Persegi & Persegi Panjang Kelas 7',
      description: 'Kumpulan video pembelajaran matematika Kelas VII SMP tentang keliling dan luas persegi serta persegi panjang.',
      url: 'https://www.youtube.com/results?search_query=matematika+kelas+7+persegi+dan+persegi+panjang',
      badge: 'Referensi Tambahan',
    },
  ],
  p2: [
    {
      title: 'Segitiga Kelas 7 SMP: Konsep, Jenis, Keliling & Luas',
      description: 'Pembahasan lengkap jenis segitiga berdasarkan sisi dan sudut, jumlah sudut 180°, serta cara menghitung luasnya.',
      url: 'https://www.youtube.com/watch?v=Nak8kTp7Bd8',
      badge: 'Video Utama',
    },
    {
      title: 'Video Belajar: Jenis Segitiga & Besar Sudut (180°)',
      description: 'Temukan penjelasan visual cara mencari besar sudut yang belum diketahui pada berbagai jenis segitiga.',
      url: 'https://www.youtube.com/results?search_query=matematika+kelas+7+jenis+dan+sudut+segitiga',
      badge: 'Topik Sudut',
    },
    {
      title: 'Video Belajar: Keliling & Luas Segitiga Serta Sudut Istimewa',
      description: 'Latihan soal menghitung keliling, luas segitiga siku-siku, sama kaki, dan klasifikasi sudut lancip, siku-siku, serta tumpul.',
      url: 'https://www.youtube.com/results?search_query=matematika+kelas+7+luas+dan+keliling+segitiga',
      badge: 'Latihan Soal',
    },
  ],
  p3: [
    {
      title: 'Segi Banyak (Poligon) Beraturan & Tidak Beraturan',
      description: 'Pelajari ciri segi lima, segi enam, segi delapan, serta perbedaannya dengan bangun bersisi lengkung.',
      url: 'https://www.youtube.com/results?search_query=segi+banyak+beraturan+dan+tidak+beraturan+matematika',
      badge: 'Video Utama',
    },
    {
      title: 'Keliling & Jumlah Sudut Dalam Segi Banyak (Segi-n)',
      description: 'Cara menghitung keliling segi-n beraturan (K = n × s) dan jumlah sudut dalam memakai rumus (n − 2) × 180°.',
      url: 'https://www.youtube.com/results?search_query=jumlah+sudut+dalam+segi+banyak+poligon+matematika',
      badge: 'Rumus & Sudut',
    },
    {
      title: 'Ornamen Geometri Islam & Pola Bintang Masjid',
      description: 'Mengamati keindahan susunan segi enam, segi delapan, dan bintang Islam (Rub el Hizb) dalam arsitektur masjid.',
      url: 'https://www.youtube.com/results?search_query=geometri+islami+ornamen+masjid+poligon',
      badge: 'Wawasan Islami',
    },
  ],
};

interface YoutubeVideoSectionProps {
  meeting: 'p1' | 'p2' | 'p3';
}

export const YoutubeVideoSection: React.FC<YoutubeVideoSectionProps> = ({ meeting }) => {
  const videos = MEETING_VIDEOS[meeting];
  const heading =
    meeting === 'p1'
      ? 'Video Pembelajaran YouTube · Pertemuan 1'
      : meeting === 'p2'
      ? 'Video Pembelajaran YouTube · Pertemuan 2'
      : 'Video Pembelajaran YouTube · Pertemuan 3';

  return (
    <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFDE59] border border-[#D99B00] text-[#2B2100]">
            <Youtube className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
              Belajar Melalui Video
            </span>
            <h2 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              {heading}
            </h2>
            <p className="mt-1 text-sm text-[#294836]">
              Tonton video penjelasan di YouTube di bawah ini untuk memperkuat pemahamanmu sebelum atau sesudah
              membaca rangkuman materi.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {videos.map((video, idx) => (
          <div
            key={idx}
            className="rounded-2xl border-2 border-[#EAF5FF] bg-[#EAF5FF]/40 p-5 flex flex-col justify-between gap-4 hover:border-[#2599FF] transition-colors"
          >
            <div className="space-y-2">
              <span className="inline-block rounded-lg bg-[#FFDE59] border border-[#D99B00] px-2.5 py-0.5 text-[11px] font-bold text-[#2B2100]">
                {video.badge}
              </span>
              <h3 className="font-display text-base font-bold text-[#0A2616] leading-snug">
                {video.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#294836]">{video.description}</p>
            </div>

            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2599FF] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors"
            >
              <PlayCircle className="h-4 w-4 shrink-0" />
              <span>Tonton di YouTube</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
