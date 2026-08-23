import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { GameProgress, RoomId, SupportLevel, ChallengeAttempt } from '../types';
import { GAME_ROOMS, PRESERVATION_PLAN_DOMAINS } from '../data/gameData';
import { useAccessibility } from './AccessibilityContext';

interface GameContextType {
  progress: GameProgress;
  currentRoomId: RoomId;
  currentChallengeIndex: number;
  navigateToRoom: (roomId: RoomId, challengeIndex?: number) => void;
  navigateToNextChallenge: () => void;
  navigateToPrevChallenge: () => void;
  setSupportLevel: (level: SupportLevel) => void;
  recordChallengeAttempt: (challengeId: string, optionId: string, isCorrect: boolean) => void;
  useHintForChallenge: (challengeId: string) => void;
  recordPlanChoice: (domainId: string, optionId: string) => void;
  resetProgress: () => void;
  isChallengeCompleted: (challengeId: string) => boolean;
  getChallengeAttempt: (challengeId: string) => ChallengeAttempt | undefined;
  getRoomCompletion: (roomId: RoomId) => { completed: number; total: number; percentage: number; isComplete: boolean };
  totalOverallStats: {
    totalChallenges: number;
    completedChallengesCount: number;
    preservationPercentage: number;
    unlockedBadgesCount: number;
    hintsUsedCount: number;
  };
}

const DEFAULT_PROGRESS: GameProgress = {
  currentRoomId: 'home',
  supportLevel: 'intermediario',
  completedChallenges: {},
  preservationPlanChoices: {},
  isFinalCompleted: false,
  unlockedBadges: [],
  totalHintsUsed: 0,
  startedAt: Date.now(),
  lastPlayedAt: Date.now()
};

