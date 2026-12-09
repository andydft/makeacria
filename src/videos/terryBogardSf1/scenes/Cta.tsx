import React from "react";
import { AbsoluteFill } from "remotion";
import { BigText, C, Char, CutFlash, Grain, Halftone, SceneFrame, Scanlines, SpeedLines, Vignette, backOut, clamp01, easeOut, rnd, smooth } from "../theme";

export const Cta: React.FC<{ t: number }> = ({ t }) => {
  const line1 = easeOut(clamp01((t - 0.08) / 0.4));
  const line2 = backOut(clamp01((t - 0.26) / 0.45));
  const charIn = backOut(clamp01((t - 0.5) / 0.6));
  const bubbleIn = easeOut(clamp01((t - 0.95) / 0.4));
  const cardIn = easeOut(clamp01((t - 1.35) / 0.45));
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  const float = Math.sin(t * 2.1) * 8;

  return (
    <SceneFrame bg={C.ink}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 34%, #4A1018 0%, #260D18 44%, #0C0710 82%)" }} />
      <AbsoluteFill
        style={{
          background: "conic-gradient(from 200deg at 50% 78%, rgba(242,193,46,0.22) 0deg, transparent 34deg, rgba(242,193,46,0.18) 68deg, transparent 104deg, rgba(229,52,42,0.2) 140deg, transparent 180deg, rgba(242,193,46,0.16) 220deg, transparent 260deg, rgba(229,52,42,0.18) 300deg, transparent 340deg)",
          opacity: 0.8,
        }}
      />
      <Halftone color="rgba(242,193,46,0.13)" size={14} opacity={0.65} />
      <SpeedLines cx={540} cy={760} count={34} color="rgba(255,243,214,0.12)" inner={420} outer={1500} rotate={-t * 2} />

      <div style={{ position: "absolute", top: 64, left: 0, right: 0, textAlign: "center", opacity: line1 }}>
        <span
          style={{
            display: "inline-block",
            background: C.cream,
            border: `5px solid ${C.ink}`,
            color: C.ink,
            padding: "8px 20px",
            fontFamily: '"Arial Black",Arial,sans-serif',
            fontWeight: 900,
            fontSize: 24,
            letterSpacing: 4,
            transform: "rotate(-1.5deg)",
          }}
        >
          E VOCÊ?
        </span>
      </div>

      <BigText
        size={140}
        color={C.cream}
        stroke={C.ink}
        strokeW={10}
        top={124}
        align="center"
        opacity={line1}
        style={{ transform: `translateY(${(1 - line1) * -40}px) rotate(-1.5deg)` }}
      >
        COMENTA
      </BigText>
      <BigText
        size={208}
        color={C.gold}
        stroke={C.ink}
        strokeW={11}
        top={246}
        align="center"
        opacity={line2}
        style={{ transform: `scale(${0.6 + 0.4 * line2}) rotate(2deg)`, transformOrigin: "50% 50%" }}
      >
        AÍ!
      </BigText>

      {/* pergunta */}
      <div
        style={{
          position: "absolute",
          top: 476,
          left: 90,
          right: 90,
          opacity: bubbleIn,
          transform: `scale(${0.85 + 0.15 * bubbleIn})`,
        }}
      >
        <div
          style={{
            background: C.cream,
            border: `6px solid ${C.ink}`,
            borderRadius: 26,
            padding: "16px 24px",
            textAlign: "center",
            fontFamily: '"Trebuchet MS",Arial,sans-serif',
            fontWeight: 900,
            fontSize: 30,
            lineHeight: 1.2,
            color: C.ink,
            boxShadow: "0 9px 0 rgba(0,0,0,0.35)",
          }}
        >
          VOCÊ JÁ TINHA PERCEBIDO ESSA SEMELHANÇA?
        </div>
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -22,
            marginLeft: -18,
            width: 0,
            height: 0,
            borderLeft: "18px solid transparent",
            borderRight: "18px solid transparent",
            borderTop: `22px solid ${C.ink}`,
          }}
        />
      </div>

      {/* Terry */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: clamp01((t - 0.35) / 0.25),
          transform: `translateY(${(1 - charIn) * 220 + float}px) scale(${0.9 + 0.1 * charIn})`,
          transformOrigin: "50% 100%",
        }}
      >
        <Char pose="terry_cta" x={540} y={720} w={570} filter="drop-shadow(0 26px 36px rgba(0,0,0,0.6))" />
      </div>

      {/* card de comentário */}
      <div
        style={{
          position: "absolute",
          right: 46,
          bottom: 210,
          width: 330,
          opacity: cardIn,
          transform: `translateY(${(1 - cardIn) * 50}px) rotate(3deg)`,
          zIndex: 5,
        }}
      >
        <div
          style={{
            background: C.cream,
            border: `5px solid ${C.ink}`,
            borderRadius: 18,
            padding: "14px 16px",
            boxShadow: "0 10px 0 rgba(0,0,0,0.4)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.red, border: `4px solid ${C.ink}`, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ height: 10, borderRadius: 5, background: "#D9C7A4", marginBottom: 7 }} />
              <div style={{ height: 10, borderRadius: 5, background: "#D9C7A4", width: "70%" }} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <div
              style={{
                background: C.gold,
                border: `4px solid ${C.ink}`,
                borderRadius: 10,
                padding: "4px 12px",
                fontFamily: '"Arial Black",Arial,sans-serif',
                fontWeight: 900,
                fontSize: 18,
                color: C.ink,
                opacity: 0.55 + 0.45 * pulse,
              }}
            >
              ENVIAR
            </div>
          </div>
        </div>
      </div>

      {/* assinatura */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 54, textAlign: "center", opacity: cardIn }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 16, height: 16, background: C.red, border: `3px solid ${C.cream}`, transform: "rotate(45deg)" }} />
          <span style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 22, letterSpacing: 4, color: C.cream }}>
            JUNIOR · CURIOSIDADES DE GAMES
          </span>
        </div>
      </div>

      <Scanlines opacity={0.04} />
      <Vignette strength={0.8} />
      <Grain opacity={0.12} seed={31} />
      <CutFlash t={t} times={[0.0]} color="#FFF3D6" />
    </SceneFrame>
  );
};
