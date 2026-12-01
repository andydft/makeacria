import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CAPTIONS } from "./captions";

export const RD02_FPS = 30;
export const RD02_DURATION_SECONDS = 271;
export const RD02_FRAMES = Math.ceil(RD02_DURATION_SECONDS * RD02_FPS);

type Scene = {
  start: number;
  end: number;
  image: string;
  overlay: string[];
  accent?: string;
  zoomFrom?: number;
  zoomTo?: number;
  pan?: "center" | "left" | "right";
};

const SCENES: Scene[] = [
  { start: 0, end: 28, image: "revenge-drama/02-formatura-15anos/images/01-empty-chairs.jpg", overlay: ["NINGUÉM", "APARECEU"], accent: "#FF3B3B", zoomFrom: 1.08, zoomTo: 1.18, pan: "center" },
  { start: 28, end: 52, image: "revenge-drama/02-formatura-15anos/images/02-work.jpg", overlay: ["EU SEMPRE FUI", "A CONFIÁVEL"], accent: "#FFD166", zoomFrom: 1.06, zoomTo: 1.16, pan: "left" },
  { start: 52, end: 78, image: "revenge-drama/02-formatura-15anos/images/03-graduation-empty.jpg", overlay: ["O DIA QUE", "ERA MEU"], accent: "#7DD3FC", zoomFrom: 1.1, zoomTo: 1.2, pan: "center" },
  { start: 78, end: 105, image: "revenge-drama/02-formatura-15anos/images/04-pix.jpg", overlay: ["12 MIL", "NO PIX"], accent: "#FF3B3B", zoomFrom: 1.06, zoomTo: 1.16, pan: "right" },
  { start: 105, end: 130, image: "revenge-drama/02-formatura-15anos/images/05-lock.jpg", overlay: ["R$ 1,00", "PARABÉNS"], accent: "#FFD166", zoomFrom: 1.08, zoomTo: 1.18, pan: "center" },
  { start: 130, end: 160, image: "revenge-drama/02-formatura-15anos/images/06-door.jpg", overlay: ["A POLÍCIA NA", "MINHA PORTA"], accent: "#FF3B3B", zoomFrom: 1.07, zoomTo: 1.17, pan: "left" },
  { start: 160, end: 190, image: "revenge-drama/02-formatura-15anos/images/07-cpf.jpg", overlay: ["MEU NOME.", "MEU CPF."], accent: "#FF3B3B", zoomFrom: 1.06, zoomTo: 1.16, pan: "center" },
  { start: 190, end: 220, image: "revenge-drama/02-formatura-15anos/images/08-call.jpg", overlay: ["EU GRAVEI", "TUDO"], accent: "#7DD3FC", zoomFrom: 1.08, zoomTo: 1.18, pan: "right" },
  { start: 220, end: 248, image: "revenge-drama/02-formatura-15anos/images/09-party.jpg", overlay: ["A FESTA", "PAROU"], accent: "#FF3B3B", zoomFrom: 1.05, zoomTo: 1.16, pan: "center" },
  { start: 248, end: 271, image: "revenge-drama/02-formatura-15anos/images/10-peace.jpg", overlay: ["MEU NOME", "É MEU"], accent: "#86EFAC", zoomFrom: 1.06, zoomTo: 1.14, pan: "center" },
];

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

const SceneCard: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const dur = Math.max(0.001, scene.end - scene.start);
  const p = Math.max(0, Math.min(1, frame / fps / dur));
  const zoom = interpolate(p, [0, 1], [scene.zoomFrom ?? 1.06, scene.zoomTo ?? 1.16]);
  const panX = scene.pan === "left" ? interpolate(p, [0, 1], [-20, 20]) : scene.pan === "right" ? interpolate(p, [0, 1], [20, -20]) : 0;
  const panY = interpolate(p, [0, 1], [-8, 8]);
  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opacity = Math.min(fadeIn, fadeOut);
  const textIn = spring({ frame, fps, config: { damping: 200 } });
  const textY = interpolate(textIn, [0, 1], [30, 0]);
  const textOpacity = interpolate(textIn, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ opacity, backgroundColor: "#000" }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(scene.image)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, filter: "brightness(0.52) saturate(1.05)" }} />
      </AbsoluteFill>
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

export const RevengeDrama02: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("revenge-drama/02-formatura-15anos/voice.mp3")} />
      {SCENES.map((scene, i) => {
        const from = Math.round(scene.start * RD02_FPS);
        const durationInFrames = Math.max(1, Math.round((scene.end - scene.start) * RD02_FPS));
        return (
          <Sequence key={i} from={from} durationInFrames={durationInFrames} name={`Scene-${i + 1}`}>
            <SceneCard scene={scene} />
          </Sequence>
        );
      })}
      <Caption />
    </AbsoluteFill>
  );
};
