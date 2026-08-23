import React from 'react';
import { useGame } from '../context/GameContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { SupportLevel } from '../types';
import { 
  Sliders, 
  BookOpen, 
  Archive, 
  Volume2, 
  VolumeX, 
  Mic, 
  Home, 
  Shield, 
  Award,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  onOpenA11y: () => void;
  onOpenHowToPlay: () => void;
  onOpenArchive: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenA11y, 
  onOpenHowToPlay, 
  onOpenArchive 
}) => {
  const { 
    currentRoomId, 
    navigateToRoom, 
    progress, 
    setSupportLevel, 
    totalOverallStats 
  } = useGame();

  const { 
    settings, 
    playUiSound, 
    toggleSpeech, 
    isSpeaking, 
    stopVoice, 
    speak,
    updateSetting 
  } = useAccessibility();

  const levels: { id: SupportLevel; label: string }[] = [
    { id: 'basico', label: 'Básico' },
    { id: 'intermediario', label: 'Intermediário' },
    { id: 'avancado', label: 'Avançado' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9EE] text-[#2B1A12] border-b-2 border-[#C89B3C] shadow-sm">
      {/* Skip to main content link for keyboard & screen readers */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#5A351F] focus:text-[#FFFFFF] focus:rounded-lg focus:border-2 focus:border-[#FFD54A] focus:shadow-lg focus:font-bold"
      >
        Pular para o conteúdo principal
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Logo & Title */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigateToRoom('home')}
              className="flex items-center gap-3 text-left group focus:rounded-lg p-1"
              aria-label="Ir para a página inicial dos Guardiões da Memória"
            >
              <div className="w-10 h-10 rounded-lg bg-[#5A351F] text-[#FFD54A] border-2 border-[#C89B3C] flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                <Shield className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold font-serif-title text-[#2B1A12] leading-tight">
                  Guardiões da Memória
                </h1>
                <p className="text-xs text-[#7A5100] font-semibold tracking-wide">
                  Arquivos do Tempo • Centro Comunitário
                </p>
              </div>
            </button>

            {/* Mobile quick home button if in room */}
            {currentRoomId !== 'home' && (
              <button
                type="button"
                onClick={() => navigateToRoom('home')}
                className="md:hidden p-2 rounded-lg bg-[#E6D0AA] hover:bg-[#C89B3C]/30 text-[#2B1A12] text-xs font-bold flex items-center gap-1"
                aria-label="Voltar para as salas do acervo"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Salas</span>
              </button>
            )}
          </div>

          {/* Navigation Controls & Progress */}
          <nav aria-label="Menu principal e controles de acessibilidade" className="flex flex-wrap items-center justify-between md:justify-end gap-2 sm:gap-3">
            {/* Support level selector */}
            <div className="flex items-center gap-1 bg-[#E6D0AA]/50 p-1 rounded-lg border border-[#C89B3C]/60" role="group" aria-label="Nível de apoio pedagógico">
              <span className="text-[11px] font-bold text-[#4A2F20] px-1.5 hidden lg:inline">Apoio:</span>
              {levels.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSupportLevel(lvl.id)}
                  aria-pressed={progress.supportLevel === lvl.id}
                  className={`px-2 py-1 text-xs font-bold rounded transition-all ${
                    progress.supportLevel === lvl.id
                      ? 'bg-[#5A351F] text-[#FFFFFF] shadow-xs'
                      : 'text-[#4A2F20] hover:bg-[#C89B3C]/30'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            {/* Quick Virtual Archive trigger */}
            <button
              type="button"
              onClick={() => {
                playUiSound('click');
                onOpenArchive();
              }}
              className="px-2.5 py-1.5 rounded-lg bg-[#FFF9EE] border border-[#C89B3C] hover:bg-[#E6D0AA] text-[#2B1A12] text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors"
              aria-label={`Ver Acervo Preservado. ${totalOverallStats.completedChallengesCount} de 16 fontes resgatadas.`}
            >
              <Archive className="w-3.5 h-3.5 text-[#7A5100]" aria-hidden="true" />
              <span className="hidden sm:inline">Acervo:</span>
              <span className="text-[#7A5100] font-mono font-bold">
                {totalOverallStats.completedChallengesCount}/16
              </span>
            </button>

            {/* Voice Narration toggle button */}
            <button
              type="button"
              onClick={() => {
                playUiSound('click');
                if (isSpeaking) {
                  stopVoice();
                } else if (settings.speechEnabled) {
                  toggleSpeech();
                } else {
                  toggleSpeech();
                  speak('Leitura por voz ativada.');
                }
              }}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 border transition-colors ${
                settings.speechEnabled
                  ? 'bg-[#3F5128] text-[#FFFFFF] border-[#3F5128]'
                  : 'bg-[#FFF9EE] text-[#4A2F20] border-[#C89B3C] hover:bg-[#E6D0AA]'
              }`}
              aria-label={settings.speechEnabled ? 'Desativar narração por voz' : 'Ativar narração por voz'}
              aria-pressed={settings.speechEnabled}
            >
              <Mic className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {isSpeaking ? 'Falando...' : settings.speechEnabled ? 'Voz On' : 'Voz'}
              </span>
            </button>

            {/* Sound toggle button */}
            <button
              type="button"
              onClick={() => {
                const next = !settings.soundEffects;
                updateSetting('soundEffects', next);
                if (next) playUiSound('correct');
              }}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-[#FFF9EE] border border-[#C89B3C] hover:bg-[#E6D0AA] text-[#4A2F20] text-xs font-bold flex items-center gap-1 transition-colors"
              aria-label={settings.soundEffects ? 'Desativar efeitos sonoros' : 'Ativar efeitos sonoros'}
              aria-pressed={settings.soundEffects}
            >
              {settings.soundEffects ? (
                <Volume2 className="w-3.5 h-3.5 text-[#7A5100]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#713126]" aria-hidden="true" />
              )}
              <span className="hidden md:inline">{settings.soundEffects ? 'Sons' : 'Mudo'}</span>
            </button>

            {/* How to Play Guide */}
            <button
              type="button"
              onClick={() => {
                playUiSound('click');
                onOpenHowToPlay();
              }}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-[#FFF9EE] border border-[#C89B3C] hover:bg-[#E6D0AA] text-[#2B1A12] text-xs font-bold flex items-center gap-1 transition-colors"
              aria-label="Abrir guia de como jogar e propósito pedagógico"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#7A5100]" aria-hidden="true" />
              <span className="hidden sm:inline">Guia</span>
            </button>

            {/* Accessibility Panel Trigger */}
            <button
              type="button"
              onClick={() => {
                playUiSound('click');
                onOpenA11y();
              }}
              className="px-3 py-1.5 rounded-lg bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors btn-primary"
              aria-label="Abrir painel de acessibilidade (Alto contraste, tamanho do texto, narração)"
            >
              <Sliders className="w-3.5 h-3.5 text-[#FFD54A]" aria-hidden="true" />
              <span>Acessibilidade</span>
            </button>
          </nav>
        </div>

        {/* Global Progress Bar Strip */}
        <div className="mt-2.5 pt-2 border-t border-[#C89B3C]/30 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-[#4A2F20]">
            <span className="font-bold text-[#7A5100]">Progresso do Acervo:</span>
            <span className="font-semibold">{totalOverallStats.preservationPercentage}% Preservado</span>
          </div>

          <div className="flex-1 max-w-xs h-2.5 bg-[#E6D0AA] rounded-full overflow-hidden border border-[#C89B3C]">
            <div 
              className="h-full bg-[#5A351F] transition-all duration-300 rounded-full"
              style={{ width: `${totalOverallStats.preservationPercentage}%` }}
              role="progressbar"
              aria-valuenow={totalOverallStats.preservationPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Porcentagem total do acervo preservado"
            />
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[#7A5100] font-bold">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{totalOverallStats.unlockedBadgesCount} Selos</span>
          </div>
        </div>
      </div>
    </header>
  );
};
