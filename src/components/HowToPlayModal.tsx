import React, { useEffect, useRef } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  X, 
  BookOpen, 
  Camera, 
  FileText, 
  Mic, 
  Box, 
  HelpCircle, 
  Award, 
  Keyboard, 
  CheckCircle2 
} from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
  const { playUiSound } = useAccessibility();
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

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1A12]/75 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-play-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFF9EE] text-[#2B1A12] border-3 border-[#C89B3C] rounded-xl shadow-2xl p-6 md:p-8 space-y-6"
        data-theme="card"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#C89B3C]/40 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#5A351F] text-[#FFFFFF]">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 id="how-to-play-title" className="text-xl md:text-2xl font-bold font-serif-title text-[#2B1A12]">
                Guia do Guardião: Como Jogar & Propósito Pedagógico
              </h2>
              <p className="text-sm text-[#4A2F20]">
                Aprenda sobre a preservação de memórias e patrimônio histórico comunitário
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
            aria-label="Fechar guia de como jogar (Escape)"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Narrative & Purpose */}
        <div className="p-4 rounded-lg bg-[#E6D0AA]/40 border border-[#C89B3C] space-y-2">
          <h3 className="font-bold text-base text-[#7A5100] flex items-center gap-2">
            <Award className="w-5 h-5" aria-hidden="true" />
            O Propósito da Preservação Histórica
          </h3>
          <p className="text-sm text-[#2B1A12] leading-relaxed">
            Preservar a memória não é apenas guardar papéis ou objetos antigos em gavetas fechadas. 
            É garantir que as vozes, rostos, lutas e saberes das comunidades — especialmente daqueles grupos sociais que não costumam aparecer nos registros históricos oficiais — continuem vivos para as futuras gerações.
          </p>
        </div>

        {/* The 4 Thematic Rooms */}
        <div className="space-y-3">
          <h3 className="font-bold text-lg text-[#2B1A12] border-b border-[#C89B3C]/30 pb-1">
            As 4 Salas Temáticas do Acervo
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-lg border-2 border-[#C89B3C] bg-[#FFF9EE] space-y-1">
              <div className="flex items-center gap-2 text-[#5A351F] font-bold">
                <Camera className="w-4 h-4 text-[#7A5100]" aria-hidden="true" />
                <span>1. Sala das Fotografias</span>
              </div>
              <p className="text-xs text-[#4A2F20]">
                Aprenda a identificar pessoas e datas através de história oral, combater o desbotamento causado pela luz/umidade, multiplicar cópias digitais e respeitar o direito de imagem e a privacidade.
              </p>
            </div>

            <div className="p-3.5 rounded-lg border-2 border-[#C89B3C] bg-[#FFF9EE] space-y-1">
              <div className="flex items-center gap-2 text-[#5A351F] font-bold">
                <FileText className="w-4 h-4 text-[#7A5100]" aria-hidden="true" />
                <span>2. Sala dos Documentos Escritos</span>
              </div>
              <p className="text-xs text-[#4A2F20]">
                Descubra por que nunca devemos usar fita adesiva comum ou plastificação em cartas antigas, como higienizar jornais e como produzir transcrições acessíveis para todos.
              </p>
            </div>

            <div className="p-3.5 rounded-lg border-2 border-[#C89B3C] bg-[#FFF9EE] space-y-1">
              <div className="flex items-center gap-2 text-[#5A351F] font-bold">
                <Mic className="w-4 h-4 text-[#7A5100]" aria-hidden="true" />
                <span>3. Sala das Vozes e Imagens em Movimento</span>
              </div>
              <p className="text-xs text-[#4A2F20]">
                Entenda a importância do Termo de Consentimento em entrevistas de história oral, a catalogação de fitas cassete, a criação de legendas inclusivas e a migração contra fitas obsoletas.
              </p>
            </div>

            <div className="p-3.5 rounded-lg border-2 border-[#C89B3C] bg-[#FFF9EE] space-y-1">
              <div className="flex items-center gap-2 text-[#5A351F] font-bold">
                <Box className="w-4 h-4 text-[#7A5100]" aria-hidden="true" />
                <span>4. Sala dos Objetos e Arquivos Digitais</span>
              </div>
              <p className="text-xs text-[#4A2F20]">
                Conecte ferramentas de trabalho às memórias de seus criadores, aplique a regra de backup 3-2-1 contra pendrives quebrados e use formatos abertos como PDF/A.
              </p>
            </div>
          </div>
        </div>

        {/* Support Levels */}
        <div className="space-y-3">
          <h3 className="font-bold text-lg text-[#2B1A12] border-b border-[#C89B3C]/30 pb-1">
            Níveis de Apoio Pedagógico
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="p-3 rounded-lg bg-[#E6D0AA]/40 border border-[#C89B3C] space-y-1">
              <div className="font-bold text-sm text-[#7A5100]">Básico</div>
              <p className="text-xs text-[#4A2F20]">
                Instruções simplificadas, pistas imediatas e exemplos concretos para iniciantes.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#E6D0AA]/40 border border-[#C89B3C] space-y-1">
              <div className="font-bold text-sm text-[#7A5100]">Intermediário</div>
              <p className="text-xs text-[#4A2F20]">
                Três alternativas com pistas opcionais sob demanda e explicações formativas.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#E6D0AA]/40 border border-[#C89B3C] space-y-1">
              <div className="font-bold text-sm text-[#7A5100]">Avançado</div>
              <p className="text-xs text-[#4A2F20]">
                Cenários arquivísticos aprofundados com reflexão detalhada.
              </p>
            </div>
          </div>
        </div>

        {/* Accessibility & Keyboard */}
        <div className="p-4 rounded-lg bg-[#FFF9EE] border-2 border-[#C89B3C] space-y-2">
          <h3 className="font-bold text-base text-[#2B1A12] flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
            Navegação por Teclado e Recursos Inclusivos
          </h3>
          <ul className="text-xs sm:text-sm text-[#4A2F20] space-y-1 list-disc list-inside">
            <li><strong className="text-[#2B1A12]">Tab / Shift+Tab:</strong> Navega sequencialmente entre os botões e alternativas.</li>
            <li><strong className="text-[#2B1A12]">Enter ou Espaço:</strong> Seleciona a opção ou aciona o botão em foco.</li>
            <li><strong className="text-[#2B1A12]">Escape:</strong> Fecha janelas modais e painéis abertos.</li>
            <li><strong className="text-[#2B1A12]">Sem vidas nem perda de pontos:</strong> O jogo é formativo. Você pode tentar novamente quantas vezes desejar!</li>
          </ul>
        </div>

        {/* Footer close */}
        <div className="flex justify-end pt-2 border-t border-[#C89B3C]/40">
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              onClose();
            }}
            className="px-6 py-2.5 rounded-lg bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-sm shadow-md transition-colors btn-primary"
          >
            Entendido, Vamos Preservar!
          </button>
        </div>
      </div>
    </div>
  );
};
