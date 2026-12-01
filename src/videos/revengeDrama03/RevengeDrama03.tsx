import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Loop,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CAPTIONS } from "./captions";

export const RD03_FPS = 30;
export const RD03_DURATION_SECONDS = 784;
export const RD03_FRAMES = Math.ceil(RD03_DURATION_SECONDS * RD03_FPS);

type Scene = {
  start: number;
  end: number;
  overlay: string[];
  accent?: string;
};

const SCENES: Scene[] = [
  { start: 0, end: 41.618, overlay: ["RECIBO", "0847"], accent: "#FF3B3B" },
  { start: 41.618, end: 105.026, overlay: ["16 ANOS", "DE SILÊNCIO"], accent: "#FFD166" },
  { start: 105.026, end: 178.039, overlay: ["DEMITIDA POR", "JUSTA CAUSA"], accent: "#FF3B3B" },
  { start: 178.039, end: 257.421, overlay: ["A VERDADE", "TAMBÉM DOÍA"], accent: "#7DD3FC" },
  { start: 257.421, end: 334.945, overlay: ["UMA ALIANÇA", "INESPERADA"], accent: "#FFD166" },
  { start: 334.945, end: 418.841, overlay: ["A ARMADILHA", "COMEÇA"], accent: "#FF3B3B" },
  { start: 418.841, end: 535.338, overlay: ["A NOITE DA", "APRESENTAÇÃO"], accent: "#FFD166" },
  { start: 535.338, end: 610.877, overlay: ["A SEGUNDA", "REVIRAVOLTA"], accent: "#FF3B3B" },
  { start: 610.877, end: 687.43, overlay: ["VOCÊ CORTOU", "A PESSOA ERRADA"], accent: "#FF3B3B" },
  { start: 687.43, end: 784, overlay: ["O PREÇO DA", "VERDADE"], accent: "#86EFAC" },
];

const BG = "revenge-drama/03-casa-imperial-marta/videos/bg.mp4";

const Caption: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const active = useMemo(() => CAPTIONS.find((c) => t >= c.start && t <= c.end + 0.15), [t]);
  if (!active) return null;
  const words = active.text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (test.length > 42 && line) { lines.push(line); line = w; } else { line = test; }
  }
  if (line) lines.push(line);
  const shown = lines.slice(-3);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, display: "flex", justifyContent: "center", padding: "0 80px" }}>
      <div style={{ background: "rgba(0,0,0,0.55)", padding: "18px 28px", borderRadius: 16, maxWidth: 1500 }}>
        <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: 44, lineHeight: 1.25, textAlign: "center", color: "#FFFFFF", textShadow: "0 4px 18px rgba(0,0,0,0.95)" }}>
          {shown.map((l, i) => <div key={i}>{l}</div>)}
        </div>
      </div>
    </div>
  );
};

const Overlay: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opacity = Math.min(fadeIn, fadeOut);
  const textIn = spring({ frame, fps, config: { damping: 200 } });
  const textY = interpolate(textIn, [0, 1], [30, 0]);
  const textOpacity = interpolate(textIn, [0, 1], [0, 1]);
  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.72) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.55) 100%)" }} />
      <div style={{ position: "absolute", left: 90, top: 130, maxWidth: 860, opacity: textOpacity, transform: `translateY(${textY}px)` }}>
        {scene.overlay.map((line, i) => (
          <div key={i} style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: i === 0 ? 78 : 74, lineHeight: 1.02, color: i === scene.overlay.length - 1 ? scene.accent ?? "#FFD166" : "#FFFFFF", textShadow: "0 8px 30px rgba(0,0,0,0.9)", letterSpacing: -1 }}>{line}</div>
        ))}
        <div style={{ marginTop: 28, width: 140, height: 8, background: scene.accent ?? "#FFD166", borderRadius: 4, boxShadow: "0 4px 20px rgba(0,0,0,0.5)" }} />
      </div>
      <div style={{ position: "absolute", top: 48, left: 90, fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 24, letterSpacing: 3, color: "rgba(255,255,255,0.78)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>HISTÓRIA REAL • DRAMA FAMILIAR</div>
    </AbsoluteFill>
  );
};

export const RevengeDrama03: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <OffthreadVideo src={staticFile(BG)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.52) saturate(1.05)" }} />
      </AbsoluteFill>
      <Audio src={staticFile("revenge-drama/03-casa-imperial-marta/voice.mp3")} />
      {SCENES.map((scene, i) => {
        const from = Math.round(scene.start * RD03_FPS);
        const durationInFrames = Math.max(1, Math.round((scene.end - scene.start) * RD03_FPS));
        return (
          <Sequence key={i} from={from} durationInFrames={durationInFrames} name={`Overlay-${i + 1}`}>
            <Overlay scene={scene} />
          </Sequence>
        );
      })}
      <Caption />
    </AbsoluteFill>
  );
};