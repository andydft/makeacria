import React from "react";

export type MikePose = {
  bodyY?: number;
  width?: number;
  height?: number;
};

export const MikeRefSvg: React.FC<MikePose> = ({ bodyY = 0, width = 460, height = 644 }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={width} height={height}>
      <g transform={`translate(0 ${bodyY})`}>
        <g id="hair-back">
          <path d="M132 166 C128 148 134 134 146 128 L254 128 C266 134 272 148 268 166 Z" fill="#2B231E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
        <g id="legs">
          <g id="leg-left">
            <rect x="160" y="385" width="24" height="105" rx="10" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M161 465 L183 465 L183 490 L161 490 Z" fill="#F4F4F4" stroke="#241A16" strokeWidth="4" />
            <path d="M150 512 C150 492 162 486 184 486 L186 512 Z" fill="#232327" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
            <line x1="158" y1="494" x2="168" y2="494" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="156" y1="501" x2="166" y2="501" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g id="leg-right">
            <rect x="216" y="385" width="24" height="105" rx="10" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M217 465 L239 465 L239 490 L217 490 Z" fill="#F4F4F4" stroke="#241A16" strokeWidth="4" />
            <path d="M250 512 C250 492 238 486 216 486 L214 512 Z" fill="#232327" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
            <line x1="242" y1="494" x2="232" y2="494" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="244" y1="501" x2="234" y2="501" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
        <g id="arms">
          <g id="arm-left">
            <path d="M148 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="138" cy="395" r="13" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M144 264 L168 272 L160 318 L130 308 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <line x1="131" y1="304" x2="160" y2="314" stroke="#241A16" strokeWidth="3.5" strokeLinecap="round" />
          </g>
          <g id="arm-right">
            <path d="M252 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="262" cy="395" r="13" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M256 264 L232 272 L240 318 L270 308 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <line x1="269" y1="304" x2="240" y2="314" stroke="#241A16" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </g>
        <g id="body">
          <rect x="186" y="236" width="28" height="34" rx="8" fill="#D6A37A" stroke="#241A16" strokeWidth="4.5" />
          <path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#3F4248" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <line x1="200" y1="352" x2="200" y2="384" stroke="#241A16" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M174 264 L226 264 L224 352 L176 352 Z" fill="#1E1F22" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" />
          <path d="M152 264 L182 264 L176 354 L155 354 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M218 264 L248 264 L245 354 L224 354 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M152 264 L178 274 L184 264" fill="none" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" />
          <path d="M248 264 L222 274 L216 264" fill="none" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" />
        </g>
        <g id="head">
          <g id="face">
            <ellipse cx="129" cy="186" rx="11" ry="16" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <ellipse cx="271" cy="186" rx="11" ry="16" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M148 214 Q200 244 252 214 Q236 244 200 244 Q164 244 148 214 Z" fill="#D6A37A" opacity="0.55" />
          </g>
          <g id="eyes">
            <g id="eye-left">
              <ellipse id="eye-left-white" cx="171" cy="182" rx="14" ry="11" fill="#FFFFFF" />
              <circle cx="173" cy="182" r="6.5" fill="#4A2E1B" />
              <circle cx="173" cy="182" r="3" fill="#181210" />
              <circle cx="175.5" cy="179.5" r="2" fill="#FFFFFF" />
              <ellipse cx="171" cy="182" rx="14" ry="11" fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
            <g id="eye-right">
              <ellipse id="eye-right-white" cx="229" cy="182" rx="14" ry="11" fill="#FFFFFF" />
              <circle cx="227" cy="182" r="6.5" fill="#4A2E1B" />
              <circle cx="227" cy="182" r="3" fill="#181210" />
              <circle cx="229.5" cy="179.5" r="2" fill="#FFFFFF" />
              <ellipse cx="229" cy="182" rx="14" ry="11" fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
          </g>
          <g id="eyebrows">
            <path d="M153 165 Q171 157 187 166" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M247 165 Q229 157 213 166" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
          </g>
          <g id="nose">
            <path d="M199 182 L195 202 L205 204" fill="none" stroke="#241A16" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g id="mouth">
            <path id="mouth-shape" d="M185 221 Q200 224 215 221" fill="none" stroke="#241A16" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g id="facial-hair">
            <path d="M185 213 Q200 209 215 213" fill="none" stroke="#362B24" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
            <path d="M144 202 C148 228 172 243 200 243 C228 243 252 228 256 202 L248 206 C242 225 223 236 200 236 C177 236 158 225 152 206 Z" fill="#362B24" opacity="0.72" />
          </g>
        </g>
        <g id="hair-front">
          <path d="M138 152 C156 140 182 140 200 146 C218 140 244 140 262 152 L256 160 C238 150 218 150 200 156 C182 150 162 150 144 160 Z" fill="#2B231E" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" />
        </g>
        <g id="accessories">
          <path d="M134 146 C134 102 266 102 266 146 L264 152 L136 152 Z" fill="#2B2D30" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M192 134 L200 116 L208 134 M195 129 L205 129" fill="none" stroke="#3E4146" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M126 150 C156 142 244 142 274 150 L270 158 C242 151 158 151 130 158 Z" fill="#263B32" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
        <g id="tattoos" />
      </g>
    </svg>
  );
};
