import React, { useState } from 'react';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { GameProvider, useGame } from './context/GameContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { RoomSelectView } from './components/RoomSelectView';
import { ChallengeView } from './components/ChallengeView';
import { PreservationPlanView } from './components/PreservationPlanView';
import { FinalReportView } from './components/FinalReportView';
import { AccessibilityModal } from './components/AccessibilityModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { VirtualArchiveModal } from './components/VirtualArchiveModal';
import { GAME_ROOMS } from './data/gameData';
import { RoomId } from './types';

const MainApp: React.FC = () => {
  const { 
    currentRoomId, 
    currentChallengeIndex, 
    navigateToRoom, 
    navigateToNextChallenge, 
    navigateToPrevChallenge,
    resetProgress
  } = useGame();

  const [isA11yOpen, setIsA11yOpen] = useState(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);

  // Active room data lookup
  const activeRoom = GAME_ROOMS.find(r => r.id === currentRoomId);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EE] text-[#2B1A12]">
      {/* Accessible Header with Top Skip Link and Settings */}
      <Header 
        onOpenA11y={() => setIsA11yOpen(true)}
        onOpenHowToPlay={() => setIsHowToPlayOpen(true)}
        onOpenArchive={() => setIsArchiveOpen(true)}
      />

      {/* Main Content Area with Skip Target */}
      <main 
        id="main-content" 
        tabIndex={-1}
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 focus:outline-none"
      >
        {currentRoomId === 'home' && (
          <RoomSelectView 
            onSelectRoom={(roomId: RoomId) => navigateToRoom(roomId, 0)}
            onOpenA11y={() => setIsA11yOpen(true)}
            onOpenHowToPlay={() => setIsHowToPlayOpen(true)}
            onOpenArchive={() => setIsArchiveOpen(true)}
            onGoToFinalPlan={() => navigateToRoom('desafio-final')}
            onGoToFinalReport={() => navigateToRoom('relatorio-final')}
          />
        )}

        {currentRoomId !== 'home' && currentRoomId !== 'desafio-final' && currentRoomId !== 'relatorio-final' && activeRoom && (
          <ChallengeView 
            room={activeRoom}
            challengeIndex={currentChallengeIndex}
            onNextChallenge={navigateToNextChallenge}
            onPrevChallenge={navigateToPrevChallenge}
            onBackToRoomList={() => navigateToRoom('home')}
            onGoToFinalChallenge={() => navigateToRoom('desafio-final')}
          />
        )}

        {currentRoomId === 'desafio-final' && (
          <PreservationPlanView 
            onBackToRooms={() => navigateToRoom('home')}
            onGoToReport={() => navigateToRoom('relatorio-final')}
          />
        )}

        {currentRoomId === 'relatorio-final' && (
          <FinalReportView 
            onBackToRooms={() => navigateToRoom('home')}
            onRestart={() => {
              resetProgress();
              navigateToRoom('home');
            }}
          />
        )}
      </main>

      {/* Semantic Accessible Footer */}
      <Footer 
        onOpenA11y={() => setIsA11yOpen(true)}
        onOpenHowToPlay={() => setIsHowToPlayOpen(true)}
      />

      {/* Modals & Dialogs */}
      <AccessibilityModal 
        isOpen={isA11yOpen} 
        onClose={() => setIsA11yOpen(false)} 
      />

      <HowToPlayModal 
        isOpen={isHowToPlayOpen} 
        onClose={() => setIsHowToPlayOpen(false)} 
      />

      <VirtualArchiveModal 
        isOpen={isArchiveOpen} 
        onClose={() => setIsArchiveOpen(false)} 
      />
    </div>
  );
};

export default function App() {
  return (
    <AccessibilityProvider>
      <GameProvider>
        <MainApp />
      </GameProvider>
    </AccessibilityProvider>
  );
}
