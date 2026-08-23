import React, { useState, useEffect } from 'react';
import { Challenge, RoomDefinition } from '../types';
import { useGame } from '../context/GameContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { ItemArtwork } from './ItemArtwork';
import { 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw, 
  Eye, 
  Volume2, 
  FileText, 
  Award, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Info
} from 'lucide-react';

interface ChallengeViewProps {
  room: RoomDefinition;
  challengeIndex: number;
  onNextChallenge: () => void;
  onPrevChallenge: () => void;
  onBackToRoomList: () => void;
  onGoToFinalChallenge: () => void;
}

export const ChallengeView: React.FC<ChallengeViewProps> = ({
  room,
  challengeIndex,
  onNextChallenge,
  onPrevChallenge,
  onBackToRoomList,
  onGoToFinalChallenge
}) => {
  const challenge = room.challenges[challengeIndex];
  const { 
    progress, 
    recordChallengeAttempt, 
    useHintForChallenge, 
    isChallengeCompleted, 
    getChallengeAttempt,
    getRoomCompletion 
  } = useGame();

  const { 
    playUiSound, 
    speak, 
    stopVoice, 
    isSpeaking, 
    announce,
    settings 
  } = useAccessibility();

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showTranscription, setShowTranscription] = useState(false);
  const [showAudioDesc, setShowAudioDesc] = useState(false);
  const [showHintBox, setShowHintBox] = useState(false);

  const attempt = getChallengeAttempt(challenge.id);
  const isCompleted = isChallengeCompleted(challenge.id);
  const roomStats = getRoomCompletion(room.id);

  // Initialize or reset state when challenge changes
  useEffect(() => {
    setSelectedOptionId(attempt?.selectedOptionId || null);
    setHasSubmitted(!!attempt);
    setShowHintBox(attempt?.hintsUsed || progress.supportLevel === 'basico');
    setShowTranscription(false);
    setShowAudioDesc(false);
  }, [challenge.id, attempt, progress.supportLevel]);

  const handleSelectOption = (optionId: string) => {
    if (hasSubmitted && isCompleted) return; // already preserved correctly
    playUiSound('click');
    setSelectedOptionId(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOptionId) return;
    const chosen = challenge.options.find(o => o.id === selectedOptionId);
    if (!chosen) return;

    setHasSubmitted(true);
    recordChallengeAttempt(challenge.id, selectedOptionId, chosen.isCorrect);
  };

  const handleRetry = () => {
    playUiSound('click');
    setHasSubmitted(false);
    setSelectedOptionId(null);
    announce('Selecione uma nova ação de preservação para este documento.');
  };

  const handleToggleHint = () => {
    playUiSound('hint');
    useHintForChallenge(challenge.id);
    setShowHintBox(true);
  };

  const chosenOption = challenge.options.find(o => o.id === selectedOptionId);
  const isCorrect = chosenOption?.isCorrect ?? false;
  const isLastInRoom = challengeIndex === room.challenges.length - 1;

  // Determine hint availability by support level
  const canViewHint = 
    progress.supportLevel === 'basico' || 
    progress.supportLevel === 'intermediario' || 
    (progress.supportLevel === 'avancado' && (attempt?.attemptsCount || 0) > 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Breadcrumb & Room Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl bg-[#FFF9EE] border-2 border-[#C89B3C]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              onBackToRoomList();
            }}
            className="p-2 rounded-lg bg-[#E6D0AA] hover:bg-[#C89B3C]/40 text-[#2B1A12] text-xs font-bold flex items-center gap-1 transition-colors"
            aria-label="Voltar para a seleção de salas do acervo"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Salas</span>
          </button>
          <div>
            <h2 className="text-base sm:text-lg font-bold font-serif-title text-[#2B1A12]">
              {room.title}
            </h2>
            <p className="text-xs text-[#7A5100] font-semibold">
              Desafio {challengeIndex + 1} de {room.challenges.length} — {roomStats.completed} de {roomStats.total} ({roomStats.percentage}%) salvos nesta sala
            </p>
          </div>
        </div>

        {/* Challenge navigation pills */}
        <div className="flex items-center gap-1.5 self-end sm:self-center" role="group" aria-label="Navegar entre desafios desta sala">
          {room.challenges.map((c, idx) => {
            const isDone = isChallengeCompleted(c.id);
            const isCurrent = idx === challengeIndex;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  if (idx !== challengeIndex) {
                    playUiSound('click');
                    if (idx > challengeIndex) onNextChallenge();
                    else onPrevChallenge();
                  }
                }}
                className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center transition-all ${
                  isCurrent
                    ? 'bg-[#5A351F] text-[#FFFFFF] ring-2 ring-[#7A5100]'
                    : isDone
                    ? 'bg-[#3F5128] text-[#FFFFFF]'
                    : 'bg-[#E6D0AA] text-[#4A2F20] hover:bg-[#C89B3C]/40'
                }`}
                aria-label={`Desafio ${idx + 1}: ${c.title} ${isDone ? '(Preservado)' : '(Pendente)'}`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Challenge Card (Ficha Catalográfica) */}
      <div 
        className="rounded-xl border-3 border-[#C89B3C] bg-[#FFF9EE] text-[#2B1A12] shadow-md p-5 sm:p-7 space-y-6"
        data-theme="card"
      >
        {/* Card Header & Catalog Code */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#C89B3C]/40 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-[#E6D0AA] text-xs font-mono font-bold text-[#7A5100] border border-[#C89B3C]">
                {challenge.metadata.catalogCode}
              </span>
              <span className="text-xs font-bold text-[#4A2F20] uppercase tracking-wider">
                {challenge.metadata.sourceType}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-serif-title text-[#2B1A12]">
              {challenge.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (isSpeaking) {
                  stopVoice();
                } else {
                  speak(`${challenge.title}. ${challenge.scenario}. Pergunta: ${challenge.pedagogicalQuestion}`);
                }
              }}
              className="px-3 py-1.5 rounded-lg bg-[#E6D0AA] hover:bg-[#C89B3C]/40 text-[#2B1A12] text-xs font-bold flex items-center gap-1.5 transition-colors"
              aria-label="Ouvir leitura em voz alta deste desafio"
            >
              <Volume2 className="w-4 h-4 text-[#7A5100]" aria-hidden="true" />
              <span>{isSpeaking ? 'Parar Leitura' : 'Ouvir Desafio'}</span>
            </button>

            {isCompleted && (
              <span className="px-3 py-1 rounded-full bg-[#3F5128] text-[#FFFFFF] text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Preservado
              </span>
            )}
          </div>
        </div>

        {/* Item Visual Presentation & Historical Metadata Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Artwork + Accessibility tools */}
          <div className="lg:col-span-5 space-y-4">
            <ItemArtwork 
              type={challenge.id} 
              altText={challenge.metadata.audioDescription} 
              isRestored={isCompleted}
              className="w-full h-56 sm:h-64 shadow-xs"
            />

            {/* Multimedia & Accessibility Accordions */}
            <div className="space-y-2">
              {/* Audio Description Toggle */}
              <div className="rounded-lg border border-[#C89B3C] bg-[#E6D0AA]/30 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowAudioDesc(!showAudioDesc)}
                  aria-expanded={showAudioDesc}
                  className="w-full px-3 py-2 text-left font-bold text-xs text-[#7A5100] flex items-center justify-between hover:bg-[#C89B3C]/20 transition-colors"
                >
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    Audiodescrição do Registro
                  </span>
                  <span className="text-xs">{showAudioDesc ? '▲ Ocultar' : '▼ Ver'}</span>
                </button>
                {showAudioDesc && (
                  <div className="p-3 text-xs text-[#4A2F20] bg-[#FFF9EE] border-t border-[#C89B3C]/40 space-y-2">
                    <p className="leading-relaxed">{challenge.metadata.audioDescription}</p>
                    <button
                      type="button"
                      onClick={() => speak(challenge.metadata.audioDescription)}
                      className="px-2.5 py-1 rounded bg-[#5A351F] text-[#FFFFFF] text-[11px] font-bold"
                    >
                      Ouvir Narração da Audiodescrição
                    </button>
                  </div>
                )}
              </div>

              {/* Transcription Toggle (if document/audio/video has text) */}
              {challenge.metadata.transcription && (
                <div className="rounded-lg border border-[#C89B3C] bg-[#E6D0AA]/30 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setShowTranscription(!showTranscription)}
                    aria-expanded={showTranscription}
                    className="w-full px-3 py-2 text-left font-bold text-xs text-[#7A5100] flex items-center justify-between hover:bg-[#C89B3C]/20 transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      Transcrição Integral Acessível
                    </span>
                    <span className="text-xs">{showTranscription ? '▲ Ocultar' : '▼ Ver'}</span>
                  </button>
                  {showTranscription && (
                    <div className="p-3 text-xs text-[#2B1A12] bg-[#FFF9EE] border-t border-[#C89B3C]/40 italic space-y-2">
                      <p>{challenge.metadata.transcription}</p>
                      <button
                        type="button"
                        onClick={() => speak(challenge.metadata.transcription!)}
                        className="px-2.5 py-1 rounded bg-[#5A351F] text-[#FFFFFF] text-[11px] font-bold"
                      >
                        Ouvir Transcrição
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Scenario, Metadata & Choices */}
          <div className="lg:col-span-7 space-y-5">
            {/* Metadata Summary Box */}
            <div className="p-3.5 rounded-lg bg-[#E6D0AA]/30 border border-[#C89B3C]/60 text-xs grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#2B1A12]">
              <div><strong className="text-[#7A5100]">Título:</strong> {challenge.metadata.title}</div>
              <div><strong className="text-[#7A5100]">Data Estimada:</strong> {challenge.metadata.estimatedDate}</div>
              <div><strong className="text-[#7A5100]">Local:</strong> {challenge.metadata.location}</div>
              <div><strong className="text-[#7A5100]">Origem:</strong> {challenge.metadata.originalCollectorOrCreator}</div>
              <div className="sm:col-span-2 text-[#713126] font-semibold pt-1 border-t border-[#C89B3C]/30 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Alerta: {challenge.metadata.preservationWarning}</span>
              </div>
            </div>

            {/* Historical Scenario Narrative */}
            <div className="space-y-2">
              <h4 className="font-bold text-sm text-[#7A5100] uppercase tracking-wide">
                Situação do Acervo
              </h4>
              <p className="text-sm sm:text-base text-[#2B1A12] leading-relaxed">
                {challenge.scenario}
              </p>
              {progress.supportLevel !== 'basico' && (
                <p className="text-xs text-[#4A2F20] leading-relaxed">
                  {challenge.scenarioDetailed}
                </p>
              )}
            </div>

            {/* Pedagogical Question */}
            <div className="p-3.5 rounded-lg bg-[#5A351F] text-[#FFFFFF] font-bold text-sm sm:text-base shadow-xs">
              <p>{challenge.pedagogicalQuestion}</p>
            </div>

            {/* Hint Box (Pista Pedagógica) */}
            {canViewHint && !showHintBox && (
              <button
                type="button"
                onClick={handleToggleHint}
                className="text-xs font-bold text-[#7A5100] hover:underline flex items-center gap-1.5 p-1"
              >
                <Lightbulb className="w-4 h-4 text-[#C89B3C]" aria-hidden="true" />
                <span>Consultar Pista do Guardião</span>
              </button>
            )}

            {showHintBox && (
              <div className="p-3.5 rounded-lg bg-[#FFF9EE] border-2 border-[#C89B3C] text-xs space-y-1.5 animate-in fade-in duration-150">
                <div className="font-bold text-[#7A5100] flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-[#C89B3C]" aria-hidden="true" />
                  Pista Pedagógica:
                </div>
                <p className="text-[#2B1A12]">{challenge.hint}</p>
                {challenge.hintExample && progress.supportLevel === 'basico' && (
                  <p className="text-[#4A2F20] font-medium pt-1 border-t border-[#C89B3C]/30">
                    {challenge.hintExample}
                  </p>
                )}
              </div>
            )}

            {/* 3 Choices Selection */}
            <div className="space-y-3" role="radiogroup" aria-label="Ações possíveis para preservação">
              <h4 className="font-bold text-sm text-[#2B1A12]">
                Selecione a ação mais adequada:
              </h4>

              {challenge.options.map((option, optIdx) => {
                const isSelected = selectedOptionId === option.id;
                const isSubmittedAndWrong = hasSubmitted && isSelected && !option.isCorrect;
                const isSubmittedAndCorrect = hasSubmitted && isSelected && option.isCorrect;

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={hasSubmitted && isCompleted}
                    onClick={() => handleSelectOption(option.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 ${
                      isSelected
                        ? isSubmittedAndCorrect
                          ? 'border-[#3F5128] bg-[#3F5128]/10 ring-2 ring-[#3F5128]'
                          : isSubmittedAndWrong
                          ? 'border-[#713126] bg-[#713126]/10 ring-2 ring-[#713126]'
                          : 'border-[#5A351F] bg-[#E6D0AA]/50 ring-2 ring-[#7A5100]'
                        : 'border-[#C89B3C] bg-[#FFF9EE] hover:bg-[#E6D0AA]/30'
                    } ${hasSubmitted && isCompleted ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs ${
                      isSelected
                        ? 'border-[#5A351F] bg-[#5A351F] text-[#FFFFFF]'
                        : 'border-[#7A5100] text-[#7A5100]'
                    }`}>
                      {String.fromCharCode(65 + optIdx)}
                    </div>

                    <div className="flex-1 space-y-1">
                      <p className="text-xs sm:text-sm font-medium text-[#2B1A12] leading-relaxed">
                        {option.actionText}
                      </p>
                    </div>

                    {isSubmittedAndCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-[#3F5128] shrink-0" aria-hidden="true" />
                    )}
                    {isSubmittedAndWrong && (
                      <AlertCircle className="w-5 h-5 text-[#713126] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons: Confirm selection */}
            {!hasSubmitted && (
              <div className="pt-2">
                <button
                  type="button"
                  disabled={!selectedOptionId}
                  onClick={handleSubmit}
                  className={`w-full py-3 px-6 rounded-xl font-bold text-sm sm:text-base transition-all shadow-md flex items-center justify-center gap-2 ${
                    selectedOptionId
                      ? 'bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] btn-primary'
                      : 'bg-[#E6D0AA] text-[#4A2F20]/60 cursor-not-allowed border border-[#C89B3C]'
                  }`}
                >
                  Confirmar Ação de Preservação
                </button>
              </div>
            )}

            {/* Pedagogical Feedback Card */}
            {hasSubmitted && chosenOption && (
              <div 
                className={`p-4 sm:p-5 rounded-xl border-2 space-y-3 animate-in fade-in duration-200 ${
                  isCorrect
                    ? 'border-[#3F5128] bg-[#3F5128]/10 text-[#2B1A12]'
                    : 'border-[#713126] bg-[#713126]/10 text-[#2B1A12]'
                }`}
                role="region"
                aria-live="polite"
              >
                <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-[#3F5128]" aria-hidden="true" />
                      <span className="text-[#3F5128]">Preservação Concluída com Sucesso!</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-5 h-5 text-[#713126]" aria-hidden="true" />
                      <span className="text-[#713126]">Reflexão Necessária: Esta ação não protege o acervo</span>
                    </>
                  )}
                </div>

                <p className="text-xs sm:text-sm leading-relaxed">
                  {chosenOption.feedback}
                </p>

                <div className="p-3 rounded-lg bg-[#FFF9EE] border border-[#C89B3C] text-xs space-y-1">
                  <div className="font-bold text-[#7A5100]">Conceito Pedagógico:</div>
                  <p className="text-[#4A2F20]">{chosenOption.pedagogicalConcept}</p>
                </div>

                {/* Footer buttons after submission */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {!isCorrect ? (
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="px-5 py-2.5 rounded-lg bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition-colors btn-primary"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      Tentar Novamente
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3 w-full justify-between">
                      <span className="text-xs text-[#3F5128] font-bold flex items-center gap-1.5">
                        <Award className="w-4 h-4" aria-hidden="true" />
                        Selo: {challenge.badgeEarned}
                      </span>

                      {!isLastInRoom ? (
                        <button
                          type="button"
                          onClick={() => {
                            playUiSound('click');
                            onNextChallenge();
                          }}
                          className="px-6 py-2.5 rounded-lg bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-colors ml-auto btn-primary"
                        >
                          <span>Próximo Desafio</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            playUiSound('roomComplete');
                            onBackToRoomList();
                          }}
                          className="px-6 py-2.5 rounded-lg bg-[#3F5128] hover:bg-[#2B1A12] text-[#FFFFFF] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-colors ml-auto"
                        >
                          <Sparkles className="w-4 h-4 text-[#FFD54A]" aria-hidden="true" />
                          <span>Concluir Sala & Voltar ao Acervo</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
