import React, { useState } from 'react';
import { BookOpenCheck, CheckCircle2 } from 'lucide-react';
import { IslamicMosqueIcon } from '../components/IslamicIcons';
import { ISLAMIC_SCHOLARS } from '../data/curriculum';
import { useLearning } from '../context/LearningContext';

const ARCHITECTURE_PATTERNS = [
  {
    id: 'rub_el_hizb',
    title: 'Pola Bintang Delapan (Rub el Hizb)',
    shapes: 'Dua Persegi + Delapan Segitiga',
    description:
      'Salah satu pola paling terkenal dalam manuskrip Al-Qur’an dan dekorasi masjid. Dibuat dengan meletakkan dua persegi sama besar lalu memutar salah satunya sebesar 45°.',
  },
  {
    id: 'heksagon_keramik',
    title: 'Mozaik Keramik Segi Enam',
    shapes: 'Segi Enam Beraturan & Segitiga Sama Sisi',
    description:
      'Para arsitek Muslim memilih segi enam beraturan (sudut 120°) untuk keramik lantai dan dinding karena dapat disusun berdekatan tanpa celah sedikit pun (teselasi).',
  },
  {
    id: 'kubah_oktagon',
    title: 'Kubah & Menara Berdenah Segi Delapan',
    shapes: 'Segi Delapan Beraturan (Oktagon) & Persegi Panjang',
    description:
      'Banyak bangunan bersejarah Islam seperti Kubah Shakhrah (Dome of the Rock) menggunakan denah segi delapan beraturan yang kokoh, simetris, dan membagi beban secara merata.',
  },
];

