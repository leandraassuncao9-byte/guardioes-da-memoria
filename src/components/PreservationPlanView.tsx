import React, { useState } from 'react';
import { PRESERVATION_PLAN_DOMAINS } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  FileSpreadsheet, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft, 
  ArrowRight, 
  Award, 
  Sparkles, 
  Volume2
} from 'lucide-react';

interface PreservationPlanViewProps {
  onBackToRooms: () => void;
  onGoToReport: () => void;
}

export const PreservationPlanView: React.FC<PreservationPlanViewProps> = ({
  onBackToRooms,
  onGoToReport
}) => {
  const { progress, recordPlanChoice, navigateToRoom } = useGame();
  const { playUiSound, speak, isSpeaking, stopVoice } = useAccessibility();

  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const domains = PRESERVATION_PLAN_DOMAINS;
  const currentDomain = domains[activeStepIndex];

  const selectedOptionId = progress.preservationPlanChoices[currentDomain.id] || null;
  const selectedOption = currentDomain.options.find(o => o.id === selectedOptionId);

  const isStepCompleted = (domainId: string) => !!progress.preservationPlanChoices[domainId];
  const allDecided = domains.every(d => !!progress.preservationPlanChoices[d.id]);

  const handleSelectOption = (optionId: string) => {
    playUiSound('click');
    recordPlanChoice(currentDomain.id, optionId);
  };

  const handleNextStep = () => {
    if (activeStepIndex < domains.length - 1) {
      playUiSound('click');
      setActiveStepIndex(prev => prev + 1);
    } else if (allDecided) {
      playUiSound('badge');
      navigateToRoom('relatorio-final');
    }
  };

  const handlePrevStep = () => {
    if (activeStepIndex > 0) {
      playUiSound('click');
      setActiveStepIndex(prev => prev - 1);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl bg-[#FFF9EE] border-2 border-[#C89B3C]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              onBackToRooms();
            }}
            className="p-2 rounded-lg bg-[#E6D0AA] hover:bg-[#C89B3C]/40 text-[#2B1A12] text-xs font-bold flex items-center gap-1 transition-colors"
            aria-label="Voltar para a seleção de salas do acervo"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Salas</span>
          </button>
          <div>
            <h2 className="text-base sm:text-lg font-bold font-serif-title text-[#2B1A12]">
              Desafio Culminante: Plano de Preservação Comunitária
            </h2>
            <p className="text-xs text-[#7A5100] font-semibold">
              Pilar {activeStepIndex + 1} de {domains.length} — {currentDomain.domainName}
            </p>
          </div>
        </div>

        {/* Pillar Navigation Pills */}
        <div className="flex items-center gap-1.5 self-end sm:self-center" role="group" aria-label="Navegar entre os 6 pilares do plano">
          {domains.map((domain, idx) => {
            const isDone = isStepCompleted(domain.id);
            const isCurrent = idx === activeStepIndex;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => {
                  playUiSound('click');
                  setActiveStepIndex(idx);
                }}
                className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center transition-all ${
                  isCurrent
                    ? 'bg-[#5A351F] text-[#FFFFFF] ring-2 ring-[#7A5100]'
                    : isDone
                    ? 'bg-[#3F5128] text-[#FFFFFF]'
                    : 'bg-[#E6D0AA] text-[#4A2F20] hover:bg-[#C89B3C]/40'
                }`}
                aria-label={`Pilar ${idx + 1}: ${domain.domainName} ${isDone ? '(Definido)' : '(Pendente)'}`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Step Card */}
      <div 
        className="rounded-2xl border-3 border-[#C89B3C] bg-[#FFF9EE] text-[#2B1A12] shadow-lg p-6 sm:p-8 space-y-6"
        data-theme="card"
      >
        {/* Step Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#C89B3C]/40 pb-4">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-[#E6D0AA] text-xs font-bold text-[#7A5100] uppercase tracking-wider border border-[#C89B3C]">
              {currentDomain.domainName}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-serif-title text-[#2B1A12]">
              {currentDomain.dilemma}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => {
              if (isSpeaking) {
                stopVoice();
              } else {
                speak(`${currentDomain.domainName}. ${currentDomain.dilemma}`);
              }
            }}
            className="px-3 py-1.5 rounded-lg bg-[#E6D0AA] hover:bg-[#C89B3C]/40 text-[#2B1A12] text-xs font-bold flex items-center gap-1.5 transition-colors"
            aria-label="Ouvir leitura das instruções deste pilar"
          >
            <Volume2 className="w-4 h-4 text-[#7A5100]" aria-hidden="true" />
            <span>{isSpeaking ? 'Parar Áudio' : 'Ouvir Instruções'}</span>
          </button>
        </div>

        {/* 3 Choices */}
        <div className="space-y-3" role="radiogroup" aria-label="Alternativas estratégicas para este pilar">
          <h4 className="font-bold text-sm text-[#2B1A12]">
            Selecione a diretriz institucional que fará parte do plano de salvaguarda:
          </h4>

          {currentDomain.options.map((option, idx) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelectOption(option.id)}
                className={`w-full text-left p-4 sm:p-5 rounded-xl border-2 transition-all flex items-start gap-4 ${
                  isSelected
                    ? option.isOptimal
                      ? 'border-[#3F5128] bg-[#3F5128]/10 ring-2 ring-[#3F5128]'
                      : 'border-[#713126] bg-[#713126]/10 ring-2 ring-[#713126]'
                    : 'border-[#C89B3C] bg-[#FFF9EE] hover:bg-[#E6D0AA]/30'
                }`}
              >
                <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs ${
                  isSelected
                    ? 'border-[#5A351F] bg-[#5A351F] text-[#FFFFFF]'
                    : 'border-[#7A5100] text-[#7A5100]'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>

                <div className="flex-1 space-y-1">
                  <div className="font-bold text-sm text-[#2B1A12]">
                    {option.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A2F20] leading-relaxed">
                    {option.description}
                  </p>
                </div>

                {isSelected && (
                  option.isOptimal ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3F5128] shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-[#713126] shrink-0" aria-hidden="true" />
                  )
                )}
              </button>
            );
          })}
        </div>

        {/* Formative Feedback */}
        {selectedOption && (
          <div 
            className={`p-4 sm:p-5 rounded-xl border-2 space-y-2 animate-in fade-in duration-150 ${
              selectedOption.isOptimal
                ? 'border-[#3F5128] bg-[#3F5128]/10 text-[#2B1A12]'
                : 'border-[#713126] bg-[#713126]/10 text-[#2B1A12]'
            }`}
            role="region"
            aria-live="polite"
          >
            <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
              {selectedOption.isOptimal ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#3F5128]" aria-hidden="true" />
                  <span className="text-[#3F5128]">Excelente Decisão de Salvaguarda</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-[#713126]" aria-hidden="true" />
                  <span className="text-[#713126]">Atenção à Sustentabilidade do Acervo</span>
                </>
              )}
            </div>

            <p className="text-xs sm:text-sm leading-relaxed">
              {selectedOption.feedback}
            </p>

            <div className="p-3 bg-[#FFF9EE] border border-[#C89B3C] rounded-lg text-xs space-y-1">
              <div className="font-bold text-[#7A5100]">Fundamentação Arquivística & Ética:</div>
              <p className="text-[#4A2F20]">{selectedOption.pedagogicalLesson}</p>
            </div>
          </div>
        )}

        {/* Bottom Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-[#C89B3C]/40">
          <button
            type="button"
            disabled={activeStepIndex === 0}
            onClick={handlePrevStep}
            className={`px-5 py-2.5 rounded-lg border-2 border-[#C89B3C] font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors ${
              activeStepIndex === 0
                ? 'opacity-40 cursor-not-allowed bg-[#E6D0AA]/20 text-[#4A2F20]'
                : 'bg-[#FFF9EE] text-[#2B1A12] hover:bg-[#E6D0AA]'
            }`}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Pilar Anterior</span>
          </button>

          {activeStepIndex < domains.length - 1 ? (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={handleNextStep}
              className={`px-6 py-2.5 rounded-lg font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-colors btn-primary ${
                selectedOptionId
                  ? 'bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF]'
                  : 'bg-[#E6D0AA] text-[#4A2F20]/60 cursor-not-allowed border border-[#C89B3C]'
              }`}
            >
              <span>Próximo Pilar ({activeStepIndex + 2}/6)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!allDecided}
              onClick={handleNextStep}
              className={`px-6 py-3 rounded-xl font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg transition-all ${
                allDecided
                  ? 'bg-[#3F5128] hover:bg-[#2B1A12] text-[#FFFFFF] ring-2 ring-[#FFD54A]'
                  : 'bg-[#E6D0AA] text-[#4A2F20]/60 cursor-not-allowed border border-[#C89B3C]'
              }`}
            >
              <Sparkles className="w-5 h-5 text-[#FFD54A]" aria-hidden="true" />
              <span>Finalizar Plano & Gerar Relatório Oficial</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
