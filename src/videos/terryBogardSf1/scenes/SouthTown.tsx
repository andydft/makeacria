import React from "react";
import { AbsoluteFill } from "remotion";
import { BigText, C, Char, CutFlash, Grain, Halftone, SceneFrame, Scanlines, Vignette, clamp01, easeOut, rnd, smooth } from "../theme";

const BUILDINGS_BACK = Array.from({ length: 18 }).map((_, i) => {
  const w = 50 + rnd(i + 2) * 80;
  return { x: i * 64 - 20, w, h: 120 + rnd(i + 11) * 300, y: 0 };
});
const BUILDINGS_MID = Array.from({ length: 12 }).map((_, i) => {
  const w = 70 + rnd(i + 31) * 110;
  return { x: i * 96 - 30, w, h: 180 + rnd(i + 41) * 260 };
});

const Skyline: React.FC<{ t: number }> = ({ t }) => {
  const drift = t * 1.4;
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#24133F" />
          <stop offset="34%" stopColor="#5B2456" />
          <stop offset="58%" stopColor="#B23A4A" />
          <stop offset="74%" stopColor="#E86A3A" />
          <stop offset="86%" stopColor="#F5A34C" />
          <stop offset="100%" stopColor="#F7C978" />
        </linearGradient>
        <linearGradient id="tower" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#120B1E" />
          <stop offset="55%" stopColor="#241333" />
          <stop offset="100%" stopColor="#3A1A3E" />
        </linearGradient>
        <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241626" />
          <stop offset="100%" stopColor="#120B16" />
        </linearGradient>
        <radialGradient id="sunGlow">
          <stop offset="0%" stopColor="rgba(255,224,138,0.95)" />
          <stop offset="60%" stopColor="rgba(255,180,90,0.35)" />
          <stop offset="100%" stopColor="rgba(255,140,70,0)" />
        </radialGradient>
      </defs>

      <rect width="1080" height="1920" fill="url(#sky)" />

      {/* sol */}
      <g transform={`translate(0 ${-t * 3})`}>
        <circle cx="540" cy="1010" r="420" fill="url(#sunGlow)" opacity="0.8" />
        <circle cx="540" cy="1010" r="238" fill="#FFD98A" />
        <circle cx="540" cy="1010" r="238" fill="#F7A24A" opacity="0.35" />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x="270" y={880 + i * 34} width="540" height={8 + i * 2.2} fill="#B23A4A" opacity={0.55 - i * 0.05} />
        ))}
      </g>

      {/* predios distantes */}
      <g transform={`translate(0 ${-drift * 0.4})`} opacity="0.72">
        {BUILDINGS_BACK.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={1250 - b.h} width={b.w} height={b.h + 260} fill="#3A1E44" />
            {Array.from({ length: Math.max(2, Math.floor(b.h / 46)) }).map((_, j) => (
              <rect key={j} x={b.x + 10 + (j % 3) * 14} y={1260 - b.h + j * 42} width={7} height={12} fill="#F2C12E" opacity={rnd(i * 9 + j) > 0.45 ? 0.55 : 0.16} />
            ))}
          </g>
        ))}
      </g>

      {/* predios medios */}
      <g transform={`translate(0 ${-drift * 0.7})`}>
        {BUILDINGS_MID.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={1380 - b.h} width={b.w} height={b.h + 200} fill={i % 2 === 0 ? "#2A1638" : "#33193D"} />
            <rect x={b.x} y={1380 - b.h} width={b.w} height="10" fill="#4A2450" />
            {Array.from({ length: Math.max(3, Math.floor(b.h / 40)) }).map((_, j) => (
              <rect
                key={j}
                x={b.x + 12 + (j % 4) * 20}
                y={1396 - b.h + j * 36}
                width={8}
                height={11}
                fill={rnd(i * 13 + j * 3) > 0.55 ? "#FFD98A" : "#6B3A5A"}
                opacity={rnd(i * 17 + j) > 0.35 ? 0.85 : 0.28}
              />
            ))}
          </g>
        ))}
      </g>

      {/* torre Geese */}
      <g transform={`translate(0 ${-drift * 0.55})`}>
        <rect x="770" y="560" width="196" height="880" fill="url(#tower)" stroke="#0D0814" strokeWidth="8" />
        <rect x="748" y="548" width="240" height="26" fill="#0D0814" />
        <line x1="868" y1="548" x2="868" y2="468" stroke="#0D0814" strokeWidth="8" />
        <circle cx="868" cy="464" r="13" fill="#E5342A" stroke="#0D0814" strokeWidth="6" />
        {Array.from({ length: 7 }).map((_, r) =>
          Array.from({ length: 4 }).map((_, c) => (
            <rect
              key={`${r}-${c}`}
              x={790 + c * 44}
              y={620 + r * 96}
              width="24"
              height="34"
              fill={rnd(r * 7 + c * 3) > 0.4 ? "#F2C12E" : "#3A1A3E"}
              opacity={rnd(r * 11 + c) > 0.3 ? 0.9 : 0.3}
            />
          ))
        )}
        <rect x="770" y="1340" width="196" height="100" fill="#120B1E" />
        <rect x="792" y="1360" width="152" height="12" fill="#E5342A" opacity="0.65" />
      </g>

      {/* telhado em primeiro plano */}
      <g transform={`translate(0 ${drift * 0.25})`}>
        <rect x="-40" y="1812" width="1160" height="180" fill="url(#roof)" />
        <rect x="-40" y="1806" width="1160" height="14" fill="#3A2440" />
        <rect x="-40" y="1820" width="1160" height="6" fill="#0A0710" opacity="0.8" />
        {/* grades */}
        <g stroke="#0D0814" strokeWidth="9">
          <line x1="0" y1="1730" x2="1080" y2="1730" />
          <line x1="60" y1="1812" x2="60" y2="1700" />
          <line x1="240" y1="1812" x2="240" y2="1700" />
          <line x1="420" y1="1812" x2="420" y2="1700" />
          <line x1="660" y1="1812" x2="660" y2="1700" />
          <line x1="840" y1="1812" x2="840" y2="1700" />
          <line x1="1020" y1="1812" x2="1020" y2="1700" />
        </g>
        <rect x="60" y="1700" width="960" height="8" fill="#3A2440" stroke="#0D0814" strokeWidth="5" />
        {/* ar-condicionado */}
        <g>
          <rect x="70" y="1630" width="150" height="100" rx="8" fill="#241626" stroke="#0D0814" strokeWidth="8" />
          <rect x="88" y="1650" width="114" height="12" fill="#0D0814" />
          <rect x="88" y="1674" width="114" height="12" fill="#0D0814" />
          <circle cx="196" cy="1710" r="8" fill="#E5342A" />
        </g>
        {/* placa SOUTH TOWN removida para nao competir com o selo SNK */}
      </g>
    </svg>
  );
};

