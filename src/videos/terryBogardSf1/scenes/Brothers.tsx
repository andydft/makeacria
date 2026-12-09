import React from "react";
import { AbsoluteFill } from "remotion";
import { Burst, BigText, C, Char, CutFlash, Grain, Halftone, SceneFrame, Scanlines, SpeedLines, Vignette, clamp01, easeOut, rnd, smooth } from "../theme";

export const Brothers: React.FC<{ t: number }> = ({ t }) => {
  const ryuIn = easeOut(clamp01((t - 0.05) / 0.55));
  const terryIn = easeOut(clamp01((t - 0.15) / 0.55));
  const neqIn = easeOut(clamp01((t - 0.7) / 0.35));
  const titleIn = easeOut(clamp01((t - 1.85) / 0.45));
  const sealIn = easeOut(clamp01((t - 2.55) / 0.4));
  const bobR = Math.sin(t * 2.0) * 7;
  const bobT = Math.sin(t * 2.0 + 1.2) * 7;
  const shake = t > 1.85 && t < 2.1 ? Math.sin(t * 140) * 12 * (1 - (t - 1.85) / 0.25) : 0;

  return (
    <SceneFrame bg={C.ink}>
      <AbsoluteFill style={{ background: "linear-gradient(100deg, #5C0F12 0%, #3A0C14 46%, #0E1C32 54%, #0B1626 100%)" }} />
      <AbsoluteFill
        style={{
          background: "repeating-linear-gradient(115deg, rgba(255,243,214,0.06) 0px, rgba(255,243,214,0.06) 20px, transparent 20px, transparent 74px)",
        }}
      />
      <Halftone color="rgba(255,243,214,0.10)" size={15} opacity={0.7} />
      <SpeedLines cx={540} cy={1080} count={30} color="rgba(255,243,214,0.12)" inner={440} outer={1400} rotate={t * 1.5} />

      {/* faixa diagonal */}
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.35 }}>
        <polygon points="0,0 520,0 340,1920 0,1920" fill={C.red} opacity="0.35" />
        <polygon points="1080,0 1080,1920 720,1920 900,0" fill={C.blue} opacity="0.35" />
        <line x1="520" y1="0" x2="340" y2="1920" stroke={C.ink} strokeWidth="18" />
        <line x1="900" y1="0" x2="720" y2="1920" stroke={C.ink} strokeWidth="18" />
      </svg>

      {/* Ryu */}
      <div style={{ position: "absolute", inset: 0, opacity: ryuIn, transform: `translateX(${(1 - ryuIn) * -420}px) translateY(${bobR}px)`, transformOrigin: "50% 100%" }}>
        <Char pose="ryu_crossed" x={255} y={905} w={560} rotate={2} filter="drop-shadow(0 26px 34px rgba(0,0,0,0.6))" />
      </div>
      {/* Terry */}
      <div style={{ position: "absolute", inset: 0, opacity: terryIn, transform: `translateX(${(1 - terryIn) * 420}px) translateY(${bobT}px)`, transformOrigin: "50% 100%" }}>
        <Char pose="terry_fight" x={810} y={780} w={520} rotate={-2} filter="drop-shadow(0 26px 34px rgba(0,0,0,0.6))" />
      </div>

      {/* rotulos laterais */}
      <div style={{ position: "absolute", top: 560, left: 46, opacity: ryuIn, transform: "rotate(-4deg)" }}>
        <div style={{ background: C.ink, border: `4px solid ${C.red}`, color: C.cream, padding: "8px 16px", fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 24, lineHeight: 1.05, textAlign: "center" }}>
          STREET FIGHTER
          <div style={{ color: C.red, fontSize: 20, marginTop: 2 }}>1987</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 560, right: 46, opacity: terryIn, transform: "rotate(4deg)" }}>
        <div style={{ background: C.ink, border: `4px solid ${C.gold}`, color: C.cream, padding: "8px 16px", fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 24, lineHeight: 1.05, textAlign: "center" }}>
          FATAL FURY
          <div style={{ color: C.gold, fontSize: 20, marginTop: 2 }}>1991</div>
        </div>
      </div>

      {/* simbolo != antes da virada */}
      {t < 2.0 && (
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 1120,
            width: 150,
            height: 150,
            marginLeft: -75,
            borderRadius: "50%",
            background: C.cream,
            border: `7px solid ${C.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: '"Arial Black",Arial,sans-serif',
            fontWeight: 900,
            fontSize: 92,
            color: C.red,
            opacity: neqIn * (1 - clamp01((t - 1.85) / 0.2)),
            transform: `scale(${0.7 + 0.3 * neqIn}) rotate(${t * 10}deg)`,
            boxShadow: "0 8px 0 rgba(0,0,0,0.4)",
          }}
        >
          ≠
        </div>
      )}

      {/* titulo */}
      {titleIn > 0 && (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
          <Burst cx={540} cy={300} r={330} points={18} color="rgba(242,193,46,0.22)" stroke="transparent" strokeW={0} rotate={t * 6} opacity={titleIn} />
          <BigText
            size={186}
            color={C.gold}
            stroke={C.ink}
            strokeW={11}
            top={118}
            align="center"
            opacity={titleIn}
            style={{ transform: `scale(${1.5 - 0.5 * titleIn}) rotate(-3deg)`, transformOrigin: "50% 50%" }}
          >
            IRMÃOS
          </BigText>
          <BigText
            size={104}
            color={C.cream}
            stroke={C.ink}
            strokeW={9}
            top={318}
            align="center"
            opacity={titleIn}
            style={{ transform: `translateY(${(1 - titleIn) * 30}px) rotate(1.5deg)` }}
          >
            DE CRIAÇÃO
          </BigText>
        </div>
      )}

      {/* selo Nishiyama */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 40,
          display: "flex",
          justifyContent: "center",
          opacity: sealIn,
          transform: `translateY(${(1 - sealIn) * 40}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: C.cream,
            border: `6px solid ${C.ink}`,
            padding: "10px 22px",
            boxShadow: "0 8px 0 rgba(0,0,0,0.45)",
            transform: "rotate(-1.5deg)",
          }}
        >
          <div style={{ width: 18, height: 18, background: C.red, transform: "rotate(45deg)", border: `3px solid ${C.ink}` }} />
          <div style={{ fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 26, letterSpacing: 2, color: C.ink }}>
            TAKASHI NISHIYAMA
          </div>
        </div>
      </div>

      <Scanlines opacity={0.04} />
      <Vignette strength={0.76} />
      <Grain opacity={0.12} seed={29} />
      <CutFlash t={t} times={[0.0, 1.85]} color="#FFF3D6" />
    </SceneFrame>
  );
};
