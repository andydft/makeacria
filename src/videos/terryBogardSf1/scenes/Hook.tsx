import React from "react";
import { AbsoluteFill } from "remotion";
import { BigText, C, Char, Grain, Halftone, SceneFrame, Scanlines, SpeedLines, Vignette, backOut, clamp01, easeOut, rnd, smooth } from "../theme";

export const Hook: React.FC<{ t: number }> = ({ t }) => {
  const enter = (delay: number, speed = 1) => easeOut(clamp01((t - delay) / (0.42 * speed)));
  const title1 = 1;
  const title2 = enter(0.2);
  const title3 = enter(0.34);
  const charIn = backOut(clamp01((t - 0.6) / 0.65));
  const float = Math.sin(t * 2.2) * 10;
  const shake = t < 0.9 ? Math.sin(t * 90) * (1 - t / 0.9) * 18 : 0;
  const glitch = (t > 1.9 && t < 2.05) || (t > 3.1 && t < 3.2) || (t > 3.85 && t < 3.92);

  return (
    <SceneFrame bg={C.ink}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #4A1018 0%, #260D18 42%, #120A12 78%, #0A0710 100%)" }} />
      {/* raios diagonais */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(118deg, rgba(229,52,42,0.20) 0px, rgba(229,52,42,0.20) 26px, transparent 26px, transparent 92px)",
          opacity: 0.55,
        }}
      />
      <Halftone color="rgba(242,193,46,0.16)" size={14} opacity={0.7} />
      <SpeedLines cx={540} cy={1020} count={38} color="rgba(255,243,214,0.13)" inner={420} outer={1500} rotate={t * 2} />
      <Vignette strength={0.85} />

      {/* interrogacao gigante */}
      <BigText
        size={760}
        color="rgba(229,52,42,0.28)"
        stroke="rgba(23,16,24,0.35)"
        strokeW={14}
        top={250}
        left={70}
        align="left"
        rotate={-8}
        opacity={0.9}
        shadow={false}
      >
        ?
      </BigText>

      <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
        {/* selo do canal */}
        <div
          style={{
            position: "absolute",
            top: 86,
            left: 62,
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: enter(0.02),
            transform: `translateY(${(1 - enter(0.02)) * -30}px)`,
          }}
        >
          <div style={{ width: 18, height: 18, background: C.red, border: `4px solid ${C.ink}`, transform: "rotate(45deg)" }} />
          <div style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 24, letterSpacing: 4, color: C.cream }}>
            JUNIOR · CURIOSIDADES DE GAMES
          </div>
        </div>

        {/* titulo */}
        <BigText
          size={104}
          color={C.cream}
          stroke={C.ink}
          strokeW={9}
          top={170}
          align="center"
          opacity={title1}
          style={{ transform: "rotate(-2deg)" }}
        >
          TERRY BOGARD
        </BigText>
        <BigText
          size={92}
          color={C.cream}
          stroke={C.ink}
          strokeW={8}
          top={292}
          align="center"
          opacity={title2}
          style={{ transform: `translateX(${(1 - title2) * -80}px) rotate(1.5deg)` }}
        >
          NO STREET
        </BigText>
        <BigText
          size={168}
          color={C.gold}
          stroke={C.ink}
          strokeW={10}
          top={382}
          align="center"
          opacity={title3}
          style={{ transform: `scale(${lerpScale(1.55, 1, title3)}) rotate(-3deg)`, transformOrigin: "50% 50%" }}
        >
          FIGHTER?
        </BigText>

        <div
          style={{
            position: "absolute",
            top: 612,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: enter(0.7),
            transform: `translateY(${(1 - enter(0.7)) * 24}px)`,
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: C.ink,
              color: C.cream,
              border: `4px solid ${C.gold}`,
              padding: "12px 26px",
              fontFamily: '"Arial Black",Arial,sans-serif',
              fontWeight: 900,
              fontSize: 30,
              letterSpacing: 2,
              transform: "rotate(-1.5deg)",
            }}
          >
            ANTES DO FATAL FURY EXISTIR
          </span>
        </div>

        {/* Terry */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateY(${(1 - charIn) * 240 + float}px) scale(${0.86 + 0.14 * charIn})`,
            transformOrigin: "50% 100%",
            opacity: clamp01((t - 0.55) / 0.25),
          }}
        >
          <Char pose="terry_surprised" x={540} y={790} w={660} filter="drop-shadow(0 26px 40px rgba(0,0,0,0.55))" />
        </div>

        {/* faixa inferior */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 54,
            textAlign: "center",
            opacity: enter(1.05),
          }}
        >
          <span style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 700, fontSize: 24, letterSpacing: 3, color: "rgba(255,243,214,0.72)" }}>
            UMA CURIOSIDADE DE GAMES · 01
          </span>
        </div>
      </div>

      {glitch && (
        <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
          {Array.from({ length: 5 }).map((_, i) => {
            const w = 60 + rnd(i + Math.round(t * 10)) * 260;
            const x = rnd(i + 3 + Math.round(t * 10)) * 1080;
            const y = rnd(i + 9 + Math.round(t * 10)) * 1920;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  width: w,
                  height: 4 + rnd(i + 5) * 8,
                  background: i % 3 === 0 ? C.cyan : i % 3 === 1 ? C.red : C.cream,
                  opacity: 0.5,
                }}
              />
            );
          })}
        </AbsoluteFill>
      )}

      <Scanlines opacity={0.05} />
      <Grain opacity={0.13} seed={4} />
    </SceneFrame>
  );
};

const lerpScale = (a: number, b: number, t: number) => a + (b - a) * smooth(t);
