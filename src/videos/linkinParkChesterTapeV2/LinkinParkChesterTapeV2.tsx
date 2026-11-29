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

export const CPT2_FPS = 30;
export const CPT2_DUR = 77.16;
export const CPT2_FRAMES = Math.ceil(CPT2_DUR * CPT2_FPS);

type SegId = "hook" | "xero" | "missing" | "opportunity" | "demo" | "audition" | "transform" | "cta";
const SEGS: { id: SegId; a: number; b: number }[] = [
  { id: "hook", a: 0.096, b: 4.807 },
  { id: "xero", a: 4.807, b: 12.616 },
  { id: "missing", a: 12.616, b: 22.847 },
  { id: "opportunity", a: 22.847, b: 34.387 },
  { id: "demo", a: 34.387, b: 44.56 },
  { id: "audition", a: 44.56, b: 56.181 },
  { id: "transform", a: 56.181, b: 66.134 },
  { id: "cta", a: 66.134, b: 77.16 },
];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
const segInfo = (time: number) => {
  for (const s of SEGS) if (time >= s.a && time < s.b) return { id: s.id, local: time - s.a, dur: Math.max(0.001, s.b - s.a) };
  const last = SEGS[SEGS.length - 1];
  return { id: last.id, local: Math.max(0, Math.min(last.b - last.a, time - last.a)), dur: Math.max(0.001, last.b - last.a) };
};
const makeBloom = () => new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.48, luminanceThreshold: 0.88, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 5, radius: 0.65 });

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

const ChesterRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const mouthD = pose.mouth === "open" ? "M184 221 Q200 232 216 221 Q200 228 184 221 Z" : pose.mouth === "smile" ? "M184 221 Q200 229 216 221" : "M184 221 Q200 225 216 221";
  const mouthFill = pose.mouth === "open" ? "#6B2D2D" : "none";
  const eyeRY = 11 * eyeOpen;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g id="character">
        <g id="hair-back" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M128 175 L108 135 L132 145 L125 98 L155 122 L170 72 L195 112 L212 68 L228 115 L255 82 L258 128 L288 108 L275 152 L295 150 L272 180 Z" fill="#C9A000" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
        <g id="legs">
          <g id="leg-left" transform={`rotate(${legL} 172 385)`}>
            <rect x="160" y="385" width="24" height="105" rx="10" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M161 465 L183 465 L183 490 L161 490 Z" fill="#F4F4F4" stroke="#241A16" strokeWidth="4" />
            <path d="M150 512 C150 492 162 486 184 486 L186 512 Z" fill="#2A2A2E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
          </g>
          <g id="leg-right" transform={`rotate(${legR} 228 385)`}>
            <rect x="216" y="385" width="24" height="105" rx="10" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M217 465 L239 465 L239 490 L217 490 Z" fill="#F4F4F4" stroke="#241A16" strokeWidth="4" />
            <path d="M250 512 C250 492 238 486 216 486 L214 512 Z" fill="#2A2A2E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
          </g>
        </g>
        <g id="arms" transform={`translate(0 ${bodyY})`}>
          <g id="arm-left" transform={`rotate(${armL} 156 272)`}>
            <path d="M148 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="138" cy="395" r="13" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M144 264 L168 272 L162 304 L132 294 Z" fill="#232326" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>
          <g id="arm-right" transform={`rotate(${armR} 244 272)`}>
            <path d="M252 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="262" cy="395" r="13" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M256 264 L232 272 L238 304 L268 294 Z" fill="#232326" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>
        </g>
        <g id="tattoos" transform={`translate(0 ${bodyY})`}>
          <g transform={`rotate(${armL} 156 272)`}>
            <path d="M131 376 L133 345 L138 358 L142 332 L146 355 L149 342 L148 376 Z" fill="#FF5A1F" stroke="#241A16" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M134 376 L138 354 L142 365 L145 350 L147 376 Z" fill="#2B9EB3" stroke="none" />
          </g>
          <g transform={`rotate(${armR} 244 272)`}>
            <path d="M269 376 L267 345 L262 358 L258 332 L254 355 L251 342 L252 376 Z" fill="#FF5A1F" stroke="#241A16" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M266 376 L262 354 L258 365 L255 350 L253 376 Z" fill="#2B9EB3" stroke="none" />
          </g>
        </g>
        <g id="body" transform={`translate(0 ${bodyY})`}>
          <rect x="186" y="236" width="28" height="34" rx="8" fill="#E0AE84" stroke="#241A16" strokeWidth="4.5" />
          <path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#43464D" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M152 264 L248 264 L245 354 L155 354 Z" fill="#232326" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
        <g id="head" transform={`translate(0 ${bodyY + headY})`}>
          <g id="face">
            <ellipse cx="129" cy="186" rx="11" ry="16" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <ellipse cx="271" cy="186" rx="11" ry="16" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" />
            <path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>
          <g id="eyes">
            <g id="eye-left">
              <ellipse id="eye-left-white" cx="171" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" />
              <circle cx="173" cy="182" r={6.5 * eyeOpen} fill="#5A3821" />
              <circle cx="173" cy="182" r={3 * eyeOpen} fill="#181210" />
              <ellipse cx="171" cy="182" rx="14" ry={eyeRY} fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
            <g id="eye-right">
              <ellipse id="eye-right-white" cx="229" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" />
              <circle cx="227" cy="182" r={6.5 * eyeOpen} fill="#5A3821" />
              <circle cx="227" cy="182" r={3 * eyeOpen} fill="#181210" />
              <ellipse cx="229" cy="182" rx="14" ry={eyeRY} fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
          </g>
          <g id="eyebrows">
            <path d="M153 166 Q171 159 187 167" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M247 166 Q229 159 213 167" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
          </g>
          <g id="nose"><path d="M198 184 L194 202 L204 204" fill="none" stroke="#241A16" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>
          <g id="mouth"><path id="mouth-shape" d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="4" strokeLinecap="round" /></g>
          <g id="facial-hair"><path d="M191 232 Q200 237 209 232 L205 241 Q200 243 195 241 Z" fill="#8C6D3F" opacity="0.85" /></g>
        </g>
        <g id="hair-front" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M132 162 L120 120 L144 134 L145 86 L172 118 L188 74 L206 116 L230 78 L236 122 L264 98 L258 136 L278 128 L268 162 C252 142 232 146 218 156 L208 136 L195 156 L182 136 L168 156 C155 144 142 146 132 162 Z" fill="#FFD400" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
        <g id="accessories" transform={`translate(0 ${bodyY + headY})`}>
          <circle cx="128" cy="195" r="5.5" fill="#1C1C1F" stroke="#241A16" strokeWidth="2.5" />
          <circle cx="272" cy="195" r="5.5" fill="#1C1C1F" stroke="#241A16" strokeWidth="2.5" />
        </g>
      </g>
    </svg>
  );
};

const MikeRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const mouthD = pose.mouth === "open" ? "M185 221 Q200 231 215 221 Q200 227 185 221 Z" : pose.mouth === "smile" ? "M185 221 Q200 228 215 221" : "M185 221 Q200 224 215 221";
  const mouthFill = pose.mouth === "open" ? "#6B2D2D" : "none";
  const eyeRY = 11 * eyeOpen;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g id="character">
        <g id="hair-back" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M132 166 C128 148 134 134 146 128 L254 128 C266 134 272 148 268 166 Z" fill="#2B231E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
        <g id="legs">
          <g id="leg-left" transform={`rotate(${legL} 172 385)`}>
            <rect x="160" y="385" width="24" height="105" rx="10" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M161 465 L183 465 L183 490 L161 490 Z" fill="#F4F4F4" stroke="#241A16" strokeWidth="4" />
            <path d="M150 512 C150 492 162 486 184 486 L186 512 Z" fill="#232327" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
          </g>
          <g id="leg-right" transform={`rotate(${legR} 228 385)`}>
            <rect x="216" y="385" width="24" height="105" rx="10" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M217 465 L239 465 L239 490 L217 490 Z" fill="#F4F4F4" stroke="#241A16" strokeWidth="4" />
            <path d="M250 512 C250 492 238 486 216 486 L214 512 Z" fill="#232327" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
          </g>
        </g>
        <g id="arms" transform={`translate(0 ${bodyY})`}>
          <g id="arm-left" transform={`rotate(${armL} 156 272)`}>
            <path d="M148 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="138" cy="395" r="13" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M144 264 L168 272 L160 318 L130 308 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>
          <g id="arm-right" transform={`rotate(${armR} 244 272)`}>
            <path d="M252 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="262" cy="395" r="13" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M256 264 L232 272 L240 318 L270 308 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>
        </g>
        <g id="body" transform={`translate(0 ${bodyY})`}>
          <rect x="186" y="236" width="28" height="34" rx="8" fill="#D6A37A" stroke="#241A16" strokeWidth="4.5" />
          <path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#3F4248" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M174 264 L226 264 L224 352 L176 352 Z" fill="#1E1F22" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" />
          <path d="M152 264 L182 264 L176 354 L155 354 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M218 264 L248 264 L245 354 L224 354 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
        <g id="head" transform={`translate(0 ${bodyY + headY})`}>
          <g id="face">
            <ellipse cx="129" cy="186" rx="11" ry="16" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <ellipse cx="271" cy="186" rx="11" ry="16" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" />
            <path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          </g>
          <g id="eyes">
            <g id="eye-left">
              <ellipse id="eye-left-white" cx="171" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" />
              <circle cx="173" cy="182" r={6.5 * eyeOpen} fill="#4A2E1B" />
              <circle cx="173" cy="182" r={3 * eyeOpen} fill="#181210" />
              <ellipse cx="171" cy="182" rx="14" ry={eyeRY} fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
            <g id="eye-right">
              <ellipse id="eye-right-white" cx="229" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" />
              <circle cx="227" cy="182" r={6.5 * eyeOpen} fill="#4A2E1B" />
              <circle cx="227" cy="182" r={3 * eyeOpen} fill="#181210" />
              <ellipse cx="229" cy="182" rx="14" ry={eyeRY} fill="none" stroke="#241A16" strokeWidth="4" />
            </g>
          </g>
          <g id="eyebrows">
            <path d="M153 165 Q171 157 187 166" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M247 165 Q229 157 213 166" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
          </g>
          <g id="nose"><path d="M199 182 L195 202 L205 204" fill="none" stroke="#241A16" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>
          <g id="mouth"><path id="mouth-shape" d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="4" strokeLinecap="round" /></g>
          <g id="facial-hair"><path d="M185 213 Q200 209 215 213" fill="none" stroke="#362B24" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" /></g>
        </g>
        <g id="hair-front" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M138 152 C156 140 182 140 200 146 C218 140 244 140 262 152 L256 160 C238 150 218 150 200 156 C182 150 162 150 144 160 Z" fill="#2B231E" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" />
        </g>
        <g id="accessories" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M134 146 C134 102 266 102 266 146 L264 152 L136 152 Z" fill="#2B2D30" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M126 150 C156 142 244 142 274 150 L270 158 C242 151 158 151 130 158 Z" fill="#263B32" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
};

