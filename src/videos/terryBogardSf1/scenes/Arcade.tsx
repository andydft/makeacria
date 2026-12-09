import React from "react";
import { AbsoluteFill } from "remotion";
import { BigText, C, CutFlash, Grain, Halftone, SceneFrame, Scanlines, Vignette, clamp01, easeOut, rnd, smooth } from "../theme";

const Cabinet: React.FC<{ t: number }> = ({ t }) => {
  const flicker = 0.86 + 0.14 * Math.abs(Math.sin(t * 17.3)) * (rnd(Math.floor(t * 8)) > 0.2 ? 1 : 0.4);
  const screenGlow = 0.75 + 0.25 * Math.sin(t * 2.2);
  const coinBlink = Math.floor(t * 2.4) % 2 === 0;

  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="cabBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1A1020" />
          <stop offset="18%" stopColor="#3A1830" />
          <stop offset="50%" stopColor="#241226" />
          <stop offset="82%" stopColor="#3A1830" />
          <stop offset="100%" stopColor="#150C1C" />
        </linearGradient>
        <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A0B2E" />
          <stop offset="38%" stopColor="#7A1B2E" />
          <stop offset="68%" stopColor="#E0602A" />
          <stop offset="100%" stopColor="#F2A24A" />
        </linearGradient>
        <linearGradient id="marquee" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF4A38" />
          <stop offset="100%" stopColor="#B01818" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0%" stopColor="rgba(255,120,60,0.55)" />
          <stop offset="55%" stopColor="rgba(255,80,50,0.18)" />
          <stop offset="100%" stopColor="rgba(255,60,40,0)" />
        </radialGradient>
        <filter id="soft">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      {/* halo atrás do gabinete */}
      <ellipse cx="540" cy="1080" rx="470" ry="620" fill="url(#glow)" opacity={screenGlow} />

      {/* corpo */}
      <polygon points="252,540 828,540 858,1710 222,1710" fill="url(#cabBody)" stroke="#0A0710" strokeWidth="10" />
      <polygon points="252,540 828,540 838,600 242,600" fill="#4A1A34" opacity="0.65" />

      {/* marquee */}
      <rect x="270" y="556" width="540" height="132" rx="6" fill="url(#marquee)" stroke="#0A0710" strokeWidth="9" />
      <rect x="286" y="570" width="508" height="104" rx="4" fill="none" stroke="#FFE08A" strokeWidth="3" opacity="0.75" />
      <text x="540" y="618" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="44" fill="#FFF3D6" letterSpacing="1">
        STREET
      </text>
      <text x="540" y="662" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="44" fill="#FFE08A" letterSpacing="1">
        FIGHTER
      </text>

      {/* moldura da tela */}
      <rect x="286" y="706" width="508" height="512" rx="18" fill="#08060C" stroke="#0A0710" strokeWidth="9" />
      <rect x="306" y="726" width="468" height="472" rx="10" fill="url(#screen)" />
      <rect x="306" y="726" width="468" height="472" rx="10" fill="none" stroke="#3A1830" strokeWidth="4" />

      {/* cena no monitor */}
      <g opacity="0.96">
        <rect x="306" y="726" width="468" height="60" fill="#160A1E" opacity="0.7" />
        {/* barras de vida */}
        <rect x="322" y="738" width="180" height="20" fill="#E5342A" stroke="#0A0710" strokeWidth="3" />
        <rect x="338" y="738" width="150" height="20" fill="#F2C12E" />
        <rect x="578" y="738" width="180" height="20" fill="#E5342A" stroke="#0A0710" strokeWidth="3" />
        <rect x="608" y="738" width="134" height="20" fill="#F2C12E" />
        <text x="540" y="758" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="18" fill="#FFF3D6">
          VS
        </text>
        {/* sol */}
        <circle cx="540" cy="1010" r="112" fill="#FFD98A" opacity="0.55" />
        {/* chão */}
        <rect x="306" y="1120" width="468" height="78" fill="#5C1A1E" opacity="0.55" />
        <line x1="306" y1="1120" x2="774" y2="1120" stroke="#FFE08A" strokeWidth="3" opacity="0.5" />
        {/* lutador esquerdo (Ryu) */}
        <g stroke="#0A0710" strokeWidth="4">
          <rect x="390" y="910" width="46" height="14" fill="#1A0E1E" />
          <rect x="386" y="924" width="54" height="10" fill="#E5342A" />
          <rect x="394" y="934" width="38" height="34" fill="#E8B48C" />
          <rect x="402" y="946" width="7" height="7" fill="#0A0710" stroke="none" />
          <rect x="420" y="946" width="7" height="7" fill="#0A0710" stroke="none" />
          <rect x="386" y="968" width="58" height="62" fill="#F0E6D2" />
          <rect x="386" y="1022" width="58" height="10" fill="#0A0710" />
          <rect x="366" y="974" width="20" height="46" fill="#E8B48C" />
          <rect x="444" y="974" width="20" height="46" fill="#E8B48C" />
          <rect x="396" y="1032" width="16" height="82" fill="#F0E6D2" />
          <rect x="418" y="1032" width="16" height="82" fill="#F0E6D2" />
          <rect x="392" y="1112" width="22" height="10" fill="#E8B48C" />
          <rect x="416" y="1112" width="22" height="10" fill="#E8B48C" />
        </g>
        {/* lutador direito */}
        <g stroke="#0A0710" strokeWidth="4">
          <rect x="646" y="910" width="48" height="14" fill="#3A2418" />
          <rect x="648" y="924" width="44" height="34" fill="#E8B48C" />
          <rect x="656" y="946" width="7" height="7" fill="#0A0710" stroke="none" />
          <rect x="676" y="946" width="7" height="7" fill="#0A0710" stroke="none" />
          <rect x="640" y="968" width="60" height="62" fill="#2A2A44" />
          <rect x="640" y="1022" width="60" height="10" fill="#F2C12E" />
          <rect x="620" y="974" width="20" height="46" fill="#E8B48C" />
          <rect x="700" y="974" width="20" height="46" fill="#E8B48C" />
          <rect x="650" y="1032" width="16" height="82" fill="#2A2A44" />
          <rect x="674" y="1032" width="16" height="82" fill="#2A2A44" />
          <rect x="646" y="1112" width="22" height="10" fill="#0A0710" />
          <rect x="672" y="1112" width="22" height="10" fill="#0A0710" />
        </g>
        {/* INSERT COIN */}
        <g opacity={coinBlink ? 1 : 0.15}>
          <rect x="410" y="1148" width="260" height="38" rx="5" fill="#0A0710" opacity="0.82" />
          <text x="540" y="1176" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="22" fill="#FFF3D6" letterSpacing="2">
            INSERT COIN
          </text>
        </g>
        {/* scanlines do monitor */}
        {Array.from({ length: 30 }).map((_, i) => (
          <rect key={i} x="306" y={730 + i * 16} width="468" height="2" fill="#0A0710" opacity="0.18" />
        ))}
      </g>

      {/* painel de controle */}
      <polygon points="252,1236 828,1236 862,1436 218,1436" fill="#1A0E20" stroke="#0A0710" strokeWidth="9" />
      <polygon points="268,1248 812,1248 836,1378 244,1378" fill="#2A1430" opacity="0.9" />
      {/* joystick */}
      <g>
        <ellipse cx="410" cy="1312" rx="52" ry="18" fill="#0A0710" />
        <rect x="402" y="1240" width="16" height="76" rx="8" fill="#0A0710" />
        <circle cx="410" cy="1238" r="28" fill="#E5342A" stroke="#0A0710" strokeWidth="7" />
        <circle cx="402" cy="1230" r="8" fill="#FFF3D6" opacity="0.55" />
      </g>
      {/* botões */}
      {[
        { x: 590, c: "#F2C12E" },
        { x: 672, c: "#3ED6C6" },
        { x: 754, c: "#E5342A" },
      ].map((b, i) => (
        <g key={i}>
          <ellipse cx={b.x} cy="1322" rx="34" ry="14" fill="#0A0710" />
          <circle cx={b.x} cy="1302" r="30" fill={b.c} stroke="#0A0710" strokeWidth="7" />
          <circle cx={b.x - 8} cy="1294" r="8" fill="#FFF3D6" opacity="0.5" />
        </g>
      ))}

      {/* porta das moedas */}
      <rect x="438" y="1480" width="204" height="160" rx="8" fill="#120A18" stroke="#0A0710" strokeWidth="8" />
      <rect x="456" y="1498" width="168" height="40" rx="4" fill="#2A1430" />
      <text x="540" y="1527" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="22" fill="#F2C12E" letterSpacing="2">
        25¢
      </text>
      <rect x="472" y="1558" width="40" height="54" rx="4" fill="#0A0710" />
      <rect x="568" y="1558" width="40" height="54" rx="4" fill="#0A0710" />
      <rect x="484" y="1572" width="16" height="4" fill="#3A1830" />
      <rect x="580" y="1572" width="16" height="4" fill="#3A1830" />

      {/* adesivos laterais */}
      <polygon points="252,640 252,1200 214,1240 214,690" fill="#E5342A" opacity="0.55" />
      <polygon points="828,640 828,1200 866,1240 866,690" fill="#F2C12E" opacity="0.35" />
    </svg>
  );
};

