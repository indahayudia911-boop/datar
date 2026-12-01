import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { IslamicArchIcon, IslamicCrescentIcon } from '../components/IslamicIcons';
import { ISLAMIC_CHARACTER_VALUES, LEARNING_OBJECTIVES } from '../data/curriculum';
import { useLearning } from '../context/LearningContext';

export const ObjectivesPage: React.FC = () => {
  const { setCurrentPage } = useLearning();

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8FFEE] text-[#087F2E]">
            <IslamicArchIcon className="h-8 w-8" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
              Kurikulum Matematika SMP Kelas VII
            </span>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
              Capaian & Tujuan Pembelajaran Bangun Datar
            </h1>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[#294836]">
              Pada akhir fase D (Kelas VII SMP), peserta didik diharapkan mampu memahami sifat-sifat bangun datar,
              menentukan keliling dan luasnya, mengklasifikasikan sudut serta segi banyak, dan menerapkannya untuk
              memecahkan masalah kontekstual sekaligus menumbuhkan kesadaran akan keteraturan ciptaan Allah SWT.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Tujuan Pembelajaran */}
      <section className="space-y-4">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
          Enam Tujuan Pembelajaran Utama
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LEARNING_OBJECTIVES.map((obj) => (
            <div
              key={obj.no}
              className="rounded-2xl border-2 border-[#2599FF] bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-sm font-bold text-[#0D6ECD]">Tujuan 0{obj.no}</span>
                  <CheckCircle2 className="h-5 w-5 text-[#087F2E]" />
                </div>
                <h3 className="font-display text-base font-bold text-[#0A2616]">{obj.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#294836]">{obj.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7 Nilai Karakter Islami */}
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFDE59] border border-[#D99B00] text-[#2B2100]">
            <IslamicCrescentIcon className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
              Nilai Karakter Islami yang Dikembangkan
            </h2>
            <p className="text-sm text-[#294836]">
              Belajar matematika tidak hanya mengasah berhitung, tetapi juga membentuk akhlak mulia.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ISLAMIC_CHARACTER_VALUES.map((val) => {
            const bgClass =
              val.color === 'green'
                ? 'bg-[#E8FFEE] border-[#47FF75]'
                : val.color === 'blue'
                ? 'bg-[#EAF5FF] border-[#2599FF]'
                : 'bg-[#FFF6C7] border-[#FFDE59]';
            return (
              <div key={val.name} className={`rounded-2xl border-2 p-4 ${bgClass}`}>
                <h3 className="font-display text-base font-bold text-[#0A2616]">{val.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1F3B2B]">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => setCurrentPage('meeting1')}
          className="rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
        >
          Mulai Pertemuan 1: Persegi & Persegi Panjang
        </button>
      </div>
    </div>
  );
};
