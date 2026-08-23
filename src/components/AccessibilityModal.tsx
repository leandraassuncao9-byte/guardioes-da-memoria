import React, { useEffect, useRef } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { FontSizeOption } from '../types';
import { 
  X, 
  Volume2, 
  VolumeX, 
  Eye, 
  Type, 
  Sparkles, 
  RotateCcw, 
  Mic, 
  Sliders, 
  Check, 
  LayoutTemplate 
} from 'lucide-react';

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({ isOpen, onClose }) => {
  const { 
    settings, 
    updateSetting, 
    resetSettings, 
    playUiSound, 
    speak, 
    stopVoice, 
    isSpeaking, 
    setFontSize,
    toggleHighContrast
  } = useAccessibility();

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => closeButtonRef.current?.focus(), 50);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const fontSizes: { id: FontSizeOption; label: string; scale: string }[] = [
    { id: 'sm', label: 'Padrão (100%)', scale: '100%' },
    { id: 'base', label: 'Médio (115%)', scale: '115%' },
    { id: 'lg', label: 'Grande (135%)', scale: '135%' },
    { id: 'xl', label: 'Muito Grande (155%)', scale: '155%' },
    { id: '2xl', label: 'Máximo (180%)', scale: '180%' },
  ];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1A12]/75 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FFF9EE] text-[#2B1A12] border-3 border-[#C89B3C] rounded-xl shadow-2xl p-6 md:p-8 space-y-6"
        data-theme="card"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#C89B3C]/40 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#5A351F] text-[#FFFFFF]">
              <Sliders className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 id="a11y-modal-title" className="text-xl md:text-2xl font-bold font-serif-title text-[#2B1A12]">
                Painel de Acessibilidade
              </h2>
              <p className="text-sm text-[#4A2F20]">
                Ajuste a visualização, leitura e áudio de acordo com suas preferências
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
            aria-label="Fechar painel de acessibilidade (Escape)"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Font Size Scaling */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Type className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
            <h3 className="font-bold text-base md:text-lg text-[#2B1A12]">
              Tamanho do Texto (Ampliação)
            </h3>
          </div>
          <p className="text-sm text-[#4A2F20]">
            Aumente ou reduza o tamanho das fontes para uma leitura mais confortável:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {fontSizes.map((item) => {
              const isSelected = settings.fontSize === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playUiSound('click');
                    setFontSize(item.id);
                  }}
                  aria-pressed={isSelected}
                  className={`py-2.5 px-3 rounded-lg border-2 text-sm font-semibold transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#5A351F] text-[#FFFFFF] border-[#7A5100]'
                      : 'bg-[#FFF9EE] text-[#2B1A12] border-[#C89B3C] hover:bg-[#E6D0AA]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isSelected && <Check className="w-4 h-4 text-[#FFD54A]" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* High Contrast */}
        <div className="flex items-center justify-between p-4 rounded-lg border-2 border-[#C89B3C] bg-[#E6D0AA]/40">
          <div className="space-y-1 pr-4">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
              <h3 className="font-bold text-base text-[#2B1A12]">
                Modo de Alto Contraste
              </h3>
            </div>
            <p className="text-sm text-[#4A2F20]">
              Fundo preto puro (#000000), texto branco (#FFFFFF) e realces em amarelo (#FFD54A).
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              toggleHighContrast();
            }}
            aria-pressed={settings.highContrast}
            className={`px-4 py-2 rounded-lg font-bold transition-colors shrink-0 ${
              settings.highContrast
                ? 'bg-[#FFD54A] text-[#000000] border-2 border-[#FFFFFF]'
                : 'bg-[#5A351F] text-[#FFFFFF] hover:bg-[#4A2F20]'
            }`}
          >
            {settings.highContrast ? 'Ativado' : 'Desativado'}
          </button>
        </div>

        {/* Reduced Motion */}
        <div className="flex items-center justify-between p-4 rounded-lg border-2 border-[#C89B3C] bg-[#E6D0AA]/40">
          <div className="space-y-1 pr-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
              <h3 className="font-bold text-base text-[#2B1A12]">
                Reduzir ou Desativar Animações
              </h3>
            </div>
            <p className="text-sm text-[#4A2F20]">
              Minimiza efeitos de transição e movimentos na tela para evitar desconforto visual.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              updateSetting('reducedMotion', !settings.reducedMotion);
            }}
            aria-pressed={settings.reducedMotion}
            className={`px-4 py-2 rounded-lg font-bold transition-colors shrink-0 ${
              settings.reducedMotion
                ? 'bg-[#3F5128] text-[#FFFFFF]'
                : 'bg-[#5A351F] text-[#FFFFFF] hover:bg-[#4A2F20]'
            }`}
          >
            {settings.reducedMotion ? 'Ativado' : 'Desativado'}
          </button>
        </div>

        {/* Simplified Interface */}
        <div className="flex items-center justify-between p-4 rounded-lg border-2 border-[#C89B3C] bg-[#E6D0AA]/40">
          <div className="space-y-1 pr-4">
            <div className="flex items-center gap-2">
              <LayoutTemplate className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
              <h3 className="font-bold text-base text-[#2B1A12]">
                Interface Simplificada
              </h3>
            </div>
            <p className="text-sm text-[#4A2F20]">
              Reduz ornamentos visuais decorativos, priorizando o foco direto nas instruções e tarefas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              updateSetting('simplifiedInterface', !settings.simplifiedInterface);
            }}
            aria-pressed={settings.simplifiedInterface}
            className={`px-4 py-2 rounded-lg font-bold transition-colors shrink-0 ${
              settings.simplifiedInterface
                ? 'bg-[#3F5128] text-[#FFFFFF]'
                : 'bg-[#5A351F] text-[#FFFFFF] hover:bg-[#4A2F20]'
            }`}
          >
            {settings.simplifiedInterface ? 'Ativado' : 'Desativado'}
          </button>
        </div>

        {/* Text-to-Speech (Narration) */}
        <div className="p-4 rounded-lg border-2 border-[#C89B3C] bg-[#E6D0AA]/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-1 pr-4">
              <div className="flex items-center gap-2">
                <Mic className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
                <h3 className="font-bold text-base text-[#2B1A12]">
                  Leitura por Voz (Narração de Instruções)
                </h3>
              </div>
              <p className="text-sm text-[#4A2F20]">
                Utiliza a síntese de voz do navegador (Web Speech API) para ler instruções e opções.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playUiSound('click');
                updateSetting('speechEnabled', !settings.speechEnabled);
              }}
              aria-pressed={settings.speechEnabled}
              className={`px-4 py-2 rounded-lg font-bold transition-colors shrink-0 ${
                settings.speechEnabled
                  ? 'bg-[#3F5128] text-[#FFFFFF]'
                  : 'bg-[#5A351F] text-[#FFFFFF] hover:bg-[#4A2F20]'
              }`}
            >
              {settings.speechEnabled ? 'Ativado' : 'Desativado'}
            </button>
          </div>

          {settings.speechEnabled && (
            <div className="pt-2 border-t border-[#C89B3C]/50 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#2B1A12]">Velocidade:</span>
                {[0.8, 1.0, 1.2].map((speed) => (
                  <button
                    key={speed}
                    type="button"
                    onClick={() => {
                      playUiSound('click');
                      updateSetting('speechRate', speed);
                    }}
                    className={`px-2.5 py-1 text-xs font-bold rounded border ${
                      settings.speechRate === speed
                        ? 'bg-[#5A351F] text-[#FFFFFF] border-[#7A5100]'
                        : 'bg-[#FFF9EE] text-[#2B1A12] border-[#C89B3C]'
                    }`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (isSpeaking) {
                    stopVoice();
                  } else {
                    speak('Bem-vindo aos Guardiões da Memória: Arquivos do Tempo. A narração por voz está configurada e funcionando perfeitamente.');
                  }
                }}
                className="px-3 py-1.5 rounded bg-[#5A351F] text-[#FFFFFF] text-xs font-bold hover:bg-[#4A2F20] transition-colors"
              >
                {isSpeaking ? 'Parar Teste de Voz' : 'Testar Voz Agora'}
              </button>
            </div>
          )}
        </div>

        {/* Sound Effects */}
        <div className="flex items-center justify-between p-4 rounded-lg border-2 border-[#C89B3C] bg-[#E6D0AA]/40">
          <div className="space-y-1 pr-4">
            <div className="flex items-center gap-2">
              {settings.soundEffects ? (
                <Volume2 className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 text-[#713126]" aria-hidden="true" />
              )}
              <h3 className="font-bold text-base text-[#2B1A12]">
                Efeitos Sonoros de Feedback
              </h3>
            </div>
            <p className="text-sm text-[#4A2F20]">
              Sons suaves e harmônicos para confirmação de acertos, cliques e conquista de selos.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !settings.soundEffects;
              updateSetting('soundEffects', next);
              if (next) playUiSound('correct');
            }}
            aria-pressed={settings.soundEffects}
            className={`px-4 py-2 rounded-lg font-bold transition-colors shrink-0 ${
              settings.soundEffects
                ? 'bg-[#3F5128] text-[#FFFFFF]'
                : 'bg-[#5A351F] text-[#FFFFFF] hover:bg-[#4A2F20]'
            }`}
          >
            {settings.soundEffects ? 'Ativado' : 'Silenciado'}
          </button>
        </div>

        {/* Reset / Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-[#C89B3C]/40">
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              resetSettings();
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-[#713126] text-[#713126] hover:bg-[#713126] hover:text-[#FFFFFF] font-bold text-sm transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Restaurar Configurações Originais
          </button>

          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              onClose();
            }}
            className="px-6 py-2.5 rounded-lg bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-sm shadow-md transition-colors btn-primary"
          >
            Salvar e Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
