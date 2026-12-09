import React from "react";
import { AbsoluteFill } from "remotion";
import { Arrow, BigText, Burst, C, Char, CutFlash, Grain, Halftone, SceneFrame, Scanlines, SpeedLines, Vignette, clamp01, easeOut, rnd, smooth } from "../theme";

const Wall: React.FC<{ t: number }> = ({ t }) => {
  const rows = 26;
  const cols = 9;
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="wallBase" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4A1E1A" />
          <stop offset="55%" stopColor="#341414" />
          <stop offset="100%" stopColor="#1C0B10" />
        </linearGradient>
        <radialGradient id="spot" cx="30%" cy="18%" r="80%">
          <stop offset="0%" stopColor="rgba(255,224,138,0.42)" />
          <stop offset="45%" stopColor="rgba(240,120,42,0.16)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        <linearGradient id="brickA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8A3A2A" />
          <stop offset="100%" stopColor="#5C221C" />
        </linearGradient>
        <linearGradient id="brickB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A3024" />
          <stop offset="100%" stopColor="#4A1A18" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#wallBase)" />
      {Array.from({ length: rows }).map((_, r) => {
        const offset = r % 2 === 0 ? 0 : 62;
        return Array.from({ length: cols + 1 }).map((_, c) => {
          const x = c * 124 - 62 + offset;
          const y = r * 74 - 10;
          const w = 116;
          const h = 64;
          return (
            <g key={`${r}-${c}`}>
              <rect x={x} y={y} width={w} height={h} rx="4" fill={rnd(r * 17 + c * 5) > 0.5 ? "url(#brickA)" : "url(#brickB)"} stroke="#241010" strokeWidth="4" />
              <rect x={x + 6} y={y + 6} width={w - 12} height="7" fill="#B05A42" opacity="0.22" />
              {rnd(r * 31 + c * 13) > 0.72 && (
                <rect x={x + 14 + rnd(r + c) * 40} y={y + 24 + rnd(r * 3 + c) * 20} width="18" height="7" rx="3" fill="#2A0E12" opacity="0.5" />
              )}
            </g>
          );
        });
      })}
      <rect width="1080" height="1920" fill="url(#spot)" opacity={0.9 + Math.sin(t * 1.6) * 0.08} />
      {/* rachaduras */}
      <g stroke="#1A080C" strokeWidth="5" fill="none" opacity="0.85">
        <path d="M790 900 L742 860 L706 812 L712 754" />
        <path d="M790 900 L840 872 L892 826 L930 776" />
        <path d="M790 900 L800 966 L770 1024 L792 1082" />
        <path d="M790 900 L730 938 L686 930 L640 960" />
        <path d="M712 754 L690 720 M930 776 L960 748 M792 1082 L820 1130 M640 960 L610 990" strokeWidth="3" />
      </g>
    </svg>
  );
};

