import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback, NOINK } from "../jimi3d/ink";
import { LensBlur } from "../jimi3d/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH } from "../jimi3d/grade";
import { useSvgTexture } from "../../characters/base/useSvgTexture";

export const ESS2_FPS = 30;
export const ESS2_DUR = 63.426;
export const ESS2_FRAMES = Math.ceil(ESS2_DUR * ESS2_FPS);

type SegId = "hook" | "ctaEarly" | "la" | "deadsara" | "stage" | "sessions" | "announce" | "challenge" | "respect" | "today";
const SEGS: { id: SegId; a: number; b: number }[] = [
  { id: "hook", a: 0.096, b: 3.823 },
  { id: "ctaEarly", a: 3.823, b: 8.009 },
  { id: "la", a: 8.009, b: 14.56 },
  { id: "deadsara", a: 14.56, b: 21.725 },
  { id: "stage", a: 21.725, b: 29.34 },
  { id: "sessions", a: 29.34, b: 35.787 },
  { id: "announce", a: 35.787, b: 43.9 },
  { id: "challenge", a: 43.9, b: 49.329 },
  { id: "respect", a: 49.329, b: 57.211 },
  { id: "today", a: 57.211, b: 63.426 },
];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
const segInfo = (time: number) => {
  for (const s of SEGS) if (time >= s.a && time < s.b) return { id: s.id, local: time - s.a, dur: Math.max(0.001, s.b - s.a) };
  const last = SEGS[SEGS.length - 1];
  return { id: last.id, local: Math.max(0, Math.min(last.b - last.a, time - last.a)), dur: Math.max(0.001, last.b - last.a) };
};
const makeBloom = () => new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 0.86, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 5, radius: 0.65 });

const Box: React.FC<{ pos: [number, number, number]; args: [number, number, number]; color: string; rot?: [number, number, number] }> = ({ pos, args, color, rot = [0, 0, 0] }) => (
  <mesh position={pos} rotation={rot} castShadow receiveShadow><boxGeometry args={args} /><meshStandardMaterial color={color} roughness={0.9} metalness={0.05} /></mesh>
);
const Cyl: React.FC<{ pos: [number, number, number]; args: [number, number, number, number?]; color: string; rot?: [number, number, number] }> = ({ pos, args, color, rot = [0, 0, 0] }) => (
  <mesh position={pos} rotation={rot} castShadow receiveShadow><cylinderGeometry args={args} /><meshStandardMaterial color={color} roughness={0.8} metalness={0.1} /></mesh>
);
const Card: React.FC<{ tex: THREE.Texture | null; pos: [number, number, number]; scale?: number | [number, number, number]; rot?: [number, number, number]; opacity?: number }> = ({ tex, pos, scale = 1, rot = [0, 0, 0], opacity = 1 }) => {
  if (!tex) return null;
  return <mesh position={pos} rotation={rot} scale={scale as any} layers={NOINK}><planeGeometry args={[2.2, 3.3]} /><meshBasicMaterial map={tex} transparent alphaTest={0.05} side={THREE.DoubleSide} opacity={opacity} /></mesh>;
};

type Pose = { bodyY?: number; headY?: number; armL?: number; armR?: number; legL?: number; legR?: number; eyeOpen?: number; mouth?: "neutral" | "smile" | "open" };

const EmilyRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const mouthD = pose.mouth === "open" ? "M185 220 Q200 232 215 220 Q212 230 200 230 Q188 230 185 220 Z" : pose.mouth === "smile" ? "M185 220 Q200 228 215 220 Q212 229 200 229 Q188 229 185 220 Z" : "M185 220 Q200 214 215 220 Q212 229 200 229 Q188 229 185 220 Z";
  const mouthFill = pose.mouth === "open" ? "#6B2D2D" : "#FFFFFF";
  const eyeRY = 10.5 * eyeOpen;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g id="character">
        <g id="hair-back" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M124 150 C106 195 104 255 112 312 L134 298 L138 318 L156 296 L244 296 L262 318 L266 298 L288 312 C296 255 294 195 276 150 Z" fill="#DCD4B8" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M132 230 L138 302 L262 302 L268 230 Z" fill="#B8AF92" />
        </g>
        <g id="legs">
          <g id="leg-left" transform={`rotate(${legL} 170 346)`}>
            <path d="M152 346 L198 346 L194 488 L142 488 C142 440 146 390 152 346 Z" fill="#3A3735" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M136 510 C136 490 150 484 188 484 L190 510 Z" fill="#1E1E21" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M134 510 L192 510 L192 522 L176 522 L172 518 L164 518 L160 522 L134 522 Z" fill="#141416" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" />
          </g>
          <g id="leg-right" transform={`rotate(${legR} 230 346)`}>
            <path d="M202 346 L248 346 C254 390 258 440 258 488 L206 488 Z" fill="#3A3735" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M264 510 C264 490 250 484 212 484 L210 510 Z" fill="#1E1E21" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M266 510 L208 510 L208 522 L224 522 L228 518 L236 518 L240 522 L266 522 Z" fill="#141416" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" />
          </g>
        </g>
        <g id="arms" transform={`translate(0 ${bodyY})`}>
          <g id="arm-left" transform={`rotate(${armL} 156 272)`}>
            <path d="M148 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#7A8B2E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="138" cy="395" r="13" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" />
            <path d="M144 264 L168 272 L162 304 L132 294 Z" fill="#7A8B2E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>
          <g id="arm-right" transform={`rotate(${armR} 244 272)`}>
            <path d="M252 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#7A8B2E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="262" cy="395" r="13" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" />
            <path d="M256 264 L232 272 L238 304 L268 294 Z" fill="#7A8B2E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>
        </g>
        <g id="body" transform={`translate(0 ${bodyY})`}>
          <rect x="187" y="236" width="26" height="32" rx="8" fill="#E2B48C" stroke="#241A16" strokeWidth="4.5" />
          <path d="M154 264 L246 264 L244 340 L156 340 Z" fill="#7A8B2E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <rect x="154" y="338" width="92" height="12" rx="4" fill="#3F4448" stroke="#241A16" strokeWidth="4" />
        </g>
        <g id="head" transform={`translate(0 ${bodyY + headY})`}>
          <ellipse cx="131" cy="186" rx="10" ry="15" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" />
          <ellipse cx="269" cy="186" rx="10" ry="15" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" />
          <path d="M136 154 C136 112 264 112 264 154 L262 194 C262 228 230 246 200 246 C170 246 138 228 138 194 Z" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <g id="eyes">
            <ellipse cx="171" cy={182} rx="13.5" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
            <circle cx="172" cy="182" r={2.8 * eyeOpen} fill="#14100E" />
            <ellipse cx="229" cy={182} rx="13.5" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
            <circle cx="228" cy="182" r={2.8 * eyeOpen} fill="#14100E" />
          </g>
          <g id="eyebrows">
            <path d="M153 166 Q172 159 187 168" fill="none" stroke="#241A16" strokeWidth="5" strokeLinecap="round" />
            <path d="M247 166 Q228 159 213 168" fill="none" stroke="#241A16" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g id="nose"><path d="M199 183 L195 201 L204 203" fill="none" stroke="#241A16" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" /></g>
          <g id="mouth"><path id="mouth-shape" d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="3.8" strokeLinejoin="round" /></g>
        </g>
        <g id="hair-front" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M200 116 C174 106 138 118 126 154 C118 182 122 238 134 282 L144 264 L152 296 C158 260 152 214 152 174 C154 148 176 136 200 138 Z" fill="#EAE4CE" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M200 116 C226 106 262 118 274 154 C282 182 278 238 266 282 L256 264 L248 296 C242 260 248 214 248 174 C246 148 224 136 200 138 Z" fill="#EAE4CE" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
};

const MikeRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const mouthD = pose.mouth === "open" ? "M185 221 Q200 231 215 221 Q200 227 185 221 Z" : "M185 221 Q200 224 215 221";
  const mouthFill = pose.mouth === "open" ? "#6B2D2D" : "none";
  const eyeRY = 11 * eyeOpen;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g id="character">
        <g id="hair-back" transform={`translate(0 ${bodyY + headY})`}><path d="M132 166 C128 148 134 134 146 128 L254 128 C266 134 272 148 268 166 Z" fill="#2B231E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="legs"><g id="leg-left" transform={`rotate(${legL} 172 385)`}><rect x="160" y="385" width="24" height="105" rx="10" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" /><rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g><g id="leg-right" transform={`rotate(${legR} 228 385)`}><rect x="216" y="385" width="24" height="105" rx="10" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" /><rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g></g>
        <g id="arms" transform={`translate(0 ${bodyY})`}><g id="arm-left" transform={`rotate(${armL} 156 272)`}><path d="M148 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M144 264 L168 272 L160 318 L130 308 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g><g id="arm-right" transform={`rotate(${armR} 244 272)`}><path d="M252 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M256 264 L232 272 L240 318 L270 308 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g></g>
        <g id="body" transform={`translate(0 ${bodyY})`}><rect x="186" y="236" width="28" height="34" rx="8" fill="#D6A37A" stroke="#241A16" strokeWidth="4.5" /><path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#3F4248" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M152 264 L182 264 L176 354 L155 354 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M218 264 L248 264 L245 354 L224 354 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="head" transform={`translate(0 ${bodyY + headY})`}><path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><ellipse cx="171" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="173" cy="182" r={3 * eyeOpen} fill="#181210" /><ellipse cx="229" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="227" cy="182" r={3 * eyeOpen} fill="#181210" /><path d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="4" strokeLinecap="round" /></g>
        <g id="accessories" transform={`translate(0 ${bodyY + headY})`}><path d="M134 146 C134 102 266 102 266 146 L264 152 L136 152 Z" fill="#2B2D30" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M126 150 C156 142 244 142 274 150 L270 158 C242 151 158 151 130 158 Z" fill="#263B32" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
      </g>
    </svg>
  );
};

const EmilyCard: React.FC<{ pos: [number, number, number]; scale?: number; frame: number; walk?: boolean; mood?: "neutral" | "smile" }> = ({ pos, scale = 1, frame, walk = false, mood = "neutral" }) => {
  const step = frame * 0.16; // slower, subtler
  const bob = walk ? Math.abs(Math.sin(step)) * -1.2 : Math.sin(frame * 0.035) * -0.8;
  const eyeOpen = frame % 110 > 104 && frame % 110 < 109 ? 0.08 : 1;
  const armL = walk ? Math.sin(step + Math.PI) * 5 : Math.sin(frame * 0.045) * 1.2;
  const armR = walk ? -Math.sin(step + Math.PI) * 5 : -Math.sin(frame * 0.045) * 1.2;
  const legL = walk ? Math.sin(step) * 5 : 0;
  const legR = walk ? -Math.sin(step) * 5 : 0;
  const tex = useSvgTexture(<EmilyRef pose={{ bodyY: bob, headY: bob * 0.3, armL, armR, legL, legR, eyeOpen, mouth: mood }} />, ["emily-ref", Math.round(frame / 3), walk, mood], 512, 768);
  return <Card tex={tex} pos={pos} scale={scale} />;
};
const MikeCard: React.FC<{ pos: [number, number, number]; scale?: number; frame: number; walk?: boolean; mood?: "neutral" | "smile" }> = ({ pos, scale = 1, frame, walk = false, mood = "neutral" }) => {
  const step = frame * 0.28; const bob = walk ? Math.abs(Math.sin(step)) * -3 : Math.sin(frame * 0.035) * -0.8;
  const eyeOpen = frame % 115 > 109 && frame % 115 < 114 ? 0.08 : 1;
  const tex = useSvgTexture(<MikeRef pose={{ bodyY: bob, headY: bob * 0.3, armL: walk ? Math.sin(step + Math.PI) * 14 : Math.sin(frame * 0.045) * 1.2, armR: walk ? -Math.sin(step + Math.PI) * 14 : -Math.sin(frame * 0.045) * 1.2, legL: walk ? Math.sin(step) * 12 : 0, legR: walk ? -Math.sin(step) * 12 : 0, eyeOpen, mouth: mood }} />, ["mike-ref", Math.round(frame / 3), walk, mood], 512, 768);
  return <Card tex={tex} pos={pos} scale={scale} />;
};

