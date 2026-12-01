export type FlashCardShapeType =
  | 'persegi'
  | 'persegi_panjang'
  | 'diagonal'
  | 'sisi_sudut'
  | 'keliling_persegi'
  | 'luas_persegi'
  | 'cari_sisi_persegi'
  | 'keliling_persegipanjang'
  | 'luas_persegipanjang'
  | 'cari_lebar_pp'
  | 'segitiga_samasisi'
  | 'segitiga_samakaki'
  | 'segitiga_sembarang'
  | 'segitiga_siku'
  | 'segitiga_lancip_tumpul'
  | 'jumlah_sudut_segitiga'
  | 'keliling_luas_segitiga'
  | 'segi_lima'
  | 'segi_enam'
  | 'segi_delapan';

export interface FlashCardItem {
  id: string;
  number: number;
  category: 'p1' | 'p2' | 'p3';
  categoryLabel: string;
  term: string;
  questionPrompt: string;
  formula: string;
  summary: string;
  islamicExample: string;
  shapeType: FlashCardShapeType;
}

export const FLASH_CARDS_20: FlashCardItem[] = [
  {
    id: 'fc_1',
    number: 1,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Persegi',
    term: 'Pengertian & Sifat Persegi',
    questionPrompt: 'Apa ciri utama bangun datar Persegi dan bagaimana rumus dasarnya?',
    formula: 'K = 4 × s   |   L = s × s = s²',
    summary:
      'Memiliki 4 sisi sama panjang (AB = BC = CD = DA), 4 sudut siku-siku (90°), dan 4 sumbu simetri lipat.',
    islamicExample: 'Ubin keramik lantai musala tersusun rapat berbentuk persegi untuk meluruskan saf salat.',
    shapeType: 'persegi',
  },
  {
    id: 'fc_2',
    number: 2,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Persegi',
    term: 'Keliling Persegi',
    questionPrompt: 'Bagaimana rumus menghitung Keliling Persegi jika panjang sisinya s?',
    formula: 'K = s + s + s + s = 4 × s',
    summary:
      'Keliling persegi adalah jumlah panjang keempat sisi luarnya. Jika s = 10 cm, maka K = 4 × 10 = 40 cm.',
    islamicExample: 'Menghitung panjang lis kayu pembatas di sekeliling kotak amal atau meja baca persegi.',
    shapeType: 'keliling_persegi',
  },
  {
    id: 'fc_3',
    number: 3,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Persegi',
    term: 'Luas Persegi',
    questionPrompt: 'Bagaimana rumus menghitung Luas permukaan Persegi?',
    formula: 'L = s × s = s²',
    summary:
      'Luas persegi adalah besar daerah di dalam keempat sisinya. Jika sisi meja rehal = 15 cm, maka L = 15 × 15 = 225 cm².',
    islamicExample: 'Menentukan luas permukaan penutup meja rehal Al-Qur’an di perpustakaan masjid.',
    shapeType: 'luas_persegi',
  },
  {
    id: 'fc_4',
    number: 4,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Persegi',
    term: 'Mencari Sisi dari Keliling & Luas Persegi',
    questionPrompt: 'Bagaimana mencari panjang sisi (s) jika Keliling atau Luas persegi sudah diketahui?',
    formula: 's = K ÷ 4   |   s = √L',
    summary:
      'Jika keliling = 36 cm maka s = 36 ÷ 4 = 9 cm. Jika luas = 64 cm² maka s = √64 = 8 cm.',
    islamicExample: 'Menentukan ukuran satu sisi sajadah persegi jika diketahui luas total kainnya.',
    shapeType: 'cari_sisi_persegi',
  },
  {
    id: 'fc_5',
    number: 5,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Persegi Panjang',
    term: 'Pengertian & Sifat Persegi Panjang',
    questionPrompt: 'Apa ciri utama Persegi Panjang serta rumus keliling dan luasnya?',
    formula: 'K = 2 × (p + l)   |   L = p × l',
    summary:
      'Memiliki 2 pasang sisi berhadapan sama panjang dan sejajar (p = panjang, l = lebar) dengan keempat sudut 90°.',
    islamicExample: 'Pintu utama masjid dan bingkai kaligrafi dinding yang tinggi dan simetris.',
    shapeType: 'persegi_panjang',
  },
  {
    id: 'fc_6',
    number: 6,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Persegi Panjang',
    term: 'Keliling Persegi Panjang',
    questionPrompt: 'Bagaimana rumus menghitung Keliling Persegi Panjang?',
    formula: 'K = 2 × (p + l) = (2 × p) + (2 × l)',
    summary:
      'Jumlahkan panjang (p) dan lebar (l) terlebih dahulu, lalu kalikan 2. Contoh: p = 12 m, l = 8 m → K = 2 × 20 = 40 m.',
    islamicExample: 'Menghitung panjang bingkai ukiran di tepi papan pengumuman jadwal salat masjid.',
    shapeType: 'keliling_persegipanjang',
  },
  {
    id: 'fc_7',
    number: 7,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Persegi Panjang',
    term: 'Luas Persegi Panjang',
    questionPrompt: 'Bagaimana rumus menghitung Luas Persegi Panjang?',
    formula: 'L = p × l',
    summary:
      'Kalikan ukuran panjang (p) dengan lebar (l). Contoh: karpet masjid 10 m × 6 m memiliki luas 60 m².',
    islamicExample: 'Menghitung kebutuhan karpet atau sajadah panjang untuk menutupi lantai ruang salat.',
    shapeType: 'luas_persegipanjang',
  },
  {
    id: 'fc_8',
    number: 8,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Persegi Panjang',
    term: 'Mencari Panjang atau Lebar Persegi Panjang',
    questionPrompt: 'Bagaimana cara mencari lebar (l) jika Luas atau Keliling sudah diketahui?',
    formula: 'l = L ÷ p   |   l = (K ÷ 2) − p',
    summary:
      'Jika L = 48 m² dan p = 8 m maka l = 48 ÷ 8 = 6 m. Jika K = 30 m dan p = 9 m maka l = 15 − 9 = 6 m.',
    islamicExample: 'Menentukan lebar taman wudu masjid jika panjang lahan dan luas total sudah ditetapkan.',
    shapeType: 'cari_lebar_pp',
  },
  {
    id: 'fc_9',
    number: 9,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Unsur Garis',
    term: 'Diagonal Persegi & Persegi Panjang',
    questionPrompt: 'Apa sifat diagonal pada persegi dan persegi panjang serta rumusnya?',
    formula: 'Persegi: d = s√2   |   P. Panjang: d = √(p² + l²)',
    summary:
      'Keduanya memiliki 2 diagonal sama panjang yang saling membagi dua. Khusus persegi, diagonal berpotongan tegak lurus 90°.',
    islamicExample: 'Garis silang penguat rangka kaca jendela kayu di serambi masjid.',
    shapeType: 'diagonal',
  },
  {
    id: 'fc_10',
    number: 10,
    category: 'p1',
    categoryLabel: 'Pertemuan 1 · Unsur Dasar',
    term: 'Sisi, Titik Sudut & Jumlah Sudut Segi Empat',
    questionPrompt: 'Berapa banyak sisi, titik sudut, dan jumlah seluruh sudut dalam segi empat?',
    formula: '4 Sisi · 4 Titik Sudut · Total Sudut = 4 × 90° = 360°',
    summary:
      'Sisi adalah garis pembatas tepi bangun; titik sudut adalah pertemuan dua sisi pada pojok bangun.',
    islamicExample: 'Empat tepi sajadah adalah sisi, dan keempat pojoknya membentuk sudut siku-siku 90°.',
    shapeType: 'sisi_sudut',
  },
  {
    id: 'fc_11',
    number: 11,
    category: 'p2',
    categoryLabel: 'Pertemuan 2 · Segitiga',
    term: 'Segitiga Sama Sisi',
    questionPrompt: 'Apa ciri dan rumus keliling dari Segitiga Sama Sisi?',
    formula: 'K = 3 × s   |   Setiap Sudut = 60°',
    summary:
      'Ketiga sisinya sama panjang dan ketiga sudut dalamnya sama besar (masing-masing 60°, total 180°).',
    islamicExample: 'Susunan segitiga sama sisi dipakai pada kisi-kisi ornamen geometris Islam.',
    shapeType: 'segitiga_samasisi',
  },
  {
    id: 'fc_12',
    number: 12,
    category: 'p2',
    categoryLabel: 'Pertemuan 2 · Segitiga',
    term: 'Segitiga Sama Kaki',
    questionPrompt: 'Apa sifat khusus Segitiga Sama Kaki dan rumus kelilingnya?',
    formula: 'K = (2 × kaki) + alas   |   2 Sudut Alas Sama Besar',
    summary:
      'Memiliki tepat 2 sisi sama panjang (kaki) dan 2 sudut di bagian alas yang besarnya sama, serta 1 sumbu simetri.',
    islamicExample: 'Delapan pucuk luar pada motif bintang masjid berbentuk segitiga sama kaki yang serasi.',
    shapeType: 'segitiga_samakaki',
  },
  {
    id: 'fc_13',
    number: 13,
    category: 'p2',
    categoryLabel: 'Pertemuan 2 · Segitiga',
    term: 'Segitiga Sembarang',
    questionPrompt: 'Apa pengertian Segitiga Sembarang dan cara menghitung kelilingnya?',
    formula: 'K = a + b + c   (dengan a ≠ b ≠ c)',
    summary:
      'Ketiga sisinya memiliki panjang yang berbeda-beda dan ketiga besar sudutnya juga tidak sama, namun total sudut tetap 180°.',
    islamicExample: 'Mengukur batas tanah wakaf berbentuk segitiga yang ketiga sisinya berbeda panjang.',
    shapeType: 'segitiga_sembarang',
  },
  {
    id: 'fc_14',
    number: 14,
    category: 'p2',
    categoryLabel: 'Pertemuan 2 · Segitiga',
    term: 'Segitiga Siku-Siku',
    questionPrompt: 'Apa ciri segitiga siku-siku dan rumus sisi miring (Pythagoras)?',
    formula: '1 Sudut = 90°   |   c² = a² + b²',
    summary:
      'Memiliki satu sudut tepat 90° (siku-siku) dan dua sudut lancip (< 90°) yang jumlah keduanya adalah 90°.',
    islamicExample: 'Penyangga miring atap pelana serambi musala yang tegak lurus dengan tiang dinding.',
    shapeType: 'segitiga_siku',
  },
  {
    id: 'fc_15',
    number: 15,
    category: 'p2',
    categoryLabel: 'Pertemuan 2 · Jenis Sudut Segitiga',
    term: 'Segitiga Lancip & Segitiga Tumpul',
    questionPrompt: 'Bagaimana membedakan Segitiga Lancip dan Segitiga Tumpul dari sudutnya?',
    formula: 'Lancip: semua sudut < 90°   |   Tumpul: 1 sudut > 90°',
    summary:
      'Segitiga lancip memiliki ketiga sudut < 90°. Segitiga tumpul memiliki tepat satu sudut > 90° (antara 90°–180°).',
    islamicExample: 'Ujung kaligrafi dan atap lengkung gerbang memanfaatkan variasi sudut lancip dan tumpul.',
    shapeType: 'segitiga_lancip_tumpul',
  },
  {
    id: 'fc_16',
    number: 16,
    category: 'p2',
    categoryLabel: 'Pertemuan 2 · Sifat Sudut',
    term: 'Jumlah Sudut Dalam Segitiga (180°)',
    questionPrompt: 'Bagaimana rumus mencari sudut ketiga pada sebuah segitiga?',
    formula: '∠A + ∠B + ∠C = 180°   →   ∠C = 180° − (∠A + ∠B)',
    summary:
      'Semua jenis segitiga selalu memiliki jumlah besar ketiga sudut dalam tepat 180°.',
    islamicExample: 'Ketetapan sudut 180° mencerminkan ukuran pasti ciptaan Allah SWT (QS. Al-Furqan: 2).',
    shapeType: 'jumlah_sudut_segitiga',
  },
  {
    id: 'fc_17',
    number: 17,
    category: 'p2',
    categoryLabel: 'Pertemuan 2 · Segitiga',
    term: 'Keliling & Luas Segitiga',
    questionPrompt: 'Bagaimana rumus umum Keliling dan Luas Segitiga?',
    formula: 'K = a + b + c   |   L = ½ × alas × tinggi',
    summary:
      'Keliling menjumlahkan ketiga sisi luar; luas adalah setengah hasil kali alas dan tinggi yang saling tegak lurus (90°).',
    islamicExample: 'Menghitung luas panji segitiga pengarah kegiatan pesantren kilat Ramadan.',
    shapeType: 'keliling_luas_segitiga',
  },
  {
    id: 'fc_18',
    number: 18,
    category: 'p3',
    categoryLabel: 'Pertemuan 3 · Segi Banyak',
    term: 'Segi Lima Beraturan (Pentagon)',
    questionPrompt: 'Berapa jumlah sisi, keliling, dan total sudut Segi Lima Beraturan?',
    formula: 'K = 5 × s   |   Total Sudut = (5 − 2) × 180° = 540° (tiap sudut 108°)',
    summary:
      'Bangun segi banyak tertutup dengan 5 sisi lurus sama panjang dan 5 titik sudut yang masing-masing besarnya 108°.',
    islamicExample: 'Motif bintang lima dan panel hiasan kayu mimbar masjid.',
    shapeType: 'segi_lima',
  },
  {
    id: 'fc_19',
    number: 19,
    category: 'p3',
    categoryLabel: 'Pertemuan 3 · Segi Banyak',
    term: 'Segi Enam Beraturan (Heksagon)',
    questionPrompt: 'Bagaimana rumus keliling dan besar sudut Segi Enam Beraturan?',
    formula: 'K = 6 × s   |   Total Sudut = 720° (tiap sudut 120°)',
    summary:
      'Memiliki 6 sisi sama panjang dan 6 sudut sebesar 120°. Segi enam beraturan dapat disusun rapat menutup bidang tanpa celah.',
    islamicExample: 'Pola sarang lebah (QS. An-Nahl [16]: 68) dan mozaik keramik lantai masjid.',
    shapeType: 'segi_enam',
  },
  {
    id: 'fc_20',
    number: 20,
    category: 'p3',
    categoryLabel: 'Pertemuan 3 · Ornamen Islam',
    term: 'Segi Delapan & Poligon Umum (Segi-n)',
    questionPrompt: 'Bagaimana rumus keliling & jumlah sudut Segi Delapan dan Segi-n Beraturan?',
    formula: 'K = n × s (Oktagon: 8 × s)   |   Total Sudut = (n − 2) × 180°',
    summary:
      'Untuk setiap segi-n beraturan, kelilingnya = n × s dan tiap sudut oktagon (n = 8) bernilai 1080° ÷ 8 = 135°.',
    islamicExample: 'Bentuk dasar Bintang Delapan (Rub el Hizb) pada mushaf Al-Qur’an dan kubah masjid.',
    shapeType: 'segi_delapan',
  },
];
