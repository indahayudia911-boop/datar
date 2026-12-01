import React from 'react';
import { IslamicCrescentIcon } from './IslamicIcons';
import { PageId } from '../types/learning';

interface MenuVerseData {
  menuLabel: string;
  arabic: string;
  translation: string;
  surah: string;
  connection: string;
}

const MENU_VERSES: Partial<Record<PageId, MenuVerseData>> = {
  guide: {
    menuLabel: 'Petunjuk Penggunaan',
    arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
    translation: '“Tunjukilah kami jalan yang lurus.”',
    surah: 'QS. Al-Fatihah [1]: 6 · Kemenag RI',
    connection:
      'Setiap langkah belajar membutuhkan petunjuk yang jelas agar perjalanan menuntut ilmu menjadi terarah, tertib, dan penuh keberkahan.',
  },
  objectives: {
    menuLabel: 'Tujuan Pembelajaran',
    arabic: 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ',
    translation:
      '“...Allah akan mengangkat (derajat) orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu beberapa derajat.”',
    surah: 'QS. Al-Mujadilah [58]: 11 · Kemenag RI',
    connection:
      'Menetapkan tujuan belajar yang jelas adalah bagian dari niat mulia menuntut ilmu agar derajat keimanan dan pengetahuan kita meningkat.',
  },
  explore: {
    menuLabel: 'Eksplorasi Bangun Datar',
    arabic: 'وَالْأَرْضَ مَدَدْنَاهَا وَأَلْقَيْنَا فِيهَا رَوَاسِيَ وَأَنبَتْنَا فِيهَا مِن كُلِّ شَيْءٍ مَّوْزُونٍ',
    translation:
      '“Dan Kami telah menghamparkan bumi dan Kami pancangkan padanya gunung-gunung serta Kami tumbuhkan di sana segala sesuatu menurut ukuran.”',
    surah: 'QS. Al-Hijr [15]: 19 · Kemenag RI',
    connection:
      'Eksplorasi bentuk persegi, persegi panjang, segitiga, dan segi banyak mengajak kita mengagumi keteraturan ukuran ciptaan Allah SWT.',
  },
  calculator: {
    menuLabel: 'Kalkulator Geometri',
    arabic: 'هُوَ الَّذِي جَعَلَ الشَّمْسَ ضِيَاءً وَالْقَمَرَ نُورًا وَقَدَّرَهُ مَنَازِلَ لِتَعْلَمُوا عَدَدَ السِّنِينَ وَالْحِسَابَ',
    translation:
      '“Dialah yang menjadikan matahari bersinar dan bulan bercahaya, dan Dialah yang menetapkan tempat-tempat orbitnya, agar kamu mengetahui bilangan tahun dan perhitungan (waktu).”',
    surah: 'QS. Yunus [10]: 5 · Kemenag RI',
    connection:
      'Ketelitian menghitung keliling, luas, dan besar sudut melatih kemampuan hisab (perhitungan) yang jujur dan cermat dalam kehidupan.',
  },
  missions: {
    menuLabel: 'Misi Geometri',
    arabic: 'فَإِذَا فَرَغْتَ فَانصَبْ',
    translation: '“Maka apabila engkau telah selesai (dari sesuatu urusan), tetaplah bekerja keras (untuk urusan yang lain).”',
    surah: 'QS. Al-Insyirah [94]: 7 · Kemenag RI',
    connection:
      'Menyelesaikan tantangan dan misi geometri satu per satu melatih semangat pantang menyerah, kesungguhan, dan tanggung jawab.',
  },
  wisdom: {
    menuLabel: 'Kartu Hikmah',
    arabic: 'يُؤْتِي الْحِكْمَةَ مَن يَشَاءُ ۚ وَمَن يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا',
    translation:
      '“Dia menganugerahkan hikmah kepada siapa yang Dia kehendaki. Barang siapa diberi hikmah, sungguh dia telah diberi karunia yang banyak.”',
    surah: 'QS. Al-Baqarah [2]: 269 · Kemenag RI',
    connection:
      'Di balik setiap garis, sudut, dan pola bangun datar tersimpan hikmah tentang keseimbangan, keadilan, dan kebesaran Sang Pencipta.',
  },
  history: {
    menuLabel: 'Sejarah Geometri Islam',
    arabic: 'إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ',
    translation:
      '“Sesungguhnya dalam penciptaan langit dan bumi, dan pergantian malam dan siang terdapat tanda-tanda (kebesaran Allah) bagi orang yang berakal.”',
    surah: 'QS. Ali ‘Imran [3]: 190 · Kemenag RI',
    connection:
      'Ayat ini menginspirasi para ilmuwan Muslim (ulul albab) untuk mengembangkan ilmu geometri, arsitektur masjid, dan astronomi.',
  },
  quiz1: {
    menuLabel: 'Kuis Pertemuan 1',
    arabic: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
    translation: '“Dan katakanlah, ‘Ya Tuhanku, tambahkanlah ilmu kepadaku.’”',
    surah: 'QS. Taha [20]: 114 · Kemenag RI',
    connection:
      'Awali kuis dengan doa, ketenangan hati, dan kejujuran. Hasil terbaik lahir dari usaha sungguh-sungguh serta tawakal kepada Allah SWT.',
  },
  quiz2: {
    menuLabel: 'Kuis Pertemuan 2',
    arabic: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
    translation: '“Dan katakanlah, ‘Ya Tuhanku, tambahkanlah ilmu kepadaku.’”',
    surah: 'QS. Taha [20]: 114 · Kemenag RI',
    connection:
      'Awali evaluasi Pertemuan 2 dengan doa agar diberi pemahaman yang jernih dalam menganalisis berbagai jenis segitiga dan besar sudut.',
  },
  quiz3: {
    menuLabel: 'Kuis Pertemuan 3',
    arabic: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
    translation: '“Dan katakanlah, ‘Ya Tuhanku, tambahkanlah ilmu kepadaku.’”',
    surah: 'QS. Taha [20]: 114 · Kemenag RI',
    connection:
      'Awali evaluasi Pertemuan 3 dengan doa dan ketelitian saat menghitung keliling, jumlah sudut segi banyak, dan menganalisis ornamen Islami.',
  },
  scores: {
    menuLabel: 'Rekap Nilai & Profil',
    arabic: 'وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ',
    translation: '“Dan bahwa manusia hanya memperoleh apa yang telah diusahakannya.”',
    surah: 'QS. An-Najm [53]: 39 · Kemenag RI',
    connection:
      'Setiap poin XP, lencana, dan nilai yang tercatat adalah cerminan dari ikhtiar dan ketekunan belajarmu selama ini.',
  },
  reflection: {
    menuLabel: 'Refleksi Pembelajaran',
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ',
    translation:
      '“Wahai orang-orang yang beriman! Bertakwalah kepada Allah dan hendaklah setiap orang memperhatikan apa yang telah diperbuatnya untuk hari esok (akhirat).”',
    surah: 'QS. Al-Hasyr [59]: 18 · Kemenag RI',
    connection:
      'Refleksi (muhasabah) membantu kita meninjau pemahaman hari ini agar semakin siap melangkah pada pembelajaran berikutnya.',
  },
  contact: {
    menuLabel: 'Kontak & Saran',
    arabic: 'وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
    translation: '“...serta saling menasihati untuk kebenaran dan saling menasihati untuk kesabaran.”',
    surah: 'QS. Al-‘Asr [103]: 3 · Kemenag RI',
    connection:
      'Saran dan masukan yang membangun merupakan wujud saling menasihati dalam kebaikan demi perbaikan media pembelajaran ini.',
  },
  meeting2: {
    menuLabel: 'Pertemuan 2 (Segitiga & Sudut)',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    translation: '“Maka sesungguhnya beserta kesulitan ada kemudahan. Sesungguhnya beserta kesulitan ada kemudahan.”',
    surah: 'QS. Al-Insyirah [94]: 5–6 · Kemenag RI',
    connection:
      'Jika Pertemuan 2 masih terkunci, selesaikan langkah Pertemuan 1 dengan sabar dan semangat karena setiap kesungguhan akan membuka kemudahan.',
  },
  meeting3: {
    menuLabel: 'Pertemuan 3 (Segi Banyak & Ornamen Islam)',
    arabic: 'فَإِذَا فَرَغْتَ فَانصَبْ',
    translation: '“Maka apabila engkau telah selesai (dari sesuatu urusan), tetaplah bekerja keras (untuk urusan yang lain).”',
    surah: 'QS. Al-Insyirah [94]: 7 · Kemenag RI',
    connection:
      'Pertemuan 3 terbuka setelah kamu menuntaskan Pertemuan 1 dan Pertemuan 2. Selesaikan langkah sebelumnya dengan sungguh-sungguh untuk mempelajari segi banyak!',
  },
  games: {
    menuLabel: 'Arena Game Geometri Islami',
    arabic: 'فَاسْتَبِقُوا الْخَيْرَاتِ',
    translation: '“Maka berlomba-lombalah kamu dalam berbuat kebaikan.”',
    surah: 'QS. Al-Baqarah [2]: 148 · Kemenag RI',
    connection:
      'Bermain sambil belajar di Arena Game Geometri melatih ketangkasan berpikir, kejujuran, serta semangat berlomba-lomba dalam menuntut ilmu.',
  },
  flashcards: {
    menuLabel: 'Flash Card Geometri Islami',
    arabic: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ',
    translation:
      '“Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan ... Dia mengajarkan manusia apa yang tidak diketahuinya.”',
    surah: 'QS. Al-‘Alaq [96]: 1 & 5 · Kemenag RI',
    connection:
      'Mengulang istilah, rumus, dan sifat bangun datar dengan Flash Card merupakan ikhtiar tekun agar ilmu yang Allah ajarkan melekat kuat dalam ingatan.',
  },
};