export const Arcade: React.FC<{ t: number }> = ({ t }) => {
  const rewind = clamp01(t / 1.15);
  const year = Math.round(1991 - rewind * 4);
  const locked = t > 1.15;
  const yearText = locked ? "1987" : String(Math.max(1987, Math.min(1991, year)));
  const zoom = 0.94 + smooth(t / 6.19) * 0.1;
  const titleIn = easeOut(clamp01((t - 1.1) / 0.4));
  const capcomIn = easeOut(clamp01((t - 1.45) / 0.4));
  const tagIn = easeOut(clamp01((t - 3.0) / 0.4));
  const shake = t < 1.15 ? Math.sin(t * 80) * (1 - t / 1.15) * 8 : 0;

  return (
    <SceneFrame bg="#08050C">
      <AbsoluteFill style={{ transform: `scale(${zoom}) translateX(${shake}px)`, transformOrigin: "50% 62%" }}>
        {/* parede e chão */}
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <defs>
            <linearGradient id="room" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0E0916" />
              <stop offset="62%" stopColor="#160C1C" />
              <stop offset="100%" stopColor="#08050C" />
            </linearGradient>
            <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#24102A" />
              <stop offset="100%" stopColor="#0A0610" />
            </linearGradient>
          </defs>
          <rect width="1080" height="1920" fill="url(#room)" />
          <rect y="1350" width="1080" height="570" fill="url(#floor)" />
          {/* grade do chão em perspectiva */}
          <g stroke="#F2C12E" strokeWidth="2" opacity="0.14">
            {Array.from({ length: 13 }).map((_, i) => {
              const y = 1350 + Math.pow(i / 12, 1.9) * 570;
              return <line key={`h${i}`} x1="0" y1={y} x2="1080" y2={y} />;
            })}
            {Array.from({ length: 13 }).map((_, i) => {
              const x = -400 + i * 150;
              return <line key={`v${i}`} x1={540 + (x - 540) * 0.16} y1="1350" x2={x} y2="1920" />;
            })}
          </g>
          {/* cabinets laterais */}
          {[
            { x: 40, s: 0.72, o: 0.75 },
            { x: 130, s: 0.9, o: 0.55 },
            { x: 850, s: 0.9, o: 0.55 },
            { x: 940, s: 0.72, o: 0.75 },
          ].map((c, i) => (
            <g key={i} opacity={c.o} transform={`translate(${c.x} 0) scale(${c.s})`}>
              <rect x="0" y="900" width="130" height="520" fill="#0E0814" stroke="#0A0710" strokeWidth="6" />
              <rect x="14" y="920" width="102" height="86" fill={i % 2 === 0 ? "#7A1B2E" : "#1F4E8C"} opacity="0.9" />
              <rect x="14" y="1020" width="102" height="170" fill="#120A18" />
              <rect x="22" y="1028" width="86" height="150" fill={i % 2 === 0 ? "#F0782A" : "#3ED6C6"} opacity="0.3" />
            </g>
          ))}
        </svg>

        <Cabinet t={t} />

        {/* ano grande */}
        <div style={{ position: "absolute", top: 62, left: 0, right: 0, textAlign: "center" }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            {!locked &&
              [0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: i * 10,
                    top: 0,
                    fontFamily: '"Arial Black",Arial,sans-serif',
                    fontWeight: 900,
                    fontSize: 240,
                    color: i % 2 === 0 ? C.red : C.cyan,
                    opacity: 0.22,
                    transform: `translateX(${(i - 1) * 14}px)`,
                  }}
                >
                  {yearText}
                </div>
              ))}
            <div
              style={{
                fontFamily: '"Arial Black",Arial,sans-serif',
                fontWeight: 900,
                fontSize: 240,
                lineHeight: 0.9,
                color: C.gold,
                WebkitTextStroke: `18px ${C.ink}`,
                textShadow: "0 12px 0 rgba(0,0,0,0.35)",
                letterSpacing: 4,
              }}
            >
              {yearText}
            </div>
          </div>
          <div style={{ marginTop: 4, fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 24, letterSpacing: 8, color: C.cream, opacity: 0.8 }}>
            {locked ? "VOLTANDO NO TEMPO" : "◀◀ REWIND"}
          </div>
        </div>

        {/* titulo SF */}
        <BigText size={96} color={C.cream} stroke={C.ink} strokeW={8} top={392} align="center" opacity={titleIn} style={{ transform: `translateY(${(1 - titleIn) * 30}px)` }}>
          STREET FIGHTER
        </BigText>
        <div style={{ position: "absolute", top: 508, left: 0, right: 0, textAlign: "center", opacity: capcomIn }}>
          <span
            style={{
              display: "inline-block",
              background: C.blue,
              color: C.cream,
              border: `5px solid ${C.ink}`,
              padding: "10px 34px",
              fontFamily: '"Arial Black",Arial,sans-serif',
              fontWeight: 900,
              fontSize: 34,
              letterSpacing: 6,
              transform: "rotate(-1.5deg)",
              boxShadow: "0 7px 0 rgba(0,0,0,0.4)",
            }}
          >
            CAPCOM
          </span>
        </div>

        {/* etiqueta inferior */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 54,
            textAlign: "center",
            opacity: tagIn,
            transform: `translateY(${(1 - tagIn) * 24}px)`,
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: "rgba(10,7,16,0.82)",
              border: `3px solid ${C.gold}`,
              color: C.cream,
              padding: "10px 24px",
              fontFamily: '"Trebuchet MS",Arial,sans-serif',
              fontWeight: 900,
              fontSize: 24,
              letterSpacing: 4,
            }}
          >
            O PRIMEIRO STREET FIGHTER
          </span>
        </div>
      </AbsoluteFill>

      <Halftone color="rgba(255,243,214,0.08)" size={14} opacity={0.6} />
      <Scanlines opacity={0.12} />
      <Vignette strength={0.9} />
      <Grain opacity={0.14} seed={11} />
      <CutFlash t={t} times={[0.0]} color="#FFF3D6" />
    </SceneFrame>
  );
};
