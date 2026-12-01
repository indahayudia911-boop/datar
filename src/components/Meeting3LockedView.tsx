import React from 'react';
import { ArrowRight, CheckCircle2, Circle, Lock } from 'lucide-react';
import { IslamicBookIcon, IslamicScrollChartIcon } from './IslamicIcons';
import { useLearning } from '../context/LearningContext';

export const Meeting3LockedView: React.FC = () => {
  const { state, setCurrentPage, isMeeting2Unlocked } = useLearning();

  const p1SquareDone = state.completedActivities.includes('materi_p1_persegi');
  const p1RectDone = state.completedActivities.includes('materi_p1_persegipanjang');
  const p1QuizDone = state.completedActivities.includes('kuis_1');

  const p2TriDone = state.completedActivities.includes('materi_p2_segitiga');
  const p2AngleDone = state.completedActivities.includes('materi_p2_sudut');
  const p2QuizDone = state.completedActivities.includes('kuis_2');

  const steps = [
    {
      group: 'Pertemuan 1',
      label: 'Tandai selesai Materi Persegi (Pertemuan 1)',
      done: p1SquareDone,
      targetPage: 'meeting1' as const,
      actionLabel: 'Buka Pertemuan 1',
    },
    {
      group: 'Pertemuan 1',
      label: 'Tandai selesai Materi Persegi Panjang (Pertemuan 1)',
      done: p1RectDone,
      targetPage: 'meeting1' as const,
      actionLabel: 'Buka Pertemuan 1',
    },
    {
      group: 'Pertemuan 1',
      label: 'Selesaikan Kuis Pertemuan 1 (10 Soal)',
      done: p1QuizDone,
      targetPage: 'quiz1' as const,
      actionLabel: 'Kerjakan Kuis 1',
    },
    {
      group: 'Pertemuan 2',
      label: 'Tandai selesai Materi Segitiga (Pertemuan 2)',
      done: p2TriDone,
      targetPage: 'meeting2' as const,
      actionLabel: 'Buka Pertemuan 2',
    },
    {
      group: 'Pertemuan 2',
      label: 'Tandai selesai Eksplorasi Sudut (Pertemuan 2)',
      done: p2AngleDone,
      targetPage: 'meeting2' as const,
      actionLabel: 'Buka Pertemuan 2',
    },
    {
      group: 'Pertemuan 2',
      label: 'Selesaikan Kuis Pertemuan 2 (10 Soal)',
      done: p2QuizDone,
      targetPage: 'quiz2' as const,
      actionLabel: 'Kerjakan Kuis 2',
    },
  ];

  const doneCount = steps.filter((s) => s.done).length;

  return (
    <div className="mx-auto max-w-2xl">
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 sm:p-8 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFDE59] text-[#2B2100]">
          <Lock className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#6E4E00]">
            Akses Bertahap · {doneCount}/6 Syarat Terpenuhi
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
            Pertemuan 3 Masih Terkunci
          </h1>
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#294836]">
            Untuk membuka materi dan kuis <strong>Pertemuan 3 (Segi Banyak & Ornamen Geometri Islam)</strong>,
            selesaikan terlebih dahulu seluruh materi serta kuis pada <strong>Pertemuan 1</strong> dan{' '}
            <strong>Pertemuan 2</strong>.
          </p>
        </div>

        <div className="space-y-2.5 text-left">
          {steps.map((step) => (
            <div
              key={step.label}
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border-2 p-3.5 ${
                step.done
                  ? 'border-[#47FF75] bg-[#E8FFEE] text-[#0A2616]'
                  : 'border-[#FFDE59] bg-white text-[#0A2616]'
              }`}
            >
              <div className="flex items-center gap-3">
                {step.done ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#087F2E]" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-[#B45309]" />
                )}
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#0D6ECD]">
                    {step.group}
                  </span>
                  <div className={`text-sm font-semibold ${step.done ? 'line-through opacity-80' : ''}`}>
                    {step.label}
                  </div>
                </div>
              </div>

              {!step.done && (
                <button
                  type="button"
                  onClick={() => setCurrentPage(step.targetPage)}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-center rounded-xl bg-[#47FF75] border border-[#12B83E] px-3.5 py-2 text-xs font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {!isMeeting2Unlocked ? (
            <>
              <button
                type="button"
                onClick={() => setCurrentPage('meeting1')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
              >
                <IslamicBookIcon className="h-4 w-4" />
                <span>Lanjutkan Pertemuan 1</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('quiz1')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2599FF] px-5 py-3 text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
              >
                <IslamicScrollChartIcon className="h-4 w-4" />
                <span>Kerjakan Kuis 1</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setCurrentPage('meeting2')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
              >
                <IslamicBookIcon className="h-4 w-4" />
                <span>Lanjutkan Pertemuan 2</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('quiz2')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2599FF] px-5 py-3 text-sm font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
              >
                <IslamicScrollChartIcon className="h-4 w-4" />
                <span>Kerjakan Kuis 2</span>
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
