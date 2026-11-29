import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";

export const LP_ITE_FPS = 30;
export const LP_ITE_DUR = 50;
export const LP_ITE_FRAMES = Math.ceil(LP_ITE_DUR * LP_ITE_FPS);

export const LpInTheEndRefrain: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / LP_ITE_FPS;

  const inHook = t < 3.5;
  const inCta = t >= 3.5 && t < 7;
  const inB1 = t >= 7 && t < 18;
  const inB2 = t >= 18 && t < 30;
  const inB3 = t >= 30 && t < 42;
  const inEnd = t >= 42;

  return (
    <AbsoluteFill style={{ background: "#05060a" }}>
      <Audio src={staticFile("lp-in-the-end-refrain/voice.wav")} />

      {inHook && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0b1220 0%, #1e293b 50%, #0b1220 100%)" }}>
          <div style={{ position: "absolute", left: "15%", top: "18%", width: 280, height: 280, borderRadius: 999, background: "#6366f1", opacity: 0.2, filter: "blur(40px)" }} />
          <div style={{ position: "absolute", right: "12%", top: "22%", width: 260, height: 260, borderRadius: 999, background: "#22d3ee", opacity: 0.15, filter: "blur(35px)" }} />
          <Img src={staticFile("reference/microphone-svg-reference.svg")} style={{ position: "absolute", left: "50%", bottom: 160, width: 220, transform: "translateX(-50%)", opacity: 0.95 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "22%", textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", color: "#fff", fontWeight: 900, fontSize: 46, lineHeight: 1.2, padding: "0 28px", textShadow: "0 8px 32px rgba(0,0,0,0.9)" }}>
            O REFRÃO DE IN THE END
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: "42%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#c7d2fe", fontWeight: 700, fontSize: 34, padding: "0 36px", textShadow: "0 4px 20px rgba(0,0,0,0.9)" }}>
            quase não virou o que você canta até hoje…
          </div>
        </AbsoluteFill>
      )}

      {inCta && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #111827 0%, #1f2937 50%, #111827 100%)" }}>
          <Img src={staticFile("reference/stage-svg-reference.svg")} style={{ position: "absolute", left: "50%", bottom: 0, width: 900, transform: "translateX(-50%)", opacity: 0.9 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "30%", textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", color: "#fef08a", fontWeight: 900, fontSize: 44, lineHeight: 1.2, padding: "0 36px", textShadow: "0 6px 28px rgba(0,0,0,0.9)" }}>
            CURTE, SEGUE E COMPARTILHA
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: "52%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#e5e7eb", fontWeight: 600, fontSize: 28, padding: "0 48px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            Ajuda o canal a crescer
          </div>
        </AbsoluteFill>
      )}

      {inB1 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0c1929 0%, #1a2a3a 50%, #0c1929 100%)" }}>
          <Img src={staticFile("reference/guitar-svg-reference.svg")} style={{ position: "absolute", left: 30, bottom: 220, width: 280, opacity: 0.9 }} />
          <Img src={staticFile("reference/bass-svg-reference.svg")} style={{ position: "absolute", right: 30, bottom: 220, width: 280, opacity: 0.9 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "14%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#93c5fd", fontWeight: 800, fontSize: 32, padding: "0 36px", textShadow: "0 4px 20px rgba(0,0,0,0.9)" }}>
            2000 · Hybrid Theory
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: "28%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#e5e7eb", fontWeight: 600, fontSize: 26, lineHeight: 1.45, padding: "0 44px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            In the End virou um dos maiores hinos do rock dos anos 2000.
          </div>
        </AbsoluteFill>
      )}

      {inB2 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1c1917 0%, #292524 50%, #1c1917 100%)" }}>
          <Img src={staticFile("reference/drums-svg-reference.svg")} style={{ position: "absolute", right: 20, bottom: 260, width: 380, opacity: 0.9 }} />
          <Img src={staticFile("reference/keyboard-svg-reference.svg")} style={{ position: "absolute", left: 20, bottom: 280, width: 320, opacity: 0.9 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "16%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#fcd34d", fontWeight: 700, fontSize: 28, lineHeight: 1.45, padding: "0 40px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            A banda ajustou estrutura e andamento até achar o peso certo entre rap, rock e melodia.
          </div>
        </AbsoluteFill>
      )}

      {inB3 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 50%, #0f0f1a 100%)" }}>
          <Img src={staticFile("reference/microphone-svg-reference.svg")} style={{ position: "absolute", left: "50%", bottom: 200, width: 200, transform: "translateX(-50%)", opacity: 0.95 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "18%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#a5b4fc", fontWeight: 700, fontSize: 28, lineHeight: 1.45, padding: "0 40px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            O refrão marcante virou a parte mais lembrada — e a faixa estourou pelo mundo.
          </div>
        </AbsoluteFill>
      )}

      {inEnd && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1a0a0a 0%, #450a0a 50%, #1a0a0a 100%)" }}>
          <div style={{ position: "absolute", left: "50%", top: "32%", transform: "translateX(-50%)", width: 480, height: 480, borderRadius: 999, background: "#ef4444", opacity: 0.22, filter: "blur(55px)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "38%", textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", color: "#ffffff", fontWeight: 900, fontSize: 40, lineHeight: 1.2, padding: "0 36px", textShadow: "0 8px 32px rgba(0,0,0,0.9)" }}>
            SEGUE O CANAL
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: "56%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#fecaca", fontWeight: 600, fontSize: 26, padding: "0 48px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            Mais histórias do Linkin Park
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