interface MenuQuranBannerProps {
  pageId: PageId;
  isMeeting2Unlocked: boolean;
  isMeeting3Unlocked: boolean;
}

export const MenuQuranBanner: React.FC<MenuQuranBannerProps> = ({
  pageId,
  isMeeting2Unlocked,
  isMeeting3Unlocked,
}) => {
  // Home, Meeting 1, unlocked Meeting 2, and unlocked Meeting 3 already have dedicated full Qur'an opening banners inside their pages
  if (
    pageId === 'home' ||
    pageId === 'meeting1' ||
    (pageId === 'meeting2' && isMeeting2Unlocked) ||
    (pageId === 'meeting3' && isMeeting3Unlocked)
  ) {
    return null;
  }

  const verse = MENU_VERSES[pageId];
  if (!verse) return null;

  return (
    <section
      aria-label={`Ayat Al-Qur'an Pembuka ${verse.menuLabel}`}
      className="mb-7 rounded-3xl border-2 border-[#FFDE59] bg-gradient-to-r from-[#FFF6C7]/75 via-white to-[#E8FFEE]/75 p-5 sm:p-6 shadow-xs"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#47FF75] border border-[#12B83E] text-[#082912]">
            <IslamicCrescentIcon className="h-5 w-5" />
          </span>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#087F2E]">
              Ayat Al-Qur’an Pembuka · {verse.menuLabel}
            </div>
            <div className="text-xs font-bold text-[#6E4E00]">{verse.surah}</div>
          </div>
        </div>
        <p className="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#0A2616]">
          {verse.arabic}
        </p>
      </div>

      <div className="mt-3 pt-3 border-t border-[#FFDE59] space-y-1.5">
        <p className="text-xs sm:text-sm font-bold text-[#0A2616]">{verse.translation}</p>
        <p className="text-xs sm:text-sm text-[#1F3B2B] leading-relaxed">
          <strong className="text-[#0D6ECD]">Hikmah Islami:</strong> {verse.connection}
        </p>
      </div>
    </section>
  );
};