export const SouthTown: React.FC<{ t: number }> = ({ t }) => {
  const enter = (d: number) => easeOut(clamp01((t - d) / 0.45));
  const titleIn = enter(0.08);
  const subIn = enter(0.35);
  const snkIn = enter(0.6);
  const terryIn = clamp01((t - 2.7) / 0.8);
  const targetIn = clamp01((t - 5.8) / 0.4);
  const titleOut = 1 - clamp01((t - 5.4) / 0.5);
  const pointing = t >= 5.75;
  const bob = Math.sin(t * 2.0) * 8;
  const zoom = 1 + smooth(t / 9.05) * 0.06;
  const shake = t > 5.8 && t < 6.05 ? Math.sin(t * 120) * 10 : 0;

  return (
    <SceneFrame bg={C.purpleDeep}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 70%" }}>
        <Skyline t={t} />
        {/* passaros */}
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {Array.from({ length: 5 }).map((_, i) => {
            const x = 120 + i * 120 + Math.sin(t * 0.7 + i) * 18;
            const y = 380 + i * 32 + Math.cos(t * 0.9 + i) * 8;
            return (
              <path key={i} d={`M${x - 16} ${y} q8 -9 16 0 q8 -9 16 0`} fill="none" stroke="#1B0F2A" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
            );
          })}
        </svg>

        {/* Terry */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: clamp01((t - 2.55) / 0.2),
            transform: `translateY(${(1 - terryIn) * 260 + bob}px) translateX(${shake}px)`,
          }}
        >
          <Char
            pose={pointing ? "terry_point" : "terry_neutral"}
            x={470}
            y={700}
            w={560}
            filter="drop-shadow(0 24px 30px rgba(0,0,0,0.5))"
          />
        </div>

        {/* titulo 1991 */}
        <div style={{ position: "absolute", inset: 0, opacity: titleOut }}>
          <BigText
            size={220}
            color={C.gold}
            stroke={C.ink}
            strokeW={11}
            top={120}
            align="center"
            opacity={titleIn}
            style={{ transform: `scale(${1.7 - 0.7 * titleIn}) rotate(-2deg)`, transformOrigin: "50% 50%" }}
          >
            1991
          </BigText>
          <BigText
            size={96}
            color={C.cream}
            stroke={C.ink}
            strokeW={9}
            top={348}
            align="center"
            opacity={subIn}
            style={{ transform: `translateY(${(1 - subIn) * 30}px) rotate(1.5deg)` }}
          >
            FATAL FURY
          </BigText>
          <div
            style={{
              position: "absolute",
              top: 456,
              left: 0,
              right: 0,
              textAlign: "center",
              opacity: subIn * 0.95,
              fontFamily: '"Trebuchet MS",Arial,sans-serif',
              fontWeight: 900,
              fontSize: 24,
              letterSpacing: 7,
              color: C.cream,
            }}
          >
            KING OF FIGHTERS
          </div>
        </div>

        {/* selo SNK */}
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 50,
            opacity: snkIn,
            transform: `translateX(${(1 - snkIn) * -70}px)`,
          }}
        >
          <div
            style={{
              background: C.red,
              color: C.cream,
              border: `5px solid ${C.ink}`,
              borderRadius: 8,
              padding: "8px 18px",
              fontFamily: '"Arial Black",Arial,sans-serif',
              fontWeight: 900,
              fontSize: 36,
              letterSpacing: 3,
              boxShadow: "0 7px 0 rgba(0,0,0,0.4)",
              transform: "rotate(-3deg)",
            }}
          >
            SNK
          </div>
          <div style={{ marginTop: 8, fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 16, letterSpacing: 2, color: C.cream, opacity: 0.9 }}>
            SOUTH TOWN · 1991
          </div>
        </div>

        {/* nome do Terry */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 96,
            textAlign: "center",
            opacity: clamp01((t - 3.5) / 0.4) * (1 - targetIn),
            transform: `translateY(${(1 - clamp01((t - 3.5) / 0.4)) * 26}px)`,
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: C.ink,
              border: `5px solid ${C.gold}`,
              padding: "14px 34px",
              fontFamily: '"Arial Black",Arial,sans-serif',
              fontWeight: 900,
              fontSize: 54,
              letterSpacing: 2,
              color: C.cream,
              transform: "rotate(-1deg)",
              boxShadow: "0 8px 0 rgba(0,0,0,0.4)",
            }}
          >
            ★ TERRY BOGARD ★
          </span>
        </div>

        {/* alvo Geese */}
        <div
          style={{
            position: "absolute",
            top: 520,
            right: 40,
            opacity: targetIn,
            transform: `scale(${0.8 + 0.2 * targetIn}) rotate(4deg)`,
            transformOrigin: "100% 50%",
          }}
        >
          <div
            style={{
              background: "rgba(92,15,18,0.94)",
              border: `5px solid ${C.cream}`,
              padding: "12px 18px",
              color: C.cream,
              fontFamily: '"Arial Black",Arial,sans-serif',
              fontWeight: 900,
              lineHeight: 1.05,
              textAlign: "right",
              boxShadow: "0 8px 0 rgba(0,0,0,0.45)",
            }}
          >
            <div style={{ fontSize: 24, letterSpacing: 3, color: C.gold }}>ALVO</div>
            <div style={{ fontSize: 38 }}>GEESE</div>
            <div style={{ fontSize: 38 }}>HOWARD</div>
          </div>
        </div>

        {/* retícula na torre */}
        {targetIn > 0.1 && (
          <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: targetIn, pointerEvents: "none" }}>
            <g transform={`rotate(${t * 12} 868 780)`}>
              <circle cx="868" cy="780" r="112" fill="none" stroke="#E5342A" strokeWidth="6" strokeDasharray="18 14" />
              <circle cx="868" cy="780" r="74" fill="none" stroke="#FFF3D6" strokeWidth="3" opacity="0.7" />
            </g>
            <line x1="868" y1="650" x2="868" y2="700" stroke="#E5342A" strokeWidth="7" />
            <line x1="868" y1="860" x2="868" y2="910" stroke="#E5342A" strokeWidth="7" />
            <line x1="738" y1="780" x2="788" y2="780" stroke="#E5342A" strokeWidth="7" />
            <line x1="948" y1="780" x2="998" y2="780" stroke="#E5342A" strokeWidth="7" />
          </svg>
        )}
      </AbsoluteFill>

      <Halftone color="rgba(255,243,214,0.10)" size={16} opacity={0.5} />
      <Scanlines opacity={0.04} />
      <Vignette strength={0.62} />
      <Grain opacity={0.11} seed={7} />
      <CutFlash t={t} times={[0.0, 5.75]} color="#FFF3D6" />
    </SceneFrame>
  );
};
