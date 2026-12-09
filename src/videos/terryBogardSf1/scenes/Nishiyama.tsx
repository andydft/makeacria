import React from "react";
import { AbsoluteFill } from "remotion";
import { BigText, C, Char, CutFlash, Grain, Halftone, SceneFrame, Scanlines, Vignette, clamp01, easeOut, rnd, smooth } from "../theme";

const Route: React.FC<{ t: number }> = ({ t }) => {
  const lineIn = easeOut(clamp01((t - 4.35) / 0.5));
  const planeT = clamp01((t - 4.6) / 1.7);
  const x1 = 180;
  const x2 = 900;
  const y = 1250;
  const px = x1 + (x2 - x1) * planeT;
  const py = y - 90 - Math.sin(planeT * Math.PI) * 70;

  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: lineIn }}>
      {/* linha */}
      <line x1={x1} y1={y} x2={x1 + (x2 - x1) * lineIn} y2={y} stroke="#0A0710" strokeWidth="22" strokeLinecap="round" />
      <line x1={x1} y1={y} x2={x1 + (x2 - x1) * lineIn} y2={y} stroke={C.gold} strokeWidth="10" strokeLinecap="round" strokeDasharray="26 18" />
      {/* nós */}
      <g>
        <circle cx={x1} cy={y} r="54" fill={C.blue} stroke="#0A0710" strokeWidth="9" />
        <circle cx={x1} cy={y} r="30" fill={C.cream} opacity="0.9" />
        <text x={x1} y={y + 118} textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="40" fill="#FFF3D6" stroke="#0A0710" strokeWidth="7" paintOrder="stroke">
          CAPCOM
        </text>
        <text x={x1} y={y + 168} textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="30" fill={C.gold}>
          1987
        </text>
      </g>
      <g opacity={lineIn}>
        <circle cx={x2} cy={y} r="54" fill={C.red} stroke="#0A0710" strokeWidth="9" />
        <circle cx={x2} cy={y} r="30" fill={C.cream} opacity="0.9" />
        <text x={x2} y={y + 118} textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="40" fill="#FFF3D6" stroke="#0A0710" strokeWidth="7" paintOrder="stroke">
          SNK
        </text>
        <text x={x2} y={y + 168} textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="30" fill={C.gold}>
          1991
        </text>
      </g>
      {/* aviãozinho */}
      {planeT > 0.02 && planeT < 0.98 && (
        <g transform={`translate(${px} ${py}) rotate(${-18 + Math.sin(planeT * Math.PI) * 8})`}>
          <path d="M0 0 L86 -26 L34 8 L38 44 L20 26 L0 34 Z" fill={C.cream} stroke="#0A0710" strokeWidth="7" strokeLinejoin="round" />
          <path d="M34 8 L20 26" stroke="#0A0710" strokeWidth="5" />
          <path d={`M${-40} ${-12} q-30 6 -58 0`} fill="none" stroke={C.gold} strokeWidth="7" strokeDasharray="10 12" opacity="0.8" />
        </g>
      )}
    </svg>
  );
};

