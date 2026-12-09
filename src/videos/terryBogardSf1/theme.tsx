import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

/* ------------------------------------------------------------------ */
/* Paleta e tipografia                                                 */
/* ------------------------------------------------------------------ */

export const C = {
  ink: "#171018",
  ink2: "#241A16",
  cream: "#FFF3D6",
  paper: "#F7E8C8",
  red: "#E5342A",
  redDark: "#9E1B16",
  redDeep: "#5C0F12",
  gold: "#F2C12E",
  goldLight: "#FFE08A",
  goldDark: "#A97812",
  blue: "#1F4E8C",
  blueDark: "#122A4A",
  blueDeep: "#0B1626",
  cyan: "#3ED6C6",
  orange: "#F0782A",
  purple: "#3A1E4A",
  purpleDeep: "#1B0F2A",
  magenta: "#FF2E88",
  white: "#FFFFFF",
};

export const FONT = '"Arial Black","Arial Bold",Impact,sans-serif';
export const FONT_ALT = '"Trebuchet MS","Arial",sans-serif';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (t: number) => {
  const u = clamp01(t);
  return u * u * (3 - 2 * u);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeIn = (t: number) => Math.pow(clamp01(t), 3);
export const backOut = (t: number) => {
  const u = clamp01(t);
  const c = 1.70158;
  return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2);
};
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ------------------------------------------------------------------ */
/* Texto com contorno grosso (estilo cartum/arcade)                    */
/* ------------------------------------------------------------------ */

type TextProps = {
  children: React.ReactNode;
  size: number;
  color?: string;
  stroke?: string;
  strokeW?: number;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
  align?: "left" | "center" | "right";
  rotate?: number;
  opacity?: number;
  lineHeight?: number;
  letterSpacing?: number;
  shadow?: boolean;
  style?: React.CSSProperties;
};

export const BigText: React.FC<TextProps> = ({
  children,
  size,
  color = C.cream,
  stroke = C.ink,
  strokeW = 10,
  top,
  left,
  right,
  bottom,
  align = "center",
  rotate = 0,
  opacity = 1,
  lineHeight = 0.9,
  letterSpacing = 0,
  shadow = true,
  style,
}) => {
  const base: React.CSSProperties = {
    position: "absolute",
    top,
    left,
    right,
    bottom,
    width: left === undefined && right === undefined ? "100%" : undefined,
    textAlign: align,
    fontFamily: FONT,
    fontWeight: 900,
    fontSize: size,
    lineHeight,
    letterSpacing,
    whiteSpace: "pre-line",
    textTransform: "uppercase",
    transform: rotate ? `rotate(${rotate}deg)` : undefined,
    opacity,
    pointerEvents: "none",
    ...style,
  };

  return (
    <div style={base}>
      <span style={{ position: "relative", display: "inline-block" }}>
        <span
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            color: stroke,
            WebkitTextStroke: `${strokeW * 2}px ${stroke}`,
            textShadow: shadow ? `0 ${Math.round(size * 0.07)}px 0 rgba(0,0,0,0.35)` : undefined,
          }}
        >
          {children}
        </span>
        <span
          style={{
            position: "relative",
            color,
            textShadow: shadow ? `0 ${Math.round(size * 0.05)}px 0 rgba(0,0,0,0.28)` : undefined,
          }}
        >
          {children}
        </span>
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Etiquetas / selos                                                   */
/* ------------------------------------------------------------------ */

export const Badge: React.FC<{
  children: React.ReactNode;
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
  bg?: string;
  color?: string;
  border?: string;
  rotate?: number;
  size?: number;
  padX?: number;
  padY?: number;
  opacity?: number;
  style?: React.CSSProperties;
}> = ({
  children,
  top,
  left,
  right,
  bottom,
  bg = C.gold,
  color = C.ink,
  border = C.ink,
  rotate = 0,
  size = 30,
  padX = 22,
  padY = 10,
  opacity = 1,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left,
      right,
      bottom,
      display: "inline-block",
      background: bg,
      color,
      border: `5px solid ${border}`,
      borderRadius: 12,
      padding: `${padY}px ${padX}px`,
      fontFamily: FONT,
      fontWeight: 900,
      fontSize: size,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      lineHeight: 1,
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
      boxShadow: "0 6px 0 rgba(0,0,0,0.35)",
      opacity,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* Personagem                                                          */
/* ------------------------------------------------------------------ */

export const Char: React.FC<{
  pose: string;
  x: number;
  y: number;
  w: number;
  flip?: boolean;
  rotate?: number;
  opacity?: number;
  scale?: number;
  filter?: string;
  z?: number;
}> = ({ pose, x, y, w, flip = false, rotate = 0, opacity = 1, scale = 1, filter, z = 1 }) => (
  <Img
    src={staticFile(`terry-bogard-sf1/raw/${pose}.png`)}
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y,
      width: w,
      height: "auto",
      transform: `scaleX(${flip ? -1 : 1}) scale(${scale}) rotate(${rotate}deg)`,
      transformOrigin: "50% 100%",
      opacity,
      filter: filter ?? "drop-shadow(0 22px 28px rgba(0,0,0,0.45))",
      zIndex: z,
      pointerEvents: "none",
    }}
  />
);

