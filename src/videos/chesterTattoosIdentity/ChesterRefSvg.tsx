import React from "react";

export type ChesterPose = {
  bodyY?: number;
  eyeOpen?: number;
  mouth?: "neutral" | "smile" | "open";
  width?: number;
  height?: number;
};

export const ChesterRefSvg: React.FC<ChesterPose> = ({ bodyY = 0, eyeOpen = 1, mouth = "neutral", width = 512, height = 768 }) => {
  const eo = Math.max(0.08, Math.min(1, eyeOpen));
  const mouthD =
    mouth === "open"
      ? "M186 221 Q200 236 214 221 Q200 228 186 221 Z"
      : mouth === "smile"
        ? "M182 220 Q200 232 218 220 Q214 228 200 228 Q186 228 182 220 Z"
        : "M184 221 Q200 225 216 221";
  const mouthFill = mouth === "open" ? "#6B2D2D" : mouth === "smile" ? "none" : "none";

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={width} height={height}>
      <g id="character" transform={`translate(0 ${bodyY})`}>
        <g id="hair-back">
          <path d="M128 175 L108 135 L132 145 L125 98 L155 122 L170 72 L195 112 L212 68 L228 115 L255 82 L258 128 L288 108 L275 152 L295 150 L272 180 Z" fill="#C9A000" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>

        <g id="legs">
          <g id="leg-left">
            <rect x="160" y="385" width="24" height="105" rx="10" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M161 465 L183 465 L183 490 L161 490 Z" fill="#F4F4F4" stroke="#241A16" strokeWidth="4" />
            <path d="M150 512 C150 492 162 486 184 486 L186 512 Z" fill="#2A2A2E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
            <line x1="158" y1="494" x2="168" y2="494" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="156" y1="501" x2="166" y2="501" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>

          <g id="leg-right">
            <rect x="216" y="385" width="24" height="105" rx="10" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M217 465 L239 465 L239 490 L217 490 Z" fill="#F4F4F4" stroke="#241A16" strokeWidth="4" />
            <path d="M250 512 C250 492 238 486 216 486 L214 512 Z" fill="#2A2A2E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
            <line x1="242" y1="494" x2="232" y2="494" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="244" y1="501" x2="234" y2="501" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>

        <g id="arms">
          <g id="arm-left">
            <path d="M148 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="138" cy="395" r="13" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M144 264 L168 272 L162 304 L132 294 Z" fill="#232326" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>

          <g id="arm-right">
            <path d="M252 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="262" cy="395" r="13" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M256 264 L232 272 L238 304 L268 294 Z" fill="#232326" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>
        </g>

        <g id="tattoos">
          <path d="M131 376 L133 345 L138 358 L142 332 L146 355 L149 342 L148 376 Z" fill="#FF5A1F" stroke="#241A16" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M134 376 L138 354 L142 365 L145 350 L147 376 Z" fill="#2B9EB3" stroke="none" />
          <path d="M269 376 L267 345 L262 358 L258 332 L254 355 L251 342 L252 376 Z" fill="#FF5A1F" stroke="#241A16" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M266 376 L262 354 L258 365 L255 350 L253 376 Z" fill="#2B9EB3" stroke="none" />
        </g>

        <g id="body">
          <rect x="186" y="236" width="28" height="34" rx="8" fill="#E0AE84" stroke="#241A16" strokeWidth="4.5" />
          <path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#43464D" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <line x1="200" y1="352" x2="200" y2="384" stroke="#241A16" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M152 264 L248 264 L245 354 L155 354 Z" fill="#232326" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M178 264 Q200 282 222 264" fill="none" stroke="#3A3A40" strokeWidth="4" strokeLinecap="round" />
        </g>

        <g id="head">
          <g id="face">
            <ellipse cx="129" cy="186" rx="11" ry="16" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <ellipse cx="271" cy="186" rx="11" ry="16" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M148 214 Q200 244 252 214 Q236 244 200 244 Q164 244 148 214 Z" fill="#E0AE84" opacity="0.55" />
          </g>

          <g id="eyes">
            <g id="eye-left">
              <ellipse cx="171" cy="182" rx="14" ry={11 * eo} fill="#FFFFFF" />
              <circle cx="173" cy="182" r={6.5 * eo} fill="#5A3821" />
              <circle cx="173" cy="182" r={3 * eo} fill="#181210" />
              <circle cx="175.5" cy="179.5" r={2 * eo} fill="#FFFFFF" />
              <ellipse cx="171" cy="182" rx="14" ry={11 * eo} fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
            <g id="eye-right">
              <ellipse cx="229" cy="182" rx="14" ry={11 * eo} fill="#FFFFFF" />
              <circle cx="227" cy="182" r={6.5 * eo} fill="#5A3821" />
              <circle cx="227" cy="182" r={3 * eo} fill="#181210" />
              <circle cx="229.5" cy="179.5" r={2 * eo} fill="#FFFFFF" />
              <ellipse cx="229" cy="182" rx="14" ry={11 * eo} fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
          </g>

          <g id="eyebrows">
            <path d="M153 166 Q171 159 187 167" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M247 166 Q229 159 213 167" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
          </g>

          <g id="nose">
            <path d="M198 184 L194 202 L204 204" fill="none" stroke="#241A16" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          <g id="mouth">
            <path d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="4" strokeLinecap="round" />
          </g>

          <g id="facial-hair">
            <path d="M185 213 Q200 209 215 213" fill="none" stroke="#8C6D3F" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            <path d="M191 232 Q200 237 209 232 L205 241 Q200 243 195 241 Z" fill="#8C6D3F" opacity="0.85" />
          </g>
        </g>

        <g id="hair-front">
          <path d="M132 162 L120 120 L144 134 L145 86 L172 118 L188 74 L206 116 L230 78 L236 122 L264 98 L258 136 L278 128 L268 162 C252 142 232 146 218 156 L208 136 L195 156 L182 136 L168 156 C155 144 142 146 132 162 Z" fill="#FFD400" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M154 114 L166 130 L176 112" fill="none" stroke="#FFF275" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M214 112 L224 128 L236 112" fill="none" stroke="#FFF275" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g id="accessories">
          <circle cx="128" cy="195" r="5.5" fill="#1C1C1F" stroke="#241A16" strokeWidth="2.5" />
          <circle cx="272" cy="195" r="5.5" fill="#1C1C1F" stroke="#241A16" strokeWidth="2.5" />
          <circle cx="200" cy="229" r="2.5" fill="#D8DEE9" stroke="#241A16" strokeWidth="1.5" />
        </g>
      </g>
    </svg>
  );
};
