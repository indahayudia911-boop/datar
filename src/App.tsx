import React, { useState } from 'react';
import { BadgeModal } from './components/BadgeModal';
import { IslamicWelcomeIntro } from './components/IslamicWelcomeIntro';
import { MenuQuranBanner } from './components/MenuQuranBanner';
import { Navbar } from './components/Navbar';
import { LearningProvider, useLearning } from './context/LearningContext';
import { CalculatorPage } from './pages/CalculatorPage';
import { ContactPage } from './pages/ContactPage';
import { ExplorePage } from './pages/ExplorePage';
import { FlashCardsPage } from './pages/FlashCardsPage';
import { GamesPage } from './pages/GamesPage';
import { GuidePage } from './pages/GuidePage';
import { HistoryPage } from './pages/HistoryPage';
import { HomePage } from './pages/HomePage';
import { Meeting1Page } from './pages/Meeting1Page';
import { Meeting2Page } from './pages/Meeting2Page';
import { Meeting3Page } from './pages/Meeting3Page';
import { MissionsPage } from './pages/MissionsPage';
import { ObjectivesPage } from './pages/ObjectivesPage';
import { QuizPage } from './pages/QuizPage';
import { ReflectionPage } from './pages/ReflectionPage';
import { ScoresProfilePage } from './pages/ScoresProfilePage';
import { WisdomCardsPage } from './pages/WisdomCardsPage';

const INTRO_SEEN_KEY = 'geometri_islami_intro_seen_v1';

const AppContent: React.FC = () => {
  const { currentPage, setCurrentPage, isMeeting2Unlocked, isMeeting3Unlocked } = useLearning();
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const handleCloseIntro = () => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Ignore storage error
    }
  };

  return (
    <div className="min-h-screen flex flex-col islamic-grid-bg text-[#0A2616]">
      <IslamicWelcomeIntro visible={showIntro} onClose={handleCloseIntro} />
      <Navbar />
      <BadgeModal />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-7 sm:py-9">
        <MenuQuranBanner
          pageId={currentPage}
          isMeeting2Unlocked={isMeeting2Unlocked}
          isMeeting3Unlocked={isMeeting3Unlocked}
        />
        {currentPage === 'home' && <HomePage onReplayIntro={() => setShowIntro(true)} />}
        {currentPage === 'guide' && <GuidePage />}
        {currentPage === 'objectives' && <ObjectivesPage />}
        {currentPage === 'meeting1' && <Meeting1Page />}
        {currentPage === 'meeting2' && <Meeting2Page />}
        {currentPage === 'meeting3' && <Meeting3Page />}
        {currentPage === 'explore' && <ExplorePage />}
        {currentPage === 'calculator' && <CalculatorPage />}
        {currentPage === 'missions' && <MissionsPage />}
        {currentPage === 'wisdom' && <WisdomCardsPage />}
        {currentPage === 'history' && <HistoryPage />}
        {currentPage === 'quiz1' && <QuizPage quizId="quiz1" />}
        {currentPage === 'quiz2' && <QuizPage quizId="quiz2" />}
        {currentPage === 'quiz3' && <QuizPage quizId="quiz3" />}
        {currentPage === 'scores' && <ScoresProfilePage />}
        {currentPage === 'reflection' && <ReflectionPage />}
        {currentPage === 'games' && <GamesPage />}
        {currentPage === 'flashcards' && <FlashCardsPage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <footer className="border-t-2 border-[#47FF75] bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-[#294836]">
          <div className="text-center sm:text-left">
            <strong className="font-display text-[#087F2E]">GEOMETRI ISLAMI</strong> · Media Pembelajaran Matematika
            Bangun Datar Kelas VII SMP ·{' '}
            <a
              href="mailto:indahayudia911@gmail.com"
              className="font-semibold text-[#2599FF] hover:underline"
            >
              indahayudia911@gmail.com
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={() => setCurrentPage('home')} className="hover:text-[#2599FF] font-semibold cursor-pointer">
              Beranda
            </button>
            <button type="button" onClick={() => setCurrentPage('meeting1')} className="hover:text-[#2599FF] font-semibold cursor-pointer">
              Pertemuan 1
            </button>
            <button type="button" onClick={() => setCurrentPage('meeting2')} className="hover:text-[#2599FF] font-semibold cursor-pointer">
              Pertemuan 2
            </button>
            <button type="button" onClick={() => setCurrentPage('meeting3')} className="hover:text-[#2599FF] font-semibold cursor-pointer">
              Pertemuan 3
            </button>
            <button type="button" onClick={() => setCurrentPage('wisdom')} className="hover:text-[#2599FF] font-semibold cursor-pointer">
              Kartu Hikmah
            </button>
            <button type="button" onClick={() => setCurrentPage('scores')} className="hover:text-[#2599FF] font-semibold cursor-pointer">
              Rekap Nilai
            </button>
            <button type="button" onClick={() => setCurrentPage('games')} className="font-bold text-[#087F2E] hover:underline cursor-pointer">
              Game Geometri
            </button>
            <button type="button" onClick={() => setCurrentPage('flashcards')} className="hover:text-[#2599FF] font-semibold cursor-pointer">
              Flash Card
            </button>
            <button type="button" onClick={() => setCurrentPage('contact')} className="font-bold text-[#2599FF] hover:underline cursor-pointer">
              Kontak & Saran
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <LearningProvider>
      <AppContent />
    </LearningProvider>
  );
}
