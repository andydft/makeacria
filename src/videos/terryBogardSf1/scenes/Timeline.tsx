import React from "react";
import { AbsoluteFill } from "remotion";
import { BigText, C, Char, CutFlash, Grain, Halftone, SceneFrame, Scanlines, Vignette, clamp01, easeOut, rnd, smooth } from "../theme";

export const Timeline: React.FC<{ t: number }> = ({ t }) => {
  const draw = easeOut(clamp01((t - 0.15) / 1.2));
  const ryuIn = easeOut(clamp01((t - 0.45) / 0.55));
  const terryIn = easeOut(clamp01((t - 0.65) / 0.55));
  const badgeIn = easeOut(clamp01((t - 1.35) / 0.4));
  const sealIn = easeOut(clamp01((t - 2.4) / 0.45));
  const lineLen = 1120;
  const x1 = 380;
  const y1 = 1470;
  const x2 = 700;
  const y2 = 1000;

  return (
    <SceneFrame bg="#0B1224">
      <AbsoluteFill style={{ background: "linear-gradient(160deg, #0B1224 0%, #111A33 48%, #1E1020 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 72% 24%, rgba(242,193,46,0.18), transparent 46%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 22% 78%, rgba(229,52,42,0.18), transparent 46%)" }} />
      <Halftone color="rgba(255,243,214,0.09)" size={15} opacity={0.7} />

      {/* numeros fantasma */}
      <BigText size={420} color="rgba(242,193,46,0.07)" stroke="transparent" strokeW={0} top={980} left={-40} align="left" shadow={false}>
        87
      </BigText>
      <BigText size={420} color="rgba(229,52,42,0.08)" stroke="transparent" strokeW={0} top={230} right={-40} align="right" shadow={false}>
        91
      </BigText>

      <BigText size={56} color={C.cream} stroke={C.ink} strokeW={7} top={50} align="center">
        DOIS ÍCONES, UM CRIADOR
      </BigText>

      {/* linha do tempo */}
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0A0710" strokeWidth="34" strokeLinecap="round" strokeDasharray={lineLen} strokeDashoffset={lineLen * (1 - draw)} />
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.gold} strokeWidth="18" strokeLinecap="round" strokeDasharray={lineLen} strokeDashoffset={lineLen * (1 - draw)} />
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FFF3D6" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 26" strokeDashoffset={lineLen * (1 - draw)} opacity="0.7" />
        {/* seta */}
        <g opacity={draw}>
          <polygon points={`${x2 + 18},${y2 - 22} ${x2 - 34},${y2 + 16} ${x2 + 30},${y2 + 28}`} fill={C.gold} stroke="#0A0710" strokeWidth="8" strokeLinejoin="round" transform={`rotate(-4 ${x2} ${y2})`} />
        </g>
        {/* nós */}
        <g opacity={ryuIn}>
          <circle cx={x1} cy={y1} r="26" fill={C.red} stroke="#0A0710" strokeWidth="8" />
        </g>
        <g opacity={terryIn}>
          <circle cx={x2} cy={y2} r="26" fill={C.gold} stroke="#0A0710" strokeWidth="8" />
        </g>
      </svg>

      {/* card 1991 / Terry */}
      <div
        style={{
          position: "absolute",
          right: 40,
          top: 258,
          width: 330,
          height: 690,
          border: `6px solid ${C.ink}`,
          borderRadius: 18,
          background: "linear-gradient(180deg, #1A2A48 0%, #0E1A30 100%)",
          boxShadow: "0 14px 0 rgba(0,0,0,0.35)",
          transform: `translateX(${(1 - terryIn) * 380}px) rotate(1.5deg)`,
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: C.gold }} />
        <div style={{ position: "absolute", top: 22, left: 0, right: 0, textAlign: "center", fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 26, color: C.gold, letterSpacing: 2 }}>
          FATAL FURY
        </div>
        <Char pose="terry_fight" x={165} y={74} w={270} filter="drop-shadow(0 18px 22px rgba(0,0,0,0.5))" />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 12, textAlign: "center" }}>
          <div style={{ fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 44, color: C.cream, lineHeight: 1 }}>TERRY</div>
          <div style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 18, color: C.gold, letterSpacing: 3, marginTop: 4 }}>BOGARD</div>
        </div>
      </div>

      {/* card 1987 / Ryu */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 900,
          width: 330,
          height: 700,
          border: `6px solid ${C.ink}`,
          borderRadius: 18,
          background: "linear-gradient(180deg, #3A1420 0%, #1E0C16 100%)",
          boxShadow: "0 14px 0 rgba(0,0,0,0.35)",
          transform: `translateX(${(1 - ryuIn) * -380}px) rotate(-1.5deg)`,
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: C.red }} />
        <div style={{ position: "absolute", top: 22, left: 0, right: 0, textAlign: "center", fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 26, color: C.cream, letterSpacing: 1 }}>
          STREET FIGHTER
        </div>
        <Char pose="ryu_guard" x={165} y={62} w={320} filter="drop-shadow(0 18px 22px rgba(0,0,0,0.5))" />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 12, textAlign: "center" }}>
          <div style={{ fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 44, color: C.cream, lineHeight: 1 }}>RYU</div>
          <div style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 18, color: C.red, letterSpacing: 3, marginTop: 4 }}>1987</div>
        </div>
      </div>

      {/* anos grandes */}
      <BigText size={126} color={C.gold} stroke={C.ink} strokeW={9} top={120} left={30} align="left" opacity={terryIn} style={{ transform: "rotate(-3deg)" }}>
        1991
      </BigText>
      <BigText size={126} color={C.red} stroke={C.ink} strokeW={9} top={1640} left={30} align="left" opacity={ryuIn} style={{ transform: "rotate(-3deg)" }}>
        1987
      </BigText>

      {/* selo mesmo criador */}
      <div
        style={{
          position: "absolute",
          left: 400,
          top: 1120,
          opacity: badgeIn,
          transform: `scale(${0.7 + 0.3 * badgeIn}) rotate(-6deg)`,
        }}
      >
        <div
          style={{
            background: C.cream,
            border: `6px solid ${C.ink}`,
            padding: "14px 22px",
            textAlign: "center",
            boxShadow: "0 9px 0 rgba(0,0,0,0.4)",
          }}
        >
          <div style={{ fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 24, color: C.red, letterSpacing: 2 }}>MESMO</div>
          <div style={{ fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 34, color: C.ink, lineHeight: 0.95 }}>CRIADOR</div>
        </div>
      </div>

      {/* selo Nishiyama */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 62, display: "flex", justifyContent: "center", opacity: sealIn }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            border: `4px solid ${C.gold}`,
            background: "rgba(10,7,16,0.8)",
            padding: "10px 22px",
            transform: "rotate(1deg)",
          }}
        >
          <div style={{ width: 16, height: 16, background: C.gold, transform: "rotate(45deg)" }} />
          <div style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 24, letterSpacing: 4, color: C.cream }}>
            TAKASHI NISHIYAMA
          </div>
        </div>
      </div>

      <Scanlines opacity={0.04} />
      <Vignette strength={0.72} />
      <Grain opacity={0.10} seed={23} />
      <CutFlash t={t} times={[0.0]} color="#FFF3D6" />
    </SceneFrame>
  );
};
