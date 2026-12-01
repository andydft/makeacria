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

export const RD01_FPS = 30;
export const RD01_DURATION_SECONDS = 434;
export const RD01_FRAMES = Math.ceil(RD01_DURATION_SECONDS * RD01_FPS);

type Scene = {
  start: number; // seconds
  end: number;
  image: string;
  overlay: string[];
  accent?: string;
  zoomFrom?: number;
  zoomTo?: number;
  pan?: "center" | "left" | "right";
};

const SCENES: Scene[] = [
  { start: 0, end: 22, image: "revenge-drama/01-cirurgia-resort/images/01-phone.jpg", overlay: ["63 LIGAÇÕES", "PERDIDAS"], accent: "#FF3B3B", zoomFrom: 1.08, zoomTo: 1.18, pan: "center" },
  { start: 22, end: 45, image: "revenge-drama/01-cirurgia-resort/images/02-card.jpg", overlay: ["CARTÃO", "RECUSADO"], accent: "#FF3B3B", zoomFrom: 1.05, zoomTo: 1.16, pan: "right" },
  { start: 45, end: 85, image: "revenge-drama/01-cirurgia-resort/images/03-laptop.jpg", overlay: ["EU SEMPRE", "RESOLVIA TUDO"], accent: "#FFD166", zoomFrom: 1.1, zoomTo: 1.2, pan: "left" },
  { start: 85, end: 120, image: "revenge-drama/01-cirurgia-resort/images/04-family.jpg", overlay: ["POR FORA:", "FAMÍLIA PERFEITA"], accent: "#FFD166", zoomFrom: 1.05, zoomTo: 1.15, pan: "center" },
  { start: 120, end: 155, image: "revenge-drama/01-cirurgia-resort/images/05-hospital.jpg", overlay: ["A CIRURGIA"], accent: "#7DD3FC", zoomFrom: 1.08, zoomTo: 1.18, pan: "right" },
  { start: 155, end: 190, image: "revenge-drama/01-cirurgia-resort/images/06-empty.jpg", overlay: ["NO DIA DA ALTA...", "NINGUÉM"], accent: "#FF3B3B", zoomFrom: 1.12, zoomTo: 1.22, pan: "center" },
  { start: 190, end: 230, image: "revenge-drama/01-cirurgia-resort/images/07-resort.jpg", overlay: ["ELES FORAM PARA", "UM RESORT"], accent: "#FFD166", zoomFrom: 1.05, zoomTo: 1.17, pan: "left" },
  { start: 230, end: 270, image: "revenge-drama/01-cirurgia-resort/images/08-bank.jpg", overlay: ["COM O MEU", "DINHEIRO"], accent: "#FF3B3B", zoomFrom: 1.06, zoomTo: 1.18, pan: "center" },
  { start: 270, end: 310, image: "revenge-drama/01-cirurgia-resort/images/09-sad.jpg", overlay: ["EU NÃO GRITEI.", "EU DECIDI."], accent: "#7DD3FC", zoomFrom: 1.1, zoomTo: 1.2, pan: "right" },
  { start: 310, end: 355, image: "revenge-drama/01-cirurgia-resort/images/10-block.jpg", overlay: ["CANCELEI", "TUDO"], accent: "#FF3B3B", zoomFrom: 1.05, zoomTo: 1.18, pan: "center" },
  { start: 355, end: 395, image: "revenge-drama/01-cirurgia-resort/images/11-angry.jpg", overlay: ["63 LIGAÇÕES", "DEPOIS..."], accent: "#FF3B3B", zoomFrom: 1.08, zoomTo: 1.2, pan: "left" },
  { start: 395, end: 434, image: "revenge-drama/01-cirurgia-resort/images/12-peace.jpg", overlay: ["SER BOA", "NÃO É SER BOBA"], accent: "#86EFAC", zoomFrom: 1.06, zoomTo: 1.14, pan: "center" },
];

const Caption: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const active = useMemo(() => {
    return CAPTIONS.find((c) => t >= c.start && t <= c.end + 0.15);
  }, [t]);
  if (!active) return null;

  // Break into short lines for readability
  const words = active.text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (test.length > 42 && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  const shown = lines.slice(-3);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 70,
        display: "flex",
        justifyContent: "center",
        padding: "0 80px",
      }}
    >
      <div
        style={{
          background: "rgba(0,0,0,0.55)",
          padding: "18px 28px",
          borderRadius: 16,
          maxWidth: 1500,
        }}
      >
        <div
          style={{
            fontFamily: "Arial Black, Arial, sans-serif",
            fontSize: 44,
            lineHeight: 1.25,
            textAlign: "center",
            color: "#FFFFFF",
            textShadow: "0 4px 18px rgba(0,0,0,0.95)",
          }}
        >
          {shown.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SceneCard: React.FC<{ scene: Scene; index: number }> = ({ scene, index }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const localSec = frame / fps;
  const dur = Math.max(0.001, scene.end - scene.start);
  const p = Math.max(0, Math.min(1, localSec / dur));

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
        <Img
          src={staticFile(scene.image)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
            filter: "brightness(0.52) saturate(1.05)",
          }}
        />
      </AbsoluteFill>
      {/* vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.72) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* overlay text */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 130,
          maxWidth: 860,
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
        }}
      >
        {scene.overlay.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: "Arial Black, Arial, sans-serif",
              fontSize: i === 0 ? 78 : 74,
              lineHeight: 1.02,
              color: i === scene.overlay.length - 1 ? scene.accent ?? "#FFD166" : "#FFFFFF",
              textShadow: "0 8px 30px rgba(0,0,0,0.9)",
              letterSpacing: -1,
            }}
          >
            {line}
          </div>
        ))}
        <div
          style={{
            marginTop: 28,
            width: 140,
            height: 8,
            background: scene.accent ?? "#FFD166",
            borderRadius: 4,
            boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}
        />
      </div>

      {/* small episode tag */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 90,
          fontFamily: "Arial, sans-serif",
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: 3,
          color: "rgba(255,255,255,0.78)",
          textShadow: "0 2px 10px rgba(0,0,0,0.8)",
        }}
      >
        HISTÓRIA REAL • DRAMA FAMILIAR
      </div>
    </AbsoluteFill>
  );
};

export const RevengeDrama01: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("revenge-drama/01-cirurgia-resort/voice.mp3")} />
      {SCENES.map((scene, i) => {
        const from = Math.round(scene.start * RD01_FPS);
        const durationInFrames = Math.max(1, Math.round((scene.end - scene.start) * RD01_FPS));
        return (
          <Sequence key={i} from={from} durationInFrames={durationInFrames} name={`Scene-${i + 1}`}>
            <SceneCard scene={scene} index={i} />
          </Sequence>
        );
      })}
      <Caption />
    </AbsoluteFill>
  );
};
