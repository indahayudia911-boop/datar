import React, { useState } from 'react';
import { CheckCircle2, Download, Edit3, Info, Lock, Trash2 } from 'lucide-react';
import { IslamicAvatarIcon, IslamicScrollChartIcon, IslamicStarIcon } from '../components/IslamicIcons';
import { BADGES, LEVELS } from '../data/curriculum';
import { useLearning } from '../context/LearningContext';

export const ScoresProfilePage: React.FC = () => {
  const {
    state,
    currentLevel,
    nextLevel,
    levelProgressPercent,
    overallProgressPercent,
    isMeeting2Unlocked,
    isMeeting3Unlocked,
    setStudentName,
    exportCsv,
    resetAllData,
    setCurrentPage,
  } = useLearning();

  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(state.studentName || '');
  const [confirmReset, setConfirmReset] = useState(false);

  const n1 = state.quizResults.quiz1?.score;
  const n2 = state.quizResults.quiz2?.score;
  const n3 = state.quizResults.quiz3?.score;
  const validScores = [n1, n2, n3].filter((v): v is number => typeof v === 'number');
  const avgScore =
    validScores.length > 0
      ? (validScores.reduce((a, b) => a + b, 0) / validScores.length).toFixed(1)
      : '-';

  const totalBenar =
    (state.quizResults.quiz1?.correctCount || 0) +
    (state.quizResults.quiz2?.correctCount || 0) +
    (state.quizResults.quiz3?.correctCount || 0);
  const totalSalah =
    (state.quizResults.quiz1?.wrongCount || 0) +
    (state.quizResults.quiz2?.wrongCount || 0) +
    (state.quizResults.quiz3?.wrongCount || 0);
  const totalClue =
    (state.quizResults.quiz1?.clueCount || 0) +
    (state.quizResults.quiz2?.clueCount || 0) +
    (state.quizResults.quiz3?.clueCount || 0);
  const totalPembahasan =
    (state.quizResults.quiz1?.explanationCount || 0) +
    (state.quizResults.quiz2?.explanationCount || 0) +
    (state.quizResults.quiz3?.explanationCount || 0);

  const materiCount =
    (state.completedActivities.includes('materi_p1_persegi') ? 1 : 0) +
    (state.completedActivities.includes('materi_p1_persegipanjang') ? 1 : 0) +
    (state.completedActivities.includes('materi_p2_segitiga') ? 1 : 0) +
    (state.completedActivities.includes('materi_p2_sudut') ? 1 : 0) +
    (state.completedActivities.includes('materi_p3_segibanyak') ||
    state.completedActivities.includes('materi_p2_segibanyak')
      ? 1
      : 0) +
    (state.completedActivities.includes('materi_p3_ornamen') ? 1 : 0);

  const misiCount = ['misi_1', 'misi_2', 'misi_3', 'misi_4', 'misi_5'].filter((id) =>
    state.completedActivities.includes(id)
  ).length;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameDraft.trim()) {
      setStudentName(nameDraft.trim());
    }
    setEditingName(false);
  };

  // Chart data (chronological up to last 6 quiz attempts, or fallback to P1/P2 summary)
  const chartItems =
    state.quizHistory.length > 0
      ? [...state.quizHistory].reverse().slice(-6)
      : [];

  return (
    <div className="space-y-8">
      {/* Profil Perjalanan Belajar */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <IslamicAvatarIcon className="h-16 w-16 shrink-0" />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
                Profil Perjalanan Belajar
              </span>
              {!editingName ? (
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-2xl font-bold text-[#0A2616]">
                    {state.studentName || 'Hamba Allah'}
                  </h1>
                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(state.studentName || '');
                      setEditingName(true);
                    }}
                    aria-label="Ubah nama penuntut ilmu"
                    className="rounded-lg p-1.5 text-[#087F2E] hover:bg-[#E8FFEE] cursor-pointer"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSaveName} className="mt-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    placeholder="Contoh: Hamba Allah..."
                    className="rounded-xl border border-[#2599FF] bg-white px-3 py-1.5 text-sm font-bold text-[#0A2616]"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-3 py-1.5 text-xs font-bold text-[#082912] cursor-pointer"
                  >
                    Simpan
                  </button>
                </form>
              )}
              <p className="text-sm font-semibold text-[#087F2E]">
                Level {currentLevel.level}: {currentLevel.name} · <span className="font-mono tabular-nums">{state.xp} XP</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-4 py-2.5 text-xs font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Ekspor Rekap CSV</span>
            </button>
          </div>
        </div>

        {/* Progress ke Level Berikutnya */}
        <div className="rounded-2xl bg-[#FFF6C7]/55 border-2 border-[#FFDE59] p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#0A2616]">
            <span>Progress Menuju Level Berikutnya</span>
            <span className="font-mono tabular-nums">
              {nextLevel ? `${state.xp} / ${nextLevel.minXp} XP (${nextLevel.name})` : 'Level Maksimal Tercapai!'}
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white border border-[#D99B00]/40">
            <div
              className="h-full rounded-full bg-[#47FF75] transition-all duration-300"
              style={{ width: `${levelProgressPercent}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-3 pt-1 text-[11px] text-[#426352]">
            {LEVELS.map((l) => (
              <span key={l.level} className={l.level === currentLevel.level ? 'font-bold text-[#087F2E]' : ''}>
                Lv.{l.level} {l.name} ({l.minXp}+ XP)
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Tabel Rekap Nilai Wajib */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <IslamicScrollChartIcon className="h-7 w-7 text-[#0D6ECD]" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            Rekap Nilai Kuis Penuntut Ilmu
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border-2 border-[#2599FF]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#EAF5FF] text-xs font-bold uppercase text-[#0D6ECD]">
              <tr>
                <th className="px-4 py-3.5">No.</th>
                <th className="px-4 py-3.5">Nama Penuntut Ilmu</th>
                <th className="px-4 py-3.5">Nilai Pertemuan 1</th>
                <th className="px-4 py-3.5">Nilai Pertemuan 2</th>
                <th className="px-4 py-3.5">Nilai Pertemuan 3</th>
                <th className="px-4 py-3.5">Rata-rata</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8FFEE] bg-white font-semibold text-[#0A2616] tabular-nums">
              <tr>
                <td className="px-4 py-4 font-mono">1</td>
                <td className="px-4 py-4">{state.studentName || 'Hamba Allah'}</td>
                <td className="px-4 py-4 font-mono">
                  {n1 !== undefined ? `${n1} / 100` : <span className="text-xs text-[#426352]">Belum dikerjakan</span>}
                </td>
                <td className="px-4 py-4 font-mono">
                  {n2 !== undefined ? `${n2} / 100` : <span className="text-xs text-[#426352]">Belum dikerjakan</span>}
                </td>
                <td className="px-4 py-4 font-mono">
                  {n3 !== undefined ? `${n3} / 100` : <span className="text-xs text-[#426352]">Belum dikerjakan</span>}
                </td>
                <td className="px-4 py-4 font-mono text-[#087F2E]">{avgScore}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Statistik Lengkap */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-center">
          <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-3">
            <div className="text-[11px] font-semibold text-[#087F2E]">Benar</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{totalBenar}</div>
          </div>
          <div className="rounded-2xl border border-[#FFDE59] bg-[#FFF6C7] p-3">
            <div className="text-[11px] font-semibold text-[#6E4E00]">Salah/Bantu</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{totalSalah}</div>
          </div>
          <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-3">
            <div className="text-[11px] font-semibold text-[#0D6ECD]">Pakai Clue</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{totalClue}</div>
          </div>
          <div className="rounded-2xl bg-white border border-[#47FF75] p-3">
            <div className="text-[11px] font-semibold text-[#294836]">Pembahasan</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{totalPembahasan}</div>
          </div>
          <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-3">
            <div className="text-[11px] font-semibold text-[#087F2E]">Total XP</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{state.xp}</div>
          </div>
          <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-3">
            <div className="text-[11px] font-semibold text-[#0D6ECD]">Materi</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{materiCount}/6</div>
          </div>
          <div className="rounded-2xl border border-[#FFDE59] bg-[#FFF6C7] p-3">
            <div className="text-[11px] font-semibold text-[#6E4E00]">Misi</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{misiCount}/5</div>
          </div>
          <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-3">
            <div className="text-[11px] font-semibold text-[#087F2E]">Refleksi</div>
            <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{state.reflections.length}</div>
          </div>
        </div>

        {/* Grafik Perkembangan Hasil Belajar */}
        <div className="rounded-2xl border-2 border-[#E8FFEE] bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#0A2616]">Grafik Perkembangan Hasil Belajar</h3>
            <span className="text-xs font-semibold text-[#087F2E] tabular-nums">
              Progres Keseluruhan: {overallProgressPercent}%
            </span>
          </div>

          {chartItems.length === 0 ? (
            <div className="py-6 text-center text-sm text-[#426352]">
              Grafik perkembangan nilai kuis akan muncul otomatis setelah kamu menyelesaikan Kuis Pertemuan 1, Kuis
              Pertemuan 2, atau Kuis Pertemuan 3.
              <div className="mt-3 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentPage('quiz1')}
                  className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-4 py-2 text-xs font-bold text-[#082912] cursor-pointer"
                >
                  Kerjakan Kuis 1
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('quiz2')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
                    isMeeting2Unlocked
                      ? 'bg-[#2599FF] text-white'
                      : 'border border-[#D99B00] bg-[#FFDE59] text-[#2B2100]'
                  }`}
                >
                  {!isMeeting2Unlocked && <Lock className="h-3.5 w-3.5" />}
                  <span>{isMeeting2Unlocked ? 'Kerjakan Kuis 2' : 'Kuis 2 (Terkunci)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('quiz3')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
                    isMeeting3Unlocked
                      ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912]'
                      : 'border border-[#D99B00] bg-[#FFDE59] text-[#2B2100]'
                  }`}
                >
                  {!isMeeting3Unlocked && <Lock className="h-3.5 w-3.5" />}
                  <span>{isMeeting3Unlocked ? 'Kerjakan Kuis 3' : 'Kuis 3 (Terkunci)'}</span>
                </button>
              </div>
            </div>
          ) : (
            <svg viewBox="0 0 520 180" className="w-full max-w-2xl h-auto" role="img" aria-label="Grafik Perkembangan Nilai Kuis">
              {/* Grid lines */}
              {[0, 25, 50, 75, 100].map((val) => {
                const y = 140 - (val / 100) * 110;
                return (
                  <g key={val}>
                    <line x1="40" y1={y} x2="500" y2={y} stroke="#EAF5FF" strokeWidth="1.2" />
                    <text x="32" y={y + 4} textAnchor="end" className="text-[10px] fill-[#426352] font-mono">
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Bars */}
              {chartItems.map((item, idx) => {
                const slotW = 440 / chartItems.length;
                const barW = Math.min(48, slotW * 0.55);
                const x = 50 + idx * slotW + (slotW - barW) / 2;
                const h = Math.max(4, (item.score / 100) * 110);
                const y = 140 - h;
                const barFill =
                  item.quizId === 'quiz1' ? '#47FF75' : item.quizId === 'quiz2' ? '#2599FF' : '#FFDE59';
                const barStroke =
                  item.quizId === 'quiz1' ? '#087F2E' : item.quizId === 'quiz2' ? '#0D6ECD' : '#D99B00';
                const barLabel =
                  item.quizId === 'quiz1' ? 'Kuis 1' : item.quizId === 'quiz2' ? 'Kuis 2' : 'Kuis 3';
                return (
                  <g key={item.id}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={h}
                      rx="6"
                      fill={barFill}
                      stroke={barStroke}
                      strokeWidth="1.5"
                    />
                    <text x={x + barW / 2} y={y - 6} textAnchor="middle" className="text-[11px] font-bold fill-[#0A2616] font-mono">
                      {item.score}
                    </text>
                    <text x={x + barW / 2} y="160" textAnchor="middle" className="text-[10px] font-bold fill-[#294836]">
                      {barLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>
      </section>

      {/* Lencana Prestasi */}
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Koleksi Lencana Prestasi ({state.unlockedBadges.length}/{BADGES.length})
            </h2>
            <p className="text-sm text-[#294836]">
              Selesaikan materi, misi, kuis, kartu hikmah, dan refleksi untuk membuka seluruh lencana.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGES.map((badge) => {
            const unlocked = state.unlockedBadges.includes(badge.id);
            const activeBg =
              badge.color === 'green'
                ? 'bg-[#E8FFEE] border-[#47FF75]'
                : badge.color === 'blue'
                ? 'bg-[#EAF5FF] border-[#2599FF]'
                : 'bg-[#FFF6C7] border-[#FFDE59]';

            return (
              <div
                key={badge.id}
                className={`rounded-2xl border-2 p-4 flex flex-col justify-between transition-all ${
                  unlocked ? activeBg : 'border-[#E8FFEE] bg-white opacity-75'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        unlocked ? 'bg-white text-[#087F2E]' : 'bg-[#E8FFEE] text-[#426352]'
                      }`}
                    >
                      {unlocked ? <IslamicStarIcon className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                    </div>
                    {unlocked && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#087F2E]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Diraih
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#0A2616]">{badge.name}</h3>
                  <p className="mt-1 text-xs text-[#1F3B2B]">{badge.description}</p>
                </div>
                <div className="mt-3 border-t border-black/10 pt-2 text-[11px] font-semibold text-[#426352]">
                  Syarat: {badge.criteria}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Riwayat Aktivitas & Info Penyimpanan */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl border-2 border-[#47FF75] bg-white p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#0A2616]">Riwayat Aktivitas Belajar Terbaru</h2>
          {state.activityLog.length === 0 ? (
            <p className="text-sm text-[#426352]">Belum ada aktivitas tercatat.</p>
          ) : (
            <ul className="divide-y divide-[#E8FFEE] text-sm">
              {state.activityLog.slice(0, 10).map((log) => (
                <li key={log.id} className="flex items-center justify-between py-2.5 gap-3">
                  <span className="text-[#0A2616]">{log.label}</span>
                  <span className="font-mono text-xs font-bold text-[#087F2E] shrink-0">
                    {log.xpDelta > 0 ? `+${log.xpDelta} XP` : 'Tercatat'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-5 rounded-3xl border-2 border-[#2599FF] bg-[#EAF5FF] p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-display text-base font-bold text-[#0D6ECD]">
              <Info className="h-5 w-5" />
              <span>Informasi Penyimpanan Data</span>
            </div>
            <p className="text-sm leading-relaxed text-[#1F3B2B]">
              Seluruh data progres belajar, nama penuntut ilmu, XP, lencana, nilai kuis, dan refleksi disimpan secara lokal di
              browser perangkat ini (<code>localStorage</code>). Data lokal hanya tersedia pada browser dan perangkat yang
              sama, kecuali website dihubungkan dengan sistem akun dan basis data server.
            </p>
          </div>

          <div className="pt-2 border-t border-[#2599FF]/30">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-red-300 bg-white px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                <span>Reset Data Belajar Lokal</span>
              </button>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-bold text-red-700">Yakin ingin menghapus seluruh progres XP, nilai, dan refleksi di perangkat ini?</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetAllData();
                      setConfirmReset(false);
                    }}
                    className="rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    Ya, Reset Sekarang
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-xl bg-white border border-[#47FF75] px-3.5 py-2 text-xs font-bold text-[#0A2616] cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