const ScholarPortrait: React.FC<{
  name: string;
  imageUrl?: string;
  borderClass: string;
  badgeBg: string;
}> = ({ name, imageUrl, borderClass, badgeBg }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 ${borderClass} ${badgeBg}`}>
      {imageUrl && !imgError ? (
        <img
          src={imageUrl}
          alt={`Ilustrasi tokoh ilmuwan Muslim ${name}`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
            <polygon
              points="24,4 30,14 42,14 35,24 42,34 30,34 24,44 18,34 6,34 13,24 6,14 18,14"
              fill="currentColor"
              opacity="0.25"
            />
            <circle cx="24" cy="24" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      )}
    </div>
  );
};

export const HistoryPage: React.FC = () => {
  const { state, completeActivity } = useLearning();
  const [activePattern, setActivePattern] = useState(ARCHITECTURE_PATTERNS[0].id);

  const isHistoryDone = state.completedActivities.includes('sejarah_islam');

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#0D6ECD]">
              <IslamicMosqueIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
                Sejarah Ilmuwan Muslim & Arsitektur Islam
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
                JEJAK GEOMETRI DALAM PERADABAN ISLAM
              </h1>
              <p className="mt-1.5 max-w-3xl text-sm text-[#294836]">
                Pelajari bagaimana para ilmuwan Muslim terdahulu meneliti pengukuran bangun datar dan mengaplikasikannya
                pada keindahan arsitektur masjid di seluruh dunia.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isHistoryDone}
            onClick={() =>
              completeActivity('sejarah_islam', 'Mempelajari Sejarah Geometri dalam Peradaban Islam', 10)
            }
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
              isHistoryDone
                ? 'bg-[#E8FFEE] border border-[#47FF75] text-[#087F2E] cursor-default'
                : 'bg-[#2599FF] text-white hover:bg-[#0D82EB] cursor-pointer'
            }`}
          >
            {isHistoryDone ? <CheckCircle2 className="h-4 w-4" /> : <BookOpenCheck className="h-4 w-4" />}
            <span>{isHistoryDone ? 'Sudah Dipelajari' : 'Tandai Selesai (+10 XP)'}</span>
          </button>
        </div>
      </section>

      {/* Tokoh Ilmuwan Muslim */}
      <section className="space-y-4">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
          Tokoh Ilmuwan Muslim di Bidang Geometri
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ISLAMIC_SCHOLARS.map((scholar) => {
            const borderClass =
              scholar.accent === 'green'
                ? 'border-[#47FF75]'
                : scholar.accent === 'blue'
                ? 'border-[#2599FF]'
                : 'border-[#FFDE59]';
            const badgeBg =
              scholar.accent === 'green'
                ? 'bg-[#E8FFEE] text-[#087F2E]'
                : scholar.accent === 'blue'
                ? 'bg-[#EAF5FF] text-[#0D6ECD]'
                : 'bg-[#FFF6C7] text-[#6E4E00]';

            return (
              <article
                key={scholar.id}
                className={`rounded-3xl border-2 bg-white p-6 space-y-4 ${borderClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <ScholarPortrait
                      name={scholar.name}
                      imageUrl={scholar.imageUrl}
                      borderClass={borderClass}
                      badgeBg={badgeBg}
                    />
                    <div>
                      <div className="text-xs font-bold text-[#426352]">
                        {scholar.period} · {scholar.origin}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0A2616]">{scholar.name}</h3>
                      <div className="font-arabic text-base text-[#087F2E]">{scholar.arabicName}</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#EAF5FF]/60 border border-[#2599FF]/40 px-3.5 py-2 text-xs text-[#294836]">
                  <strong>Karya Utama:</strong> <em>{scholar.mainWork}</em>
                </div>

                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#1F3B2B] leading-relaxed">
                  {scholar.contributions.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>

                <div className={`rounded-2xl p-4 text-sm ${badgeBg}`}>
                  <strong className="block text-xs uppercase mb-1">Untuk Kamu Ketahui:</strong>
                  <p>{scholar.smpExplanation}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Penerapan Geometri dalam Arsitektur & Ornamen Islam */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-bold text-[#087F2E]">Penerapan Nyata Bangun Datar</span>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A2616]">
            Bagaimana Bangun Datar Membentuk Arsitektur & Ornamen Islam?
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {ARCHITECTURE_PATTERNS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePattern(p.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                activePattern === p.id
                  ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912]'
                  : 'bg-[#E8FFEE] text-[#087F2E] hover:bg-[#47FF75]/60'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex justify-center rounded-2xl bg-[#E8FFEE]/45 border-2 border-[#47FF75] p-5">
            {activePattern === 'rub_el_hizb' && (
              <svg viewBox="0 0 200 200" className="w-52 h-auto">
                <rect x="42" y="42" width="116" height="116" fill="#47FF75" fillOpacity="0.45" stroke="#087F2E" strokeWidth="3" />
                <rect
                  x="42"
                  y="42"
                  width="116"
                  height="116"
                  fill="#FFDE59"
                  fillOpacity="0.7"
                  stroke="#D99B00"
                  strokeWidth="3"
                  transform="rotate(45 100 100)"
                />
                <circle cx="100" cy="100" r="18" fill="#FFFFFF" stroke="#2599FF" strokeWidth="2.5" />
              </svg>
            )}
            {activePattern === 'heksagon_keramik' && (
              <svg viewBox="0 0 220 180" className="w-56 h-auto">
                <polygon points="110,25 142,43 142,79 110,97 78,79 78,43" fill="#47FF75" stroke="#087F2E" strokeWidth="2.5" />
                <polygon points="78,79 110,97 110,133 78,151 46,133 46,97" fill="#FFDE59" stroke="#D99B00" strokeWidth="2.5" />
                <polygon points="142,79 174,97 174,133 142,151 110,133 110,97" fill="#2599FF" stroke="#0D6ECD" strokeWidth="2.5" />
              </svg>
            )}
            {activePattern === 'kubah_oktagon' && (
              <svg viewBox="0 0 200 200" className="w-52 h-auto">
                <polygon
                  points="70,22 130,22 178,70 178,130 130,178 70,178 22,130 22,70"
                  fill="#2599FF"
                  fillOpacity="0.35"
                  stroke="#0D6ECD"
                  strokeWidth="3"
                />
                <polygon
                  points="80,45 120,45 155,80 155,120 120,155 80,155 45,120 45,80"
                  fill="#FFDE59"
                  stroke="#D99B00"
                  strokeWidth="2.5"
                />
                <circle cx="100" cy="100" r="22" fill="#FFFFFF" stroke="#087F2E" strokeWidth="2.5" />
              </svg>
            )}
          </div>

          <div className="lg:col-span-7 space-y-3">
            {ARCHITECTURE_PATTERNS.filter((p) => p.id === activePattern).map((p) => (
              <div key={p.id} className="space-y-2">
                <div className="text-xs font-bold text-[#087F2E]">Komponen Bangun Datar: {p.shapes}</div>
                <h3 className="font-display text-xl font-bold text-[#0A2616]">{p.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#1F3B2B]">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
