import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ChesterRefSvg } from "./ChesterRefSvg";

export const CTI_FPS = 30;
export const CTI_DUR = 60;
export const CTI_FRAMES = Math.ceil(CTI_DUR * CTI_FPS);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (t: number) => {
  const u = clamp01(t);
  return u * u * (3 - 2 * u);
};

export const ChesterTattoosIdentity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / CTI_FPS;

  // Blink
  const blinkCycle = frame % 95;
  const eyeOpen = blinkCycle > 89 && blinkCycle < 94 ? 0.08 : 1;

  // Scene timings (from words.json cues)
  const inHook = t >= 0 && t < 4.5;
  const inS1 = t >= 4.5 && t < 14;
  const inS2 = t >= 14 && t < 23.5;
  const inS3 = t >= 23.5 && t < 34.5;
  const inS4 = t >= 34.5 && t < 44.5;
  const inS5 = t >= 44.5;

  // Subtle movement
  const bob = Math.sin(frame * 0.05) * -2;
  const headBob = Math.sin(frame * 0.045) * 1.5;

  return (
    <AbsoluteFill style={{ background: "#0b0b10" }}>
      <Audio src={staticFile("chester-tattoos-identity/voice.wav")} />

      {/* Scene 1: Hook - backstage warm light */}
      {inHook && (
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #1a1428 0%, #2b1f3d 40%, #120e1a 100%)",
          }}
        >
          <div style={{ position: "absolute", left: 80, top: 140, width: 260, height: 260, borderRadius: 999, background: "#ffb347", opacity: 0.18, filter: "blur(18px)" }} />
          <div style={{ position: "absolute", right: 100, top: 220, width: 200, height: 200, borderRadius: 999, background: "#7dd3fc", opacity: 0.12, filter: "blur(16px)" }} />
          {/* props: mic stand, cables box */}
          <div style={{ position: "absolute", left: 120, bottom: 420, width: 18, height: 380, background: "#2a2a2a", borderRadius: 6 }} />
          <div style={{ position: "absolute", left: 95, bottom: 400, width: 70, height: 30, background: "#333", borderRadius: 8 }} />
          <div style={{ position: "absolute", right: 140, bottom: 420, width: 120, height: 90, background: "#1f2937", borderRadius: 10, border: "2px solid #374151" }} />
          <div style={{ position: "absolute", left: 60, right: 60, bottom: 0, height: 420, background: "linear-gradient(180deg, #2a2238 0%, #171320 100%)" }} />
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 380,
              transform: `translateX(-50%) translateY(${bob}px)`,
            }}
          >
            <ChesterRefSvg bodyY={headBob * 0.5} eyeOpen={eyeOpen} mouth="neutral" width={500} height={700} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#F5F7FA", fontWeight: 700, fontSize: 36, padding: "0 40px", textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>
            Bastidor… antes do show
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 2: studio/room rich */}
      {inS1 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1b2438 0%, #24304a 50%, #151d2e 100%)" }}>
          <div style={{ position: "absolute", left: 100, top: 180, width: 180, height: 180, borderRadius: 999, background: "#a78bfa", opacity: 0.14, filter: "blur(20px)" }} />
          <div style={{ position: "absolute", right: 80, top: 300, width: 220, height: 220, borderRadius: 999, background: "#34d399", opacity: 0.1, filter: "blur(18px)" }} />
          {/* props: amp, guitar stand, posters */}
          <div style={{ position: "absolute", left: 90, bottom: 360, width: 200, height: 140, background: "#1f1f23", borderRadius: 8, border: "3px solid #3f3f46" }} />
          <div style={{ position: "absolute", left: 110, bottom: 500, width: 160, height: 8, background: "#4b5563", borderRadius: 4 }} />
          <div style={{ position: "absolute", right: 120, bottom: 360, width: 90, height: 220, background: "#2d2a26", borderRadius: 6 }} />
          <div style={{ position: "absolute", right: 105, bottom: 580, width: 120, height: 160, background: "rgba(99,102,241,0.25)", borderRadius: 4, border: "2px solid rgba(255,255,255,0.2)" }} />
          <div style={{ position: "absolute", left: 60, right: 60, bottom: 0, height: 360, background: "linear-gradient(180deg, #2d3748 0%, #1a202c 100%)" }} />
          <div style={{ position: "absolute", left: "50%", bottom: 340, transform: `translateX(-50%) translateY(${bob}px)` }}>
            <ChesterRefSvg bodyY={headBob * 0.5} eyeOpen={eyeOpen} mouth="neutral" width={480} height={672} />
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 3: focus on tattoos concept (rich room) */}
      {inS2 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #221a2e 0%, #2f2440 50%, #1a1524 100%)" }}>
          <div style={{ position: "absolute", left: 60, top: 200, width: 240, height: 240, borderRadius: 999, background: "#f472b6", opacity: 0.12, filter: "blur(20px)" }} />
          <div style={{ position: "absolute", right: 60, top: 160, width: 200, height: 200, borderRadius: 999, background: "#60a5fa", opacity: 0.14, filter: "blur(18px)" }} />
          <div style={{ position: "absolute", left: 80, bottom: 400, width: 160, height: 200, background: "#374151", borderRadius: 6, border: "2px solid #4b5563" }} />
          <div style={{ position: "absolute", right: 80, bottom: 420, width: 140, height: 140, background: "#1f2937", borderRadius: 50 }} />
          <div style={{ position: "absolute", left: 60, right: 60, bottom: 0, height: 400, background: "linear-gradient(180deg, #374151 0%, #1f2937 100%)" }} />
          <div style={{ position: "absolute", left: "50%", bottom: 360, transform: `translateX(-50%) translateY(${bob}px)` }}>
            <ChesterRefSvg bodyY={headBob * 0.5} eyeOpen={eyeOpen} mouth="neutral" width={520} height={728} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 100, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#fde68a", fontWeight: 700, fontSize: 34, padding: "0 30px", textShadow: "0 4px 20px rgba(0,0,0,0.7)" }}>
            Um diário na pele
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 4 */}
      {inS3 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0f172a 0%, #1e293b 45%, #0b1120 100%)" }}>
          <div style={{ position: "absolute", left: "20%", top: 200, width: 300, height: 300, borderRadius: 999, background: "#38bdf8", opacity: 0.1, filter: "blur(30px)" }} />
          <div style={{ position: "absolute", right: "15%", top: 260, width: 260, height: 260, borderRadius: 999, background: "#fb923c", opacity: 0.08, filter: "blur(26px)" }} />
          <div style={{ position: "absolute", left: 60, right: 60, bottom: 0, height: 420, background: "linear-gradient(180deg, #1e1b2e 0%, #0f0d18 100%)" }} />
          <div style={{ position: "absolute", left: "50%", bottom: 380, transform: `translateX(-50%) translateY(${bob}px)` }}>
            <ChesterRefSvg bodyY={headBob * 0.5} eyeOpen={eyeOpen} mouth="neutral" width={500} height={700} />
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 5: stage */}
      {inS4 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #120d22 0%, #22183f 45%, #0b0b10 100%)" }}>
          <div style={{ position: "absolute", left: 120, top: 120, width: 220, height: 220, borderRadius: 999, background: "#ffcc57", opacity: 0.15, filter: "blur(10px)" }} />
          <div style={{ position: "absolute", right: 120, top: 160, width: 220, height: 220, borderRadius: 999, background: "#7dd3fc", opacity: 0.12, filter: "blur(10px)" }} />
          <div style={{ position: "absolute", left: 60, right: 60, bottom: 0, height: 430, background: "linear-gradient(180deg, #2a2238 0%, #171320 100%)" }} />
          <div style={{ position: "absolute", left: 60, right: 60, bottom: 380, height: 26, borderRadius: 12, background: "#3b304d" }} />
          <div style={{ position: "absolute", left: "50%", top: 260, width: 520, height: 900, transform: "translateX(-50%)", background: "radial-gradient(ellipse at top, rgba(255,245,200,0.22) 0%, rgba(255,245,200,0.07) 35%, rgba(255,245,200,0) 70%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", left: "50%", bottom: 390, transform: `translateX(-50%) translateY(${bob}px)` }}>
            <ChesterRefSvg bodyY={headBob * 0.5} eyeOpen={eyeOpen} mouth="neutral" width={520} height={728} />
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 6: outro + CTA */}
      {inS5 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #111827 0%, #1f2937 50%, #0b0f14 100%)" }}>
          <div style={{ position: "absolute", left: "50%", bottom: 360, transform: `translateX(-50%) translateY(${bob}px)` }}>
            <ChesterRefSvg bodyY={headBob * 0.5} eyeOpen={eyeOpen} mouth="neutral" width={480} height={672} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#ffffff", fontWeight: 800, fontSize: 40, padding: "0 36px", lineHeight: 1.3, textShadow: "0 6px 24px rgba(0,0,0,0.7)" }}>
            Curtiu? Segue o canal
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center", fontFamily: "Arial, sans-serif", color: "#e5e7eb", fontWeight: 600, fontSize: 28, padding: "0 48px", textShadow: "0 4px 18px rgba(0,0,0,0.7)" }}>
            Mais curiosidades de música em breve
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
