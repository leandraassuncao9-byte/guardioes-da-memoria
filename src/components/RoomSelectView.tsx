import React from 'react';
import { GAME_ROOMS } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { ItemArtwork } from './ItemArtwork';
import { RoomId } from '../types';
import { 
  Camera, 
  FileText, 
  Mic, 
  Box, 
  ArrowRight, 
  Award, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  Sliders, 
  RotateCcw, 
  ShieldAlert, 
  ShieldCheck, 
  Flame, 
  FileSpreadsheet,
  Volume2
} from 'lucide-react';

interface RoomSelectViewProps {
  onSelectRoom: (roomId: RoomId) => void;
  onOpenA11y: () => void;
  onOpenHowToPlay: () => void;
  onOpenArchive: () => void;
  onGoToFinalPlan: () => void;
  onGoToFinalReport: () => void;
}

export const RoomSelectView: React.FC<RoomSelectViewProps> = ({
  onSelectRoom,
  onOpenA11y,
  onOpenHowToPlay,
  onOpenArchive,
  onGoToFinalPlan,
  onGoToFinalReport
}) => {
  const { 
    progress, 
    getRoomCompletion, 
    totalOverallStats, 
    resetProgress 
  } = useGame();

  const { playUiSound, speak, isSpeaking, stopVoice } = useAccessibility();

  const guardianQuote = "Quando uma fotografia perde sua identificação, uma voz deixa de ser gravada ou um arquivo desaparece, parte da história também pode desaparecer. Sua missão é proteger essas memórias e garantir que elas possam ser conhecidas pelas próximas gerações.";

  const hasSavedProgress = totalOverallStats.completedChallengesCount > 0;
  const allRoomsComplete = GAME_ROOMS.every(room => getRoomCompletion(room.id).isComplete);

  const getRoomIcon = (iconName: string) => {
    switch (iconName) {
      case 'Camera':
        return <Camera className="w-6 h-6 text-[#FFD54A]" aria-hidden="true" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-[#FFD54A]" aria-hidden="true" />;
      case 'Mic':
        return <Mic className="w-6 h-6 text-[#FFD54A]" aria-hidden="true" />;
      case 'Box':
      default:
        return <Box className="w-6 h-6 text-[#FFD54A]" aria-hidden="true" />;
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-200">
      {/* Hero Section: Narrative & Original Center Illustration */}
      <section 
        className="rounded-2xl border-3 border-[#C89B3C] bg-[#FFF9EE] text-[#2B1A12] shadow-lg p-6 sm:p-8 lg:p-10 space-y-6"
        aria-labelledby="hero-title"
        data-theme="card"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Narrative Speech & CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-[#E6D0AA] text-[#7A5100] text-xs font-bold uppercase tracking-wider border border-[#C89B3C]">
                Centro de Memória Comunitária
              </span>
              <h2 id="hero-title" className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif-title text-[#2B1A12] leading-tight">
                Guardiões da Memória: Arquivos do Tempo
              </h2>
            </div>

            {/* Narrative Quote from Guardian */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#E6D0AA]/40 border-2 border-[#C89B3C] text-sm sm:text-base text-[#2B1A12] space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#7A5100] flex items-center gap-1.5 text-xs uppercase tracking-wide">
                  <Sparkles className="w-4 h-4 text-[#C89B3C]" aria-hidden="true" />
                  Chamado da Curadoria Comunitária
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (isSpeaking) {
                      stopVoice();
                    } else {
                      speak(guardianQuote);
                    }
                  }}
                  className="px-2.5 py-1 rounded bg-[#5A351F] text-[#FFFFFF] text-xs font-bold flex items-center gap-1 hover:bg-[#4A2F20] transition-colors"
                  aria-label="Ouvir mensagem da curadoria em áudio"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isSpeaking ? 'Parar' : 'Ouvir Mensagem'}</span>
                </button>
              </div>

              <blockquote className="italic font-serif text-[#2B1A12] leading-relaxed border-l-3 border-[#7A5100] pl-3">
                “{guardianQuote}”
              </blockquote>

              <p className="text-xs text-[#4A2F20]">
                Percorra as quatro salas temáticas, preserve as fontes históricas e elabore o plano final de salvaguarda do acervo.
              </p>
            </div>

            {/* Main Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  playUiSound('click');
                  // Find first incomplete room or default to room 1
                  const firstIncomplete = GAME_ROOMS.find(r => !getRoomCompletion(r.id).isComplete);
                  onSelectRoom(firstIncomplete ? firstIncomplete.id : 'sala-fotografias');
                }}
                className="px-6 py-3.5 rounded-xl bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-sm sm:text-base shadow-md flex items-center gap-2 transition-all transform hover:-translate-y-0.5 btn-primary"
              >
                <span>{hasSavedProgress ? 'Continuar Jornada' : 'Iniciar Jornada'}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playUiSound('click');
                  onOpenHowToPlay();
                }}
                className="px-5 py-3.5 rounded-xl bg-[#FFF9EE] hover:bg-[#E6D0AA] text-[#2B1A12] border-2 border-[#C89B3C] font-bold text-sm sm:text-base shadow-2xs flex items-center gap-2 transition-colors"
              >
                <BookOpen className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
                <span>Como Jogar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playUiSound('click');
                  onOpenA11y();
                }}
                className="px-5 py-3.5 rounded-xl bg-[#E6D0AA] hover:bg-[#C89B3C]/40 text-[#2B1A12] border-2 border-[#C89B3C] font-bold text-sm sm:text-base shadow-2xs flex items-center gap-2 transition-colors"
              >
                <Sliders className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
                <span>Acessibilidade</span>
              </button>
            </div>
          </div>

          {/* Right Column: Original Memory Center Illustration */}
          <div className="lg:col-span-5 space-y-3">
            <ItemArtwork 
              type="archive-hero" 
              altText="Ilustração do Centro de Memória Comunitária: armário com gaveteiros de fichas catalográficas, estantes de madeira com caixas de preservação para fotografias, cartas, depoimentos em áudio e objetos de trabalho com selo dourado de Guardião da Memória."
              className="w-full h-64 sm:h-72 shadow-md"
            />
            <p className="text-[11px] text-center text-[#4A2F20] italic">
              Centro de Memória Comunitária: Gaveteiros de catalogação e salvaguarda de patrimônio.
            </p>
          </div>
        </div>
      </section>

      {/* The 4 Thematic Rooms Grid */}
      <section aria-labelledby="rooms-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b-2 border-[#C89B3C]/40 pb-3">
          <div>
            <h3 id="rooms-heading" className="text-xl sm:text-2xl font-bold font-serif-title text-[#2B1A12]">
              Salas Temáticas do Acervo
            </h3>
            <p className="text-xs sm:text-sm text-[#4A2F20]">
              Selecione uma sala para investigar os desafios e recuperar as fontes históricas:
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              onOpenArchive();
            }}
            className="text-xs font-bold text-[#7A5100] hover:underline flex items-center gap-1"
          >
            Ver fichas técnicas no Acervo Virtual →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GAME_ROOMS.map((room, index) => {
            const stats = getRoomCompletion(room.id);
            return (
              <div
                key={room.id}
                className="rounded-2xl border-3 border-[#C89B3C] bg-[#FFF9EE] text-[#2B1A12] shadow-md hover:shadow-xl transition-all duration-200 p-6 flex flex-col justify-between space-y-5"
                data-theme="card"
              >
                <div className="space-y-4">
                  {/* Room Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#5A351F] border-2 border-[#C89B3C] flex items-center justify-center shrink-0 shadow-xs">
                        {getRoomIcon(room.iconName)}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#7A5100] uppercase tracking-wider">
                          Sala {index + 1} de 4
                        </span>
                        <h4 className="text-lg sm:text-xl font-bold font-serif-title text-[#2B1A12]">
                          {room.title}
                        </h4>
                      </div>
                    </div>

                    {stats.isComplete && (
                      <span className="px-3 py-1 rounded-full bg-[#3F5128] text-[#FFFFFF] text-xs font-bold flex items-center gap-1 shadow-2xs">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Concluída
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#4A2F20] leading-relaxed">
                    {room.themeDescription}
                  </p>

                  {/* Room Badge Preview */}
                  <div className="p-2.5 rounded-lg bg-[#E6D0AA]/40 border border-[#C89B3C] text-xs flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#7A5100] shrink-0" aria-hidden="true" />
                    <div>
                      <strong className="text-[#7A5100]">{room.roomBadge.title}:</strong>{' '}
                      <span className="text-[#4A2F20]">{room.roomBadge.description}</span>
                    </div>
                  </div>

                  {/* Room Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-[#4A2F20]">
                      <span>Preservação da Sala:</span>
                      <span className="font-bold text-[#7A5100]">
                        {stats.completed} de {stats.total} fontes ({stats.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-[#E6D0AA] rounded-full overflow-hidden border border-[#C89B3C]/70">
                      <div 
                        className="h-full bg-[#5A351F] transition-all duration-300 rounded-full"
                        style={{ width: `${stats.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Enter Room Button */}
                <button
                  type="button"
                  onClick={() => {
                    playUiSound('click');
                    onSelectRoom(room.id);
                  }}
                  className="w-full py-3 rounded-xl bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-sm shadow-xs flex items-center justify-center gap-2 transition-colors btn-primary"
                  aria-label={`Entrar na ${room.title}. ${stats.completed} de ${stats.total} desafios concluídos.`}
                >
                  <span>{stats.completed > 0 ? 'Continuar Desafios da Sala' : 'Entrar na Sala'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Challenge Banner: Plano de Preservação Comunitária */}
      <section 
        className="rounded-2xl border-3 border-[#7A5100] bg-[#FFF9EE] text-[#2B1A12] p-6 sm:p-8 shadow-md space-y-4"
        aria-labelledby="final-challenge-banner"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C89B3C]" aria-hidden="true" />
              <span className="text-xs font-bold text-[#7A5100] uppercase tracking-wider">
                Desafio Culminante
              </span>
            </div>
            <h3 id="final-challenge-banner" className="text-xl sm:text-2xl font-bold font-serif-title text-[#2B1A12]">
              Desafio Final: Plano de Preservação Comunitária
            </h3>
            <p className="text-xs sm:text-sm text-[#4A2F20] max-w-2xl leading-relaxed">
              Consolide todos os seus aprendizados enfrentando 6 problemas sistêmicos do acervo: catalogação, conservação preventiva, digitalização sustentável, backup 3-2-1, acessibilidade e ética comunitária.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                playUiSound('click');
                onGoToFinalPlan();
              }}
              className="px-6 py-3.5 rounded-xl bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-sm sm:text-base shadow-md flex items-center justify-center gap-2 transition-colors btn-primary"
            >
              <FileSpreadsheet className="w-5 h-5 text-[#FFD54A]" aria-hidden="true" />
              <span>Elaborar Plano de Preservação</span>
            </button>

            {progress.isFinalCompleted && (
              <button
                type="button"
                onClick={() => {
                  playUiSound('click');
                  onGoToFinalReport();
                }}
                className="px-5 py-3.5 rounded-xl bg-[#3F5128] hover:bg-[#2B1A12] text-[#FFFFFF] font-bold text-sm sm:text-base shadow-md flex items-center justify-center gap-2 transition-colors"
              >
                <Award className="w-5 h-5 text-[#FFD54A]" aria-hidden="true" />
                <span>Ver Relatório do Guardião</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
