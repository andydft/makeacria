import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { DjRefSvg } from "./DjRefSvg";
import { DjConsoleSvg } from "./DjConsoleSvg";
import { MikeRefSvg } from "./MikeRefSvg";

export const LPDJ_FPS = 30;
export const LPDJ_DUR = 65;
export const LPDJ_FRAMES = Math.ceil(LPDJ_DUR * LPDJ_FPS);

export const LpDjJoeHahnOrigin: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / LPDJ_FPS;

  const blinkCycle = frame % 95;
  const eyeOpen = blinkCycle > 89 && blinkCycle < 94 ? 0.08 : 1;
  const bob = Math.sin(frame * 0.05) * -2;
  const headBob = Math.sin(frame * 0.045) * 1.5;
  const scratchArm = Math.sin(frame * 0.18) * 8; // arm scratch motion
  const consoleSpin = frame * 0.6;

  const inS1 = t >= 0 && t < 7.5;
  const inS2 = t >= 7.5 && t < 15;
  const inS3 = t >= 15 && t < 23;
  const inS4 = t >= 23 && t < 31.5;
  const inS5 = t >= 31.5 && t < 38;
  const inS6 = t >= 38;

  // Scene 6: walk-in from left to center (0..1 over first ~2.5s of scene)
  const s6Local = Math.max(0, t - 38);
  const walkT = Math.min(1, s6Local / 2.5);
  const walkEase = 1 - Math.pow(1 - walkT, 3);
  const djX = -220 + walkEase * 220; // moves toward center

  return (
    <AbsoluteFill style={{ background: "#0b0b10" }}>
      <Audio src={staticFile("lp-dj-joe-hahn-origin/voice.wav")} />

      {/* Scene 1: Joe at console, experimenting (more movement) */}
      {inS1 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1a1625 0%, #2a2238 50%, #120f18 100%)" }}>
          <div style={{ position: "absolute", left: 60, top: 140, width: 260, height: 260, borderRadius: 999, background: "#7c3aed", opacity: 0.18, filter: "blur(22px)" }} />
          <div style={{ position: "absolute", right: 40, top: 220, width: 220, height: 220, borderRadius: 999, background: "#22d3ee", opacity: 0.14, filter: "blur(20px)" }} />
          <div style={{ position: "absolute", left: 80, bottom: 420, width: 120, height: 160, background: "#1f2937", borderRadius: 8, border: "3px solid #374151" }} />
          <div style={{ position: "absolute", right: 80, bottom: 420, width: 120, height: 160, background: "#1f2937", borderRadius: 8, border: "3px solid #374151" }} />
          {/* DJ console in front */}
          <div style={{ position: "absolute", left: "50%", bottom: 520, transform: "translateX(-50%)" }}>
            <DjConsoleSvg width={560} height={220} spin={consoleSpin} />
          </div>
          <div style={{ position: "absolute", left: "50%", bottom: 260, transform: `translateX(-50%) translateY(${bob}px)` }}>
            <div style={{ transform: `rotate(${scratchArm * 0.35}deg)`, transformOrigin: "200px 300px" }}>
              <DjRefSvg bodyY={headBob * 0.4} eyeOpen={eyeOpen} mouth="neutral" width={460} height={644} />
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 100, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#e5e7eb", fontWeight: 700, fontSize: 34, padding: "0 40px", textShadow: "0 4px 20px rgba(0,0,0,0.8)" }}>
            O som ainda estava tomando forma…
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 2: art school - Joe + Mike */}
      {inS2 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1e293b 0%, #334155 50%, #1e293b 100%)" }}>
          <div style={{ position: "absolute", left: 80, top: 160, width: 200, height: 200, borderRadius: 999, background: "#f59e0b", opacity: 0.14, filter: "blur(22px)" }} />
          <div style={{ position: "absolute", right: 60, top: 200, width: 220, height: 220, borderRadius: 999, background: "#3b82f6", opacity: 0.12, filter: "blur(20px)" }} />
          {/* art props */}
          <div style={{ position: "absolute", left: 60, bottom: 460, width: 140, height: 180, background: "#4b5563", borderRadius: 6, border: "3px solid #6b7280" }} />
          <div style={{ position: "absolute", right: 60, bottom: 440, width: 180, height: 140, background: "#374151", borderRadius: 6, border: "3px solid #4b5563" }} />
          <div style={{ position: "absolute", left: 40, bottom: 300, width: 200, height: 120, background: "#6b7280", borderRadius: 4 }} />
          {/* Mike left */}
          <div style={{ position: "absolute", left: "18%", bottom: 320, transform: `translateY(${bob * 0.7}px)` }}>
            <MikeRefSvg bodyY={headBob * 0.3} width={380} height={532} />
          </div>
          {/* Joe right */}
          <div style={{ position: "absolute", right: "14%", bottom: 320, transform: `translateY(${bob * 0.8}px)` }}>
            <DjRefSvg bodyY={headBob * 0.35} eyeOpen={eyeOpen} mouth="neutral" width={400} height={560} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#fef3c7", fontWeight: 700, fontSize: 32, padding: "0 36px", textShadow: "0 4px 20px rgba(0,0,0,0.8)" }}>
            Arte e design na Califórnia
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 3: chemistry - Joe + Mike closer */}
      {inS3 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1f2937 0%, #374151 50%, #1f2937 100%)" }}>
          <div style={{ position: "absolute", left: "25%", top: 180, width: 300, height: 300, borderRadius: 999, background: "#a78bfa", opacity: 0.14, filter: "blur(28px)" }} />
          <div style={{ position: "absolute", right: "20%", top: 220, width: 240, height: 240, borderRadius: 999, background: "#60a5fa", opacity: 0.1, filter: "blur(24px)" }} />
          {/* Mike */}
          <div style={{ position: "absolute", left: "22%", bottom: 300, transform: `translateY(${bob * 0.6}px) rotate(-2deg)` }}>
            <MikeRefSvg bodyY={headBob * 0.25} width={360} height={504} />
          </div>
          {/* Joe */}
          <div style={{ position: "absolute", right: "18%", bottom: 300, transform: `translateY(${bob * 0.7}px) rotate(2deg)` }}>
            <DjRefSvg bodyY={headBob * 0.3} eyeOpen={eyeOpen} mouth="neutral" width={380} height={532} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 100, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#e0e7ff", fontWeight: 700, fontSize: 30, padding: "0 40px", textShadow: "0 4px 20px rgba(0,0,0,0.8)" }}>
            Música + olhar visual
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 4: band evolution */}
      {inS4 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #111827 0%, #1f2937 50%, #0b1120 100%)" }}>
          <div style={{ position: "absolute", left: 50, top: 160, width: 220, height: 220, borderRadius: 999, background: "#ef4444", opacity: 0.12, filter: "blur(22px)" }} />
          <div style={{ position: "absolute", right: 50, top: 200, width: 220, height: 220, borderRadius: 999, background: "#f97316", opacity: 0.12, filter: "blur(22px)" }} />
          <div style={{ position: "absolute", left: "50%", bottom: 340, transform: `translateX(-50%) translateY(${bob}px)` }}>
            <div style={{ transform: `rotate(${scratchArm * 0.2}deg)`, transformOrigin: "200px 300px" }}>
              <DjRefSvg bodyY={headBob * 0.4} eyeOpen={eyeOpen} mouth="neutral" width={480} height={672} />
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#fecaca", fontWeight: 700, fontSize: 28, padding: "0 32px", textShadow: "0 4px 20px rgba(0,0,0,0.8)" }}>
            Xero → Hybrid Theory → Linkin Park
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 5: scratches/samples with console */}
      {inS5 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)" }}>
          <div style={{ position: "absolute", left: "50%", top: 180, width: 380, height: 380, borderRadius: 999, background: "#6366f1", opacity: 0.16, filter: "blur(34px)", transform: "translateX(-50%)" }} />
          <div style={{ position: "absolute", left: "50%", bottom: 560, transform: "translateX(-50%)" }}>
            <DjConsoleSvg width={600} height={240} spin={consoleSpin * 1.4} />
          </div>
          <div style={{ position: "absolute", left: "50%", bottom: 220, transform: `translateX(-50%) translateY(${bob}px)` }}>
            <div style={{ transform: `rotate(${scratchArm * 0.6}deg)`, transformOrigin: "200px 280px" }}>
              <DjRefSvg bodyY={headBob * 0.5} eyeOpen={eyeOpen} mouth="neutral" width={520} height={728} />
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 80, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#c7d2fe", fontWeight: 700, fontSize: 28, padding: "0 36px", textShadow: "0 4px 20px rgba(0,0,0,0.8)" }}>
            Scratches e samples na assinatura
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 6: stage walk-in + CTA */}
      {inS6 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #120d22 0%, #22183f 45%, #0b0b10 100%)" }}>
          <div style={{ position: "absolute", left: 100, top: 100, width: 240, height: 240, borderRadius: 999, background: "#ffcc57", opacity: 0.18, filter: "blur(12px)" }} />
          <div style={{ position: "absolute", right: 100, top: 140, width: 240, height: 240, borderRadius: 999, background: "#7dd3fc", opacity: 0.14, filter: "blur(12px)" }} />
          <div style={{ position: "absolute", left: 40, right: 40, bottom: 0, height: 460, background: "linear-gradient(180deg, #2a2238 0%, #171320 100%)", borderTopLeftRadius: 24, borderTopRightRadius: 24 }} />
          <div style={{ position: "absolute", left: "50%", top: 240, width: 560, height: 920, transform: "translateX(-50%)", background: "radial-gradient(ellipse at top, rgba(255,245,200,0.25) 0%, rgba(255,245,200,0.08) 35%, rgba(255,245,200,0) 70%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", left: "50%", bottom: 540, transform: "translateX(-50%)" }}>
            <DjConsoleSvg width={580} height={230} spin={consoleSpin} />
          </div>
          <div style={{ position: "absolute", left: `calc(50% + ${djX}px)`, bottom: 260, transform: `translateX(-50%) translateY(${bob}px)` }}>
            <DjRefSvg bodyY={headBob * 0.4} eyeOpen={eyeOpen} mouth="neutral" width={500} height={700} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#ffffff", fontWeight: 800, fontSize: 36, padding: "0 36px", lineHeight: 1.3, textShadow: "0 6px 24px rgba(0,0,0,0.8)" }}>
            Peça-chave da banda
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#e5e7eb", fontWeight: 600, fontSize: 24, padding: "0 48px", textShadow: "0 4px 18px rgba(0,0,0,0.8)" }}>
            Segue o canal para mais histórias do Linkin Park
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
