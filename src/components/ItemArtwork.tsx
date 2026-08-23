import React from 'react';

interface ItemArtworkProps {
  type: string;
  className?: string;
  altText: string;
  isRestored?: boolean;
}

export const ItemArtwork: React.FC<ItemArtworkProps> = ({ type, className = "w-full h-48 md:h-56", altText, isRestored = false }) => {
  // Render distinct custom vector SVGs matching the historical and archive themes
  const renderSvg = () => {
    switch (type) {
      case 'foto-1':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            <rect x="20" y="20" width="360" height="200" fill="#FFF9EE" stroke="#C89B3C" strokeWidth="2" rx="4" />
            {/* Inner photo with vintage border */}
            <rect x="35" y="35" width="330" height="170" fill="#D9C29E" stroke="#7A5100" strokeWidth="1" />
            {/* Sky and landscape */}
            <path d="M 35 120 Q 120 100 200 115 T 365 110 L 365 205 L 35 205 Z" fill="#C4AB85" />
            {/* Wooden bridge silhouette */}
            <rect x="90" y="145" width="220" height="14" fill="#5A351F" />
            <rect x="110" y="159" width="12" height="40" fill="#4A2F20" />
            <rect x="180" y="159" width="12" height="40" fill="#4A2F20" />
            <rect x="250" y="159" width="12" height="40" fill="#4A2F20" />
            {/* Community people figures working together */}
            <circle cx="120" cy="130" r="10" fill="#2B1A12" />
            <path d="M 112 140 L 128 140 L 124 165 L 116 165 Z" fill="#2B1A12" />
            <circle cx="150" cy="125" r="9" fill="#2B1A12" />
            <path d="M 143 134 L 157 134 L 154 160 L 146 160 Z" fill="#2B1A12" />
            <circle cx="190" cy="128" r="10" fill="#2B1A12" />
            <path d="M 182 138 L 198 138 L 195 165 L 185 165 Z" fill="#2B1A12" />
            <circle cx="230" cy="127" r="9" fill="#2B1A12" />
            <path d="M 223 136 L 237 136 L 234 162 L 226 162 Z" fill="#2B1A12" />
            <circle cx="270" cy="132" r="9" fill="#2B1A12" />
            <path d="M 263 141 L 277 141 L 274 165 L 266 165 Z" fill="#2B1A12" />
            {/* Timber log held collectively */}
            <rect x="130" y="138" width="130" height="6" fill="#713126" transform="rotate(-3 195 141)" />
            {/* Photo corners */}
            <polygon points="35,35 60,35 35,60" fill="#7A5100" />
            <polygon points="365,35 340,35 365,60" fill="#7A5100" />
            <polygon points="35,205 60,205 35,180" fill="#7A5100" />
            <polygon points="365,205 340,205 365,180" fill="#7A5100" />
            {/* Catalog stamp badge */}
            <g transform="translate(260, 45)">
              <rect width="90" height="24" fill="#FFF9EE" stroke="#7A5100" strokeWidth="1" rx="3" />
              <text x="45" y="16" fill="#7A5100" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">FOT-1954</text>
            </g>
          </svg>
        );

      case 'foto-2':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Gilded frame */}
            <rect x="30" y="15" width="340" height="210" fill="#5A351F" stroke="#C89B3C" strokeWidth="4" rx="4" />
            <rect x="45" y="30" width="310" height="180" fill="#EBD5B3" stroke="#7A5100" strokeWidth="1" />
            {/* 3 Founders portraits */}
            <g transform="translate(60, 50)">
              <rect x="0" y="0" width="80" height="110" fill="#D4BD96" stroke="#4A2F20" strokeWidth="1" />
              <circle cx="40" cy="35" r="18" fill="#4A2F20" />
              <path d="M 22 55 Q 40 50 58 55 L 68 100 L 12 100 Z" fill="#2B1A12" />
            </g>
            <g transform="translate(160, 45)">
              <rect x="0" y="0" width="80" height="115" fill="#D4BD96" stroke="#4A2F20" strokeWidth="1" />
              <circle cx="40" cy="35" r="18" fill="#4A2F20" />
              <path d="M 20 55 Q 40 50 60 55 L 70 105 L 10 105 Z" fill="#2B1A12" />
              <circle cx="40" cy="65" r="4" fill="#C89B3C" />
            </g>
            <g transform="translate(260, 50)">
              <rect x="0" y="0" width="80" height="110" fill="#D4BD96" stroke="#4A2F20" strokeWidth="1" />
              <circle cx="40" cy="35" r="18" fill="#4A2F20" />
              <path d="M 22 55 Q 40 50 58 55 L 68 100 L 12 100 Z" fill="#2B1A12" />
            </g>
            {/* Sun glare fading and humidity fungus spots if not restored */}
            {!isRestored && (
              <>
                {/* Sun UV rays */}
                <path d="M 280 20 L 360 90 L 320 180 Z" fill="#FFFFFF" fillOpacity="0.35" />
                {/* Fungus mold spots */}
                <circle cx="310" cy="180" r="12" fill="#713126" fillOpacity="0.7" />
                <circle cx="325" cy="190" r="8" fill="#713126" fillOpacity="0.8" />
                <circle cx="295" cy="195" r="10" fill="#713126" fillOpacity="0.6" />
                <text x="320" y="218" fill="#713126" fontSize="10" fontWeight="bold" textAnchor="middle">Manchas de Umidade</text>
              </>
            )}
            {isRestored && (
              <g transform="translate(140, 175)">
                <rect width="120" height="26" fill="#3F5128" rx="4" />
                <text x="60" y="18" fill="#FFFFFF" fontSize="11" fontWeight="bold" textAnchor="middle">Original Preservado</text>
              </g>
            )}
          </svg>
        );

      case 'foto-3':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Smartphone body */}
            <rect x="140" y="20" width="120" height="200" fill="#2B1A12" stroke="#7A5100" strokeWidth="2" rx="14" />
            <rect x="148" y="35" width="104" height="160" fill="#FFF9EE" rx="4" />
            {/* Speaker and camera */}
            <circle cx="200" cy="28" r="3" fill="#C89B3C" />
            {/* Photo grid in phone */}
            <g transform="translate(154, 45)">
              <rect x="0" y="0" width="44" height="40" fill="#C4AB85" stroke="#7A5100" />
              <rect x="48" y="0" width="44" height="40" fill="#D9C29E" stroke="#7A5100" />
              <rect x="0" y="45" width="44" height="40" fill="#D9C29E" stroke="#7A5100" />
              <rect x="48" y="45" width="44" height="40" fill="#C4AB85" stroke="#7A5100" />
              <rect x="0" y="90" width="44" height="40" fill="#C4AB85" stroke="#7A5100" />
              <rect x="48" y="90" width="44" height="40" fill="#D9C29E" stroke="#7A5100" />
            </g>
            {/* Battery low / warning */}
            <g transform="translate(160, 168)">
              <rect x="0" y="0" width="30" height="14" fill="none" stroke="#713126" strokeWidth="2" rx="2" />
              <rect x="2" y="2" width="6" height="10" fill="#713126" />
              <rect x="30" y="4" width="3" height="6" fill="#713126" />
              <text x="45" y="11" fill="#713126" fontSize="10" fontWeight="bold">Memória 99%</text>
            </g>
            {/* Warning callout */}
            <g transform="translate(270, 70)">
              <rect width="115" height="70" fill="#FFF9EE" stroke="#713126" strokeWidth="2" rx="6" />
              <text x="57" y="22" fill="#713126" fontSize="11" fontWeight="bold" textAnchor="middle">Dispositivo Único</text>
              <text x="57" y="40" fill="#4A2F20" fontSize="9" textAnchor="middle">Risco de perda total</text>
              <text x="57" y="55" fill="#7A5100" fontSize="9" fontWeight="bold" textAnchor="middle">Sem cópia externa!</text>
            </g>
          </svg>
        );

      case 'foto-4':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Archival slide mount */}
            <rect x="60" y="20" width="280" height="200" fill="#FFF9EE" stroke="#C89B3C" strokeWidth="2" rx="6" />
            <rect x="100" y="35" width="200" height="140" fill="#2B1A12" stroke="#7A5100" strokeWidth="2" />
            {/* Slide film interior: sacred traditional celebration */}
            <g transform="translate(105, 40)">
              <rect width="190" height="130" fill="#4A2F20" />
              {/* White clay vessels and herbs */}
              <circle cx="45" cy="95" r="18" fill="#FFF9EE" />
              <path d="M 40 70 Q 45 60 50 70 T 45 80" fill="#3F5128" />
              {/* Rezas e mãos postas */}
              <circle cx="120" cy="65" r="14" fill="#E6D0AA" />
              <path d="M 100 85 Q 120 78 140 85 L 148 125 L 92 125 Z" fill="#FFF9EE" />
              <path d="M 115 90 L 125 90 L 120 105 Z" fill="#C89B3C" />
              {/* Candle light glow */}
              <circle cx="165" cy="85" r="8" fill="#FFD54A" fillOpacity="0.8" />
              <rect x="163" y="93" width="4" height="20" fill="#FFF9EE" />
            </g>
            {/* Ethical badge banner */}
            <g transform="translate(70, 185)">
              <rect width="260" height="26" fill="#FFF9EE" stroke="#7A5100" strokeWidth="1.5" rx="4" />
              <text x="130" y="17" fill="#7A5100" fontSize="11" fontWeight="bold" textAnchor="middle">
                Salvaguarda e Consentimento Comunitário
              </text>
            </g>
          </svg>
        );

      case 'doc-1':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Parchment letter paper */}
            <g transform="translate(70, 20)">
              <rect width="260" height="200" fill="#FFF9EE" stroke="#C89B3C" strokeWidth="1.5" rx="4" />
              {/* Old ink lines */}
              <line x1="30" y1="40" x2="230" y2="40" stroke="#4A2F20" strokeWidth="2" strokeDasharray="6 3" />
              <line x1="30" y1="60" x2="230" y2="60" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="8 4" />
              <line x1="30" y1="80" x2="230" y2="80" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="5 3" />
              <line x1="30" y1="100" x2="230" y2="100" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="7 4" />
              <line x1="30" y1="120" x2="230" y2="120" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="6 3" />
              <line x1="30" y1="140" x2="230" y2="140" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="8 3" />
              {/* Signature */}
              <path d="M 140 170 Q 170 160 190 175 T 225 168" fill="none" stroke="#2B1A12" strokeWidth="2" />
              {/* Tear line across middle */}
              <path d="M 0 105 L 45 100 L 90 110 L 150 102 L 210 108 L 260 103" fill="none" stroke="#713126" strokeWidth="1.5" strokeDasharray="4 2" />
              {/* Ugly sticky tape if not restored */}
              {!isRestored && (
                <g transform="translate(60, 92)">
                  <rect width="140" height="25" fill="#FFD54A" fillOpacity="0.45" stroke="#713126" strokeWidth="1" strokeDasharray="3 3" rx="2" />
                  <text x="70" y="16" fill="#713126" fontSize="10" fontWeight="bold" textAnchor="middle">Fita adesiva ácida (Durex)</text>
                </g>
              )}
              {/* Wax seal */}
              <circle cx="230" cy="170" r="14" fill="#713126" stroke="#5A351F" strokeWidth="2" />
              <text x="230" y="174" fill="#FFF9EE" fontSize="9" fontWeight="bold" textAnchor="middle">1932</text>
            </g>
          </svg>
        );

      case 'doc-2':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Newspaper stack */}
            <g transform="translate(60, 20)">
              {/* Underneath papers */}
              <rect x="15" y="15" width="260" height="190" fill="#D9C29E" stroke="#7A5100" strokeWidth="1" rx="2" />
              <rect x="8" y="8" width="260" height="190" fill="#EBD5B3" stroke="#7A5100" strokeWidth="1" rx="2" />
              {/* Top front newspaper */}
              <rect x="0" y="0" width="260" height="190" fill="#FFF9EE" stroke="#5A351F" strokeWidth="2" rx="2" />
              {/* Masthead */}
              <rect x="10" y="10" width="240" height="35" fill="#5A351F" />
              <text x="130" y="32" fill="#FFF9EE" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="serif">A VOZ DO BAIRRO</text>
              {/* Sub-header */}
              <text x="130" y="55" fill="#4A2F20" fontSize="9" fontWeight="bold" textAnchor="middle">Edição Nº 14 — Novembro de 1978 — Luta Popular</text>
              <line x1="10" y1="60" x2="250" y2="60" stroke="#7A5100" strokeWidth="1" />
              {/* 2 columns layout */}
              <g transform="translate(15, 68)">
                <rect x="0" y="0" width="105" height="50" fill="#E6D0AA" stroke="#4A2F20" strokeWidth="0.5" />
                <line x1="5" y1="60" x2="105" y2="60" stroke="#2B1A12" strokeWidth="2" />
                <line x1="5" y1="70" x2="105" y2="70" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="6 3" />
                <line x1="5" y1="80" x2="105" y2="80" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="6 3" />
                <line x1="5" y1="90" x2="105" y2="90" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="6 3" />
                <line x1="5" y1="100" x2="80" y2="100" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="6 3" />
              </g>
              <g transform="translate(135, 68)">
                <line x1="5" y1="10" x2="105" y2="10" stroke="#2B1A12" strokeWidth="2" />
                <line x1="5" y1="22" x2="105" y2="22" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="6 3" />
                <line x1="5" y1="34" x2="105" y2="34" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="6 3" />
                <line x1="5" y1="46" x2="105" y2="46" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="6 3" />
                <line x1="5" y1="58" x2="105" y2="58" stroke="#4A2F20" strokeWidth="1.5" strokeDasharray="6 3" />
                <rect x="5" y="68" width="100" height="42" fill="#D9C29E" stroke="#4A2F20" strokeWidth="0.5" />
              </g>
              {/* Moth and dust icon callout */}
              {!isRestored && (
                <g transform="translate(180, 140)">
                  <circle cx="20" cy="20" r="18" fill="#713126" />
                  <text x="20" y="24" fill="#FFFFFF" fontSize="11" fontWeight="bold" textAnchor="middle">Mofo</text>
                </g>
              )}
            </g>
          </svg>
        );

      case 'doc-3':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Open school notebook */}
            <g transform="translate(40, 20)">
              {/* Notebook spine */}
              <rect x="150" y="0" width="20" height="200" fill="#5A351F" />
              {/* Left page */}
              <rect x="10" y="5" width="145" height="190" fill="#FFF9EE" stroke="#C89B3C" strokeWidth="1.5" rx="2" />
              <line x1="20" y1="30" x2="145" y2="30" stroke="#C89B3C" strokeWidth="0.5" />
              <line x1="20" y1="50" x2="145" y2="50" stroke="#C89B3C" strokeWidth="0.5" />
              <line x1="20" y1="70" x2="145" y2="70" stroke="#C89B3C" strokeWidth="0.5" />
              <line x1="20" y1="90" x2="145" y2="90" stroke="#C89B3C" strokeWidth="0.5" />
              <line x1="20" y1="110" x2="145" y2="110" stroke="#C89B3C" strokeWidth="0.5" />
              <line x1="20" y1="130" x2="145" y2="130" stroke="#C89B3C" strokeWidth="0.5" />
              <line x1="20" y1="150" x2="145" y2="150" stroke="#C89B3C" strokeWidth="0.5" />
              <text x="25" y="45" fill="#4A2F20" fontSize="10" fontStyle="italic">15 de Março de 1945</text>
              <text x="25" y="65" fill="#2B1A12" fontSize="9" fontStyle="italic">Inauguração da sala</text>
              <text x="25" y="85" fill="#2B1A12" fontSize="9" fontStyle="italic">de aula rural...</text>
              {/* Right page with accessible transcription callout */}
              <rect x="165" y="5" width="145" height="190" fill="#FFF9EE" stroke="#C89B3C" strokeWidth="1.5" rx="2" />
              <g transform="translate(175, 20)">
                <rect width="125" height="24" fill="#3F5128" rx="3" />
                <text x="62" y="16" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">Transcrição Acessível</text>
                <text x="5" y="45" fill="#2B1A12" fontSize="9" fontWeight="bold">Texto Paleográfico:</text>
                <text x="5" y="62" fill="#4A2F20" fontSize="8.5">"Doze crianças vieram</text>
                <text x="5" y="77" fill="#4A2F20" fontSize="8.5">a pé, com olhos cheios</text>
                <text x="5" y="92" fill="#4A2F20" fontSize="8.5">de esperança."</text>
                <rect x="5" y="115" width="115" height="22" fill="#FFF9EE" stroke="#7A5100" strokeWidth="1" rx="3" />
                <text x="62" y="130" fill="#7A5100" fontSize="9" fontWeight="bold" textAnchor="middle">Compatível c/ Leitor</text>
              </g>
            </g>
          </svg>
        );

      case 'doc-4':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Typed pages */}
            <g transform="translate(70, 20)">
              <rect x="10" y="10" width="240" height="190" fill="#D9C29E" rx="3" />
              <rect x="0" y="0" width="240" height="190" fill="#FFF9EE" stroke="#5A351F" strokeWidth="1.5" rx="3" />
              {/* Typewritten header */}
              <text x="120" y="30" fill="#2B1A12" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">ATA DE FUNDAÇÃO - 1961</text>
              <text x="120" y="45" fill="#4A2F20" fontSize="9" textAnchor="middle" fontFamily="monospace">Cooperativa das Costureiras Unidas</text>
              <line x1="20" y1="52" x2="220" y2="52" stroke="#7A5100" strokeWidth="1" />
              {/* Typed lines */}
              <g transform="translate(20, 65)">
                <line x1="0" y1="0" x2="200" y2="0" stroke="#2B1A12" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="0" y1="12" x2="200" y2="12" stroke="#2B1A12" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="0" y1="24" x2="200" y2="24" stroke="#2B1A12" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="0" y1="36" x2="180" y2="36" stroke="#2B1A12" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="0" y1="48" x2="200" y2="48" stroke="#2B1A12" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="0" y1="60" x2="150" y2="60" stroke="#2B1A12" strokeWidth="1.5" strokeDasharray="3 2" />
              </g>
              {/* Rusty metal staple if not restored */}
              {!isRestored && (
                <g transform="translate(10, 10)">
                  <rect x="0" y="0" width="22" height="6" fill="#713126" stroke="#4A2F20" strokeWidth="1" rx="1" />
                  <circle cx="11" cy="8" r="8" fill="#713126" fillOpacity="0.4" />
                  <text x="32" y="8" fill="#713126" fontSize="9" fontWeight="bold">Grampo de ferro enferrujado</text>
                </g>
              )}
              {isRestored && (
                <g transform="translate(10, 10)">
                  <rect x="0" y="0" width="30" height="15" fill="#3F5128" rx="2" />
                  <text x="15" y="11" fill="#FFFFFF" fontSize="8" fontWeight="bold" textAnchor="middle">Papel Neutro</text>
                </g>
              )}
              {/* Official rubber stamp */}
              <circle cx="190" cy="150" r="22" fill="none" stroke="#7A5100" strokeWidth="1.5" strokeDasharray="4 2" />
              <text x="190" y="153" fill="#7A5100" fontSize="8" fontWeight="bold" textAnchor="middle">REGISTRADO</text>
            </g>
          </svg>
        );

      case 'voz-1':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Vintage portable audio recorder */}
            <rect x="50" y="30" width="180" height="180" fill="#4A2F20" stroke="#C89B3C" strokeWidth="3" rx="12" />
            <rect x="65" y="45" width="150" height="70" fill="#2B1A12" rx="4" />
            {/* Audio tape cassette in recorder */}
            <circle cx="105" cy="80" r="18" fill="#FFF9EE" stroke="#7A5100" strokeWidth="2" />
            <circle cx="175" cy="80" r="18" fill="#FFF9EE" stroke="#7A5100" strokeWidth="2" />
            <line x1="105" y1="80" x2="175" y2="80" stroke="#7A5100" strokeWidth="4" />
            {/* Volume indicator / VU meter */}
            <rect x="65" y="125" width="150" height="14" fill="#2B1A12" rx="2" />
            <rect x="68" y="127" width="90" height="10" fill="#C89B3C" rx="1" />
            {/* Buttons */}
            <rect x="70" y="150" width="28" height="20" fill="#5A351F" stroke="#C89B3C" strokeWidth="1" rx="2" />
            <rect x="105" y="150" width="28" height="20" fill="#713126" stroke="#C89B3C" strokeWidth="1" rx="2" />
            <rect x="140" y="150" width="28" height="20" fill="#5A351F" stroke="#C89B3C" strokeWidth="1" rx="2" />
            <rect x="175" y="150" width="28" height="20" fill="#3F5128" stroke="#C89B3C" strokeWidth="1" rx="2" />
            {/* Vintage microphone & consent badge */}
            <g transform="translate(255, 35)">
              <rect x="35" y="0" width="20" height="40" fill="#7A5100" rx="10" />
              <rect x="42" y="40" width="6" height="45" fill="#4A2F20" />
              <path d="M 25 85 L 65 85 L 75 95 L 15 95 Z" fill="#2B1A12" />
              {/* Sound waves */}
              <path d="M 15 15 Q 5 20 15 25" fill="none" stroke="#7A5100" strokeWidth="2" />
              <path d="M 75 15 Q 85 20 75 25" fill="none" stroke="#7A5100" strokeWidth="2" />
              {/* Consent requirement card */}
              <rect x="-10" y="105" width="115" height="60" fill="#FFF9EE" stroke="#7A5100" strokeWidth="2" rx="4" />
              <text x="47" y="125" fill="#7A5100" fontSize="10" fontWeight="bold" textAnchor="middle">Termo TCLE</text>
              <text x="47" y="142" fill="#4A2F20" fontSize="8.5" textAnchor="middle">Consentimento</text>
              <text x="47" y="155" fill="#4A2F20" fontSize="8.5" textAnchor="middle">Livre e Esclarecido</text>
            </g>
          </svg>
        );

      case 'voz-2':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Audio cassette K7 */}
            <g transform="translate(50, 25)">
              <rect width="300" height="190" fill="#3B261A" stroke="#C89B3C" strokeWidth="3" rx="14" />
              {/* Cassette label sticker */}
              <rect x="25" y="20" width="250" height="110" fill="#FFF9EE" stroke="#7A5100" strokeWidth="1.5" rx="6" />
              {/* Empty label alert */}
              <text x="150" y="45" fill="#713126" fontSize="12" fontWeight="bold" textAnchor="middle">FITA SEM RÓTULO EXTERNO</text>
              <line x1="40" y1="55" x2="260" y2="55" stroke="#C89B3C" strokeWidth="1" />
              {/* Center transparent window */}
              <rect x="50" y="62" width="200" height="55" fill="#2B1A12" rx="4" />
              <circle cx="100" cy="89" r="20" fill="#FFF9EE" stroke="#7A5100" strokeWidth="2" />
              <circle cx="200" cy="89" r="20" fill="#FFF9EE" stroke="#7A5100" strokeWidth="2" />
              {/* Gear teeth */}
              <circle cx="100" cy="89" r="8" fill="#5A351F" />
              <circle cx="200" cy="89" r="8" fill="#5A351F" />
              <rect x="120" y="85" width="60" height="8" fill="#713126" />
              {/* Bottom tape opening */}
              <polygon points="60,190 85,150 215,150 240,190" fill="#2B1A12" />
              <circle cx="100" cy="170" r="5" fill="#C89B3C" />
              <circle cx="200" cy="170" r="5" fill="#C89B3C" />
            </g>
          </svg>
        );

      case 'voz-3':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Retro 90s CRT television */}
            <rect x="60" y="20" width="280" height="200" fill="#4A2F20" stroke="#7A5100" strokeWidth="3" rx="14" />
            <rect x="75" y="32" width="210" height="155" fill="#2B1A12" stroke="#5A351F" strokeWidth="2" rx="8" />
            {/* Video scene: community meeting */}
            <g transform="translate(85, 40)">
              <rect width="190" height="120" fill="#5A351F" />
              {/* Speaker with megaphone */}
              <circle cx="60" cy="50" r="14" fill="#E6D0AA" />
              <path d="M 45 68 Q 60 62 75 68 L 85 110 L 35 110 Z" fill="#2B1A12" />
              <polygon points="75,50 110,35 110,65" fill="#C89B3C" stroke="#7A5100" />
              {/* Crowd */}
              <circle cx="130" cy="65" r="10" fill="#E6D0AA" />
              <circle cx="155" cy="62" r="10" fill="#E6D0AA" />
              <circle cx="175" cy="68" r="9" fill="#E6D0AA" />
              {/* Subtitles Bar (CC) */}
              <rect x="5" y="98" width="180" height="26" fill="#000000" fillOpacity="0.85" rx="3" />
              <text x="95" y="115" fill="#FFD54A" fontSize="9" fontWeight="bold" textAnchor="middle">
                [Legenda]: A saúde começa nas nossas mãos!
              </text>
            </g>
            {/* TV dials on right side */}
            <circle cx="308" cy="60" r="12" fill="#2B1A12" stroke="#C89B3C" strokeWidth="2" />
            <circle cx="308" cy="100" r="12" fill="#2B1A12" stroke="#C89B3C" strokeWidth="2" />
            <rect x="298" y="130" width="20" height="45" fill="#2B1A12" rx="2" />
          </svg>
        );

      case 'voz-4':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* 1972 Reel-to-reel tape recorder */}
            <rect x="50" y="20" width="300" height="200" fill="#5A351F" stroke="#C89B3C" strokeWidth="3" rx="10" />
            <rect x="65" y="35" width="270" height="135" fill="#FFF9EE" rx="6" />
            {/* Left reel */}
            <circle cx="130" cy="95" r="45" fill="#D9C29E" stroke="#7A5100" strokeWidth="2" />
            <circle cx="130" cy="95" r="18" fill="#5A351F" />
            <circle cx="130" cy="95" r="5" fill="#FFF9EE" />
            {/* Right reel */}
            <circle cx="270" cy="95" r="45" fill="#D9C29E" stroke="#7A5100" strokeWidth="2" />
            <circle cx="270" cy="95" r="18" fill="#5A351F" />
            <circle cx="270" cy="95" r="5" fill="#FFF9EE" />
            {/* Tape threading path */}
            <line x1="130" y1="140" x2="270" y2="140" stroke="#713126" strokeWidth="4" />
            {/* Play head */}
            <rect x="185" y="130" width="30" height="20" fill="#2B1A12" rx="2" />
            {/* Bottom controls */}
            <g transform="translate(70, 180)">
              <rect width="60" height="24" fill="#3F5128" rx="3" />
              <text x="30" y="16" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">WAV/FLAC</text>
              <text x="140" y="16" fill="#FFF9EE" fontSize="11" fontWeight="bold">Migração Digital 1972</text>
            </g>
          </svg>
        );

      case 'obj-1':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Charcoal Flatiron (Ferro de passar a brasa) */}
            <g transform="translate(100, 35)">
              {/* Iron base and body */}
              <path d="M 0 110 L 160 110 Q 210 110 200 85 L 180 50 L 0 50 Z" fill="#2B1A12" stroke="#7A5100" strokeWidth="2" />
              {/* Side air vents */}
              <circle cx="40" cy="80" r="6" fill="#713126" />
              <circle cx="70" cy="80" r="6" fill="#713126" />
              <circle cx="100" cy="80" r="6" fill="#713126" />
              <circle cx="130" cy="80" r="6" fill="#713126" />
              {/* Latch rooster / lock */}
              <polygon points="175,45 190,30 185,50" fill="#C89B3C" stroke="#7A5100" />
              {/* Wooden handle frame */}
              <path d="M 30 50 L 30 15 L 150 15 L 150 50" fill="none" stroke="#7A5100" strokeWidth="8" />
              {/* Wooden grip */}
              <rect x="45" y="8" width="90" height="15" fill="#5A351F" stroke="#C89B3C" strokeWidth="1" rx="4" />
              {/* Trivet stand underneath */}
              <rect x="-15" y="115" width="225" height="12" fill="#5A351F" rx="3" />
              <rect x="10" y="127" width="15" height="15" fill="#2B1A12" />
              <rect x="170" y="127" width="15" height="15" fill="#2B1A12" />
            </g>
            {/* Oral memory tag */}
            <g transform="translate(60, 185)">
              <rect width="280" height="26" fill="#FFF9EE" stroke="#7A5100" strokeWidth="1.5" rx="4" />
              <text x="140" y="17" fill="#7A5100" fontSize="11" fontWeight="bold" textAnchor="middle">
                Dona Odete — Memória do Trabalho das Lavadeiras
              </text>
            </g>
          </svg>
        );

      case 'obj-2':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Metallic USB Pendrive */}
            <g transform="translate(80, 50)">
              {/* USB connector */}
              <rect x="0" y="30" width="50" height="40" fill="#D9C29E" stroke="#7A5100" strokeWidth="2" rx="2" />
              <rect x="12" y="38" width="10" height="8" fill="#2B1A12" />
              <rect x="12" y="54" width="10" height="8" fill="#2B1A12" />
              {/* Pendrive body */}
              <rect x="45" y="20" width="140" height="60" fill="#5A351F" stroke="#C89B3C" strokeWidth="2" rx="8" />
              <circle cx="165" cy="50" r="10" fill="#FFF9EE" stroke="#7A5100" strokeWidth="2" />
              <text x="105" y="55" fill="#FFF9EE" fontSize="11" fontWeight="bold" textAnchor="middle">4GB FLASH</text>
            </g>
            {/* Warning Callout Box */}
            <g transform="translate(70, 140)">
              <rect width="260" height="65" fill="#FFF9EE" stroke="#713126" strokeWidth="2" rx="6" />
              <text x="130" y="24" fill="#713126" fontSize="11" fontWeight="bold" textAnchor="middle">
                ALERTA: Unidade Corrompida
              </text>
              <text x="130" y="42" fill="#4A2F20" fontSize="9.5" textAnchor="middle">
                NÃO FORMATAR! Exige estratégia de backup 3-2-1
              </text>
              <text x="130" y="56" fill="#3F5128" fontSize="9" fontWeight="bold" textAnchor="middle">
                3 Cópias • 2 Mídias • 1 Nuvem Externa
              </text>
            </g>
          </svg>
        );

      case 'obj-3':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Obsolete file format illustration */}
            <g transform="translate(60, 25)">
              <rect width="280" height="190" fill="#2B1A12" stroke="#7A5100" strokeWidth="3" rx="8" />
              {/* Window title bar */}
              <rect x="0" y="0" width="280" height="28" fill="#5A351F" rx="6" />
              <text x="140" y="19" fill="#FFF9EE" fontSize="11" fontWeight="bold" textAnchor="middle">relatorio_moradia_1998.wpd</text>
              {/* Binary glitch view */}
              <g transform="translate(15, 45)">
                <text x="0" y="15" fill="#FFD54A" fontSize="10" fontFamily="monospace">ERROR: Unrecognized format (.WPD)</text>
                <text x="0" y="32" fill="#E6D0AA" fontSize="9" fontFamily="monospace">01001101 01100101 01101101 01101111</text>
                <text x="0" y="48" fill="#E6D0AA" fontSize="9" fontFamily="monospace">ÿØÿà&#x0010;JFIF&#x0000;&#x0001;&#x0001; [UNREADABLE RAW]</text>
                <text x="0" y="64" fill="#E6D0AA" fontSize="9" fontFamily="monospace">Ã§Ã£o de Moradores - CÃ³digo 1998</text>
              </g>
              {/* Solution banner */}
              <g transform="translate(20, 130)">
                <rect width="240" height="38" fill="#FFF9EE" stroke="#3F5128" strokeWidth="2" rx="4" />
                <text x="120" y="18" fill="#3F5128" fontSize="10" fontWeight="bold" textAnchor="middle">
                  Migração para Padrões Abertos
                </text>
                <text x="120" y="32" fill="#7A5100" fontSize="9" textAnchor="middle">
                  Conversão para PDF/A e Texto ODT/TXT
                </text>
              </g>
            </g>
          </svg>
        );

      case 'obj-4':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="400" height="240" fill="#E6D0AA" rx="6" />
            {/* Folkloric Velvet Banner (Estandarte) */}
            <g transform="translate(100, 20)">
              {/* Wooden pole */}
              <rect x="-10" y="0" width="220" height="12" fill="#5A351F" stroke="#C89B3C" strokeWidth="1" rx="3" />
              <circle cx="-10" cy="6" r="8" fill="#C89B3C" />
              <circle cx="210" cy="6" r="8" fill="#C89B3C" />
              {/* Banner cloth */}
              <polygon points="0,12 200,12 200,150 100,185 0,150" fill="#713126" stroke="#C89B3C" strokeWidth="3" />
              {/* Gold fringes */}
              <line x1="0" y1="150" x2="100" y2="185" stroke="#FFD54A" strokeWidth="3" strokeDasharray="3 3" />
              <line x1="100" y1="185" x2="200" y2="150" stroke="#FFD54A" strokeWidth="3" strokeDasharray="3 3" />
              {/* Embroidered star of Reis */}
              <g transform="translate(100, 75)">
                <polygon points="0,-35 8,-10 35,-10 14,8 22,32 0,16 -22,32 -14,8 -35,-10 -8,-10" fill="#FFD54A" stroke="#C89B3C" strokeWidth="1" />
                <circle cx="0" cy="0" r="10" fill="#FFF9EE" />
              </g>
              <text x="100" y="125" fill="#FFF9EE" fontSize="10" fontWeight="bold" textAnchor="middle">ESTRELA DO ORIENTE</text>
              <text x="100" y="140" fill="#FFD54A" fontSize="9" fontWeight="bold" textAnchor="middle">Folia de Reis — 1965</text>
            </g>
            {/* Community territory badge */}
            <g transform="translate(60, 195)">
              <rect width="280" height="24" fill="#FFF9EE" stroke="#7A5100" strokeWidth="1" rx="4" />
              <text x="140" y="16" fill="#7A5100" fontSize="10" fontWeight="bold" textAnchor="middle">
                Salvaguarda Comunitária e Museologia Social
              </text>
            </g>
          </svg>
        );

      case 'archive-hero':
      default:
        return (
          <svg viewBox="0 0 500 260" className="w-full h-full" role="img" aria-label={altText}>
            <title>{altText}</title>
            <rect width="500" height="260" fill="#E6D0AA" rx="8" />
            {/* Classical Memory Center Archive Architecture */}
            {/* Wooden catalog cabinets */}
            <rect x="25" y="30" width="450" height="200" fill="#5A351F" stroke="#C89B3C" strokeWidth="3" rx="6" />
            {/* Top decorative pediment */}
            <path d="M 20 30 Q 250 5 480 30 Z" fill="#7A5100" stroke="#C89B3C" strokeWidth="2" />
            <text x="250" y="24" fill="#FFF9EE" fontSize="11" fontWeight="bold" textAnchor="middle" letterSpacing="2">
              CENTRO DE MEMÓRIA COMUNITÁRIA
            </text>
            {/* 3 rows of catalog drawers */}
            <g transform="translate(45, 45)">
              {/* Row 1 */}
              {[0, 1, 2, 3].map(i => (
                <g key={`r1-${i}`} transform={`translate(${i * 105}, 0)`}>
                  <rect width="95" height="48" fill="#FFF9EE" stroke="#7A5100" strokeWidth="1.5" rx="3" />
                  <rect x="20" y="10" width="55" height="16" fill="#E6D0AA" stroke="#7A5100" strokeWidth="1" rx="2" />
                  <circle cx="47.5" cy="35" r="4" fill="#C89B3C" />
                </g>
              ))}
              {/* Row 2 */}
              {[0, 1, 2, 3].map(i => (
                <g key={`r2-${i}`} transform={`translate(${i * 105}, 55)`}>
                  <rect width="95" height="48" fill="#FFF9EE" stroke="#7A5100" strokeWidth="1.5" rx="3" />
                  <rect x="20" y="10" width="55" height="16" fill="#E6D0AA" stroke="#7A5100" strokeWidth="1" rx="2" />
                  <circle cx="47.5" cy="35" r="4" fill="#C89B3C" />
                </g>
              ))}
              {/* Row 3 */}
              {[0, 1, 2, 3].map(i => (
                <g key={`r3-${i}`} transform={`translate(${i * 105}, 110)`}>
                  <rect width="95" height="48" fill="#FFF9EE" stroke="#7A5100" strokeWidth="1.5" rx="3" />
                  <rect x="20" y="10" width="55" height="16" fill="#E6D0AA" stroke="#7A5100" strokeWidth="1" rx="2" />
                  <circle cx="47.5" cy="35" r="4" fill="#C89B3C" />
                </g>
              ))}
            </g>
            {/* Labels on drawers representing sources */}
            <text x="92" y="67" fill="#2B1A12" fontSize="8.5" fontWeight="bold" textAnchor="middle">FOTOGRAFIAS</text>
            <text x="197" y="67" fill="#2B1A12" fontSize="8.5" fontWeight="bold" textAnchor="middle">CARTAS & ATAS</text>
            <text x="302" y="67" fill="#2B1A12" fontSize="8.5" fontWeight="bold" textAnchor="middle">HISTÓRIA ORAL</text>
            <text x="407" y="67" fill="#2B1A12" fontSize="8.5" fontWeight="bold" textAnchor="middle">OBJETOS & DADOS</text>
            {/* Golden center seal */}
            <g transform="translate(250, 195)">
              <circle r="22" fill="#C89B3C" stroke="#FFF9EE" strokeWidth="2" />
              <circle r="17" fill="#7A5100" />
              <text y="4" fill="#FFD54A" fontSize="9" fontWeight="bold" textAnchor="middle">GUARDIÃO</text>
            </g>
          </svg>
        );
    }
  };

  return (
    <div className={`overflow-hidden rounded-lg border-2 border-[#C89B3C] bg-[#FFF9EE] flex items-center justify-center ${className}`}>
      {renderSvg()}
    </div>
  );
};
