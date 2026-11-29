import React from "react";

export const DjConsoleSvg: React.FC<{ width?: number; height?: number; spin?: number }> = ({ width = 520, height = 200, spin = 0 }) => {
  const deckAngle = spin * 120; // degrees-ish feel
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200" width={width} height={height}>
      <g id="dj-console">
        <g id="dj-console-body">
          <rect x="34" y="18" width="332" height="128" rx="14" fill="#24272D" stroke="#241A16" strokeWidth="4.5" />
          <rect x="44" y="28" width="312" height="22" rx="6" fill="#32363E" stroke="#241A16" strokeWidth="3" />
          <rect x="34" y="24" width="12" height="116" rx="5" fill="#191B20" stroke="#241A16" strokeWidth="3.5" />
          <rect x="354" y="24" width="12" height="116" rx="5" fill="#191B20" stroke="#241A16" strokeWidth="3.5" />
        </g>
        <g id="dj-deck-left" transform={`rotate(${deckAngle % 360} 104 96)`}>
          <circle cx="104" cy="96" r="40" fill="#1B1D22" stroke="#241A16" strokeWidth="4" />
          <circle cx="104" cy="96" r="32" fill="#2E323B" stroke="#241A16" strokeWidth="2.5" />
          <circle cx="104" cy="96" r="22" fill="#181A1E" stroke="#454B57" strokeWidth="2" />
          <circle cx="104" cy="96" r="8" fill="#4DA6FF" stroke="#241A16" strokeWidth="2.5" />
          <line x1="104" y1="64" x2="104" y2="74" stroke="#4DA6FF" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g id="dj-mixer">
          <rect x="154" y="56" width="92" height="80" rx="6" fill="#1E2025" stroke="#241A16" strokeWidth="3.5" />
          <g fill="#D0D4DC" stroke="#241A16" strokeWidth="2.2">
            <circle cx="170" cy="72" r="5" />
            <circle cx="186" cy="72" r="5" />
            <circle cx="214" cy="72" r="5" />
            <circle cx="230" cy="72" r="5" />
            <circle cx="170" cy="88" r="5" />
            <circle cx="186" cy="88" r="5" />
            <circle cx="214" cy="88" r="5" />
            <circle cx="230" cy="88" r="5" />
          </g>
          <g stroke="#5A6170" strokeWidth="2.5" strokeLinecap="round">
            <line x1="170" y1="102" x2="170" y2="124" />
            <line x1="186" y1="102" x2="186" y2="124" />
            <line x1="214" y1="102" x2="214" y2="124" />
            <line x1="230" y1="102" x2="230" y2="124" />
          </g>
          <g fill="#E6E9EF" stroke="#241A16" strokeWidth="2">
            <rect x="166" y="108" width="8" height="5" rx="1.5" />
            <rect x="182" y="114" width="8" height="5" rx="1.5" />
            <rect x="210" y="106" width="8" height="5" rx="1.5" />
            <rect x="226" y="116" width="8" height="5" rx="1.5" />
          </g>
          <line x1="182" y1="130" x2="218" y2="130" stroke="#5A6170" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="196" y="127" width="8" height="6" rx="1.5" fill="#4DA6FF" stroke="#241A16" strokeWidth="2" />
        </g>
        <g id="dj-deck-right" transform={`rotate(${deckAngle % 360} 296 96)`}>
          <circle cx="296" cy="96" r="40" fill="#1B1D22" stroke="#241A16" strokeWidth="4" />
          <circle cx="296" cy="96" r="32" fill="#2E323B" stroke="#241A16" strokeWidth="2.5" />
          <circle cx="296" cy="96" r="22" fill="#181A1E" stroke="#454B57" strokeWidth="2" />
          <circle cx="296" cy="96" r="8" fill="#FF5A5F" stroke="#241A16" strokeWidth="2.5" />
          <line x1="296" y1="64" x2="296" y2="74" stroke="#FF5A5F" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g id="dj-performance-pads" stroke="#241A16" strokeWidth="2.2">
          <rect x="64" y="132" width="12" height="8" rx="2" fill="#4DA6FF" />
          <rect x="80" y="132" width="12" height="8" rx="2" fill="#4DA6FF" />
          <rect x="96" y="132" width="12" height="8" rx="2" fill="#4DA6FF" />
          <rect x="112" y="132" width="12" height="8" rx="2" fill="#4DA6FF" />
          <rect x="276" y="132" width="12" height="8" rx="2" fill="#FF5A5F" />
          <rect x="292" y="132" width="12" height="8" rx="2" fill="#FF5A5F" />
          <rect x="308" y="132" width="12" height="8" rx="2" fill="#FF5A5F" />
          <rect x="324" y="132" width="12" height="8" rx="2" fill="#FF5A5F" />
        </g>
      </g>
    </svg>
  );
};
