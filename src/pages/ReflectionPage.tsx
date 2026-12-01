import React, { useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { IslamicBookIcon } from '../components/IslamicIcons';
import { useLearning } from '../context/LearningContext';

const P1_QUESTIONS = [
  { id: 'q1', label: '1. Apa hal baru yang kamu pelajari tentang persegi dan persegi panjang?' },
  { id: 'q2', label: '2. Apa perbedaan sifat persegi dan persegi panjang?' },
  { id: 'q3', label: '3. Bagian materi apa yang paling mudah kamu pahami?' },
  { id: 'q4', label: '4. Bagian materi apa yang masih membuatmu kesulitan?' },
  { id: 'q5', label: '5. Di mana kamu menemukan persegi dan persegi panjang dalam kehidupan sehari-hari?' },
  { id: 'q6', label: '6. Mengapa ketelitian penting ketika melakukan pengukuran?' },
];

const P2_QUESTIONS = [
  { id: 'q1', label: '1. Apa hal baru yang kamu pelajari tentang segitiga dan sudut?' },
  { id: 'q2', label: '2. Apa perbedaan jenis-jenis segitiga berdasarkan sisi dan sudutnya?' },
  { id: 'q3', label: '3. Mengapa jumlah ketiga sudut dalam segitiga selalu 180°?' },
  { id: 'q4', label: '4. Materi segitiga atau sudut apa yang masih perlu kamu latih kembali?' },
  { id: 'q5', label: '5. Di mana kamu menemukan bentuk segitiga dan sudut siku-siku di lingkungan sekitar?' },
  { id: 'q6', label: '6. Apa hikmah keteraturan ukuran sudut yang kamu rasakan saat belajar?' },
];

const P3_QUESTIONS = [
  { id: 'q1', label: '1. Apa hal baru yang kamu pelajari tentang segi banyak (poligon)?' },
  { id: 'q2', label: '2. Bagaimana membedakan segi banyak beraturan dan segi banyak tidak beraturan?' },
  { id: 'q3', label: '3. Mengapa lingkaran dan bulan sabit bukan termasuk segi banyak?' },
  { id: 'q4', label: '4. Materi segi banyak atau perhitungan sudut poligon apa yang masih perlu kamu perdalam?' },
  { id: 'q5', label: '5. Mengapa bentuk segi enam beraturan banyak ditemukan pada sarang lebah dan ubin masjid?' },
  { id: 'q6', label: '6. Apa yang kamu pelajari dari keindahan ornamen bintang delapan (Rub el Hizb) dalam arsitektur Islam?' },
];

const ISLAMIC_QUESTIONS = [
  { id: 'isl1', label: 'Refleksi Islami 1: Apa hubungan pembelajaran hari ini dengan rasa syukur kepada Allah?' },
  { id: 'isl2', label: 'Refleksi Islami 2: Mengapa kita perlu bersikap jujur dan teliti dalam belajar?' },
  { id: 'isl3', label: 'Refleksi Islami 3: Apa hikmah yang kamu dapatkan dari keteraturan bentuk dan ukuran?' },
];

export const ReflectionPage: React.FC = () => {
  const { state, saveReflection } = useLearning();
  const [meeting, setMeeting] = useState<'p1' | 'p2' | 'p3'>('p1');
  const [understanding, setUnderstanding] = useState<
    'Sangat memahami' | 'Memahami' | 'Cukup memahami' | 'Masih membutuhkan bantuan'
  >('Memahami');
  const [difficulty, setDifficulty] = useState<'Mudah' | 'Sedang' | 'Menantang'>('Sedang');
  const [selfRating, setSelfRating] = useState<number>(4);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  const questions = meeting === 'p1' ? P1_QUESTIONS : meeting === 'p2' ? P2_QUESTIONS : P3_QUESTIONS;
  const isMeetingDone = state.completedActivities.includes(
    meeting === 'p1' ? 'refleksi_p1' : meeting === 'p2' ? 'refleksi_p2' : 'refleksi_p3'
  );

  const handleAnswerChange = (id: string, val: string) => {
    setSavedNotice(false);
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveReflection({
      meeting,
      studentName: state.studentName || 'Hamba Allah',
      understanding,
      difficulty,
      selfRating,
      answers,
    });
    setAnswers({});
    setSavedNotice(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8FFEE] text-[#087F2E]">
              <IslamicBookIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
                Evaluasi Diri & Hikmah Belajar
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
                REFLEKSI DIRI: ILMU, HIKMAH, DAN SYUKUR
              </h1>
              <p className="mt-1 text-sm text-[#294836]">
                Tuliskan pengalaman belajarmu secara jujur. Tidak ada penilaian benar atau salah atas pendapat pribadimu.
                Menyimpan refleksi pertemuan memberikan <strong>+10 XP</strong>!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#E8FFEE] border border-[#47FF75] p-1 self-start">
            <button
              type="button"
              onClick={() => {
                setMeeting('p1');
                setSavedNotice(false);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                meeting === 'p1' ? 'bg-[#47FF75] text-[#082912] shadow-xs' : 'text-[#087F2E]'
              }`}
            >
              Pertemuan 1
            </button>
            <button
              type="button"
              onClick={() => {
                setMeeting('p2');
                setSavedNotice(false);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                meeting === 'p2' ? 'bg-[#47FF75] text-[#082912] shadow-xs' : 'text-[#087F2E]'
              }`}
            >
              Pertemuan 2
            </button>
            <button
              type="button"
              onClick={() => {
                setMeeting('p3');
                setSavedNotice(false);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                meeting === 'p3' ? 'bg-[#47FF75] text-[#082912] shadow-xs' : 'text-[#087F2E]'
              }`}
            >
              Pertemuan 3
            </button>
          </div>
        </div>
      </section>

      {/* Form Refleksi */}
      <form onSubmit={handleSubmit} className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#0A2616]">
            {meeting === 'p1'
              ? 'Refleksi Pertemuan 1 (Persegi & Persegi Panjang)'
              : meeting === 'p2'
              ? 'Refleksi Pertemuan 2 (Segitiga & Eksplorasi Sudut)'
              : 'Refleksi Pertemuan 3 (Segi Banyak & Ornamen Geometri Islam)'}
          </h2>
          {isMeetingDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087F2E]">
              <CheckCircle2 className="h-4 w-4" /> XP Refleksi Sudah Diklaim
            </span>
          )}
        </div>

        {/* Penilaian Diri Sederhana */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl bg-[#FFF6C7]/55 border-2 border-[#FFDE59] p-5">
          <div>
            <label htmlFor="ref-understanding" className="block text-xs font-bold text-[#0A2616] mb-2">
              Tingkat Pemahamanmu
            </label>
            <select
              id="ref-understanding"
              value={understanding}
              onChange={(e) => setUnderstanding(e.target.value as typeof understanding)}
              className="w-full rounded-xl border border-[#2599FF] bg-white px-3 py-2.5 text-sm font-semibold text-[#0A2616]"
            >
              <option value="Sangat memahami">Sangat memahami</option>
              <option value="Memahami">Memahami</option>
              <option value="Cukup memahami">Cukup memahami</option>
              <option value="Masih membutuhkan bantuan">Masih membutuhkan bantuan</option>
            </select>
          </div>

          <div>
            <label htmlFor="ref-difficulty" className="block text-xs font-bold text-[#0A2616] mb-2">
              Tingkat Kesulitan Materi
            </label>
            <select
              id="ref-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as typeof difficulty)}
              className="w-full rounded-xl border border-[#2599FF] bg-white px-3 py-2.5 text-sm font-semibold text-[#0A2616]"
            >
              <option value="Mudah">Mudah</option>
              <option value="Sedang">Sedang</option>
              <option value="Menantang">Menantang</option>
            </select>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#0A2616] mb-2">
              Penilaian Diri (Skala 1 – 5)
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setSelfRating(star)}
                  aria-label={`Skala ${star} dari 5`}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                    star <= selfRating
                      ? 'border-[#D99B00] bg-[#FFDE59] text-[#2B2100]'
                      : 'border-[#E8FFEE] bg-white text-[#426352]'
                  }`}
                >
                  <Star className="h-4 w-4 fill-current" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 6 Pertanyaan Materi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {questions.map((q) => (
            <div key={q.id} className="space-y-1.5">
              <label htmlFor={`${meeting}_${q.id}`} className="block text-sm font-bold text-[#0A2616]">
                {q.label}
              </label>
              <textarea
                id={`${meeting}_${q.id}`}
                rows={3}
                required
                value={answers[q.id] || ''}
                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                placeholder="Tuliskan jawabanmu di sini..."
                className="w-full rounded-xl border border-[#2599FF] bg-white px-3.5 py-2.5 text-sm text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
              />
            </div>
          ))}
        </div>

        {/* 3 Pertanyaan Refleksi Islami */}
        <div className="rounded-2xl bg-[#E8FFEE]/70 border-2 border-[#47FF75] p-5 space-y-4">
          <h3 className="font-display text-base font-bold text-[#087F2E]">Refleksi Nilai-Nilai Islami</h3>
          <div className="grid grid-cols-1 gap-4">
            {ISLAMIC_QUESTIONS.map((q) => (
              <div key={q.id} className="space-y-1.5">
                <label htmlFor={`${meeting}_${q.id}`} className="block text-sm font-bold text-[#0A2616]">
                  {q.label}
                </label>
                <textarea
                  id={`${meeting}_${q.id}`}
                  rows={2}
                  required
                  value={answers[q.id] || ''}
                  onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                  placeholder="Tuliskan hikmah dan rasa syukurmu..."
                  className="w-full rounded-xl border border-[#47FF75] bg-white px-3.5 py-2.5 text-sm text-[#0A2616] focus:border-[#087F2E] focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        {savedNotice && (
          <div role="status" className="rounded-2xl border-2 border-[#12B83E] bg-[#E8FFEE] p-4 text-sm font-bold text-[#087F2E]">
            Alhamdulillah! Refleksi dirimu berhasil disimpan dan dapat dibaca kembali di bawah ini.
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
          >
            Simpan Refleksi {isMeetingDone ? '' : '(+10 XP)'}
          </button>
        </div>
      </form>

      {/* Riwayat Refleksi Tersimpan */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0A2616]">
          Catatan Refleksi Tersimpan ({state.reflections.length})
        </h2>

        {state.reflections.length === 0 ? (
          <p className="text-sm text-[#426352]">
            Belum ada refleksi yang disimpan. Isi formulir di atas untuk menyimpan refleksi pertamamu!
          </p>
        ) : (
          <div className="space-y-4">
            {state.reflections.map((ref) => {
              const qList =
                ref.meeting === 'p1' ? P1_QUESTIONS : ref.meeting === 'p2' ? P2_QUESTIONS : P3_QUESTIONS;
              const meetingLabel =
                ref.meeting === 'p1'
                  ? 'Refleksi Pertemuan 1'
                  : ref.meeting === 'p2'
                  ? 'Refleksi Pertemuan 2'
                  : 'Refleksi Pertemuan 3';
              return (
                <div key={ref.id} className="rounded-2xl border-2 border-[#E8FFEE] bg-white p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-display text-base font-bold text-[#0A2616]">
                      {meetingLabel} · {ref.studentName}
                    </div>
                    <div className="text-xs font-semibold text-[#087F2E]">
                      Pemahaman: {ref.understanding} · Kesulitan: {ref.difficulty} · Bintang: {ref.selfRating}/5
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-[#1F3B2B]">
                    {[...qList, ...ISLAMIC_QUESTIONS].map((q) => (
                      <div key={q.id} className="rounded-xl bg-[#EAF5FF]/55 border border-[#2599FF]/30 p-3">
                        <div className="font-bold text-[#0A2616] mb-1">{q.label}</div>
                        <p>{ref.answers[q.id] || '-'}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
