import React from 'react';
import { useGame } from '../context/GameContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { RotateCcw, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onOpenA11y: () => void;
  onOpenHowToPlay: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenA11y, onOpenHowToPlay }) => {
  const { resetProgress } = useGame();
  const { playUiSound } = useAccessibility();

  return (
    <footer className="mt-16 bg-[#E6D0AA] text-[#2B1A12] border-t-2 border-[#C89B3C] py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          {/* Column 1: Educational Mission */}
          <div className="space-y-2">
            <h3 className="font-bold font-serif-title text-base text-[#2B1A12]">
              Guardiões da Memória: Arquivos do Tempo
            </h3>
            <p className="text-xs text-[#4A2F20] leading-relaxed">
              Aplicação web educacional e formativa para o ensino da importância das fontes históricas, da preservação de patrimônio e do direito à memória comunitária.
            </p>
          </div>

          {/* Column 2: Accessibility Commitment */}
          <div className="space-y-2">
            <h4 className="font-bold text-sm text-[#7A5100] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Acessibilidade & Princípios WCAG AA
            </h4>
            <p className="text-xs text-[#4A2F20] leading-relaxed">
              Desenvolvido segundo os princípios de Perceptibilidade, Operabilidade, Compreensibilidade e Robustez. Suporta navegação completa por teclado, audiodescrição, alto contraste e narração por voz.
            </p>
          </div>

          {/* Column 3: Quick Reset and Help */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-[#2B1A12]">
              Controles de Sessão
            </h4>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Tem certeza que deseja reiniciar todo o progresso do jogo? Você começará novamente a partir da primeira sala.')) {
                    resetProgress();
                  }
                }}
                className="w-fit text-xs font-bold text-[#713126] hover:underline flex items-center gap-1.5 py-1"
                aria-label="Reiniciar todo o progresso do jogo do início"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reiniciar Progresso do Acervo
              </button>
              <button
                type="button"
                onClick={() => {
                  playUiSound('click');
                  onOpenHowToPlay();
                }}
                className="w-fit text-xs font-bold text-[#7A5100] hover:underline text-left py-1"
              >
                Ver Metodologia Pedagógica & Fontes
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#C89B3C]/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4A2F20]">
          <p>
            © Centro de Memória Comunitária — Preservar é construir identidade e cidadania.
          </p>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-[#7A5100]">
            <span>Produzido com respeito à memória popular</span>
            <Heart className="w-3.5 h-3.5 text-[#713126] fill-[#713126]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </footer>
  );
};
