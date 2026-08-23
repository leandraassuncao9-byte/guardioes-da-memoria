import React, { useRef } from 'react';
import { useGame } from '../context/GameContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { GAME_ROOMS, PRESERVATION_PLAN_DOMAINS } from '../data/gameData';
import { 
  Award, 
  CheckCircle2, 
  Printer, 
  RotateCcw, 
  ArrowLeft, 
  ShieldCheck, 
  Sparkles, 
  BookOpen, 
  FileText, 
  Heart,
  Calendar
} from 'lucide-react';

interface FinalReportViewProps {
  onBackToRooms: () => void;
  onRestart: () => void;
}

export const FinalReportView: React.FC<FinalReportViewProps> = ({
  onBackToRooms,
  onRestart
}) => {
  const { progress, totalOverallStats, isChallengeCompleted } = useGame();
  const { playUiSound } = useAccessibility();
  const reportRef = useRef<HTMLDivElement>(null);

  const currentDate = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  const allChallenges = GAME_ROOMS.flatMap(r => r.challenges);

  // Count correct decisions in final plan
  const planResults = PRESERVATION_PLAN_DOMAINS.map(domain => {
    const selectedId = progress.preservationPlanChoices[domain.id];
    const option = domain.options.find(o => o.id === selectedId);
    return {
      domain,
      option,
      isOptimal: option?.isOptimal ?? false
    };
  });

  const optimalPlanDecisionsCount = planResults.filter(p => p.isOptimal).length;

  const handlePrint = () => {
    playUiSound('click');
    window.print();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Top Toolbar (Hidden on Print) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FFF9EE] border-2 border-[#C89B3C]">
        <button
          type="button"
          onClick={() => {
            playUiSound('click');
            onBackToRooms();
          }}
          className="p-2.5 rounded-lg bg-[#E6D0AA] hover:bg-[#C89B3C]/40 text-[#2B1A12] text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar ao Acervo</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-lg bg-[#5A351F] hover:bg-[#4A2F20] text-[#FFFFFF] font-bold text-xs sm:text-sm shadow-md flex items-center gap-2 transition-colors btn-primary"
            aria-label="Imprimir certificado e relatório oficial do guardião"
          >
            <Printer className="w-4 h-4 text-[#FFD54A]" aria-hidden="true" />
            <span>Imprimir Certificado & Relatório</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Deseja reiniciar sua jornada para jogar novamente desde o início?')) {
                onRestart();
              }
            }}
            className="p-2.5 rounded-lg border-2 border-[#713126] text-[#713126] hover:bg-[#713126] hover:text-[#FFFFFF] text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Reiniciar Jornada</span>
          </button>
        </div>
      </div>

      {/* Printable Report / Certificate Paper */}
      <div 
        ref={reportRef}
        className="rounded-2xl border-4 border-[#C89B3C] bg-[#FFF9EE] text-[#2B1A12] shadow-2xl p-6 sm:p-10 lg:p-12 space-y-8 print:p-0 print:border-none print:shadow-none"
        data-theme="card"
      >
        {/* Certificate Border Header */}
        <div className="text-center space-y-3 border-b-3 border-[#C89B3C] pb-6">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-[#5A351F] text-[#FFD54A] border-2 border-[#C89B3C] shadow-md mb-1">
            <Award className="w-10 h-10" aria-hidden="true" />
          </div>
          <span className="block text-xs font-bold text-[#7A5100] uppercase tracking-widest font-mono">
            República Federativa da Memória • Centro de Documentação Comunitária
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif-title text-[#2B1A12]">
            Certificado de Guardião da Memória
          </h2>
          <p className="text-sm sm:text-base text-[#4A2F20] max-w-2xl mx-auto italic font-serif leading-relaxed">
            Certificamos que o participante concluiu com êxito os desafios de identificação, conservação preventiva, digitalização responsável e salvaguarda ética de fontes históricas no acervo de <strong>“Guardiões da Memória: Arquivos do Tempo”</strong>.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#7A5100] pt-1">
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Emitido em {currentDate}</span>
          </div>
        </div>

        {/* Global Performance Metric Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border-2 border-[#C89B3C] bg-[#E6D0AA]/40 text-center space-y-1">
            <span className="text-xs font-bold text-[#7A5100] uppercase tracking-wide">Fontes Salvas</span>
            <div className="text-2xl sm:text-3xl font-bold font-serif-title text-[#2B1A12]">
              {totalOverallStats.completedChallengesCount} / 16
            </div>
            <p className="text-[11px] text-[#4A2F20]">{totalOverallStats.preservationPercentage}% do Acervo Comunitário</p>
          </div>

          <div className="p-4 rounded-xl border-2 border-[#C89B3C] bg-[#E6D0AA]/40 text-center space-y-1">
            <span className="text-xs font-bold text-[#7A5100] uppercase tracking-wide">Selos Conquistados</span>
            <div className="text-2xl sm:text-3xl font-bold font-serif-title text-[#2B1A12]">
              {totalOverallStats.unlockedBadgesCount} Selos
            </div>
            <p className="text-[11px] text-[#4A2F20]">Incluindo Mestre das 4 Salas</p>
          </div>

          <div className="p-4 rounded-xl border-2 border-[#C89B3C] bg-[#E6D0AA]/40 text-center space-y-1">
            <span className="text-xs font-bold text-[#7A5100] uppercase tracking-wide">Plano de Preservação</span>
            <div className="text-2xl sm:text-3xl font-bold font-serif-title text-[#2B1A12]">
              {optimalPlanDecisionsCount} / 6 Pilares
            </div>
            <p className="text-[11px] text-[#4A2F20]">Diretrizes Institucionais Ideais</p>
          </div>
        </div>

        {/* Formative Pedagogical Evaluation */}
        <div className="p-5 rounded-xl border-2 border-[#C89B3C] bg-[#FFF9EE] space-y-3">
          <h3 className="font-bold text-base sm:text-lg font-serif-title text-[#2B1A12] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C89B3C]" aria-hidden="true" />
            Avaliação Formativa da Curadoria
          </h3>
          <div className="space-y-2 text-xs sm:text-sm text-[#2B1A12] leading-relaxed">
            <p>
              <strong>Pontos Fortes Demonstrados:</strong> Você compreendeu que a história não é feita apenas por figuras políticas tradicionais, mas pelas mãos de costureiras, ferreiros, parteiras, lideranças de bairro, estudantes e clubes sociais. Demonstrou domínio da regra de backup 3-2-1, do uso de materiais inertes (sem fitas adesivas ou plastificação destrutiva) e da importância inegociável do consentimento informado e da audiodescrição.
            </p>
            <p>
              <strong>Sugestão de Aprofundamento Comunitário:</strong> Leve esses ensinamentos para a sua escola, família ou bairro! Converse com pessoas idosas de sua comunidade, organize um álbum de família com lápis macio (6B) e metadados no verso, e participe de iniciativas de preservação da memória local.
            </p>
          </div>
        </div>

        {/* Final Plan Decisions Summary */}
        <div className="space-y-4">
          <h3 className="font-bold text-base sm:text-lg font-serif-title text-[#2B1A12] border-b border-[#C89B3C]/50 pb-1 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
            Diretrizes do Plano de Preservação Institucional
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {planResults.map(({ domain, option, isOptimal }, idx) => (
              <div 
                key={domain.id} 
                className={`p-3.5 rounded-lg border-2 text-xs space-y-1.5 ${
                  isOptimal ? 'border-[#3F5128]/50 bg-[#3F5128]/5' : 'border-[#C89B3C] bg-[#E6D0AA]/20'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-[#7A5100]">
                  <span>Pilar {idx + 1}: {domain.domainName}</span>
                  {isOptimal && (
                    <span className="text-[#3F5128] flex items-center gap-1 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Ideal
                    </span>
                  )}
                </div>
                <p className="font-semibold text-[#2B1A12]">
                  {option ? option.title : 'Não selecionado'}
                </p>
                {option && (
                  <p className="text-[11px] text-[#4A2F20] italic">
                    {option.pedagogicalLesson}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Rescued Sources Catalog Summary Grid */}
        <div className="space-y-4">
          <h3 className="font-bold text-base sm:text-lg font-serif-title text-[#2B1A12] border-b border-[#C89B3C]/50 pb-1 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#7A5100]" aria-hidden="true" />
            Inventário das 16 Fontes do Acervo
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {allChallenges.map((challenge) => {
              const isSaved = isChallengeCompleted(challenge.id);
              return (
                <div 
                  key={challenge.id}
                  className={`p-2.5 rounded-lg border flex flex-col justify-between ${
                    isSaved ? 'border-[#3F5128] bg-[#FFF9EE]' : 'border-[#713126]/30 bg-[#E6D0AA]/20 opacity-70'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="font-mono text-[#7A5100]">{challenge.metadata.catalogCode}</span>
                      <span className={isSaved ? 'text-[#3F5128]' : 'text-[#713126]'}>
                        {isSaved ? '✓ Salvo' : 'Pendente'}
                      </span>
                    </div>
                    <div className="font-bold text-[#2B1A12] line-clamp-1">{challenge.title}</div>
                    <div className="text-[11px] text-[#4A2F20]">{challenge.metadata.estimatedDate}</div>
                  </div>
                  <div className="mt-2 text-[10px] text-[#7A5100] font-semibold">
                    {challenge.badgeEarned}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certificate Signatures Section */}
        <div className="pt-8 border-t-2 border-[#C89B3C] flex flex-col sm:flex-row items-center justify-around gap-8 text-center text-xs text-[#2B1A12]">
          <div className="space-y-1">
            <div className="w-48 border-b-2 border-[#2B1A12] mx-auto mb-1"></div>
            <div className="font-bold">Coordenação do Centro de Memória</div>
            <div className="text-[#4A2F20] text-[11px]">Conselho de Salvaguarda Comunitária</div>
          </div>

          <div className="space-y-1">
            <div className="w-48 border-b-2 border-[#2B1A12] mx-auto mb-1"></div>
            <div className="font-bold">Guardião da Memória Certificado</div>
            <div className="text-[#4A2F20] text-[11px]">Compromisso com o Direito à Memória</div>
          </div>
        </div>
      </div>
    </div>
  );
};