export const BrickWall: React.FC<{ t: number }> = ({ t }) => {
  const punchIn = easeOut(clamp01((t - 0.55) / 0.55));
  const impact = clamp01((t - 1.6) / 0.18);
  const impactFade = 1 - clamp01((t - 1.8) / 0.7);
  const turned = t >= 3.62;
  const turnFlash = t >= 3.62 && t < 3.82;
  const backIn = easeOut(clamp01((t - 3.65) / 0.5));
  const callout = easeOut(clamp01((t - 4.95) / 0.45));
  const shake = t > 1.6 && t < 2.03 ? Math.sin(t * 150) * 16 * (1 - (t - 1.6) / 0.43) : 0;
  const titleIn = easeOut(clamp01(t / 0.5));
  const jacketPulse = 0.5 + 0.5 * Math.sin(t * 4.2);

  return (
    <SceneFrame bg="#1C0B10">
      <AbsoluteFill style={{ transform: `translateX(${shake}px) translateY(${shake * 0.4}px) scale(1.02)` }}>
        <Wall t={t} />

        {/* spotlight extra */}
        <AbsoluteFill style={{ background: "radial-gradient(circle at 34% 26%, rgba(255,224,138,0.20), transparent 42%)", mixBlendMode: "screen" }} />

        {/* titulo */}
        <div style={{ opacity: titleIn, transform: `translateY(${(1 - titleIn) * -30}px)` }}>
          <BigText size={78} color={C.cream} stroke={C.ink} strokeW={8} top={92} align="center">
            O CARA MISTERIOSO
          </BigText>
          <BigText size={54} color={C.gold} stroke={C.ink} strokeW={7} top={176} align="center">
            DA ABERTURA
          </BigText>
        </div>

        <div
          style={{
            position: "absolute",
            top: 250,
            left: 60,
            opacity: titleIn,
            fontFamily: '"Trebuchet MS",Arial,sans-serif',
            fontWeight: 900,
            fontSize: 22,
            letterSpacing: 4,
            color: "rgba(255,243,214,0.72)",
          }}
        >
          ▶ STREET FIGHTER · 1987
        </div>

        {/* soco */}
        {!turned && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateX(${(1 - punchIn) * -360}px)`,
              opacity: clamp01((t - 0.5) / 0.2),
            }}
          >
            <Char pose="misterioso_soco" x={380} y={470} w={900} filter="drop-shadow(0 26px 34px rgba(0,0,0,0.55))" />
          </div>
        )}

        {/* impacto */}
        {impact > 0 && impactFade > 0 && (
          <AbsoluteFill style={{ opacity: impactFade, pointerEvents: "none" }}>
            <Burst cx={790} cy={905} r={160 + 90 * impact} points={16} color={C.gold} stroke={C.ink} strokeW={9} rotate={12} opacity={0.95} />
            <Burst cx={790} cy={905} r={90 + 40 * impact} points={12} color="#FFF3D6" stroke="transparent" strokeW={0} rotate={-8} />
            <SpeedLines cx={790} cy={905} count={30} color="rgba(255,224,138,0.55)" inner={130} outer={720} />
            {/* cacos */}
            {Array.from({ length: 16 }).map((_, i) => {
              const a = -1.6 + rnd(i + 2) * 3.2;
              const sp = 300 + rnd(i + 9) * 520;
              const tt = Math.max(0, t - 1.6);
              const x = 790 + Math.cos(a) * sp * tt;
              const y = 905 + Math.sin(a) * sp * tt + 900 * tt * tt;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: x,
                    top: y,
                    width: 18 + rnd(i) * 26,
                    height: 12 + rnd(i + 4) * 18,
                    background: i % 3 === 0 ? "#8A3A2A" : "#5C221C",
                    border: "3px solid #1A080C",
                    transform: `rotate(${rnd(i + 7) * 360 + tt * 400}deg)`,
                    opacity: 1 - clamp01(tt / 1.1),
                  }}
                />
              );
            })}
          </AbsoluteFill>
        )}

        {/* costas */}
        {turned && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: backIn,
              transform: `translateY(${(1 - backIn) * 70}px) scale(${0.96 + 0.04 * backIn})`,
            }}
          >
            <Char pose="misterioso_costas" x={540} y={380} w={780} filter="drop-shadow(0 26px 38px rgba(0,0,0,0.6))" />
            {/* destaque da jaqueta */}
            <div
              style={{
                position: "absolute",
                left: 320,
                top: 1030,
                width: 440,
                height: 220,
                border: `5px dashed ${C.gold}`,
                borderRadius: 18,
                opacity: callout * (0.75 + 0.25 * jacketPulse),
                boxShadow: `0 0 34px rgba(242,193,46,${0.25 + 0.25 * jacketPulse})`,
                borderWidth: 6,
              }}
            />
          </div>
        )}

        {/* seta + legenda */}
        {callout > 0 && (
          <>
            <Arrow x1={820} y1={800} x2={700} y2={1030} color={C.gold} width={10} head={26} opacity={callout} />
            <div
              style={{
                position: "absolute",
                top: 700,
                right: 60,
                width: 210,
                opacity: callout,
                transform: `translateX(${(1 - callout) * 60}px)`,
              }}
            >
              <div
                style={{
                  background: C.ink,
                  border: `4px solid ${C.gold}`,
                  padding: "10px 12px",
                  color: C.cream,
                  fontFamily: '"Arial Black",Arial,sans-serif',
                  fontWeight: 900,
                  fontSize: 24,
                  lineHeight: 1.05,
                  textAlign: "center",
                  transform: "rotate(2deg)",
                  boxShadow: "0 7px 0 rgba(0,0,0,0.4)",
                }}
              >
                O NOME NA
                <br />
                JAQUETA
              </div>
            </div>
          </>
        )}

      </AbsoluteFill>

      <Halftone color="rgba(255,243,214,0.07)" size={14} opacity={0.55} />
      <Scanlines opacity={0.05} />
      <Vignette strength={0.92} />
      <Grain opacity={0.16} seed={13} />
      <CutFlash t={t} times={[0.0, 3.62]} color={turnFlash ? "#FFF3D6" : "#FFE08A"} />
    </SceneFrame>
  );
};
