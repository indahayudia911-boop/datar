import React, { useState } from 'react';
import { Compass, Layers, Puzzle, Volume2, VolumeX } from 'lucide-react';
import { AdventureMapGame } from '../components/games/AdventureMapGame';
import { DragDropClassifyGame } from '../components/games/DragDropClassifyGame';
import { IslamicPuzzleGame } from '../components/games/IslamicPuzzleGame';
import { IslamicGameIcon } from '../components/IslamicIcons';
import { useLearning } from '../context/LearningContext';

type GameTab = 'map' | 'puzzle' | 'dnd';

const ALL_GAME_ACTIVITY_IDS = [
  'game_map_masjid',
  'game_map_taman',
  'game_map_istana',
  'game_map_kota',
  'game_puzzle_1',
  'game_puzzle_2',
  'game_dnd_nama',
  'game_dnd_rumus',
  'game_dnd_sifat',
];

export const GamesPage: React.FC = () => {
  const { state } = useLearning();
  const [activeGame, setActiveGame] = useState<GameTab>('map');
  const [muted, setMuted] = useState(false);

  const completedGameCount = ALL_GAME_ACTIVITY_IDS.filter((id) =>
    state.completedActivities.includes(id)
  ).length;

  return (
    <div className="space-y-8">
      {/* Arena Header & Game Switcher */}
      <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFDE59] border border-[#D99B00] text-[#2B2100]">
              <IslamicGameIcon className="h-7 w-7" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#087F2E]">
                Belajar Sambil Bermain · 3 Wahana Edukatif
              </div>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
                Arena Game Geometri Islami
              </h1>
              <p className="mt-1 text-sm sm:text-base text-[#294836]">
                Pilih salah satu permainan di bawah ini untuk melatih pemahamanmu tentang bangun datar sambil
                mengumpulkan XP tambahan!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] px-4 py-2.5 text-center">
              <div className="text-[11px] font-bold text-[#087F2E]">Tantangan Selesai</div>
              <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">
                {completedGameCount}/{ALL_GAME_ACTIVITY_IDS.length}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              title={muted ? 'Aktifkan Efek Suara' : 'Bisukan Efek Suara'}
              className="inline-flex h-12 items-center gap-2 rounded-2xl border-2 border-[#2599FF] bg-[#EAF5FF] px-3.5 text-xs font-bold text-[#0D6ECD] hover:bg-[#2599FF] hover:text-white transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span className="hidden sm:inline">{muted ? 'Suara Mati' : 'Suara Aktif'}</span>
            </button>
          </div>
        </div>

        {/* 3 Game Mode Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(
            [
              {
                id: 'map' as const,
                title: '1. Peta Petualangan Geometri',
                desc: 'Jelajahi Masjid Persegi, Taman Persegi Panjang, Istana Segitiga, dan Kota Segi Banyak secara bertahap.',
                icon: Compass,
                done: ['game_map_masjid', 'game_map_taman', 'game_map_istana', 'game_map_kota'].filter((id) =>
                  state.completedActivities.includes(id)
                ).length,
                total: 4,
              },
              {
                id: 'puzzle' as const,
                title: '2. Puzzle Geometri Islami',
                desc: 'Susun potongan bangun datar menjadi ornamen bintang & gerbang Islami lengkap dengan penjelasannya.',
                icon: Puzzle,
                done: ['game_puzzle_1', 'game_puzzle_2'].filter((id) => state.completedActivities.includes(id)).length,
                total: 2,
              },
              {
                id: 'dnd' as const,
                title: '3. Drag and Drop Bangun Datar',
                desc: 'Seret nama bangun ke gambar, pasangkan rumus dengan bangun, dan kelompokkan berdasarkan sifat.',
                icon: Layers,
                done: ['game_dnd_nama', 'game_dnd_rumus', 'game_dnd_sifat'].filter((id) =>
                  state.completedActivities.includes(id)
                ).length,
                total: 3,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeGame === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveGame(tab.id)}
                className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  active
                    ? 'border-[#12B83E] bg-[#47FF75] text-[#082912] shadow-xs'
                    : 'border-[#EAF5FF] bg-white hover:border-[#2599FF] hover:bg-[#EAF5FF]/40'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                        active ? 'bg-white text-[#087F2E]' : 'bg-[#EAF5FF] text-[#0D6ECD]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                        active ? 'bg-white text-[#087F2E]' : 'bg-[#E8FFEE] text-[#087F2E]'
                      }`}
                    >
                      {tab.done}/{tab.total}
                    </span>
                  </div>
                  <div className="font-display text-base font-bold text-[#0A2616]">{tab.title}</div>
                  <p className={`text-xs leading-relaxed ${active ? 'text-[#082912] font-medium' : 'text-[#294836]'}`}>
                    {tab.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Game Content */}
      {activeGame === 'map' && <AdventureMapGame muted={muted} />}
      {activeGame === 'puzzle' && <IslamicPuzzleGame muted={muted} />}
      {activeGame === 'dnd' && <DragDropClassifyGame muted={muted} />}
    </div>
  );
};
