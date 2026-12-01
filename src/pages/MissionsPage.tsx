import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { IslamicStarIcon } from '../components/IslamicIcons';
import { BismillahGate } from '../components/BismillahGate';
import { PerseveranceBanner } from '../components/PerseveranceBanner';
import { useLearning } from '../context/LearningContext';

type MissionId = 'misi_1' | 'misi_2' | 'misi_3' | 'misi_4' | 'misi_5';

interface MissionMeta {
  id: MissionId;
  title: string;
  subtitle: string;
  story: string;
  instruction: string;
  xp: number;
}

const MISSIONS: MissionMeta[] = [
  {
    id: 'misi_1',
    title: 'Misi 1 – Detektif Persegi',
    subtitle: 'Lantai Keramik Masjid',
    story: 'Pengurus masjid sedang menyusun ubin lantai ruang wudhu dan serambi. Ada beberapa bentuk ubin yang tercampur di kotak penyimpanan.',
    instruction: 'Klik SEMUA bentuk PERSEGI sejati (4 sisi sama panjang dan 4 sudut 90°) pada papan ubin di bawah, lalu periksa temuanmu!',
    xp: 20,
  },
  {
    id: 'misi_2',
    title: 'Misi 2 – Pencari Persegi Panjang',
    subtitle: 'Fasad Pintu & Jendela Masjid',
    story: 'Arsitek masjid membutuhkan bantuanmu menandai komponen fasad yang berbentuk persegi panjang sebelum memasang bingkai kayu jati.',
    instruction: 'Klik semua bagian fasad masjid yang berbentuk PERSEGI PANJANG (panjang ≠ lebar, sudut 90°), lalu periksa jawabanmu!',
    xp: 20,
  },
  {
    id: 'misi_3',
    title: 'Misi 3 – Pemburu Segitiga',
    subtitle: 'Ornamen Bintang Geometris',
    story: 'Di langit-langit aula pesantren terdapat ukiran geometris indah. Di dalamnya tersembunyi berbagai bentuk segitiga dan segi empat.',
    instruction: 'Klik hanya bagian yang berbentuk SEGITIGA pada panel ornamen, lalu jawab pertanyaan konsepnya!',
    xp: 20,
  },
  {
    id: 'misi_4',
    title: 'Misi 4 – Penjelajah Segi Banyak',
    subtitle: 'Galeri Pola Dekorasi Islam',
    story: 'Sebuah bengkel ukir Islami membuat pola segi lima, segi enam, dan segi delapan. Namun ada bentuk bersisi lengkung yang bukan segi banyak.',
    instruction: 'Klik semua bentuk yang merupakan SEGI BANYAK (poligon bersisi lurus tertutup) beraturan maupun tidak beraturan!',
    xp: 20,
  },
  {
    id: 'misi_5',
    title: 'Misi 5 – Arsitek Cilik',
    subtitle: 'Merancang Pembatas & Luas Musala',
    story: 'Sebagai Arsitek Cilik, kamu diminta menghitung kebutuhan bahan untuk ruang salat musala sekolah agar tidak kekurangan ataupun mubazir.',
    instruction: 'Selesaikan dua tantangan perhitungan arsitektur musala di bawah ini dengan teliti!',
    xp: 20,
  },
];

