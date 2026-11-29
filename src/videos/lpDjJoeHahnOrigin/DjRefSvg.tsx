import React from "react";

export type DjPose = {
  bodyY?: number;
  eyeOpen?: number;
  mouth?: "neutral" | "smile" | "open";
  width?: number;
  height?: number;
};

export const DjRefSvg: React.FC<DjPose> = ({ bodyY = 0, eyeOpen = 1, mouth = "neutral", width = 512, height = 768 }) => {
  const eo = Math.max(0.08, Math.min(1, eyeOpen));
  const mouthD =
    mouth === "open"
      ? "M186 221 Q200 235 214 221 Q200 228 186 221 Z"
      : mouth === "smile"
        ? "M186 221 Q200 232 214 221 Q210 228 200 228 Q190 228 186 221 Z"
        : "M186 221 Q200 227 214 221";
  const mouthFill = mouth === "open" ? "#6B2D2D" : "none";

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={width} height={height}>
      <g id="character" transform={`translate(0 ${bodyY})`}>
        <g id="hair-back">
          <path d="M132 154 L120 134 L138 132 L134 108 L156 114 L160 94 L182 108 L200 88 L218 108 L240 94 L244 114 L266 108 L262 132 L280 134 L268 154 Z" fill="#1D1B20" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
        <g id="legs">
          <g id="leg-left">
            <path d="M158 386 L186 386 L184 490 L160 490 Z" fill="#2B2E35" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M150 512 C150 492 162 486 184 486 L186 512 Z" fill="#232327" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
            <line x1="158" y1="494" x2="168" y2="494" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="156" y1="501" x2="166" y2="501" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g id="leg-right">
            <path d="M214 386 L242 386 L240 490 L216 490 Z" fill="#2B2E35" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M250 512 C250 492 238 486 216 486 L214 512 Z" fill="#232327" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
            <line x1="242" y1="494" x2="232" y2="494" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="244" y1="501" x2="234" y2="501" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
        <g id="arms">
          <g id="arm-left">
            <path d="M152 272 C130 302 122 342 132 378 L152 374 C146 344 152 314 166 286 Z" fill="#22252B" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="144" cy="384" r="12" fill="#E8BD96" stroke="#241A16" strokeWidth="4.5" />
          </g>
          <g id="arm-right">
            <path d="M248 272 C270 302 278 342 268 378 L248 374 C254 344 248 314 234 286 Z" fill="#22252B" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="256" cy="384" r="12" fill="#E8BD96" stroke="#241A16" strokeWidth="4.5" />
          </g>
        </g>
        <g id="body">
          <rect x="186" y="236" width="28" height="34" rx="8" fill="#D5A67E" stroke="#241A16" strokeWidth="4.5" />
          <path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#2B2E35" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <line x1="200" y1="352" x2="200" y2="384" stroke="#241A16" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M160 264 L182 264 L200 282 L218 264 L240 264 L238 352 L162 352 Z" fill="#23262C" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <polygon points="184,268 216,268 212,350 188,350" fill="#9AA7B8" stroke="#241A16" strokeWidth="3" strokeLinejoin="round" />
          <line x1="186" y1="292" x2="214" y2="292" stroke="#241A16" strokeWidth="2.5" />
          <line x1="187" y1="316" x2="213" y2="316" stroke="#241A16" strokeWidth="2.5" />
          <line x1="200" y1="268" x2="200" y2="350" stroke="#241A16" strokeWidth="2.5" />
        </g>
        <g id="head">
          <g id="face">
            <ellipse cx="129" cy="186" rx="11" ry="16" fill="#E8BD96" stroke="#241A16" strokeWidth="4.5" />
            <ellipse cx="271" cy="186" rx="11" ry="16" fill="#E8BD96" stroke="#241A16" strokeWidth="4.5" />
            <path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#E8BD96" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M148 214 Q200 244 252 214 Q236 244 200 244 Q164 244 148 214 Z" fill="#D5A67E" opacity="0.5" />
          </g>
          <g id="eyes">
            <g id="eye-left">
              <ellipse cx="171" cy="183" rx="14" ry={9 * eo} fill="#FFFFFF" />
              <circle cx="173" cy="183" r={6 * eo} fill="#2A1D17" />
              <circle cx="173" cy="183" r={2.8 * eo} fill="#181210" />
              <circle cx="175.2" cy="180.8" r={1.8 * eo} fill="#FFFFFF" />
              <path d="M156 175 Q171 170 186 176" fill="none" stroke="#241A16" strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx="171" cy="183" rx="14" ry={9 * eo} fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
            <g id="eye-right">
              <ellipse cx="229" cy="183" rx="14" ry={9 * eo} fill="#FFFFFF" />
              <circle cx="227" cy="183" r={6 * eo} fill="#2A1D17" />
              <circle cx="227" cy="183" r={2.8 * eo} fill="#181210" />
              <circle cx="229.2" cy="180.8" r={1.8 * eo} fill="#FFFFFF" />
              <path d="M214 176 Q229 170 244 175" fill="none" stroke="#241A16" strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx="229" cy="183" rx="14" ry={9 * eo} fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
          </g>
          <g id="eyebrows">
            <path d="M154 166 Q171 160 187 167" fill="none" stroke="#241A16" strokeWidth="5" strokeLinecap="round" />
            <path d="M246 166 Q229 160 213 167" fill="none" stroke="#241A16" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g id="nose">
            <path d="M199 182 L196 201 L205 203" fill="none" stroke="#241A16" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g id="mouth">
            <path d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g id="facial-hair">
            <path d="M186 235 Q200 243 214 235" fill="none" stroke="#241A16" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        </g>
        <g id="hair-front">
          <path d="M136 154 L144 134 L156 144 L164 122 L178 138 L192 118 L204 138 L218 118 L230 138 L244 124 L250 142 L264 154 C244 142 222 140 200 144 C178 140 156 142 136 154 Z" fill="#1D1B20" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" />
        </g>
        <g id="accessories" />
        <g id="tattoos" />
      </g>
    </svg>
  );
};
