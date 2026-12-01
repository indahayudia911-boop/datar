import React, { useState } from 'react';
import { BookOpenCheck, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { IslamicCrescentIcon } from '../components/IslamicIcons';
import { WISDOM_CARDS } from '../data/curriculum';
import { useLearning } from '../context/LearningContext';

export const WisdomCardsPage: React.FC = () => {
  const { state, completeActivity } = useLearning();
  const [openedId, setOpenedId] = useState<string>(WISDOM_CARDS[0].id);

  const readCount = WISDOM_CARDS.filter((c) => state.completedActivities.includes(c.id)).length;

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFDE59] border border-[#D99B00] text-[#2B2100]">
              <IslamicCrescentIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#6E4E00]">
                Tadabbur & Nilai Islami
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
                KARTU HIKMAH: BELAJAR MATEMATIKA, MENEMUKAN MAKNA
              </h1>
              <p className="mt-1.5 max-w-3xl text-sm text-[#294836]">
                Buka setiap kartu untuk merenungi ayat Al-Qur’an beserta tafsir terpercaya dan hubungannya dengan sikap
                teliti, teratur, jujur, serta syukur dalam belajar geometri.
              </p>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-3 text-center">
            <div className="text-xs font-semibold text-[#087F2E]">Kartu Dipelajari</div>
            <div className="font-mono text-xl font-bold text-[#0A2616] tabular-nums">
              {readCount}/{WISDOM_CARDS.length}
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5">
        {WISDOM_CARDS.map((card, index) => {
          const isOpen = openedId === card.id;
          const isDone = state.completedActivities.includes(card.id);

          const accentStyles =
            card.accent === 'green'
              ? { border: 'border-[#47FF75]', headerBg: 'bg-[#E8FFEE]', tag: 'text-[#087F2E]' }
              : card.accent === 'blue'
              ? { border: 'border-[#2599FF]', headerBg: 'bg-[#EAF5FF]', tag: 'text-[#0D6ECD]' }
              : { border: 'border-[#FFDE59]', headerBg: 'bg-[#FFF6C7]', tag: 'text-[#6E4E00]' };

          return (
            <article
              key={card.id}
              className={`overflow-hidden rounded-3xl border-2 bg-white transition-shadow ${accentStyles.border} ${
                isOpen ? 'shadow-sm' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenedId(isOpen ? '' : card.id)}
                className={`flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer transition-colors ${accentStyles.headerBg}`}
              >
                <div>
                  <div className={`flex items-center gap-2 text-xs font-bold ${accentStyles.tag}`}>
                    <span>Kartu 0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{card.theme}</span>
                    <span aria-hidden="true">·</span>
                    <span>{card.surah}</span>
                  </div>
                  <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#0A2616]">{card.title}</h2>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {isDone && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#087F2E]">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="hidden sm:inline">Dipelajari</span>
                    </span>
                  )}
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-[#0A2616]" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-[#0A2616]" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="p-6 space-y-5 bg-white">
                  {/* Ayat & Terjemahan */}
                  <div className="rounded-2xl bg-[#FFF6C7]/55 border-2 border-[#FFDE59] p-5 space-y-3">
                    <p className="font-arabic text-2xl sm:text-3xl text-right leading-loose text-[#0A2616]">
                      {card.arabic}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-[#0A2616]">
                      “{card.translation}”
                    </p>
                    <p className="text-xs font-semibold text-[#426352]">
                      {card.surah} · Terjemahan Kementerian Agama RI
                    </p>
                  </div>

                  {/* Konteks & Tafsir */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed text-[#1F3B2B]">
                    <div className="rounded-2xl bg-[#E8FFEE]/55 border border-[#47FF75] p-4 space-y-2">
                      <h3 className="font-display text-sm font-bold text-[#0A2616]">Konteks & Ringkasan Tafsir</h3>
                      <p>{card.context}</p>
                      <p>{card.tafsirSummary}</p>
                      <p className="text-xs font-semibold text-[#087F2E]">Sumber: {card.tafsirSource}</p>
                    </div>

                    <div className="rounded-2xl bg-[#EAF5FF]/65 border border-[#2599FF] p-4 space-y-2">
                      <h3 className="font-display text-sm font-bold text-[#0A2616]">Hubungan dengan Matematika</h3>
                      <p>{card.mathConnection}</p>
                      <div className="pt-1">
                        <strong className="text-[#0D6ECD]">Pesan Hikmah:</strong> {card.hikmahMessage}
                      </div>
                    </div>
                  </div>

                  {/* Pertanyaan Refleksi + Tandai Selesai */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-4">
                    <div className="text-sm text-[#0A2616]">
                      <strong className="block text-xs uppercase text-[#087F2E] mb-0.5">Pertanyaan Refleksi</strong>
                      <span>{card.reflectionPrompt}</span>
                    </div>
                    <button
                      type="button"
                      disabled={isDone}
                      onClick={() => completeActivity(card.id, `Membaca Kartu Hikmah: ${card.title}`, 5)}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
                        isDone
                          ? 'bg-white text-[#087F2E] border border-[#47FF75] cursor-default'
                          : 'bg-[#47FF75] border border-[#12B83E] text-[#082912] hover:bg-[#2CEB5D] cursor-pointer'
                      }`}
                    >
                      <BookOpenCheck className="h-4 w-4" />
                      <span>{isDone ? 'Sudah Dipelajari' : 'Tandai Dipelajari (+5 XP)'}</span>
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
