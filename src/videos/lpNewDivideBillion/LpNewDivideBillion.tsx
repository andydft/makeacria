import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";

export const LP_NEW_DIVIDE_FPS = 30;
export const LP_NEW_DIVIDE_DUR = 45;
export const LP_NEW_DIVIDE_FRAMES = Math.ceil(LP_NEW_DIVIDE_DUR * LP_NEW_DIVIDE_FPS);

export const LpNewDivideBillion: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / LP_NEW_DIVIDE_FPS;

  const inHook = t < 3;
  const inCta = t >= 3 && t < 6.5;
  const inBody1 = t >= 6.5 && t < 18;
  const inBody2 = t >= 18 && t < 30;
  const inBody3 = t >= 30 && t < 42;
  const inEnd = t >= 42;

  return (
    <AbsoluteFill style={{ background: "#05060a" }}>
      <Audio src={staticFile("lp-new-divide-billion/voice.wav")} />

      {/* Hook 0-3s */}
      {inHook && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1a0a0a 0%, #2d1111 50%, #0a0505 100%)" }}>
          <div style={{ position: "absolute", left: "10%", top: "15%", width: 300, height: 300, borderRadius: 999, background: "#ef4444", opacity: 0.2, filter: "blur(40px)" }} />
          <div style={{ position: "absolute", right: "10%", top: "20%", width: 260, height: 260, borderRadius: 999, background: "#f97316", opacity: 0.15, filter: "blur(35px)" }} />
          <Img src={staticFile("reference/guitar-svg-reference.svg")} style={{ position: "absolute", left: 40, bottom: 200, width: 320, opacity: 0.9 }} />
          <Img src={staticFile("reference/amp-svg-reference.svg")} style={{ position: "absolute", right: 30, bottom: 180, width: 280, opacity: 0.9 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "28%", textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", color: "#fff", fontWeight: 900, fontSize: 52, lineHeight: 1.15, padding: "0 32px", textShadow: "0 8px 32px rgba(0,0,0,0.9), 0 0 40px rgba(239,68,68,0.5)" }}>
            PRIMEIRA BANDA DE ROCK A BATER 1 BILHÃO NO YOUTUBE
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: "18%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#fca5a5", fontWeight: 700, fontSize: 36, padding: "0 40px", textShadow: "0 4px 20px rgba(0,0,0,0.9)" }}>
            ...e o hit foi de um filme!
          </div>
        </AbsoluteFill>
      )}

      {/* CTA mendigagem logo após hook */}
      {inCta && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)" }}>
          <Img src={staticFile("reference/stage-svg-reference.svg")} style={{ position: "absolute", left: "50%", bottom: 0, width: 900, transform: "translateX(-50%)", opacity: 0.95 }} />
          <div style={{ position: "absolute", left: "50%", top: "18%", transform: "translateX(-50%)", width: 400, height: 400, borderRadius: 999, background: "#facc15", opacity: 0.2, filter: "blur(50px)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "30%", textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", color: "#fef08a", fontWeight: 900, fontSize: 48, lineHeight: 1.2, padding: "0 36px", textShadow: "0 6px 28px rgba(0,0,0,0.9)" }}>
            CURTE, SEGUE E COMPARTILHA!
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: "52%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#e0e7ff", fontWeight: 600, fontSize: 30, padding: "0 48px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            Ajuda o canal a crescer
          </div>
        </AbsoluteFill>
      )}

      {/* Body 1 */}
      {inBody1 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0c1929 0%, #1a2a3a 50%, #0c1929 100%)" }}>
          <Img src={staticFile("reference/drums-svg-reference.svg")} style={{ position: "absolute", right: 20, bottom: 280, width: 400, opacity: 0.95 }} />
          <Img src={staticFile("reference/keyboard-svg-reference.svg")} style={{ position: "absolute", left: 20, bottom: 320, width: 340, opacity: 0.9 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "12%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#93c5fd", fontWeight: 800, fontSize: 34, padding: "0 36px", textShadow: "0 4px 20px rgba(0,0,0,0.9)" }}>
            2009: marco histórico
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: "26%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#e5e7eb", fontWeight: 600, fontSize: 28, lineHeight: 1.4, padding: "0 48px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            Linkin Park virou a primeira banda de rock a alcançar mais de 1 bilhão de acessos no YouTube.
          </div>
        </AbsoluteFill>
      )}

      {/* Body 2 */}
      {inBody2 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1c1917 0%, #292524 50%, #1c1917 100%)" }}>
          <Img src={staticFile("reference/microphone-svg-reference.svg")} style={{ position: "absolute", left: "50%", bottom: 200, width: 200, transform: "translateX(-50%)", opacity: 0.95 }} />
          <Img src={staticFile("reference/bass-svg-reference.svg")} style={{ position: "absolute", left: 30, bottom: 260, width: 300, opacity: 0.9 }} />
          <Img src={staticFile("reference/guitar-svg-reference.svg")} style={{ position: "absolute", right: 30, bottom: 260, width: 300, opacity: 0.9 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "10%", textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", color: "#fbbf24", fontWeight: 900, fontSize: 44, padding: "0 32px", textShadow: "0 6px 24px rgba(0,0,0,0.9)" }}>
            New Divide
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: "24%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#fde68a", fontWeight: 600, fontSize: 26, lineHeight: 1.4, padding: "0 44px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            Trilha de Transformers: A Vingança dos Derrotados (2009).
          </div>
        </AbsoluteFill>
      )}

      {/* Body 3 */}
      {inBody3 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 50%, #0f0f1a 100%)" }}>
          <Img src={staticFile("reference/stage-svg-reference.svg")} style={{ position: "absolute", left: "50%", bottom: 0, width: 950, transform: "translateX(-50%)", opacity: 0.9 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "12%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#a5b4fc", fontWeight: 700, fontSize: 28, lineHeight: 1.5, padding: "0 40px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            Som pesado e direto explodiu junto com o filme. O clipe entrou para a história do rock no YouTube.
          </div>
        </AbsoluteFill>
      )}

      {/* End CTA */}
      {inEnd && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1a0a0a 0%, #450a0a 50%, #1a0a0a 100%)" }}>
          <div style={{ position: "absolute", left: "50%", top: "30%", transform: "translateX(-50%)", width: 500, height: 500, borderRadius: 999, background: "#ef4444", opacity: 0.25, filter: "blur(60px)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "35%", textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", color: "#ffffff", fontWeight: 900, fontSize: 46, lineHeight: 1.2, padding: "0 36px", textShadow: "0 8px 32px rgba(0,0,0,0.9)" }}>
            CURTE, SEGUE E COMPARTILHA
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: "58%", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#fecaca", fontWeight: 600, fontSize: 28, padding: "0 48px", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            Mais curiosidades do rock aqui
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