const MicStand: React.FC<{ pos: [number, number, number] }> = ({ pos }) => (
  <group position={pos}><Cyl pos={[0, 0.95, 0]} args={[0.03, 0.03, 1.9, 12]} color="#222" /><Cyl pos={[0, 0.02, 0]} args={[0.22, 0.25, 0.04, 16]} color="#1a1a1a" /><mesh position={[0, 1.95, 0.08]} rotation={[Math.PI / 2, 0, 0]} castShadow><sphereGeometry args={[0.09, 16, 16]} /><meshStandardMaterial color="#9aa0a6" roughness={0.35} metalness={0.7} /></mesh></group>
);

const StageRoom: React.FC<{ accent?: string; dark?: boolean }> = ({ accent = "#7c3aed", dark = false }) => (
  <group>
    <Box pos={[0, 2.3, -2.9]} args={[11, 5.6, 0.2]} color={dark ? "#141824" : "#1f2940"} />
    <Box pos={[-5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={dark ? "#121620" : "#1b2438"} />
    <Box pos={[5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={dark ? "#121620" : "#1b2438"} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#202636" roughness={1} /></mesh>
    <Box pos={[-3.2, 2.5, -2.79]} args={[1.3, 1.9, 0.05]} color={accent} />
    <Box pos={[3.2, 2.5, -2.79]} args={[1.3, 1.9, 0.05]} color="#2563eb" />
    <Box pos={[-4.5, 1.2, -2.4]} args={[0.7, 1.2, 0.6]} color="#111827" />
    <Box pos={[4.5, 1.2, -2.4]} args={[0.7, 1.2, 0.6]} color="#111827" />
  </group>
);

const World: React.FC<{ time: number; frame: number }> = ({ time, frame }) => {
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const bg = id === "stage" || id === "today" ? "#16162a" : "#18243a";
  const walkX = Math.sin(p * Math.PI) * 0.35;
  return (
    <group>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 10, 38]} />
      <ambientLight intensity={0.52} />
      <directionalLight position={[4, 7, 4]} intensity={1.15} color="#fff0d8" />
      <pointLight position={[-3, 4.2, 2]} intensity={0.8} color="#7dd3fc" distance={14} />

      {id === "hook" && (
        <group>
          <StageRoom accent="#f4d21b" dark />
          <EmilyCard pos={[-0.3 + p * 0.5, 2.06, 0.45]} scale={1.04} frame={frame} walk mood="smile" />
          <MicStand pos={[0.9, 0.6, 0.95]} />
          <Box pos={[-2.4, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" />
          <pointLight position={[0, 3.2, 1.2]} intensity={1.8} color="#f4d21b" distance={10} />
        </group>
      )}

      {id === "ctaEarly" && (
        <group>
          <StageRoom accent="#22c55e" />
          <EmilyCard pos={[0, 2.04, 0.45]} scale={1.0} frame={frame} mood="smile" />
          <MicStand pos={[0.7, 0.6, 0.95]} />
          <Box pos={[2.3, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" />
          <Box pos={[-2.3, 0.35, -1.2]} args={[0.9, 0.7, 0.5]} color="#111827" />
        </group>
      )}

      {id === "la" && (
        <group>
          <StageRoom accent="#3b82f6" />
          <Box pos={[0, 0.72, -0.5]} args={[3.2, 0.1, 1.0]} color="#3a2d24" />
          <Box pos={[-0.8, 1.0, -0.8]} args={[0.8, 0.45, 0.06]} color="#111827" />
          <Box pos={[0.9, 0.86, -0.3]} args={[0.5, 0.08, 0.35]} color="#111827" />
          <EmilyCard pos={[-0.6 + p * 0.9, 2.02, 0.35]} scale={0.96} frame={frame} walk mood="neutral" />
          <Box pos={[2.3, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" />
        </group>
      )}

      {id === "deadsara" && (
        <group>
          <StageRoom accent="#ef4444" dark />
          <EmilyCard pos={[walkX * 0.5, 2.04, 0.45]} scale={1.0} frame={frame} mood="smile" />
          <MicStand pos={[0.7, 0.6, 0.95]} />
          <Box pos={[-2.2, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" />
          <Box pos={[2.2, 0.45, -0.9]} args={[0.9, 0.9, 0.5]} color="#111827" />
          <pointLight position={[0, 3.0, 1.2]} intensity={1.4} color="#ef4444" distance={10} />
        </group>
      )}

      {id === "stage" && (
        <group>
          <StageRoom accent="#f59e0b" dark />
          <EmilyCard pos={[-0.15 + p * 0.3, 2.08, 0.45]} scale={1.06} frame={frame} mood="smile" />
          <MicStand pos={[0.7, 0.6, 0.95]} />
          <pointLight position={[-2.5, 4.2, 2]} intensity={1.8} color="#ff4d8d" distance={12} />
          <pointLight position={[2.5, 4.2, 2]} intensity={1.8} color="#60a5fa" distance={12} />
        </group>
      )}

      {id === "sessions" && (
        <group>
          <StageRoom accent="#7c3aed" />
          <Box pos={[0, 0.72, -0.5]} args={[3.4, 0.1, 1.1]} color="#3a2d24" />
          <EmilyCard pos={[0.75 - p * 0.15, 2.02, 0.25]} scale={0.96} frame={frame} mood="neutral" />
          <MikeCard pos={[-0.75 + p * 0.1, 2.02, 0.35]} scale={0.96} frame={frame} mood="neutral" />
          <Box pos={[-2.2, 1.0, -1.1]} args={[0.6, 0.35, 0.4]} color="#111827" />
        </group>
      )}

      {id === "announce" && (
        <group>
          <StageRoom accent="#22c55e" />
          <EmilyCard pos={[0.55, 2.04, 0.35]} scale={1.0} frame={frame} mood="smile" />
          <MikeCard pos={[-0.75, 2.02, 0.25]} scale={0.96} frame={frame} mood="smile" />
          <MicStand pos={[0.55, 0.6, 0.95]} />
          <MicStand pos={[-0.75, 0.6, 0.85]} />
          <Box pos={[0, 0.55, -1.2]} args={[0.8, 1.1, 0.5]} color="#0f172a" />
        </group>
      )}

      {id === "challenge" && (
        <group>
          <StageRoom accent="#f87171" dark />
          <EmilyCard pos={[-0.15 + p * 0.3, 2.05, 0.45]} scale={1.02} frame={frame} mood="neutral" />
          <MicStand pos={[0.7, 0.6, 0.95]} />
          <pointLight position={[0, 3.2, 1.2]} intensity={1.3} color="#f87171" distance={10} />
        </group>
      )}

      {id === "respect" && (
        <group>
          <StageRoom accent="#a78bfa" />
          <EmilyCard pos={[0, 2.06, 0.45]} scale={1.03} frame={frame} mood="smile" />
          <MicStand pos={[0.7, 0.6, 0.95]} />
          <Box pos={[-2.3, 0.45, -1.0]} args={[0.9, 0.9, 0.5]} color="#111827" />
          <pointLight position={[0, 3.4, 1.2]} intensity={1.4} color="#a78bfa" distance={10} />
        </group>
      )}

      {id === "today" && (
        <group>
          <StageRoom accent="#f4d21b" dark />
          <EmilyCard pos={[0.45, 2.06, 0.4]} scale={1.02} frame={frame} mood="smile" />
          <MikeCard pos={[-0.85, 2.02, 0.15]} scale={0.96} frame={frame} mood="smile" />
          <MicStand pos={[0.45, 0.6, 0.95]} />
          <MicStand pos={[-0.85, 0.6, 0.75]} />
          <pointLight position={[-2.5, 4.2, 2]} intensity={1.8} color="#60a5fa" distance={12} />
          <pointLight position={[2.5, 4.2, 2]} intensity={1.8} color="#f4d21b" distance={12} />
        </group>
      )}
    </group>
  );
};

const CameraRig: React.FC<{ time: number }> = ({ time }) => {
  const { camera } = useThree();
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const pos = new THREE.Vector3(0, 2.45, 7.1 - p * 0.2);
  const look = new THREE.Vector3(0, 2.0, 0.25);
  if (id === "sessions" || id === "announce" || id === "today") { pos.set(0, 2.48, 7.3 - p * 0.2); look.set(0, 1.98, 0.2); }
  camera.position.copy(pos); camera.lookAt(look);
  (camera as THREE.PerspectiveCamera).fov = 38; camera.updateProjectionMatrix();
  return null;
};

const Overlay: React.FC<{ time: number }> = ({ time }) => {
  const items: { start: number; end: number; text: string; color?: string; size?: number }[] = [
    { start: 0.1, end: 3.6, text: "A VOZ QUE SACODE\nO PALCO INTEIRO", color: "#F4D21B", size: 48 },
    { start: 4.7, end: 7.8, text: "CURTE • SEGUE • COMPARTILHA", color: "#7CFF9B", size: 40 },
    { start: 8.9, end: 14.2, text: "LOS ANGELES • DEAD SARA", color: "#93c5fd", size: 42 },
    { start: 15.5, end: 21.4, text: "UMA VOZ RASGADA\nQUE CHAMOU ATENÇÃO", color: "#fca5a5", size: 40 },
    { start: 22.7, end: 29.0, text: "POTÊNCIA • EMOÇÃO • PRESENÇA", color: "#F4D21B", size: 40 },
    { start: 30.3, end: 35.5, text: "A VOZ ENCAIXOU NO LINKIN PARK", color: "#a78bfa", size: 40 },
    { start: 36.7, end: 43.6, text: "2024 • CO-VOCALISTA\nLINKIN PARK", color: "#86efac", size: 42 },
    { start: 44.1, end: 49.1, text: "UMA DAS POSIÇÕES MAIS\nDESAFIADORAS DO ROCK", color: "#f87171", size: 40 },
    { start: 49.5, end: 56.9, text: "FORÇA PRÓPRIA\nRESPEITO E PERSONALIDADE", color: "#bfdbfe", size: 42 },
    { start: 57.6, end: 63.2, text: "NOVO CAPÍTULO\nDO LINKIN PARK", color: "#F4D21B", size: 46 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {items.map((it, i) => {
        const visible = time >= it.start && time <= it.end;
        const o = visible ? interpolate(time, [it.start, it.start + 0.25, it.end - 0.25, it.end], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
        if (o <= 0) return null;
        return <div key={i} style={{ position: "absolute", left: 70, right: 70, top: 115, textAlign: "center", opacity: o, transform: `translateY(${(1 - o) * 16}px)` }}><div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: it.size ?? 42, color: it.color, lineHeight: 1.15, textShadow: "0 6px 24px rgba(0,0,0,0.72)", whiteSpace: "pre-line" }}>{it.text}</div></div>;
      })}
    </AbsoluteFill>
  );
};

const PostFX: React.FC<{ time: number }> = ({ time }) => {
  const { scene, camera } = useThree();
  const { id } = segInfo(time);
  const fx = useMemo(() => ({ ink: new InkPass(scene, camera as THREE.PerspectiveCamera, { strength: 0.72, widthNear: 4.0, widthFar: 2.5 }), lens: new LensBlur({ maxCoC: 14, nearScale: 1.0 }), bloom: makeBloom(), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day) }), [scene, camera]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  fx.lens.focus = 5.0; fx.lens.cInf = 5.0;
  const golden = ["stage", "today", "announce"].includes(id);
  fx.grade.set(golden ? GRADES.golden : GRADES.day); fx.grade.amount = golden ? GRADE_STRENGTH.golden : GRADE_STRENGTH.day;
  return <EffectComposer multisampling={4}><primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} /><primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} /></EffectComposer>;
};

const SceneRoot: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  const { scene } = useThree(); noInkFallback(scene);
  return <><World time={time} frame={frame} /><CameraRig time={time} /><PostFX time={time} /></>;
};

export const EmilySingerStoryV2Short: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#18243a" }}>
      <ThreeCanvas width={1080} height={1920} frameloop="demand" dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 38, position: [0, 2.45, 7.1] }}>
        <SceneRoot />
      </ThreeCanvas>
      <Overlay time={time} />
      <Audio src={staticFile("emily-singer-story-v2/voice.wav")} />
    </AbsoluteFill>
  );
};

export default EmilySingerStoryV2Short;
