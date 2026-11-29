import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const MULEKE_FPS = 30;
export const MULEKE_DUR = 40;
export const MULEKE_FRAMES = Math.ceil(MULEKE_DUR * MULEKE_FPS);

// Focal point in normalized image coords (0..1), scale = zoom factor (1 = fit frame)
type KF = { t: number; cx: number; cy: number; scale: number };

// Timeline from user-provided JSON (Muleke de Vila - Projota Ao Vivo)
const KEYFRAMES: KF[] = [
  { t: 0.0, cx: 0.5, cy: 0.5, scale: 1.0 },
  { t: 3.0, cx: 0.5, cy: 0.5, scale: 1.05 },
  { t: 6.0, cx: 0.35, cy: 0.23, scale: 1.5 },
  { t: 9.0, cx: 0.38, cy: 0.32, scale: 1.8 },
  { t: 12.0, cx: 0.3, cy: 0.43, scale: 1.9 },
  { t: 15.0, cx: 0.35, cy: 0.08, scale: 1.6 },
  { t: 18.0, cx: 0.52, cy: 0.39, scale: 2.0 },
  { t: 21.0, cx: 0.22, cy: 0.64, scale: 1.9 },
  { t: 24.0, cx: 0.72, cy: 0.52, scale: 1.8 },
  { t: 27.0, cx: 0.58, cy: 0.78, scale: 1.7 },
  { t: 30.0, cx: 0.8, cy: 0.27, scale: 2.0 },
  { t: 34.0, cx: 0.52, cy: 0.39, scale: 1.6 },
  { t: 38.0, cx: 0.5, cy: 0.5, scale: 1.0 },
  { t: 40.0, cx: 0.5, cy: 0.5, scale: 1.0 },
];

function camAt(time: number) {
  const kfs = KEYFRAMES;
  if (time <= kfs[0].t) return kfs[0];
  if (time >= kfs[kfs.length - 1].t) return kfs[kfs.length - 1];
  let i = 0;
  while (i < kfs.length - 1 && kfs[i + 1].t < time) i++;
  const a = kfs[i], b = kfs[i + 1];
  const span = Math.max(0.001, b.t - a.t);
  const raw = (time - a.t) / span;
  // Smooth ease in-out, but keep a bit of hold feel by easing
  const t = raw < 0 ? 0 : raw > 1 ? 1 : raw * raw * (3 - 2 * raw);
  return {
    t: time,
    cx: a.cx + (b.cx - a.cx) * t,
    cy: a.cy + (b.cy - a.cy) * t,
    scale: a.scale + (b.scale - a.scale) * t,
  };
}

export const MulekeDeVila: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;

  const cam = camAt(time);

  // Image covers frame; scale>1 zooms in. We translate so focal point (cx,cy) is centered.
  // With transform-origin center, scaling then translating:
  const imgW = width; // render at frame width
  const imgH = height; // render at frame height (image aspect ~matches 9:16)
  const s = cam.scale;
  // translate so that (cx,cy) in the scaled image lands at center
  const tx = (0.5 - cam.cx) * imgW * s;
  const ty = (0.5 - cam.cy) * imgH * s;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("muleke-de-vila/panorama.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `translate(${tx}px, ${ty}px) scale(${s})`,
            transformOrigin: "center center",
            willChange: "transform",
          }}
        />
      </AbsoluteFill>
      <Audio src={staticFile("muleke-de-vila/audio.mp3")} />
    </AbsoluteFill>
  );
};

export default MulekeDeVila;
