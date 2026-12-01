import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  IslamicAvatarIcon,
  IslamicBookIcon,
  IslamicScrollChartIcon,
  IslamicStarIcon,
} from '../components/IslamicIcons';
import { QuizDiagramSvg } from '../components/GeometricVisuals';
import { Meeting2LockedView } from '../components/Meeting2LockedView';
import { Meeting3LockedView } from '../components/Meeting3LockedView';
import { PerseveranceBanner } from '../components/PerseveranceBanner';
import { useLearning } from '../context/LearningContext';
import { QUIZ_1_QUESTIONS, QUIZ_2_QUESTIONS, QUIZ_3_QUESTIONS } from '../data/quizzes';
import { QuizAttemptResult, QuizQuestionOutcome } from '../types/learning';

interface QuizPageProps {
  quizId: 'quiz1' | 'quiz2' | 'quiz3';
}

export const QuizPage: React.FC<QuizPageProps> = ({ quizId }) => {
  const {
    state,
    setStudentName,
    recordQuizResult,
    setCurrentPage,
    isMeeting2Unlocked,
    isMeeting3Unlocked,
  } = useLearning();
  const questions =
    quizId === 'quiz1' ? QUIZ_1_QUESTIONS : quizId === 'quiz2' ? QUIZ_2_QUESTIONS : QUIZ_3_QUESTIONS;
  const quizTitle =
    quizId === 'quiz1'
      ? 'Kuis Evaluasi Pertemuan 1: Persegi & Persegi Panjang'
      : quizId === 'quiz2'
      ? 'Kuis Evaluasi Pertemuan 2: Segitiga & Eksplorasi Sudut'
      : 'Kuis Evaluasi Pertemuan 3: Segi Banyak & Ornamen Geometri Islam';

  const [nameInput, setNameInput] = useState(state.studentName || 'Hamba Allah');
  const [nameConfirmed, setNameConfirmed] = useState(Boolean(state.studentName));
  const [bismillahChecked, setBismillahChecked] = useState(false);
  const [started, setStarted] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  const [hasWrongAttempt, setHasWrongAttempt] = useState(false);
  const [usedClue, setUsedClue] = useState(false);
  const [showClueBox, setShowClueBox] = useState(false);
  const [usedExplanation, setUsedExplanation] = useState(false);
  const [showExplanationBox, setShowExplanationBox] = useState(false);
  const [questionResolved, setQuestionResolved] = useState(false);
  const [resolvedCorrect, setResolvedCorrect] = useState(false);

  const [outcomes, setOutcomes] = useState<QuizQuestionOutcome[]>([]);
  const [finalResult, setFinalResult] = useState<QuizAttemptResult | null>(null);

  const currentQ = questions[currentIndex];

  if (quizId === 'quiz2' && !isMeeting2Unlocked) {
    return <Meeting2LockedView />;
  }

  if (quizId === 'quiz3' && !isMeeting3Unlocked) {
    return <Meeting3LockedView />;
  }

  const handleConfirmNameAndStart = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) return;
    setStudentName(cleaned);
    setNameConfirmed(true);
    setStarted(true);
  };

  const resetQuestionUi = () => {
    setAnswerInput('');
    setHasWrongAttempt(false);
    setUsedClue(false);
    setShowClueBox(false);
    setUsedExplanation(false);
    setShowExplanationBox(false);
    setQuestionResolved(false);
    setResolvedCorrect(false);
  };

  const handleRestartQuiz = () => {
    resetQuestionUi();
    setCurrentIndex(0);
    setOutcomes([]);
    setFinalResult(null);
    setStarted(true);
  };

  const checkAnswer = () => {
    if (!answerInput.trim() || questionResolved) return;

    const normalizedStudent = answerInput.trim().toLowerCase();
    const normalizedCorrect = currentQ.correctAnswer.trim().toLowerCase();

    const isMatch =
      currentQ.type === 'numeric'
        ? Number(normalizedStudent.replace(',', '.')) === Number(normalizedCorrect.replace(',', '.'))
        : normalizedStudent === normalizedCorrect;

    if (isMatch) {
      const pts = usedClue ? 7 : 10;
      setQuestionResolved(true);
      setResolvedCorrect(true);
      const outcome: QuizQuestionOutcome = {
        questionId: currentQ.id,
        topic: currentQ.topic,
        isCorrect: true,
        usedClue,
        usedExplanation: false,
        pointsEarned: pts,
        studentAnswer: answerInput.trim(),
      };
      setOutcomes((prev) => [...prev, outcome]);
    } else {
      setHasWrongAttempt(true);
    }
  };

  const handleOpenClue = () => {
    setUsedClue(true);
    setShowClueBox(true);
  };

  const handleOpenExplanation = () => {
    setUsedExplanation(true);
    setShowExplanationBox(true);
    if (!questionResolved) {
      setQuestionResolved(true);
      setResolvedCorrect(false);
      const outcome: QuizQuestionOutcome = {
        questionId: currentQ.id,
        topic: currentQ.topic,
        isCorrect: false,
        usedClue,
        usedExplanation: true,
        pointsEarned: 0,
        studentAnswer: answerInput.trim() || '-',
      };
      setOutcomes((prev) => [...prev, outcome]);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      resetQuestionUi();
    } else {
      // Finish quiz and compute final summary
      const totalScore = outcomes.reduce((sum, o) => sum + o.pointsEarned, 0);
      const correctCount = outcomes.filter((o) => o.isCorrect).length;
      const wrongCount = questions.length - correctCount;
      const clueCount = outcomes.filter((o) => o.usedClue).length;
      const explanationCount = outcomes.filter((o) => o.usedExplanation).length;
      const weakTopics = Array.from(
        new Set(outcomes.filter((o) => !o.isCorrect || o.usedClue).map((o) => o.topic))
      );

      const attempt: QuizAttemptResult = {
        id: `quiz_${quizId}_${Date.now()}`,
        quizId,
        studentName: state.studentName || nameInput.trim() || 'Hamba Allah',
        score: totalScore,
        maxScore: 100,
        correctCount,
        wrongCount,
        clueCount,
        explanationCount,
        percentage: Math.round((correctCount / questions.length) * 100),
        weakTopics,
        outcomes,
        completedAt: new Date().toISOString(),
      };
      setFinalResult(attempt);
      recordQuizResult(attempt);
    }
  };

  // Intro & Student Name Form
  if (!started) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8FFEE] text-[#087F2E]">
              <IslamicScrollChartIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
                Evaluasi Pemahaman (10 Soal)
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">{quizTitle}</h1>
            </div>
          </div>

          {/* Transparent Scoring Mechanism */}
          <div className="rounded-2xl border-2 border-[#FFDE59] bg-[#FFF6C7]/55 p-5 space-y-2.5 text-sm text-[#1F3B2B]">
            <h2 className="font-display text-base font-bold text-[#0A2616]">Mekanisme Penilaian & Bantuan Kuis</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Jumlah soal: <strong>10 soal</strong> (kombinasi pilihan ganda dan isian angka), nilai maksimal <strong>100</strong>.</li>
              <li>Menjawab benar tanpa bantuan: <strong>10 poin</strong> per soal.</li>
              <li>Jika salah, kamu dapat membuka <strong>Tahap 1: Petunjuk (Clue)</strong> lalu mencoba lagi (<strong>7 poin</strong> jika benar).</li>
              <li>Jika masih kesulitan, kamu dapat membuka <strong>Tahap 2: Pembahasan Lengkap</strong> (<strong>0 poin</strong>, namun tetap mendapat ilmu dan bisa lanjut ke soal berikutnya).</li>
              <li>Menuntaskan kuis ini memberikan hadiah <strong>+30 XP</strong> (pemberian pertama).</li>
            </ul>
          </div>

          <form onSubmit={handleConfirmNameAndStart} className="space-y-4">
            <div>
              <label htmlFor="quiz-student-name" className="block text-sm font-bold text-[#0A2616] mb-1.5">
                Nama Penuntut Ilmu (untuk Rekap Nilai)
              </label>
              <input
                id="quiz-student-name"
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Contoh: Hamba Allah atau Ahmad Fauzan"
                className="w-full rounded-xl border border-[#2599FF] bg-white px-4 py-3 text-base text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
              />
              <p className="mt-1 text-xs text-[#087F2E]">
                {nameConfirmed
                  ? 'Nama tersimpan. Kamu boleh mengubahnya jika ingin menggunakan nama lain.'
                  : 'Kamu dapat menggunakan nama default "Hamba Allah" atau menuliskan namamu sendiri.'}
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#FFDE59] bg-gradient-to-br from-white to-[#FFF6C7]/75 p-4 space-y-2.5">
              <p className="font-arabic text-2xl text-center font-bold text-[#0A2616]">
                بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
              </p>
              <label className="flex items-center justify-center gap-2.5 text-sm font-bold text-[#087F2E] cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={bismillahChecked}
                  onChange={(e) => setBismillahChecked(e.target.checked)}
                  className="h-4 w-4 accent-[#087F2E] rounded cursor-pointer"
                />
                <span>Saya mengawali kuis ini dengan membaca Bismillah & siap mengerjakan dengan jujur</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={!bismillahChecked || !nameInput.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3.5 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <IslamicAvatarIcon className="h-5 w-5" />
              <span>Bismillah, Mulai Kuis Sekarang</span>
            </button>
          </form>
        </section>
      </div>
    );
  }

  // Final Result Screen
  if (finalResult) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFDE59] border border-[#D99B00] text-[#2B2100]">
              <IslamicStarIcon className="h-10 w-10" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
              Hasil Evaluasi · {finalResult.studentName}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">{quizTitle}</h1>
            <div className="font-mono text-5xl font-extrabold text-[#087F2E] tabular-nums pt-2">
              {finalResult.score}
              <span className="text-xl text-[#426352]">/100</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-3">
              <div className="text-[11px] font-semibold text-[#087F2E]">Benar</div>
              <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">{finalResult.correctCount}</div>
            </div>
            <div className="rounded-2xl border border-[#FFDE59] bg-[#FFF6C7] p-3">
              <div className="text-[11px] font-semibold text-[#6E4E00]">Salah/Bantuan</div>
              <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">{finalResult.wrongCount}</div>
            </div>
            <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-3">
              <div className="text-[11px] font-semibold text-[#0D6ECD]">Pakai Clue</div>
              <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">{finalResult.clueCount}</div>
            </div>
            <div className="rounded-2xl bg-white border border-[#47FF75] p-3">
              <div className="text-[11px] font-semibold text-[#294836]">Pembahasan</div>
              <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">{finalResult.explanationCount}</div>
            </div>
            <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-3 col-span-2 sm:col-span-1">
              <div className="text-[11px] font-semibold text-[#087F2E]">Keberhasilan</div>
              <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">{finalResult.percentage}%</div>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#2599FF] bg-[#EAF5FF] p-5 space-y-2">
            <h2 className="font-display text-base font-bold text-[#0A2616]">Rekomendasi Belajar</h2>
            {finalResult.weakTopics.length === 0 ? (
              <p className="text-sm text-[#1F3B2B]">
                MasyaAllah! Kamu menjawab semua soal dengan sangat teliti tanpa kendala. Pertahankan semangat belajarmu dan
                lanjutkan ke Misi Geometri serta Refleksi!
              </p>
            ) : (
              <>
                <p className="text-sm text-[#1F3B2B]">
                  Materi yang disarankan untuk dipelajari kembali berdasarkan hasil kuis ini:
                </p>
                <ul className="list-disc pl-5 text-sm font-semibold text-[#0D6ECD]">
                  {finalResult.weakTopics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            <button
              type="button"
              onClick={handleRestartQuiz}
              className="inline-flex items-center gap-2 rounded-xl border border-[#47FF75] bg-white px-5 py-3 text-sm font-bold text-[#087F2E] hover:bg-[#E8FFEE] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentPage('reflection')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
            >
              <IslamicBookIcon className="h-4 w-4" />
              <span>Isi Refleksi Pembelajaran</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentPage('scores')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2599FF] px-5 py-3 text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
            >
              <span>Lihat Rekap Nilai</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  // Active Question Card
  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        {/* Progress Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#087F2E]">
            <span>
              Soal {currentIndex + 1} dari {questions.length} · {currentQ.topic}
            </span>
            <span className="font-mono tabular-nums">{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8FFEE] border border-[#47FF75]">
            <div
              className="h-full rounded-full bg-[#47FF75] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Diagram if any */}
        {currentQ.diagram && (
          <div className="py-1">
            <QuizDiagramSvg diagram={currentQ.diagram} />
          </div>
        )}

        {/* Question */}
        <h2 className="font-display text-lg sm:text-xl font-bold leading-snug text-[#0A2616]">
          {currentQ.question}
        </h2>

        {/* Options / Numeric Input */}
        {currentQ.type === 'mcq' && currentQ.options ? (
          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const selected = answerInput === opt;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={questionResolved}
                  onClick={() => {
                    setAnswerInput(opt);
                    setHasWrongAttempt(false);
                  }}
                  className={`flex w-full items-start gap-3 rounded-2xl border-2 p-4 text-left text-sm font-semibold transition-all ${
                    selected
                      ? 'border-[#12B83E] bg-[#E8FFEE] text-[#0A2616]'
                      : 'border-[#EAF5FF] bg-white text-[#1F3B2B] hover:border-[#2599FF]'
                  } ${questionResolved ? 'cursor-default opacity-85' : 'cursor-pointer'}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EAF5FF] border border-[#2599FF] text-xs font-bold text-[#0D6ECD]">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <input
              type="number"
              step="any"
              disabled={questionResolved}
              value={answerInput}
              onChange={(e) => {
                setAnswerInput(e.target.value);
                setHasWrongAttempt(false);
              }}
              placeholder="Ketik angka jawabanmu..."
              className="w-full max-w-xs rounded-xl border border-[#2599FF] bg-white px-4 py-3 font-mono text-base text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
            />
            {currentQ.unit && <span className="font-mono text-base font-bold text-[#087F2E]">{currentQ.unit}</span>}
          </div>
        )}

        {/* Action Buttons */}
        {!questionResolved && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={!answerInput.trim()}
              onClick={checkAnswer}
              className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] disabled:opacity-50 transition-colors cursor-pointer"
            >
              Periksa Jawaban
            </button>
          </div>
        )}

        {/* Wrong Attempt -> Motivasi Islami Jangan Menyerah + Stage 1: Lihat Petunjuk */}
        {hasWrongAttempt && !questionResolved && (
          <div className="rounded-2xl border-2 border-[#FFDE59] bg-[#FFF6C7] p-5 space-y-3">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[#4A3400]">
              <XCircle className="h-5 w-5 shrink-0 text-[#B45309]" />
              <span>Jawaban belum tepat. Jangan berkecil hati, ayo coba lagi dengan tenang!</span>
            </div>

            <PerseveranceBanner seedIndex={currentIndex} />

            {!showClueBox ? (
              <button
                type="button"
                onClick={handleOpenClue}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FFDE59] border border-[#D99B00] px-4 py-2.5 text-xs font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
              >
                <Lightbulb className="h-4 w-4" />
                <span>Tahap 1: Lihat Petunjuk (Clue)</span>
              </button>
            ) : (
              <div className="space-y-3">
                <div className="rounded-xl bg-white border border-[#D99B00] p-4 text-sm text-[#4A3400]">
                  <strong className="block text-xs uppercase mb-1">Petunjuk Berpikir:</strong>
                  {currentQ.clue}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs text-[#4A3400]">
                    Ubah jawabanmu di atas lalu klik <strong>Periksa Jawaban</strong>, atau jika masih kesulitan:
                  </span>
                  <button
                    type="button"
                    onClick={handleOpenExplanation}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-[#2599FF] px-4 py-2 text-xs font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
                  >
                    <HelpCircle className="h-4 w-4" />
                    <span>Tahap 2: Lihat Pembahasan</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Resolved Correct Feedback */}
        {questionResolved && resolvedCorrect && (
          <div className="rounded-2xl border-2 border-[#12B83E] bg-[#E8FFEE] p-5 space-y-3">
            <div className="flex items-center gap-2 font-display text-base font-bold text-[#087F2E]">
              <CheckCircle2 className="h-5 w-5" />
              <span>
                Alhamdulillah, Jawaban Benar! (+{usedClue ? 7 : 10} poin)
              </span>
            </div>
            <p className="text-sm text-[#0A2616]">{currentQ.explanation.penjelasan}</p>
            <button
              type="button"
              onClick={handleNextQuestion}
              className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-2.5 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
            >
              <span>{currentIndex + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Hasil Kuis'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Stage 2: Full Explanation Box */}
        {showExplanationBox && (
          <div className="rounded-2xl border-2 border-[#2599FF] bg-[#EAF5FF] p-5 space-y-3">
            <div className="font-display text-base font-bold text-[#0D6ECD]">
              Pembahasan Lengkap Soal {currentIndex + 1}
            </div>
            <div className="space-y-1.5 text-sm text-[#0A2616]">
              <p><strong>Diketahui:</strong> {currentQ.explanation.diketahui}</p>
              <p><strong>Ditanyakan:</strong> {currentQ.explanation.ditanyakan}</p>
              <p><strong>Rumus:</strong> <span className="font-mono">{currentQ.explanation.rumus}</span></p>
              <div className="rounded-xl bg-white border border-[#2599FF] p-3 space-y-1 font-mono text-xs sm:text-sm">
                {currentQ.explanation.langkah.map((l, idx) => (
                  <div key={idx}>• {l}</div>
                ))}
              </div>
              <p><strong>Jawaban Akhir:</strong> {currentQ.explanation.jawabanAkhir}</p>
              <p className="text-[#1F3B2B]">{currentQ.explanation.penjelasan}</p>
            </div>
            <button
              type="button"
              onClick={handleNextQuestion}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2599FF] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
            >
              <span>{currentIndex + 1 < questions.length ? 'Lanjut ke Soal Berikutnya' : 'Lihat Hasil Kuis'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