const ChesterCard: React.FC<{ pos: [number, number, number]; scale?: number; rot?: [number, number, number]; frame: number; walk?: boolean; mood?: "neutral" | "smile" }> = ({ pos, scale = 1, rot = [0, 0, 0], frame, walk = false, mood = "neutral" }) => {
  const step = frame * 0.28; const bob = walk ? Math.abs(Math.sin(step)) * -3 : Math.sin(frame * 0.035) * -0.8;
  const legSwing = walk ? Math.sin(step) * 12 : 0; const armSwing = walk ? Math.sin(step + Math.PI) * 14 : Math.sin(frame * 0.045) * 1.2;
  const eyeOpen = frame % 110 > 104 && frame % 110 < 109 ? 0.08 : 1;
  const tex = useSvgTexture(<ChesterRef pose={{ bodyY: bob, headY: bob * 0.3, armL: armSwing, armR: -armSwing, legL: legSwing, legR: -legSwing, eyeOpen, mouth: mood }} />, ["chester-ref", Math.round(frame / 3), walk, mood], 512, 768);
  return <Card tex={tex} pos={pos} scale={scale} rot={rot} />;
};

const MikeCard: React.FC<{ pos: [number, number, number]; scale?: number; rot?: [number, number, number]; frame: number; walk?: boolean; mood?: "neutral" | "smile" }> = ({ pos, scale = 1, rot = [0, 0, 0], frame, walk = false, mood = "neutral" }) => {
  const step = frame * 0.28; const bob = walk ? Math.abs(Math.sin(step)) * -3 : Math.sin(frame * 0.035) * -0.8;
  const legSwing = walk ? Math.sin(step) * 12 : 0; const armSwing = walk ? Math.sin(step + Math.PI) * 14 : Math.sin(frame * 0.045) * 1.2;
  const eyeOpen = frame % 115 > 109 && frame % 115 < 114 ? 0.08 : 1;
  const tex = useSvgTexture(<MikeRef pose={{ bodyY: bob, headY: bob * 0.3, armL: armSwing, armR: -armSwing, legL: legSwing, legR: -legSwing, eyeOpen, mouth: mood }} />, ["mike-ref", Math.round(frame / 3), walk, mood], 512, 768);
  return <Card tex={tex} pos={pos} scale={scale} rot={rot} />;
};