/* ------------------------------------------------------------------ */
/* Fundos e texturas                                                   */
/* ------------------------------------------------------------------ */

export const Halftone: React.FC<{
  color?: string;
  size?: number;
  opacity?: number;
  style?: React.CSSProperties;
}> = ({ color = "rgba(255,243,214,0.18)", size = 12, opacity = 1, style }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage: `radial-gradient(circle, ${color} 1.6px, transparent 1.7px)`,
      backgroundSize: `${size}px ${size}px`,
      opacity,
      pointerEvents: "none",
      ...style,
    }}
  />
);

export const Scanlines: React.FC<{ opacity?: number }> = ({ opacity = 0.12 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage:
        "repeating-linear-gradient(to bottom, rgba(0,0,0,0.55) 0px, rgba(0,0,0,0.55) 2px, transparent 2px, transparent 6px)",
      opacity,
      pointerEvents: "none",
      mixBlendMode: "multiply",
    }}
  />
);

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.75 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse at 50% 45%, transparent 38%, rgba(0,0,0,${strength}) 100%)`,
      pointerEvents: "none",
    }}
  />
);

export const Grain: React.FC<{ opacity?: number; seed?: number }> = ({ opacity = 0.16, seed = 3 }) => (
  <svg
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, mixBlendMode: "overlay", pointerEvents: "none" }}
  >
    <filter id={`grain-${seed}`}>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed={seed} stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="1080" height="1920" filter={`url(#grain-${seed})`} />
  </svg>
);

export const SpeedLines: React.FC<{
  cx?: number;
  cy?: number;
  count?: number;
  color?: string;
  opacity?: number;
  inner?: number;
  outer?: number;
  rotate?: number;
}> = ({ cx = 540, cy = 960, count = 46, color = "rgba(255,243,214,0.22)", opacity = 1, inner = 260, outer = 1500, rotate = 0 }) => (
  <svg
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, pointerEvents: "none" }}
  >
    <g transform={`rotate(${rotate} ${cx} ${cy})`}>
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2 + rnd(i + 7) * 0.08;
        const r1 = inner + rnd(i + 21) * 160;
        const r2 = outer - rnd(i + 33) * 120;
        const wid = 4 + rnd(i + 51) * 14;
        return (
          <line
            key={i}
            x1={cx + Math.cos(a) * r1}
            y1={cy + Math.sin(a) * r1}
            x2={cx + Math.cos(a) * r2}
            y2={cy + Math.sin(a) * r2}
            stroke={color}
            strokeWidth={wid}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  </svg>
);

export const Burst: React.FC<{
  cx: number;
  cy: number;
  r: number;
  points?: number;
  color?: string;
  stroke?: string;
  strokeW?: number;
  rotate?: number;
  opacity?: number;
}> = ({ cx, cy, r, points = 14, color = C.gold, stroke = C.ink, strokeW = 10, rotate = 0, opacity = 1 }) => {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = (i / (points * 2)) * Math.PI * 2;
    const rr = i % 2 === 0 ? r : r * 0.62;
    pts.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`);
  }
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, pointerEvents: "none" }}>
      <polygon points={pts.join(" ")} fill={color} stroke={stroke} strokeWidth={strokeW} strokeLinejoin="round" transform={`rotate(${rotate} ${cx} ${cy})`} />
    </svg>
  );
};

export const Arrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  head?: number;
  opacity?: number;
  dash?: string;
}> = ({ x1, y1, x2, y2, color = C.gold, width = 12, head = 26, opacity = 1, dash }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h1 = [x2 - Math.cos(a - 0.5) * head, y2 - Math.sin(a - 0.5) * head];
  const h2 = [x2 - Math.cos(a + 0.5) * head, y2 - Math.sin(a + 0.5) * head];
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, pointerEvents: "none" }}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.ink} strokeWidth={width + 10} strokeLinecap="round" strokeDasharray={dash} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash} />
      <polygon points={`${x2},${y2} ${h1[0]},${h1[1]} ${h2[0]},${h2[1]}`} fill={color} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Wrapper de cena                                                     */
/* ------------------------------------------------------------------ */

export const SceneFrame: React.FC<{ children: React.ReactNode; bg?: string; style?: React.CSSProperties }> = ({
  children,
  bg = C.ink,
  style,
}) => (
  <AbsoluteFill style={{ background: bg, overflow: "hidden", ...style }}>
    {children}
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ */
/* Flash de corte                                                      */
/* ------------------------------------------------------------------ */

export const CutFlash: React.FC<{ t: number; times: number[]; color?: string }> = ({ t, times, color = "#FFF3D6" }) => {
  let op = 0;
  for (const time of times) {
    const d = t - time;
    if (d >= -0.02 && d <= 0.10) op = Math.max(op, 1 - Math.abs(d + 0.02) / 0.12);
  }
  if (op <= 0.01) return null;
  return <div style={{ position: "absolute", inset: 0, background: color, opacity: Math.min(1, op) * 0.85, pointerEvents: "none", zIndex: 50 }} />;
};
