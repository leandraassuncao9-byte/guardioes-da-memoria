import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { GAME_ROOMS } from '../data/gameData';
import { ItemArtwork } from './ItemArtwork';
import { 
  X, 
  Archive, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Eye, 
  Sparkles, 
  Volume2, 
  Layers 
} from 'lucide-react';
import { Challenge } from '../types';

interface VirtualArchiveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VirtualArchiveModal: React.FC<VirtualArchiveModalProps> = ({ isOpen, onClose }) => {
  const { progress, isChallengeCompleted } = useGame();
  const { playUiSound, speak, isSpeaking, stopVoice } = useAccessibility();

  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [filterRoom, setFilterRoom] = useState<string>('all');
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => closeButtonRef.current?.focus(), 50);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          if (selectedChallenge) {
            setSelectedChallenge(null);
          } else {
            onClose();
          }
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose, selectedChallenge]);

  if (!isOpen) return null;

  const allChallenges = GAME_ROOMS.flatMap(r => r.challenges);
  const filteredChallenges = filterRoom === 'all' 
    ? allChallenges 
    : allChallenges.filter(c => c.roomId === filterRoom);

  const completedCount = allChallenges.filter(c => isChallengeCompleted(c.id)).length;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1A12]/80 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFF9EE] text-[#2B1A12] border-3 border-[#C89B3C] rounded-xl shadow-2xl p-6 md:p-8 space-y-6"
        data-theme="card"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#C89B3C]/40 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#5A351F] text-[#FFFFFF]">
              <Archive className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 id="archive-modal-title" className="text-xl md:text-2xl font-bold font-serif-title text-[#2B1A12]">
                Acervo Virtual do Centro de Memória
              </h2>
              <p className="text-sm text-[#4A2F20]">
                {completedCount} de {allChallenges.length} fontes históricas preservadas ({Math.round((completedCount / allChallenges.length) * 100)}%)
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => {
              playUiSound('click');
              onClose();
            }}
            className="p-2 rounded-lg bg-[#E6D0AA] hover:bg-[#C89B3C]/40 text-[#2B1A12] transition-colors"
            aria-label="Fechar acervo virtual (Escape)"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Room Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#4A2F20] uppercase tracking-wider mr-1">Filtrar:</span>
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              setFilterRoom('all');
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
              filterRoom === 'all'
                ? 'bg-[#5A351F] text-[#FFFFFF]'
                : 'bg-[#E6D0AA] text-[#2B1A12] hover:bg-[#C89B3C]/30'
            }`}
          >
            Todas ({allChallenges.length})
          </button>
          {GAME_ROOMS.map((room) => {
            const count = room.challenges.filter(c => isChallengeCompleted(c.id)).length;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => {
                  playUiSound('click');
                  setFilterRoom(room.id);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  filterRoom === room.id
                    ? 'bg-[#5A351F] text-[#FFFFFF]'
                    : 'bg-[#E6D0AA] text-[#2B1A12] hover:bg-[#C89B3C]/30'
                }`}
              >
                {room.title} ({count}/4)
              </button>
            );
          })}
        </div>

        {/* Selected Item Detail View OR Catalog Grid */}
        {selectedChallenge ? (
          <div className="border-2 border-[#C89B3C] rounded-lg p-5 bg-[#FFF9EE] space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between border-b border-[#C89B3C]/40 pb-3">
              <button
                type="button"
                onClick={() => {
                  playUiSound('click');
                  setSelectedChallenge(null);
                }}
                className="text-xs font-bold text-[#7A5100] hover:underline flex items-center gap-1.5"
              >
                ← Voltar para todas as fichas
              </button>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-[#E6D0AA] text-xs font-mono font-bold text-[#2B1A12]">
                  {selectedChallenge.metadata.catalogCode}
                </span>
                {isChallengeCompleted(selectedChallenge.id) ? (
                  <span className="px-2.5 py-1 rounded bg-[#3F5128] text-xs font-bold text-[#FFFFFF] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Preservado
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded bg-[#713126] text-xs font-bold text-[#FFFFFF] flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    Em Risco
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <ItemArtwork 
                  type={selectedChallenge.id} 
                  altText={selectedChallenge.metadata.audioDescription} 
                  isRestored={isChallengeCompleted(selectedChallenge.id)}
                  className="w-full h-56 rounded-lg"
                />
                
                {/* Audio Description toggle */}
                <div className="mt-3 p-3 bg-[#E6D0AA]/40 rounded-lg border border-[#C89B3C] text-xs space-y-1.5">
                  <div className="font-bold text-[#7A5100] flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      Audiodescrição do Registro
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (isSpeaking) {
                          stopVoice();
                        } else {
                          speak(selectedChallenge.metadata.audioDescription);
                        }
                      }}
                      className="px-2 py-0.5 rounded bg-[#5A351F] text-[#FFFFFF] text-[10px] font-bold"
                    >
                      {isSpeaking ? 'Parar Áudio' : 'Ouvir Descrição'}
                    </button>
                  </div>
                  <p className="text-[#4A2F20] leading-relaxed">
                    {selectedChallenge.metadata.audioDescription}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold font-serif-title text-[#2B1A12]">
                  {selectedChallenge.metadata.title}
                </h3>

                <div className="space-y-2 text-xs text-[#2B1A12]">
                  <div className="p-2 rounded bg-[#E6D0AA]/30 border border-[#C89B3C]/40">
                    <strong className="text-[#7A5100]">Tipo de Suporte:</strong> {selectedChallenge.metadata.sourceType}
                  </div>
                  <div className="p-2 rounded bg-[#E6D0AA]/30 border border-[#C89B3C]/40">
                    <strong className="text-[#7A5100]">Data Estimada:</strong> {selectedChallenge.metadata.estimatedDate}
                  </div>
                  <div className="p-2 rounded bg-[#E6D0AA]/30 border border-[#C89B3C]/40">
                    <strong className="text-[#7A5100]">Local de Origem:</strong> {selectedChallenge.metadata.location}
                  </div>
                  <div className="p-2 rounded bg-[#E6D0AA]/30 border border-[#C89B3C]/40">
                    <strong className="text-[#7A5100]">Produtor / Doador:</strong> {selectedChallenge.metadata.originalCollectorOrCreator}
                  </div>
                  <div className="p-2 rounded bg-[#E6D0AA]/30 border border-[#C89B3C]/40">
                    <strong className="text-[#7A5100]">Significado Comunitário:</strong> {selectedChallenge.metadata.communityContext}
                  </div>
                </div>

                {selectedChallenge.metadata.transcription && (
                  <div className="p-3 bg-[#FFF9EE] border-2 border-[#C89B3C] rounded-lg text-xs space-y-1">
                    <div className="font-bold text-[#7A5100]">Transcrição Integral Acessível:</div>
                    <p className="italic text-[#4A2F20]">
                      {selectedChallenge.metadata.transcription}
                    </p>
                  </div>
                )}

                {isChallengeCompleted(selectedChallenge.id) && (
                  <div className="p-3 bg-[#3F5128]/10 border border-[#3F5128] rounded-lg text-xs space-y-1">
                    <div className="font-bold text-[#3F5128] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                      Selo Conquistado: {selectedChallenge.badgeEarned}
                    </div>
                    <p className="text-[#2B1A12]">
                      {selectedChallenge.learningSummary}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {filteredChallenges.map((challenge) => {
              const isPreserved = isChallengeCompleted(challenge.id);
              return (
                <div
                  key={challenge.id}
                  className={`border-2 rounded-lg p-3 flex flex-col justify-between transition-all ${
                    isPreserved
                      ? 'border-[#C89B3C] bg-[#FFF9EE] hover:shadow-md'
                      : 'border-[#713126]/40 bg-[#E6D0AA]/30 opacity-80'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono font-bold text-[#7A5100]">
                        {challenge.metadata.catalogCode}
                      </span>
                      {isPreserved ? (
                        <span className="text-[#3F5128] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Salvo
                        </span>
                      ) : (
                        <span className="text-[#713126] font-bold flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                          Pendente
                        </span>
                      )}
                    </div>

                    <ItemArtwork 
                      type={challenge.id} 
                      altText={challenge.metadata.audioDescription} 
                      isRestored={isPreserved}
                      className="w-full h-28 rounded"
                    />

                    <div>
                      <h4 className="font-bold text-xs text-[#2B1A12] line-clamp-2">
                        {challenge.metadata.title}
                      </h4>
                      <p className="text-[11px] text-[#4A2F20] mt-0.5">
                        {challenge.metadata.estimatedDate}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playUiSound('click');
                      setSelectedChallenge(challenge);
                    }}
                    className="mt-3 w-full py-1.5 rounded bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-xs transition-colors flex items-center justify-center gap-1 btn-primary"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    Ver Ficha Técnica
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Badges Gallery Bar */}
        <div className="p-4 rounded-lg bg-[#E6D0AA]/40 border-2 border-[#C89B3C] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#7A5100] flex items-center gap-2">
              <Award className="w-5 h-5" aria-hidden="true" />
              Selos & Conquistas de Guardião ({progress.unlockedBadges.length} desbloqueados)
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {progress.unlockedBadges.length === 0 ? (
              <p className="text-xs text-[#4A2F20] italic">
                Nenhum selo conquistado ainda. Complete os desafios nas salas para receber seus reconhecimentos!
              </p>
            ) : (
              progress.unlockedBadges.map((badgeName, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-full bg-[#5A351F] text-[#FFD54A] border border-[#C89B3C] text-xs font-bold flex items-center gap-1.5 shadow-xs"
                >
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  {badgeName}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Footer Close */}
        <div className="flex justify-end pt-2 border-t border-[#C89B3C]/40">
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              onClose();
            }}
            className="px-6 py-2.5 rounded-lg bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-sm shadow-md transition-colors btn-primary"
          >
            Fechar Acervo
          </button>
        </div>
      </div>
    </div>
  );
};