const StudioRoom: React.FC<{ dark?: boolean; accent?: string }> = ({ dark = false, accent = "#2563eb" }) => (
  <group>
    <Box pos={[0, 2.3, -2.9]} args={[11, 5.6, 0.2]} color={dark ? "#151923" : "#1f2940"} />
    <Box pos={[-5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={dark ? "#121620" : "#1b2438"} />
    <Box pos={[5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={dark ? "#121620" : "#1b2438"} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#202636" roughness={1} /></mesh>
    <Box pos={[-3.4, 2.4, -2.79]} args={[1.2, 1.7, 0.05]} color="#111827" />
    <Box pos={[3.2, 2.5, -2.79]} args={[1.5, 2.0, 0.05]} color={accent} />
    <Box pos={[-4.5, 1.2, -2.4]} args={[0.7, 1.2, 0.6]} color="#111827" />
    <Box pos={[4.5, 1.2, -2.4]} args={[0.7, 1.2, 0.6]} color="#111827" />
  </group>
);

const MicStand: React.FC<{ pos: [number, number, number] }> = ({ pos }) => (
  <group position={pos}><Cyl pos={[0, 0.95, 0]} args={[0.03, 0.03, 1.9, 12]} color="#222" /><Cyl pos={[0, 0.02, 0]} args={[0.22, 0.25, 0.04, 16]} color="#1a1a1a" /><mesh position={[0, 1.95, 0.08]} rotation={[Math.PI / 2, 0, 0]} castShadow><sphereGeometry args={[0.09, 16, 16]} /><meshStandardMaterial color="#9aa0a6" roughness={0.35} metalness={0.7} /></mesh></group>
);

const Cassette: React.FC<{ pos: [number, number, number]; scale?: number; rot?: [number, number, number] }> = ({ pos, scale = 1, rot = [0, 0, 0] }) => (
  <group position={pos} scale={scale} rotation={rot}>
    <Box pos={[0, 0, 0]} args={[1.2, 0.75, 0.08]} color="#1f2937" />
    <Box pos={[0, 0.05, 0.045]} args={[0.85, 0.35, 0.02]} color="#f3f4f6" />
    <Cyl pos={[-0.22, 0.05, 0.06]} args={[0.09, 0.09, 0.03, 16]} color="#374151" rot={[Math.PI / 2, 0, 0]} />
    <Cyl pos={[0.22, 0.05, 0.06]} args={[0.09, 0.09, 0.03, 16]} color="#374151" rot={[Math.PI / 2, 0, 0]} />
  </group>
);

const Envelope: React.FC<{ pos: [number, number, number]; rot?: [number, number, number] }> = ({ pos, rot = [0, 0, 0] }) => (
  <group position={pos} rotation={rot}>
    <Box pos={[0, 0, 0]} args={[1.4, 0.9, 0.04]} color="#d6c3a1" />
    <Box pos={[0, 0.15, 0.03]} args={[1.36, 0.56, 0.01]} color="#cdb793" />
  </group>
);

const World: React.FC<{ time: number; frame: number }> = ({ time, frame }) => {
  const { id, p } = { ...segInfo(time), p: smooth(segInfo(time).local / segInfo(time).dur) };
  const bg = id === "hook" || id === "demo" ? "#111827" : id === "transform" ? "#16162a" : "#18243a";
  return (
    <group>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 10, 38]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 7, 4]} intensity={1.15} color="#fff0d8" />
      <pointLight position={[-3, 4.2, 2]} intensity={0.8} color="#7dd3fc" distance={14} />

      {id === "hook" && (
        <group>
          <StudioRoom dark accent="#ef4444" />
          <Box pos={[0, 0.72, -0.5]} args={[3.2, 0.1, 1.0]} color="#3a2d24" />
          <Envelope pos={[-0.3, 0.82, -0.35]} rot={[0, 0.15, 0]} />
          <Cassette pos={[0.45, 0.86, -0.2]} rot={[0, -0.25, 0]} />
          <ChesterCard pos={[0, 2.04, 0.5]} scale={1.0} frame={frame} mood="neutral" />
          <pointLight position={[0.2, 2.5, 1.2]} intensity={1.4} color="#fbbf24" distance={8} />
        </group>
      )}
      {id === "xero" && (
        <group>
          <StudioRoom accent="#7c3aed" />
          <ChesterCard pos={[1.2, 2.0, -0.2]} scale={0.88} frame={frame} mood="neutral" />
          <MikeCard pos={[-0.8, 2.02, 0.35]} scale={0.94} frame={frame} mood="neutral" />
          <MicStand pos={[-0.1, 0.6, 0.9]} />
          <Box pos={[2.2, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" />
          <Box pos={[-2.3, 0.35, -1.2]} args={[0.9, 0.7, 0.5]} color="#111827" />
        </group>
      )}
      {id === "missing" && (
        <group>
          <StudioRoom accent="#ef4444" />
          <MicStand pos={[0, 0.6, 0.6]} />
          <Box pos={[-1.8, 0.45, -0.8]} args={[0.9, 0.9, 0.5]} color="#111827" />
          <Box pos={[1.8, 0.45, -0.8]} args={[0.9, 0.9, 0.5]} color="#111827" />
          <MikeCard pos={[-1.2, 2.0, 0.0]} scale={0.9} frame={frame} mood="neutral" />
          <pointLight position={[0, 2.8, 1.0]} intensity={1.2} color="#f87171" distance={8} />
        </group>
      )}
      {id === "opportunity" && (
        <group>
          <StudioRoom accent="#3b82f6" />
          <Box pos={[0, 0.72, -0.5]} args={[3.4, 0.1, 1.1]} color="#4a3b32" />
          <Cassette pos={[0.1, 0.86, -0.3]} rot={[0, -0.1, 0]} />
          <Box pos={[-1.0, 0.95, -0.75]} args={[0.8, 0.45, 0.06]} color="#111827" />
          <ChesterCard pos={[0.9, 2.02, 0.35]} scale={0.98} frame={frame} mood="neutral" />
        </group>
      )}
      {id === "demo" && (
        <group>
          <StudioRoom dark accent="#dc2626" />
          <Box pos={[0, 0.72, -0.5]} args={[3.4, 0.1, 1.1]} color="#3a2d24" />
          <MicStand pos={[0.55, 0.6, 0.95]} />
          <ChesterCard pos={[-0.25, 2.04, 0.45]} scale={1.0} frame={frame} mood="neutral" />
          <pointLight position={[0.6, 2.3, 1.0]} intensity={1.6} color="#ef4444" distance={8} />
        </group>
      )}
      {id === "audition" && (
        <group>
          <StudioRoom accent="#22c55e" />
          <ChesterCard pos={[0.55, 2.04, 0.4]} scale={1.0} frame={frame} mood="smile" />
          <MikeCard pos={[-0.85, 2.02, 0.15]} scale={0.95} frame={frame} mood="smile" />
          <MicStand pos={[0.55, 0.6, 0.95]} />
          <Box pos={[-2.2, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" />
        </group>
      )}
      {id === "transform" && (
        <group>
          <StudioRoom mood={undefined as any} accent="#f59e0b" />
          <ChesterCard pos={[0.55, 2.04, 0.4]} scale={1.0} frame={frame} mood="smile" />
          <MikeCard pos={[-0.55, 2.04, 0.4]} scale={1.0} frame={frame} mood="smile" />
          <MicStand pos={[0.55, 0.6, 0.95]} />
          <MicStand pos={[-0.55, 0.6, 0.95]} />
          <pointLight position={[-2.5, 4.2, 2]} intensity={1.6} color="#60a5fa" distance={12} />
          <pointLight position={[2.5, 4.2, 2]} intensity={1.6} color="#f59e0b" distance={12} />
        </group>
      )}
      {id === "cta" && (
        <group>
          <StudioRoom accent="#7c3aed" />
          <ChesterCard pos={[0, 2.06, 0.45]} scale={1.02} frame={frame} mood="smile" />
          <MicStand pos={[0.7, 0.6, 0.95]} />
          <pointLight position={[0, 3.4, 1.2]} intensity={1.2} color="#a78bfa" distance={10} />
        </group>
      )}
    </group>
  );
};

const CameraRig: React.FC<{ time: number }> = ({ time }) => {
  const { camera } = useThree();
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const pos = new THREE.Vector3(0, 2.45, 7.2);
  const look = new THREE.Vector3(0, 1.98, 0.25);
  if (id === "hook") { pos.set(0, 2.35, 6.6 - p * 0.2); look.set(0, 1.9, 0.2); }
  if (id === "missing") { pos.set(0, 2.45, 7.0 - p * 0.2); look.set(0, 1.95, 0.3); }
  if (id === "demo") { pos.set(-0.1, 2.4, 6.8 - p * 0.2); look.set(-0.1, 2.0, 0.3); }
  camera.position.copy(pos); camera.lookAt(look);
  (camera as THREE.PerspectiveCamera).fov = 38; camera.updateProjectionMatrix();
  return null;
};

const Overlay: React.FC<{ time: number }> = ({ time }) => {
  const items: { start: number; end: number; text: string; color?: string }[] = [
    { start: 0.2, end: 4.5, text: "A VOZ CHEGOU NUMA FITA", color: "#fbbf24" },
    { start: 5.0, end: 11.5, text: "XERO", color: "#a78bfa" },
    { start: 13.6, end: 20.0, text: "FALTAVA UMA VOZ", color: "#f87171" },
    { start: 23.8, end: 30.0, text: "1999 • CHESTER BENNINGTON", color: "#93c5fd" },
    { start: 34.6, end: 41.0, text: "A DEMO", color: "#fbbf24" },
    { start: 44.8, end: 52.0, text: "A AUDIÇÃO", color: "#86efac" },
    { start: 56.4, end: 63.0, text: "HYBRID THEORY • LINKIN PARK", color: "#f59e0b" },
    { start: 66.3, end: 77.0, text: "QUAL MÚSICA DO LINKIN PARK\nMARCOU A SUA VIDA?", color: "#7CFF9B" },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {items.map((it, i) => {
        const visible = time >= it.start && time <= it.end;
        const o = visible ? interpolate(time, [it.start, it.start + 0.25, it.end - 0.25, it.end], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
        if (o <= 0) return null;
        return <div key={i} style={{ position: "absolute", left: 70, right: 70, top: 120, textAlign: "center", opacity: o, transform: `translateY(${(1 - o) * 16}px)` }}><div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: 44, color: it.color, lineHeight: 1.15, textShadow: "0 6px 24px rgba(0,0,0,0.72)", whiteSpace: "pre-line" }}>{it.text}</div></div>;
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
  const golden = ["transform", "cta", "audition"].includes(id);
  fx.grade.set(golden ? GRADES.golden : GRADES.day); fx.grade.amount = golden ? GRADE_STRENGTH.golden : GRADE_STRENGTH.day;
  return <EffectComposer multisampling={4}><primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} /><primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} /></EffectComposer>;
};

const SceneRoot: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  const { scene } = useThree(); noInkFallback(scene);
  return <><World time={time} frame={frame} /><CameraRig time={time} /><PostFX time={time} /></>;
};

export const LinkinParkChesterTapeV2Short: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  const { id } = segInfo(time);
  const bg = id === "hook" || id === "demo" ? "#111827" : "#18243a";
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <ThreeCanvas width={1080} height={1920} frameloop="demand" dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 38, position: [0, 2.45, 7.2] }}>
        <SceneRoot />
      </ThreeCanvas>
      <Overlay time={time} />
      <Audio src={staticFile("linkin-park-chester-tape/voice.wav")} />
    </AbsoluteFill>
  );
};

export default LinkinParkChesterTapeV2Short;
