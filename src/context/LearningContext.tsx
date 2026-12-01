import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BADGES, LEVELS } from '../data/curriculum';
import {
  BadgeInfo,
  LearningState,
  LevelInfo,
  PageId,
  QuizAttemptResult,
  ReflectionEntry,
} from '../types/learning';

const STORAGE_KEY = 'geometri_islami_state_v1';

const DEFAULT_STATE: LearningState = {
  studentName: '',
  xp: 0,
  completedActivities: [],
  unlockedBadges: [],
  quizResults: {},
  quizHistory: [],
  reflections: [],
  activityLog: [],
};

interface LearningContextValue {
  state: LearningState;
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  currentLevel: LevelInfo;
  nextLevel: LevelInfo | null;
  levelProgressPercent: number;
  overallProgressPercent: number;
  isMeeting2Unlocked: boolean;
  isMeeting3Unlocked: boolean;
  newlyUnlockedBadge: BadgeInfo | null;
  dismissBadgeModal: () => void;
  setStudentName: (name: string) => void;
  completeActivity: (activityId: string, label: string, xpAmount: number) => boolean;
  recordQuizResult: (result: QuizAttemptResult) => void;
  saveReflection: (entry: Omit<ReflectionEntry, 'id' | 'createdAt'>) => void;
  exportCsv: () => void;
  resetAllData: () => void;
}

const LearningContext = createContext<LearningContextValue | undefined>(undefined);

function computeLevel(xp: number): { current: LevelInfo; next: LevelInfo | null; progress: number } {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) {
      current = lvl;
    }
  }
  const idx = LEVELS.findIndex((l) => l.level === current.level);
  const next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
  if (!next) {
    return { current, next: null, progress: 100 };
  }
  const span = next.minXp - current.minXp;
  const gained = xp - current.minXp;
  const progress = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  return { current, next, progress };
}