export const MissionsPage: React.FC = () => {
  const { state, completeActivity } = useLearning();
  const [activeMission, setActiveMission] = useState<MissionId>('misi_1');

  // Interactive selection states per mission
  const [m1Selected, setM1Selected] = useState<string[]>([]);
  const [m2Selected, setM2Selected] = useState<string[]>([]);
  const [m3Selected, setM3Selected] = useState<string[]>([]);
  const [m3AngleChoice, setM3AngleChoice] = useState<string>('');
  const [m4Selected, setM4Selected] = useState<string[]>([]);
  const [m5AnswerPerimeter, setM5AnswerPerimeter] = useState('');
  const [m5AnswerArea, setM5AnswerArea] = useState('');

  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
    concept: string;
  } | null>(null);

  const completedCount = MISSIONS.filter((m) => state.completedActivities.includes(m.id)).length;
  const currentMeta = MISSIONS.find((m) => m.id === activeMission)!;
  const isCurrentDone = state.completedActivities.includes(activeMission);

  const toggleItem = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setFeedback(null);
    setList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectMission = (id: MissionId) => {
    setActiveMission(id);
    setFeedback(null);
  };

  // Verification handlers
  const verifyMission1 = () => {
    // True squares: 'sq1', 'sq2', 'sq3' (excluding 'rect1' and 'tri1')
    const expected = ['sq1', 'sq2', 'sq3'];
    const ok = expected.every((x) => m1Selected.includes(x)) && m1Selected.length === expected.length;
    if (ok) {
      completeActivity('misi_1', 'Menyelesaikan Misi 1 – Detektif Persegi', 20);
      setFeedback({
        ok: true,
        message: 'MasyaAllah, tepat sekali! Kamu berhasil menemukan semua 3 ubin persegi sejati.',
        concept:
          'Konsep: Persegi harus memiliki 4 sisi yang sama panjang dan 4 sudut siku-siku (90°). Persegi panjang tidak dipilih karena panjang dan lebarnya berbeda, sedangkan segitiga hanya memiliki 3 sisi.',
      });
    } else {
      setFeedback({
        ok: false,
        message: 'Belum tepat! Periksa kembali ukuran sisi setiap ubin.',
        concept:
          'Petunjuk: Pastikan kamu memilih ubin yang keempat sisinya sama panjang (8×8, 12×12, 10×10) dan tidak memilih ubin persegi panjang (14×8) atau segitiga.',
      });
    }
  };

  const verifyMission2 = () => {
    // True rectangles: 'pintu', 'kaligrafi', 'papan' (excluding 'jendela_persegi', 'atap_segitiga')
    const expected = ['pintu', 'kaligrafi', 'papan'];
    const ok = expected.every((x) => m2Selected.includes(x)) && m2Selected.length === expected.length;
    if (ok) {
      completeActivity('misi_2', 'Menyelesaikan Misi 2 – Pencari Persegi Panjang', 20);
      setFeedback({
        ok: true,
        message: 'Hebat! Semua komponen persegi panjang pada fasad masjid berhasil ditandai.',
        concept:
          'Konsep: Pintu masjid, bingkai kaligrafi, dan papan pengumuman memiliki 2 pasang sisi berhadapan yang sejajar dengan ukuran panjang berbeda dari lebarnya.',
      });
    } else {
      setFeedback({
        ok: false,
        message: 'Masih ada komponen yang keliru atau terlewat.',
        concept:
          'Petunjuk: Pilih Pintu (100×210), Bingkai Kaligrafi (180×90), dan Papan Informasi (120×70). Jendela 80×80 berbentuk persegi, dan atap berbentuk segitiga.',
      });
    }
  };

  const verifyMission3 = () => {
    const expected = ['tri_top', 'tri_right', 'tri_left'];
    const shapesOk = expected.every((x) => m3Selected.includes(x)) && m3Selected.length === expected.length;
    const angleOk = m3AngleChoice === '180';

    if (shapesOk && angleOk) {
      completeActivity('misi_3', 'Menyelesaikan Misi 3 – Pemburu Segitiga', 20);
      setFeedback({
        ok: true,
        message: 'Luar biasa! Kamu menemukan seluruh segitiga dan menjawab konsep sudutnya dengan benar.',
        concept:
          'Konsep: Segitiga memiliki 3 sisi lurus dan jumlah ketiga sudut dalamnya selalu tepat 180°. Pada ornamen bintang, pucuk-pucuk segitiga tersusun simetris mengelilingi pusat.',
      });
    } else {
      setFeedback({
        ok: false,
        message: !shapesOk
          ? 'Pilihan bangun segitiga pada ornamen belum tepat.'
          : 'Jawaban jumlah sudut dalam segitiga belum tepat.',
        concept:
          'Petunjuk: Klik ketiga bentuk segitiga pada ornamen bintang (jangan pilih pusat persegi atau segi enam), lalu pilih 180° untuk jumlah sudut dalam segitiga.',
      });
    }
  };

  const verifyMission4 = () => {
    // Polygons: 'pentagon', 'hexagon', 'octagon' (excluding 'crescent' and 'circle')
    const expected = ['pentagon', 'hexagon', 'octagon'];
    const ok = expected.every((x) => m4Selected.includes(x)) && m4Selected.length === expected.length;
    if (ok) {
      completeActivity('misi_4', 'Menyelesaikan Misi 4 – Penjelajah Segi Banyak', 20);
      setFeedback({
        ok: true,
        message: 'Benar sekali! Segi lima, segi enam, dan segi delapan termasuk segi banyak.',
        concept:
          'Konsep: Segi banyak (poligon) adalah bangun datar tertutup yang seluruh sisinya berupa garis lurus. Lingkaran dan bulan sabit memiliki sisi melengkung sehingga bukan segi banyak.',
      });
    } else {
      setFeedback({
        ok: false,
        message: 'Periksa kembali syarat segi banyak!',
        concept:
          'Petunjuk: Segi banyak hanya boleh tersusun dari garis lurus (segi lima, segi enam, segi delapan). Jangan pilih lingkaran atau bulan sabit yang bersisi lengkung.',
      });
    }
  };

  const verifyMission5 = (e: React.FormEvent) => {
    e.preventDefault();
    const pVal = Number(m5AnswerPerimeter.trim());
    const aVal = Number(m5AnswerArea.trim());
    // Musala rectangular carpet 8 m x 5 m -> Perimeter = 2*(8+5)=26, Area = 40
    if (pVal === 26 && aVal === 40) {
      completeActivity('misi_5', 'Menyelesaikan Misi 5 – Arsitek Cilik', 20);
      setFeedback({
        ok: true,
        message: 'Alhamdulillah! Rancangan Arsitek Cilik berhasil dengan perhitungan yang teliti dan presisi.',
        concept:
          'Konsep: Keliling pembatas = 2 × (8 + 5) = 26 m, dan Luas karpet = 8 × 5 = 40 m². Ketelitian menghitung memastikan bahan pas dan tidak mubazir!',
      });
    } else {
      setFeedback({
        ok: false,
        message: 'Hasil perhitungan keliling atau luas masih perlu dicek kembali.',
        concept:
          'Petunjuk: Panjang = 8 m, Lebar = 5 m. Gunakan Keliling = 2 × (p + l) dan Luas = p × l.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <BismillahGate title="Misi Penjelajah Geometri Islami" />

      {/* Header */}
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFDE59] border border-[#D99B00] text-[#2B2100]">
              <IslamicStarIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#6E4E00]">
                Permainan Edukatif Geometri
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
                MISI PENJELAJAH GEOMETRI ISLAMI
              </h1>
              <p className="mt-1 text-sm text-[#294836]">
                Selesaikan 5 misi interaktif berikut untuk meraih total +100 XP dan membuka lencana Ahli Ketelitian!
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-3 text-center shrink-0">
            <div className="text-xs font-semibold text-[#087F2E]">Progress Misi</div>
            <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">{completedCount}/5 Selesai</div>
          </div>
        </div>

        {/* Mission Selector Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {MISSIONS.map((m, idx) => {
            const done = state.completedActivities.includes(m.id);
            const active = activeMission === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => selectMission(m.id)}
                className={`rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-[#12B83E] bg-[#47FF75] text-[#082912] shadow-xs'
                    : done
                    ? 'border-[#47FF75] bg-[#E8FFEE]'
                    : 'border-[#EAF5FF] bg-white hover:border-[#2599FF] hover:bg-[#EAF5FF]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className={active ? 'text-[#082912]' : 'text-[#426352]'}>Misi {idx + 1}</span>
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 text-[#087F2E]" />
                  ) : (
                    <span className={`font-mono ${active ? 'text-[#082912]' : 'text-[#6E4E00]'}`}>+{m.xp} XP</span>
                  )}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-[#0A2616] truncate">
                  {m.title.replace(/^Misi \d+ – /, '')}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Mission Stage */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-[#087F2E]">{currentMeta.subtitle}</span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">{currentMeta.title}</h2>
          </div>
          {isCurrentDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087F2E]">
              <CheckCircle2 className="h-4 w-4" /> Misi Sudah Diselesaikan (+20 XP)
            </span>
          )}
        </div>

        <div className="rounded-2xl bg-[#FFF6C7]/55 border-2 border-[#FFDE59] p-4 space-y-1.5 text-sm text-[#1F3B2B]">
          <p>{currentMeta.story}</p>
          <p className="font-bold text-[#0A2616]">Instruksi: {currentMeta.instruction}</p>
        </div>

        {/* MISSION 1 STAGE */}
        {activeMission === 'misi_1' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {[
                { id: 'sq1', label: 'Ubin A', size: '8 × 8 cm', kind: 'square' },
                { id: 'rect1', label: 'Ubin B', size: '14 × 8 cm', kind: 'rect' },
                { id: 'sq2', label: 'Ubin C', size: '12 × 12 cm', kind: 'square' },
                { id: 'tri1', label: 'Ubin D', size: '3 sisi 10 cm', kind: 'tri' },
                { id: 'sq3', label: 'Ubin E', size: '10 × 10 cm', kind: 'square' },
              ].map((tile) => {
                const picked = m1Selected.includes(tile.id);
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => toggleItem(m1Selected, setM1Selected, tile.id)}
                    className={`rounded-2xl border-2 p-4 flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      picked
                        ? 'border-[#087F2E] bg-[#E8FFEE]'
                        : 'border-[#EAF5FF] bg-white hover:border-[#2599FF]'
                    }`}
                  >
                    <svg viewBox="0 0 80 64" className="h-16 w-20">
                      {tile.kind === 'square' && (
                        <rect x="18" y="10" width="44" height="44" fill="#47FF75" stroke="#087F2E" strokeWidth="2.5" />
                      )}
                      {tile.kind === 'rect' && (
                        <rect x="8" y="16" width="64" height="32" fill="#2599FF" stroke="#0D6ECD" strokeWidth="2.5" />
                      )}
                      {tile.kind === 'tri' && (
                        <polygon points="40,10 12,54 68,54" fill="#FFDE59" stroke="#D99B00" strokeWidth="2.5" />
                      )}
                    </svg>
                    <div className="text-xs font-bold text-[#0A2616]">{tile.label}</div>
                    <div className="font-mono text-[11px] text-[#294836]">{tile.size}</div>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={verifyMission1}
              className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
            >
              Periksa Temuan Persegi
            </button>
          </div>
        )}

        {/* MISSION 2 STAGE */}
        {activeMission === 'misi_2' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 rounded-2xl bg-[#EAF5FF]/55 border-2 border-[#2599FF] p-4">
                <svg viewBox="0 0 420 240" className="w-full h-auto">
                  <rect x="30" y="70" width="360" height="150" fill="#FFFFFF" stroke="#47FF75" strokeWidth="2.2" />
                  {/* Atap segitiga */}
                  <polygon
                    points="210,15 30,70 390,70"
                    fill={m2Selected.includes('atap') ? '#FFDE59' : '#FFF6C7'}
                    stroke="#D99B00"
                    strokeWidth="2.5"
                    className="cursor-pointer"
                    onClick={() => toggleItem(m2Selected, setM2Selected, 'atap')}
                  />
                  <text x="210" y="54" textAnchor="middle" className="text-[11px] font-bold fill-[#4A3400]">
                    Atap Segitiga
                  </text>

                  {/* Pintu (100x210) */}
                  <rect
                    x="55"
                    y="110"
                    width="60"
                    height="110"
                    fill={m2Selected.includes('pintu') ? '#2599FF' : '#EAF5FF'}
                    stroke="#0D6ECD"
                    strokeWidth={m2Selected.includes('pintu') ? '3.5' : '2'}
                    className="cursor-pointer"
                    onClick={() => toggleItem(m2Selected, setM2Selected, 'pintu')}
                  />
                  <text
                    x="85"
                    y="165"
                    textAnchor="middle"
                    className={`text-[10px] font-bold ${m2Selected.includes('pintu') ? 'fill-white' : 'fill-[#0D6ECD]'}`}
                  >
                    Pintu
                  </text>
                  <text
                    x="85"
                    y="179"
                    textAnchor="middle"
                    className={`text-[9px] ${m2Selected.includes('pintu') ? 'fill-white' : 'fill-[#0D6ECD]'}`}
                  >
                    100×210
                  </text>

                  {/* Jendela Persegi (80x80) */}
                  <rect
                    x="140"
                    y="120"
                    width="65"
                    height="65"
                    fill={m2Selected.includes('jendela') ? '#47FF75' : '#E8FFEE'}
                    stroke="#087F2E"
                    strokeWidth={m2Selected.includes('jendela') ? '3.5' : '2'}
                    className="cursor-pointer"
                    onClick={() => toggleItem(m2Selected, setM2Selected, 'jendela')}
                  />
                  <text x="172" y="150" textAnchor="middle" className="text-[10px] font-bold fill-[#087F2E]">
                    Jendela
                  </text>
                  <text x="172" y="164" textAnchor="middle" className="text-[9px] fill-[#087F2E]">
                    80×80
                  </text>

                  {/* Bingkai Kaligrafi (180x90) */}
                  <rect
                    x="230"
                    y="92"
                    width="135"
                    height="56"
                    fill={m2Selected.includes('kaligrafi') ? '#2599FF' : '#EAF5FF'}
                    stroke="#0D6ECD"
                    strokeWidth={m2Selected.includes('kaligrafi') ? '3.5' : '2'}
                    className="cursor-pointer"
                    onClick={() => toggleItem(m2Selected, setM2Selected, 'kaligrafi')}
                  />
                  <text
                    x="297"
                    y="118"
                    textAnchor="middle"
                    className={`text-[10px] font-bold ${m2Selected.includes('kaligrafi') ? 'fill-white' : 'fill-[#0D6ECD]'}`}
                  >
                    Kaligrafi (180×90)
                  </text>

                  {/* Papan Informasi (120x70) */}
                  <rect
                    x="245"
                    y="162"
                    width="105"
                    height="48"
                    fill={m2Selected.includes('papan') ? '#2599FF' : '#EAF5FF'}
                    stroke="#0D6ECD"
                    strokeWidth={m2Selected.includes('papan') ? '3.5' : '2'}
                    className="cursor-pointer"
                    onClick={() => toggleItem(m2Selected, setM2Selected, 'papan')}
                  />
                  <text
                    x="297"
                    y="188"
                    textAnchor="middle"
                    className={`text-[10px] font-bold ${m2Selected.includes('papan') ? 'fill-white' : 'fill-[#0D6ECD]'}`}
                  >
                    Papan (120×70)
                  </text>
                </svg>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <div className="text-sm font-bold text-[#0A2616]">Bagian yang kamu pilih:</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'pintu', name: 'Pintu (100×210)' },
                    { id: 'jendela', name: 'Jendela (80×80)' },
                    { id: 'kaligrafi', name: 'Kaligrafi (180×90)' },
                    { id: 'papan', name: 'Papan Info (120×70)' },
                    { id: 'atap', name: 'Atap Segitiga' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => toggleItem(m2Selected, setM2Selected, b.id)}
                      className={`rounded-xl px-3 py-2 text-xs font-bold cursor-pointer ${
                        m2Selected.includes(b.id)
                          ? 'bg-[#2599FF] text-white'
                          : 'bg-[#EAF5FF] text-[#0D6ECD] border border-[#2599FF]'
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={verifyMission2}
                  className="mt-2 w-full rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
                >
                  Periksa Jawaban Misi 2
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MISSION 3 STAGE */}
        {activeMission === 'misi_3' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 flex justify-center rounded-2xl bg-[#FFF6C7]/45 border-2 border-[#FFDE59] p-4">
              <svg viewBox="0 0 240 220" className="w-60 h-auto">
                {/* Center Square */}
                <rect
                  x="85"
                  y="75"
                  width="70"
                  height="70"
                  fill={m3Selected.includes('center_sq') ? '#47FF75' : '#E8FFEE'}
                  stroke="#087F2E"
                  strokeWidth="2.5"
                  className="cursor-pointer"
                  onClick={() => toggleItem(m3Selected, setM3Selected, 'center_sq')}
                />
                {/* Top Triangle */}
                <polygon
                  points="120,20 85,75 155,75"
                  fill={m3Selected.includes('tri_top') ? '#FFDE59' : '#FFF6C7'}
                  stroke="#D99B00"
                  strokeWidth={m3Selected.includes('tri_top') ? '3.5' : '2'}
                  className="cursor-pointer"
                  onClick={() => toggleItem(m3Selected, setM3Selected, 'tri_top')}
                />
                {/* Right Triangle */}
                <polygon
                  points="205,110 155,75 155,145"
                  fill={m3Selected.includes('tri_right') ? '#FFDE59' : '#FFF6C7'}
                  stroke="#D99B00"
                  strokeWidth={m3Selected.includes('tri_right') ? '3.5' : '2'}
                  className="cursor-pointer"
                  onClick={() => toggleItem(m3Selected, setM3Selected, 'tri_right')}
                />
                {/* Left Triangle */}
                <polygon
                  points="35,110 85,75 85,145"
                  fill={m3Selected.includes('tri_left') ? '#FFDE59' : '#FFF6C7'}
                  stroke="#D99B00"
                  strokeWidth={m3Selected.includes('tri_left') ? '3.5' : '2'}
                  className="cursor-pointer"
                  onClick={() => toggleItem(m3Selected, setM3Selected, 'tri_left')}
                />
                {/* Bottom Hexagon */}
                <polygon
                  points="100,155 140,155 155,178 140,200 100,200 85,178"
                  fill={m3Selected.includes('hex_bot') ? '#2599FF' : '#EAF5FF'}
                  stroke="#0D6ECD"
                  strokeWidth="2"
                  className="cursor-pointer"
                  onClick={() => toggleItem(m3Selected, setM3Selected, 'hex_bot')}
                />
              </svg>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="text-sm font-bold text-[#0A2616]">
                1. Sudah klik semua segitiga pada ornamen di samping? ({m3Selected.length} bagian dipilih)
              </div>
              <div className="space-y-2">
                <div className="text-sm font-bold text-[#0A2616]">
                  2. Berapakah jumlah ketiga sudut dalam setiap segitiga?
                </div>
                <div className="flex flex-wrap gap-2">
                  {['90', '180', '270', '360'].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setM3AngleChoice(val);
                        setFeedback(null);
                      }}
                      className={`rounded-xl px-4 py-2 text-sm font-bold cursor-pointer ${
                        m3AngleChoice === val
                          ? 'bg-[#2599FF] text-white'
                          : 'bg-[#EAF5FF] text-[#0D6ECD] border border-[#2599FF]'
                      }`}
                    >
                      {val}°
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={verifyMission3}
                className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
              >
                Periksa Jawaban Misi 3
              </button>
            </div>
          </div>
        )}

        {/* MISSION 4 STAGE */}
        {activeMission === 'misi_4' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {[
                { id: 'pentagon', label: 'Segi Lima', kind: 'pentagon' },
                { id: 'circle', label: 'Lingkaran', kind: 'circle' },
                { id: 'hexagon', label: 'Segi Enam', kind: 'hexagon' },
                { id: 'crescent', label: 'Bulan Sabit', kind: 'crescent' },
                { id: 'octagon', label: 'Segi Delapan', kind: 'octagon' },
              ].map((item) => {
                const picked = m4Selected.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(m4Selected, setM4Selected, item.id)}
                    className={`rounded-2xl border-2 p-4 flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      picked
                        ? 'border-[#087F2E] bg-[#E8FFEE]'
                        : 'border-[#EAF5FF] bg-white hover:border-[#2599FF]'
                    }`}
                  >
                    <svg viewBox="0 0 80 70" className="h-16 w-20">
                      {item.kind === 'pentagon' && (
                        <polygon points="40,8 68,28 57,60 23,60 12,28" fill="#47FF75" stroke="#087F2E" strokeWidth="2.5" />
                      )}
                      {item.kind === 'circle' && (
                        <circle cx="40" cy="35" r="24" fill="#2599FF" stroke="#0D6ECD" strokeWidth="2.5" />
                      )}
                      {item.kind === 'hexagon' && (
                        <polygon points="40,8 64,21 64,49 40,62 16,49 16,21" fill="#FFDE59" stroke="#D99B00" strokeWidth="2.5" />
                      )}
                      {item.kind === 'crescent' && (
                        <path
                          d="M46 12 A23 23 0 1 0 58 52 A18 18 0 1 1 46 12 Z"
                          fill="#FFF6C7"
                          stroke="#D99B00"
                          strokeWidth="2.2"
                        />
                      )}
                      {item.kind === 'octagon' && (
                        <polygon
                          points="30,10 50,10 65,25 65,45 50,60 30,60 15,45 15,25"
                          fill="#EAF5FF"
                          stroke="#2599FF"
                          strokeWidth="2.5"
                        />
                      )}
                    </svg>
                    <span className="text-xs font-bold text-[#0A2616]">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={verifyMission4}
              className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
            >
              Periksa Pilihan Segi Banyak
            </button>
          </div>
        )}

        {/* MISSION 5 STAGE */}
        {activeMission === 'misi_5' && (
          <form onSubmit={verifyMission5} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 rounded-2xl bg-[#E8FFEE]/50 border-2 border-[#47FF75] p-5 space-y-3">
              <svg viewBox="0 0 280 150" className="w-full max-w-[280px] mx-auto h-auto">
                <rect x="35" y="25" width="210" height="100" rx="4" fill="#E8FFEE" stroke="#087F2E" strokeWidth="3" />
                <text x="140" y="78" textAnchor="middle" className="text-xs font-bold fill-[#087F2E]">
                  Ruang Karpet Musala
                </text>
                <text x="140" y="18" textAnchor="middle" className="text-xs font-bold fill-[#0A2616]">
                  panjang = 8 meter
                </text>
                <text x="252" y="78" className="text-xs font-bold fill-[#0A2616]">
                  5 m
                </text>
              </svg>
              <p className="text-sm text-[#1F3B2B]">
                Ruang salat musala berbentuk persegi panjang berukuran <strong>panjang 8 m</strong> dan{' '}
                <strong>lebar 5 m</strong>. Pengurus musala hendak memasang lis kayu di tepinya dan karpet pada seluruh
                lantainya.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div>
                <label htmlFor="m5-perim" className="block text-sm font-bold text-[#0A2616] mb-1">
                  1. Berapa meter panjang lis kayu (Keliling)?
                </label>
                <input
                  id="m5-perim"
                  type="number"
                  value={m5AnswerPerimeter}
                  onChange={(e) => setM5AnswerPerimeter(e.target.value)}
                  placeholder="Masukkan angka (dalam meter)"
                  className="w-full rounded-xl border border-[#2599FF] bg-white px-4 py-2.5 font-mono text-base text-[#0A2616]"
                />
              </div>
              <div>
                <label htmlFor="m5-area" className="block text-sm font-bold text-[#0A2616] mb-1">
                  2. Berapa m² luas karpet yang dibutuhkan (Luas)?
                </label>
                <input
                  id="m5-area"
                  type="number"
                  value={m5AnswerArea}
                  onChange={(e) => setM5AnswerArea(e.target.value)}
                  placeholder="Masukkan angka (dalam m²)"
                  className="w-full rounded-xl border border-[#2599FF] bg-white px-4 py-2.5 font-mono text-base text-[#0A2616]"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
              >
                Periksa Rancangan Arsitek Cilik
              </button>
            </div>
          </form>
        )}

        {/* Mission Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`rounded-2xl border-2 p-5 space-y-2 ${
              feedback.ok
                ? 'border-[#12B83E] bg-[#E8FFEE] text-[#0A2616]'
                : 'border-[#D99B00] bg-[#FFF6C7] text-[#4A3400]'
            }`}
          >
            <div className="flex items-center gap-2 font-display text-base font-bold">
              {feedback.ok ? (
                <IslamicStarIcon className="h-5 w-5 text-[#087F2E]" />
              ) : (
                <XCircle className="h-5 w-5 text-[#B45309]" />
              )}
              <span>{feedback.message}</span>
            </div>
            <p className="text-sm leading-relaxed flex items-start gap-2">
              <HelpCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{feedback.concept}</span>
            </p>
            {!feedback.ok && (
              <div className="pt-2">
                <PerseveranceBanner
                  seedIndex={MISSIONS.findIndex((m) => m.id === activeMission)}
                />
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