export const Nishiyama: React.FC<{ t: number }> = ({ t }) => {
  const phaseA = 1 - clamp01((t - 2.55) / 0.45);
  const nameIn = easeOut(clamp01((t - 2.85) / 0.5));
  const subIn = easeOut(clamp01((t - 3.1) / 0.4));
  const xIn = easeOut(clamp01((t - 1.0) / 0.4));
  const float = Math.sin(t * 1.8) * 6;

  return (
    <SceneFrame bg={C.blueDeep}>
      <AbsoluteFill style={{ background: "linear-gradient(160deg, #0B1626 0%, #101B33 40%, #1A0E24 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 18% 18%, rgba(229,52,42,0.32), transparent 42%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 88% 82%, rgba(31,78,140,0.45), transparent 48%)" }} />
      <Halftone color="rgba(255,243,214,0.10)" size={16} opacity={0.6} />
      {/* feixes de luz */}
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.22 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <polygon key={i} points={`${120 + i * 170},0 ${230 + i * 170},0 ${330 + i * 190},1920 ${100 + i * 190},1920`} fill={i % 2 === 0 ? C.gold : C.cream} opacity={0.18} />
        ))}
      </svg>

      {/* fase A: personagem descartado */}
      {phaseA > 0 && (
        <AbsoluteFill style={{ opacity: phaseA }}>
          <BigText size={86} color={C.cream} stroke={C.ink} strokeW={8} top={110} align="center">
            ESSE CARA
          </BigText>
          <BigText size={86} color={C.cream} stroke={C.ink} strokeW={8} top={204} align="center">
            NUNCA ENTROU
          </BigText>
          <BigText size={126} color={C.red} stroke={C.ink} strokeW={9} top={300} align="center">
            NO JOGO
          </BigText>

          <div style={{ position: "absolute", inset: 0, transform: `translateY(${float}px)` }}>
            <Char
              pose="misterioso_costas"
              x={540}
              y={560}
              w={450}
              filter="grayscale(1) brightness(0.8) contrast(1.1) drop-shadow(0 24px 30px rgba(0,0,0,0.5))"
            />
          </div>

          <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: xIn }}>
            <g stroke="#0A0710" strokeWidth="34" strokeLinecap="round">
              <line x1="380" y1="660" x2="700" y2="1320" />
              <line x1="700" y1="660" x2="380" y2="1320" />
            </g>
            <g stroke={C.red} strokeWidth="18" strokeLinecap="round">
              <line x1="380" y1="660" x2="700" y2="1320" />
              <line x1="700" y1="660" x2="380" y2="1320" />
            </g>
          </svg>

          <div style={{ position: "absolute", left: 0, right: 0, bottom: 280, textAlign: "center", opacity: xIn }}>
            <span
              style={{
                display: "inline-block",
                background: C.red,
                border: `5px solid ${C.ink}`,
                color: C.cream,
                padding: "12px 28px",
                fontFamily: '"Arial Black",Arial,sans-serif',
                fontWeight: 900,
                fontSize: 34,
                letterSpacing: 4,
                transform: "rotate(-2deg)",
                boxShadow: "0 8px 0 rgba(0,0,0,0.4)",
              }}
            >
              NÃO JOGÁVEL
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* fase B: Nishiyama */}
      <AbsoluteFill style={{ opacity: nameIn }}>
        <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center", opacity: subIn }}>
          <span
            style={{
              display: "inline-block",
              background: C.gold,
              border: `5px solid ${C.ink}`,
              color: C.ink,
              padding: "9px 22px",
              fontFamily: '"Arial Black",Arial,sans-serif',
              fontWeight: 900,
              fontSize: 26,
              letterSpacing: 3,
              transform: "rotate(-1.5deg)",
            }}
          >
            O CRIADOR POR TRÁS DA ABERTURA
          </span>
        </div>

        <BigText
          size={150}
          color={C.cream}
          stroke={C.ink}
          strokeW={10}
          top={220}
          align="center"
          style={{ transform: `scale(${1.35 - 0.35 * nameIn})`, transformOrigin: "50% 50%" }}
        >
          TAKASHI
        </BigText>
        <BigText
          size={132}
          color={C.gold}
          stroke={C.ink}
          strokeW={10}
          top={372}
          align="center"
          style={{ transform: `translateX(${(1 - nameIn) * -80}px)` }}
        >
          NISHIYAMA
        </BigText>

        <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", opacity: subIn }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(10,7,16,0.82)",
              border: `4px solid ${C.cream}`,
              padding: "12px 26px",
              fontFamily: '"Trebuchet MS",Arial,sans-serif',
              fontWeight: 900,
              fontSize: 26,
              letterSpacing: 5,
              color: C.cream,
            }}
          >
            CRIADOR DO PRIMEIRO STREET FIGHTER
          </div>
        </div>

        {/* selo circular */}
        <div
          style={{
            position: "absolute",
            top: 690,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: subIn,
          }}
        >
          <div
            style={{
              width: 250,
              height: 250,
              borderRadius: "50%",
              border: `6px solid ${C.gold}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(229,52,42,0.16)",
              transform: `rotate(${t * 4}deg)`,
              boxShadow: `0 0 50px rgba(242,193,46,${0.15 + 0.1 * Math.sin(t * 2)})`,
            }}
          >
            <div style={{ fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 54, color: C.gold, lineHeight: 0.9 }}>SF</div>
            <div style={{ fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 26, color: C.cream, letterSpacing: 2 }}>1987</div>
            <div style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 16, color: C.cream, letterSpacing: 3, marginTop: 4 }}>CAPCOM</div>
          </div>
        </div>

        <Route t={t} />

        <div style={{ position: "absolute", left: 0, right: 0, top: 1520, textAlign: "center", opacity: easeOut(clamp01((t - 5.2) / 0.4)) }}>
          <span style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 24, letterSpacing: 4, color: "rgba(255,243,214,0.7)" }}>
            A IDEIA VIAJOU JUNTO
          </span>
        </div>
      </AbsoluteFill>

      <Scanlines opacity={0.04} />
      <Vignette strength={0.8} />
      <Grain opacity={0.12} seed={17} />
      <CutFlash t={t} times={[0.0, 2.7]} color="#FFF3D6" />
    </SceneFrame>
  );
};