const STORAGE_KEY = 'guardioes_memoria_progress_v1';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { playUiSound, announce } = useAccessibility();

  const [progress, setProgress] = useState<GameProgress>(() => {
    if (typeof window === 'undefined') return DEFAULT_PROGRESS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_PROGRESS, ...JSON.parse(saved) } : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  const [currentChallengeIndex, setCurrentChallengeIndex] = useState<number>(0);

  // Save progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore
    }
  }, [progress]);

  const navigateToRoom = useCallback((roomId: RoomId, challengeIndex: number = 0) => {
    playUiSound('click');
    setCurrentChallengeIndex(challengeIndex);
    setProgress(prev => ({
      ...prev,
      currentRoomId: roomId,
      lastPlayedAt: Date.now()
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const roomNames: Record<RoomId, string> = {
      'home': 'Página Inicial do Centro de Memória',
      'sala-fotografias': 'Sala das Fotografias',
      'sala-documentos': 'Sala dos Documentos Escritos',
      'sala-vozes': 'Sala das Vozes e Imagens em Movimento',
      'sala-objetos': 'Sala dos Objetos e Arquivos Digitais',
      'desafio-final': 'Desafio Final: Plano de Preservação Comunitária',
      'relatorio-final': 'Relatório e Certificado do Guardião'
    };
    announce(`Navegou para: ${roomNames[roomId] || roomId}`);
  }, [playUiSound, announce]);

  const navigateToNextChallenge = useCallback(() => {
    playUiSound('click');
    const room = GAME_ROOMS.find(r => r.id === progress.currentRoomId);
    if (!room) return;
    if (currentChallengeIndex < room.challenges.length - 1) {
      setCurrentChallengeIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [progress.currentRoomId, currentChallengeIndex, playUiSound]);

  const navigateToPrevChallenge = useCallback(() => {
    playUiSound('click');
    if (currentChallengeIndex > 0) {
      setCurrentChallengeIndex(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentChallengeIndex, playUiSound]);

  const setSupportLevel = useCallback((level: SupportLevel) => {
    playUiSound('click');
    setProgress(prev => ({ ...prev, supportLevel: level }));
    const labels = {
      basico: 'Nível Básico ativado: dicas e exemplos sempre disponíveis.',
      intermediario: 'Nível Intermediário ativado: equilíbrio entre desafio e apoio pedagógico.',
      avancado: 'Nível Avançado ativado: situações detalhadas e reflexão aprofundada.'
    };
    announce(labels[level]);
  }, [playUiSound, announce]);

  const useHintForChallenge = useCallback((challengeId: string) => {
    playUiSound('hint');
    setProgress(prev => {
      const current = prev.completedChallenges[challengeId];
      if (current && current.hintsUsed) return prev;
      return {
        ...prev,
        totalHintsUsed: prev.totalHintsUsed + 1,
        completedChallenges: {
          ...prev.completedChallenges,
          [challengeId]: {
            challengeId,
            attemptsCount: current ? current.attemptsCount : 0,
            hintsUsed: true,
            selectedOptionId: current ? current.selectedOptionId : '',
            isCorrect: current ? current.isCorrect : false,
            completedAt: current ? current.completedAt : 0
          }
        }
      };
    });
    announce('Pista pedagógica desbloqueada.');
  }, [playUiSound, announce]);

  const recordChallengeAttempt = useCallback((challengeId: string, optionId: string, isCorrect: boolean) => {
    setProgress(prev => {
      const current = prev.completedChallenges[challengeId];
      const prevAttempts = current ? current.attemptsCount : 0;
      const hintsUsed = current ? current.hintsUsed : false;

      // Find challenge & room to check for badge
      let challengeBadge = '';
      let roomBadgeToUnlock = '';

      for (const room of GAME_ROOMS) {
        const found = room.challenges.find(c => c.id === challengeId);
        if (found) {
          challengeBadge = found.badgeEarned;
          // Check if all room challenges will be completed
          const otherChallenges = room.challenges.filter(c => c.id !== challengeId);
          const allOthersDone = otherChallenges.every(c => prev.completedChallenges[c.id]?.isCorrect);
          if (isCorrect && allOthersDone) {
            roomBadgeToUnlock = room.roomBadge.id;
          }
          break;
        }
      }

      const updatedBadges = new Set(prev.unlockedBadges);
      if (isCorrect && challengeBadge) {
        updatedBadges.add(challengeBadge);
      }
      if (roomBadgeToUnlock) {
        updatedBadges.add(roomBadgeToUnlock);
      }

      const updated: Record<string, ChallengeAttempt> = {
        ...prev.completedChallenges,
        [challengeId]: {
          challengeId,
          attemptsCount: prevAttempts + 1,
          hintsUsed,
          selectedOptionId: optionId,
          isCorrect,
          completedAt: isCorrect ? Date.now() : (current?.completedAt || 0)
        }
      };

      return {
        ...prev,
        completedChallenges: updated,
        unlockedBadges: Array.from(updatedBadges),
        lastPlayedAt: Date.now()
      };
    });

    if (isCorrect) {
      playUiSound('correct');
      announce('Resposta correta! Documento histórico preservado com sucesso.');
    } else {
      playUiSound('tryAgain');
      announce('Esta ação não é a mais adequada para este documento. Leia a explicação pedagógica e tente novamente.');
    }
  }, [playUiSound, announce]);

  const recordPlanChoice = useCallback((domainId: string, optionId: string) => {
    playUiSound('click');
    setProgress(prev => {
      const updatedChoices = {
        ...prev.preservationPlanChoices,
        [domainId]: optionId
      };
      
      const allDomainsDone = PRESERVATION_PLAN_DOMAINS.every(d => !!updatedChoices[d.id]);
      const optimalChoices = PRESERVATION_PLAN_DOMAINS.every(d => {
        const chosen = updatedChoices[d.id];
        const opt = d.options.find(o => o.id === chosen);
        return opt?.isOptimal;
      });

      const updatedBadges = new Set(prev.unlockedBadges);
      if (allDomainsDone && optimalChoices) {
        updatedBadges.add('Mestre do Plano de Salvaguarda');
      }

      return {
        ...prev,
        preservationPlanChoices: updatedChoices,
        isFinalCompleted: allDomainsDone,
        unlockedBadges: Array.from(updatedBadges),
        lastPlayedAt: Date.now()
      };
    });
  }, [playUiSound]);

  const resetProgress = useCallback(() => {
    playUiSound('click');
    const fresh: GameProgress = {
      currentRoomId: 'home',
      supportLevel: 'intermediario',
      completedChallenges: {},
      preservationPlanChoices: {},
      isFinalCompleted: false,
      unlockedBadges: [],
      totalHintsUsed: 0,
      startedAt: Date.now(),
      lastPlayedAt: Date.now()
    };
    setCurrentChallengeIndex(0);
    setProgress(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    announce('Progresso do jogo reiniciado. O acervo comunitário está pronto para uma nova jornada de preservação.');
  }, [playUiSound, announce]);

  const isChallengeCompleted = useCallback((challengeId: string) => {
    return !!progress.completedChallenges[challengeId]?.isCorrect;
  }, [progress.completedChallenges]);

  const getChallengeAttempt = useCallback((challengeId: string) => {
    return progress.completedChallenges[challengeId];
  }, [progress.completedChallenges]);

  const getRoomCompletion = useCallback((roomId: RoomId) => {
    const room = GAME_ROOMS.find(r => r.id === roomId);
    if (!room) return { completed: 0, total: 0, percentage: 0, isComplete: false };

    const total = room.challenges.length;
    const completed = room.challenges.filter(c => progress.completedChallenges[c.id]?.isCorrect).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      completed,
      total,
      percentage,
      isComplete: completed === total && total > 0
    };
  }, [progress.completedChallenges]);

  // Overall Stats
  const totalChallenges = 16;
  const completedChallengesCount = (Object.values(progress.completedChallenges) as ChallengeAttempt[]).filter(c => c.isCorrect).length;
  // 16 challenges = 80% + Final Plan = 20%
  const challengesPercent = (completedChallengesCount / totalChallenges) * 80;
  const planCompletedCount = Object.keys(progress.preservationPlanChoices).length;
  const planPercent = (planCompletedCount / 6) * 20;
  const preservationPercentage = Math.min(100, Math.round(challengesPercent + planPercent));

  return (
    <GameContext.Provider
      value={{
        progress,
        currentRoomId: progress.currentRoomId,
        currentChallengeIndex,
        navigateToRoom,
        navigateToNextChallenge,
        navigateToPrevChallenge,
        setSupportLevel,
        recordChallengeAttempt,
        useHintForChallenge,
        recordPlanChoice,
        resetProgress,
        isChallengeCompleted,
        getChallengeAttempt,
        getRoomCompletion,
        totalOverallStats: {
          totalChallenges,
          completedChallengesCount,
          preservationPercentage,
          unlockedBadgesCount: progress.unlockedBadges.length,
          hintsUsedCount: progress.totalHintsUsed
        }
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