function evaluateBadges(nextState: LearningState): string[] {
  const badges = new Set(nextState.unlockedBadges);
  const acts = new Set(nextState.completedActivities);

  if (acts.has('materi_p1_persegi')) {
    badges.add('penjelajah_persegi');
  }
  if (acts.has('materi_p1_persegipanjang')) {
    badges.add('ahli_persegi_panjang');
  }
  if (acts.has('materi_p2_segitiga')) {
    badges.add('detektif_segitiga');
  }
  if (
    (acts.has('materi_p3_segibanyak') || acts.has('materi_p2_segibanyak')) &&
    (acts.has('materi_p3_ornamen') || acts.has('materi_p2_sudut'))
  ) {
    badges.add('master_segi_banyak');
  }
  if (nextState.quizResults.quiz1 || nextState.quizResults.quiz2 || nextState.quizResults.quiz3) {
    badges.add('pejuang_kuis');
  }

  const wisdomCount = ['hikmah_1', 'hikmah_2', 'hikmah_3', 'hikmah_4', 'hikmah_5', 'hikmah_6'].filter((id) =>
    acts.has(id)
  ).length;
  if (wisdomCount >= 3 && nextState.reflections.length >= 1) {
    badges.add('pecinta_ilmu');
  }

  const allMissionsDone = ['misi_1', 'misi_2', 'misi_3', 'misi_4', 'misi_5'].every((id) => acts.has(id));
  const highQuiz =
    (nextState.quizResults.quiz1 && nextState.quizResults.quiz1.score >= 80) ||
    (nextState.quizResults.quiz2 && nextState.quizResults.quiz2.score >= 80) ||
    (nextState.quizResults.quiz3 && nextState.quizResults.quiz3.score >= 80);
  if (allMissionsDone || highQuiz) {
    badges.add('ahli_ketelitian');
  }

  if (nextState.xp >= 270) {
    badges.add('arsitek_geometri_islami');
  }

  return Array.from(badges);
}

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LearningState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_STATE, ...JSON.parse(raw) };
      }
    } catch {
      // Ignore storage error
    }
    return DEFAULT_STATE;
  });

  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [badgeQueue, setBadgeQueue] = useState<BadgeInfo[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage error
    }
  }, [state]);

  const handlePageChange = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyBonusAndBadges = (draft: LearningState): LearningState => {
    let next = { ...draft };
    const acts = new Set(next.completedActivities);

    // Bonus completion Pertemuan 1
    if (acts.has('materi_p1_persegi') && acts.has('materi_p1_persegipanjang') && !acts.has('materi_p1_bonus')) {
      next = {
        ...next,
        xp: next.xp + 15,
        completedActivities: [...next.completedActivities, 'materi_p1_bonus'],
        activityLog: [
          {
            id: `log_${Date.now()}_p1b`,
            label: 'Bonus Tuntas Materi Pertemuan 1',
            xpDelta: 15,
            timestamp: new Date().toISOString(),
          },
          ...next.activityLog,
        ],
      };
    }

    // Bonus completion Pertemuan 2 (Segitiga & Sudut)
    if (acts.has('materi_p2_segitiga') && acts.has('materi_p2_sudut') && !acts.has('materi_p2_bonus')) {
      next = {
        ...next,
        xp: next.xp + 15,
        completedActivities: [...next.completedActivities, 'materi_p2_bonus'],
        activityLog: [
          {
            id: `log_${Date.now()}_p2b`,
            label: 'Bonus Tuntas Materi Pertemuan 2',
            xpDelta: 15,
            timestamp: new Date().toISOString(),
          },
          ...next.activityLog,
        ],
      };
    }

    // Bonus completion Pertemuan 3 (Segi Banyak & Ornamen Islam)
    if (
      (acts.has('materi_p3_segibanyak') || acts.has('materi_p2_segibanyak')) &&
      acts.has('materi_p3_ornamen') &&
      !acts.has('materi_p3_bonus')
    ) {
      next = {
        ...next,
        xp: next.xp + 20,
        completedActivities: [...next.completedActivities, 'materi_p3_bonus'],
        activityLog: [
          {
            id: `log_${Date.now()}_p3b`,
            label: 'Bonus Tuntas Materi Pertemuan 3',
            xpDelta: 20,
            timestamp: new Date().toISOString(),
          },
          ...next.activityLog,
        ],
      };
    }

    const updatedBadges = evaluateBadges(next);
    const newlyAdded = updatedBadges.filter((id) => !next.unlockedBadges.includes(id));
    if (newlyAdded.length > 0) {
      const found = newlyAdded
        .map((id) => BADGES.find((b) => b.id === id))
        .filter((b): b is BadgeInfo => Boolean(b));
      if (found.length > 0) {
        setBadgeQueue((prev) => [...prev, ...found]);
      }
    }

    return {
      ...next,
      unlockedBadges: updatedBadges,
    };
  };

  const setStudentName = (name: string) => {
    setState((prev) => ({ ...prev, studentName: name.trim() }));
  };

  const completeActivity = (activityId: string, label: string, xpAmount: number): boolean => {
    let awarded = false;
    setState((prev) => {
      if (prev.completedActivities.includes(activityId)) {
        return prev;
      }
      awarded = true;
      const draft: LearningState = {
        ...prev,
        xp: prev.xp + xpAmount,
        completedActivities: [...prev.completedActivities, activityId],
        activityLog: [
          {
            id: `log_${Date.now()}_${activityId}`,
            label,
            xpDelta: xpAmount,
            timestamp: new Date().toISOString(),
          },
          ...prev.activityLog,
        ],
      };
      return applyBonusAndBadges(draft);
    });
    return awarded;
  };

  const recordQuizResult = (result: QuizAttemptResult) => {
    setState((prev) => {
      const quizActivityId =
        result.quizId === 'quiz1' ? 'kuis_1' : result.quizId === 'quiz2' ? 'kuis_2' : 'kuis_3';
      const quizLabel =
        result.quizId === 'quiz1'
          ? 'Kuis Pertemuan 1'
          : result.quizId === 'quiz2'
          ? 'Kuis Pertemuan 2'
          : 'Kuis Pertemuan 3';
      const isFirstTime = !prev.completedActivities.includes(quizActivityId);
      const xpGain = isFirstTime ? 30 : 0;

      const draft: LearningState = {
        ...prev,
        studentName: result.studentName || prev.studentName,
        xp: prev.xp + xpGain,
        completedActivities: isFirstTime
          ? [...prev.completedActivities, quizActivityId]
          : prev.completedActivities,
        quizResults: {
          ...prev.quizResults,
          [result.quizId]: result,
        },
        quizHistory: [result, ...prev.quizHistory].slice(0, 30),
        activityLog: [
          {
            id: `log_${Date.now()}_${result.quizId}`,
            label: `Menyelesaikan ${quizLabel} (Skor ${result.score}/100)`,
            xpDelta: xpGain,
            timestamp: new Date().toISOString(),
          },
          ...prev.activityLog,
        ],
      };
      return applyBonusAndBadges(draft);
    });
  };

  const saveReflection = (entry: Omit<ReflectionEntry, 'id' | 'createdAt'>) => {
    setState((prev) => {
      const refActId =
        entry.meeting === 'p1' ? 'refleksi_p1' : entry.meeting === 'p2' ? 'refleksi_p2' : 'refleksi_p3';
      const refLabel =
        entry.meeting === 'p1' ? 'Pertemuan 1' : entry.meeting === 'p2' ? 'Pertemuan 2' : 'Pertemuan 3';
      const isFirstTime = !prev.completedActivities.includes(refActId);
      const xpGain = isFirstTime ? 10 : 0;

      const newEntry: ReflectionEntry = {
        ...entry,
        id: `ref_${Date.now()}`,
        createdAt: new Date().toISOString(),
      };

      const draft: LearningState = {
        ...prev,
        xp: prev.xp + xpGain,
        completedActivities: isFirstTime ? [...prev.completedActivities, refActId] : prev.completedActivities,
        reflections: [newEntry, ...prev.reflections],
        activityLog: [
          {
            id: `log_${Date.now()}_ref`,
            label: `Menyimpan Refleksi ${refLabel}`,
            xpDelta: xpGain,
            timestamp: new Date().toISOString(),
          },
          ...prev.activityLog,
        ],
      };
      return applyBonusAndBadges(draft);
    });
  };

  const exportCsv = () => {
    const nama = state.studentName || 'Hamba Allah';
    const n1 = state.quizResults.quiz1 ? state.quizResults.quiz1.score : '-';
    const n2 = state.quizResults.quiz2 ? state.quizResults.quiz2.score : '-';
    const n3 = state.quizResults.quiz3 ? state.quizResults.quiz3.score : '-';
    const scores = [
      state.quizResults.quiz1?.score,
      state.quizResults.quiz2?.score,
      state.quizResults.quiz3?.score,
    ].filter((s): s is number => typeof s === 'number');
    const avg = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '-';
    const lvl = computeLevel(state.xp).current;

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

    const headers = [
      'No',
      'Nama Penuntut Ilmu',
      'Nilai Pertemuan 1',
      'Nilai Pertemuan 2',
      'Nilai Pertemuan 3',
      'Rata-rata',
      'Jawaban Benar',
      'Jawaban Salah',
      'Penggunaan Clue',
      'Penggunaan Pembahasan',
      'Total XP',
      'Level',
      'Jumlah Lencana',
    ];
    const row = [
      '1',
      `"${nama.replace(/"/g, '""')}"`,
      n1,
      n2,
      n3,
      avg,
      totalBenar,
      totalSalah,
      totalClue,
      totalPembahasan,
      state.xp,
      `"Level ${lvl.level} - ${lvl.name}"`,
      state.unlockedBadges.length,
    ];

    const csvContent = '\uFEFF' + headers.join(',') + '\n' + row.join(',') + '\n';
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rekap-geometri-islami-${nama.toLowerCase().replace(/\s+/g, '-')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetAllData = () => {
    setState(DEFAULT_STATE);
    localStorage.removeItem(STORAGE_KEY);
  };

  const levelStats = useMemo(() => computeLevel(state.xp), [state.xp]);

  // Overall learning milestones: 6 materi + 5 misi + 3 kuis + 3 refleksi = 17 core items
  const coreMilestones = [
    'materi_p1_persegi',
    'materi_p1_persegipanjang',
    'materi_p2_segitiga',
    'materi_p2_sudut',
    'materi_p3_segibanyak',
    'materi_p3_ornamen',
    'misi_1',
    'misi_2',
    'misi_3',
    'misi_4',
    'misi_5',
    'kuis_1',
    'kuis_2',
    'kuis_3',
    'refleksi_p1',
    'refleksi_p2',
    'refleksi_p3',
  ];
  const doneCore = coreMilestones.filter((id) => {
    if (id === 'materi_p3_segibanyak') {
      return state.completedActivities.includes('materi_p3_segibanyak') || state.completedActivities.includes('materi_p2_segibanyak');
    }
    return state.completedActivities.includes(id);
  }).length;
  const overallProgressPercent = Math.round((doneCore / coreMilestones.length) * 100);

  const isMeeting2Unlocked =
    state.completedActivities.includes('materi_p1_persegi') &&
    state.completedActivities.includes('materi_p1_persegipanjang') &&
    state.completedActivities.includes('kuis_1');

  const isMeeting3Unlocked =
    isMeeting2Unlocked &&
    state.completedActivities.includes('materi_p2_segitiga') &&
    state.completedActivities.includes('materi_p2_sudut') &&
    state.completedActivities.includes('kuis_2');

  return (
    <LearningContext.Provider
      value={{
        state,
        currentPage,
        setCurrentPage: handlePageChange,
        currentLevel: levelStats.current,
        nextLevel: levelStats.next,
        levelProgressPercent: levelStats.progress,
        overallProgressPercent,
        isMeeting2Unlocked,
        isMeeting3Unlocked,
        newlyUnlockedBadge: badgeQueue[0] || null,
        dismissBadgeModal: () => setBadgeQueue((prev) => prev.slice(1)),
        setStudentName,
        completeActivity,
        recordQuizResult,
        saveReflection,
        exportCsv,
        resetAllData,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return ctx;
}
