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

export const BRR2_FPS = 30;
export const BRR2_DUR = 98.0;
export const BRR2_FRAMES = Math.ceil(BRR2_DUR * BRR2_FPS);

type SegId = "hook" | "cta" | "past" | "split" | "reunion" | "jam" | "dj" | "messy" | "adjust" | "click" | "gig" | "final";
const SEGS: { id: SegId; a: number; b: number; speaker: "guitarist" | "bassist" | "dj" }[] = [
  { id: "hook", a: 0.096, b: 6.042, speaker: "guitarist" },
  { id: "cta", a: 6.042, b: 10.868, speaker: "dj" },
  { id: "past", a: 10.868, b: 17.292, speaker: "bassist" },
  { id: "split", a: 17.292, b: 24.306, speaker: "guitarist" },
  { id: "reunion", a: 24.306, b: 30.671, speaker: "bassist" },
  { id: "jam", a: 30.671, b: 36.262, speaker: "guitarist" },
  { id: "dj", a: 36.262, b: 44.907, speaker: "dj" },
  { id: "messy", a: 44.907, b: 53.183, speaker: "bassist" },
  { id: "adjust", a: 53.183, b: 62.338, speaker: "guitarist" },
  { id: "click", a: 62.338, b: 69.78, speaker: "dj" },
  { id: "gig", a: 69.78, b: 76.597, speaker: "bassist" },
  { id: "final", a: 76.597, b: 98.0, speaker: "guitarist" },
];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
const segInfo = (time: number) => {
  for (const s of SEGS) if (time >= s.a && time < s.b) return { ...s, local: time - s.a, dur: Math.max(0.001, s.b - s.a) };
  const last = SEGS[SEGS.length - 1];
  return { ...last, local: Math.max(0, Math.min(last.b - last.a, time - last.a)), dur: Math.max(0.001, last.b - last.a) };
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

const GuitaristRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const mouthD = pose.mouth === "open" ? "M186 221 Q200 232 214 221 Q200 228 186 221 Z" : pose.mouth === "smile" ? "M186 221 Q200 228 214 221" : "M186 221 Q200 224 214 221";
  const mouthFill = pose.mouth === "open" ? "#6B2D2D" : "none";
  const eyeRY = 11 * eyeOpen;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g id="character">
        <g id="hair-back" transform={`translate(0 ${bodyY + headY})`}><path d="M124 162 C116 144 126 122 146 114 C164 102 184 100 200 104 C216 100 236 102 254 114 C274 122 284 144 276 162 Z" fill="#4A3728" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="legs">
          <g id="leg-left" transform={`rotate(${legL} 172 385)`}><rect x="160" y="385" width="24" height="105" rx="10" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" /><rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g>
          <g id="leg-right" transform={`rotate(${legR} 228 385)`}><rect x="216" y="385" width="24" height="105" rx="10" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" /><rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g>
        </g>
        <g id="arms" transform={`translate(0 ${bodyY})`}>
          <g id="arm-left" transform={`rotate(${armL} 156 272)`}><path d="M150 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><circle cx="138" cy="395" r="13" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" /></g>
          <g id="arm-right" transform={`rotate(${armR} 244 272)`}><path d="M250 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><circle cx="262" cy="395" r="13" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" /></g>
        </g>
        <g id="body" transform={`translate(0 ${bodyY})`}><rect x="186" y="236" width="28" height="34" rx="8" fill="#DBAC84" stroke="#241A16" strokeWidth="4.5" /><path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#3D424A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M164 264 L176 264 Q200 282 224 264 L236 264 L234 352 L166 352 Z" fill="#2B4363" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="head" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <ellipse cx="171" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="173" cy="182" r={3 * eyeOpen} fill="#181210" />
          <ellipse cx="229" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="227" cy="182" r={3 * eyeOpen} fill="#181210" />
          <path d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g id="hair-front" transform={`translate(0 ${bodyY + headY})`}><path d="M136 154 C142 126 172 114 200 116 C228 114 258 126 264 154 C252 142 234 138 218 144 C208 136 192 136 182 144 C166 138 148 142 136 154 Z" fill="#4A3728" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" /></g>
      </g>
    </svg>
  );
};

const BassistRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const mouthD = pose.mouth === "open" ? "M186 221 Q200 232 214 221 Q200 228 186 221 Z" : pose.mouth === "smile" ? "M186 221 Q200 228 214 221" : "M186 221 Q200 224 214 221";
  const mouthFill = pose.mouth === "open" ? "#6B2D2D" : "none";
  const eyeRY = 11 * eyeOpen;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g id="character">
        <g id="hair-back" transform={`translate(0 ${bodyY + headY})`}><path d="M134 152 C128 134 142 118 164 114 L236 114 C258 118 272 134 266 152 Z" fill="#6B4C35" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="legs">
          <g id="leg-left" transform={`rotate(${legL} 172 386)`}><path d="M158 386 L186 386 L184 490 L160 490 Z" fill="#4A6B8C" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g>
          <g id="leg-right" transform={`rotate(${legR} 228 386)`}><path d="M214 386 L242 386 L240 490 L216 490 Z" fill="#4A6B8C" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g>
        </g>
        <g id="arms" transform={`translate(0 ${bodyY})`}>
          <g id="arm-left" transform={`rotate(${armL} 156 272)`}><path d="M152 272 C132 302 126 344 128 384 L150 384 C150 350 156 316 166 286 Z" fill="#23252A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><circle cx="139" cy="396" r="12" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" /></g>
          <g id="arm-right" transform={`rotate(${armR} 244 272)`}><path d="M248 272 C268 302 274 344 272 384 L250 384 C250 350 244 316 234 286 Z" fill="#23252A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><circle cx="261" cy="396" r="12" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" /></g>
        </g>
        <g id="body" transform={`translate(0 ${bodyY})`}><rect x="186" y="236" width="28" height="34" rx="8" fill="#DBAC84" stroke="#241A16" strokeWidth="4.5" /><path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#4A6B8C" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M162 264 L182 264 L200 284 L218 264 L238 264 L236 352 L164 352 Z" fill="#23252A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="head" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#ECC09A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <ellipse cx="171" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="173" cy="182" r={3 * eyeOpen} fill="#181210" />
          <ellipse cx="229" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="227" cy="182" r={3 * eyeOpen} fill="#181210" />
          <path d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g id="accessories" transform={`translate(0 ${bodyY + headY})`}><path d="M134 152 C136 112 264 112 266 152 Z" fill="#23252A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M134 150 Q200 140 266 150 Q200 158 134 150 Z" fill="#181A1E" stroke="#241A16" strokeWidth="3.5" /></g>
      </g>
    </svg>
  );
};

const DJRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const mouthD = pose.mouth === "open" ? "M186 221 Q200 232 214 221 Q200 228 186 221 Z" : pose.mouth === "smile" ? "M186 221 Q200 228 214 221" : "M186 221 Q200 224 214 221";
  const mouthFill = pose.mouth === "open" ? "#6B2D2D" : "none";
  const eyeRY = 9 * eyeOpen;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g id="character">
        <g id="hair-back" transform={`translate(0 ${bodyY + headY})`}><path d="M132 154 L120 134 L138 132 L134 108 L156 114 L160 94 L182 108 L200 88 L218 108 L240 94 L244 114 L266 108 L262 132 L280 134 L268 154 Z" fill="#1D1B20" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="legs">
          <g id="leg-left" transform={`rotate(${legL} 172 386)`}><path d="M158 386 L186 386 L184 490 L160 490 Z" fill="#2B2E35" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g>
          <g id="leg-right" transform={`rotate(${legR} 228 386)`}><path d="M214 386 L242 386 L240 490 L216 490 Z" fill="#2B2E35" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g>
        </g>
        <g id="arms" transform={`translate(0 ${bodyY})`}>
          <g id="arm-left" transform={`rotate(${armL} 156 272)`}><path d="M152 272 C130 302 122 342 132 378 L152 374 C146 344 152 314 166 286 Z" fill="#22252B" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><circle cx="144" cy="384" r="12" fill="#E8BD96" stroke="#241A16" strokeWidth="4.5" /></g>
          <g id="arm-right" transform={`rotate(${armR} 244 272)`}><path d="M248 272 C270 302 278 342 268 378 L248 374 C254 344 248 314 234 286 Z" fill="#22252B" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><circle cx="256" cy="384" r="12" fill="#E8BD96" stroke="#241A16" strokeWidth="4.5" /></g>
        </g>
        <g id="body" transform={`translate(0 ${bodyY})`}><rect x="186" y="236" width="28" height="34" rx="8" fill="#D5A67E" stroke="#241A16" strokeWidth="4.5" /><path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#2B2E35" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M160 264 L182 264 L200 282 L218 264 L240 264 L238 352 L162 352 Z" fill="#23262C" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="head" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#E8BD96" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <ellipse cx="171" cy="183" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="173" cy="183" r={3 * eyeOpen} fill="#181210" />
          <ellipse cx="229" cy="183" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="227" cy="183" r={3 * eyeOpen} fill="#181210" />
          <path d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g id="hair-front" transform={`translate(0 ${bodyY + headY})`}><path d="M136 154 L144 134 L156 144 L164 122 L178 138 L192 118 L204 138 L218 118 L230 138 L244 124 L250 142 L264 154 C244 142 222 140 200 144 C178 140 156 142 136 154 Z" fill="#1D1B20" stroke="#241A16" strokeWidth="4" strokeLinejoin="round" /></g>
      </g>
    </svg>
  );
};

const CharacterCard: React.FC<{ who: "guitarist" | "bassist" | "dj"; pos: [number, number, number]; scale?: number; frame: number; walk?: boolean; speaking?: boolean; mood?: "neutral" | "smile" }> = ({ who, pos, scale = 1, frame, walk = false, speaking = false, mood = "neutral" }) => {
  const step = frame * 0.16;
  const bob = walk ? Math.abs(Math.sin(step)) * -1.2 : Math.sin(frame * 0.035) * -0.8;
  const eyeOpen = frame % 110 > 104 && frame % 110 < 109 ? 0.08 : 1;
  const armL = walk ? Math.sin(step + Math.PI) * 5 : Math.sin(frame * 0.045) * 1.0;
  const armR = walk ? -Math.sin(step + Math.PI) * 5 : -Math.sin(frame * 0.045) * 1.0;
  const legL = walk ? Math.sin(step) * 5 : 0;
  const legR = walk ? -Math.sin(step) * 5 : 0;
  const mouth: Pose["mouth"] = speaking ? (frame % 18 < 9 ? "open" : "neutral") : mood;
  const pose: Pose = { bodyY: bob, headY: bob * 0.3, armL, armR, legL, legR, eyeOpen, mouth };
  const tex = useSvgTexture(
    who === "guitarist" ? <GuitaristRef pose={pose} /> : who === "bassist" ? <BassistRef pose={pose} /> : <DJRef pose={pose} />,
    [who, Math.round(frame / 3), walk, speaking, mood],
    512, 768
  );
  return <Card tex={tex} pos={pos} scale={scale} />;
};

const PropCard: React.FC<{ file: string; pos: [number, number, number]; scale?: number | [number, number, number]; rot?: [number, number, number] }> = ({ file, pos, scale = 1, rot = [0, 0, 0] }) => {
  const tex = useMemo(() => { const l = new THREE.TextureLoader(); return l.load(staticFile(file)); }, [file]);
  useEffect(() => { tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; }, [tex]);
  return <Card tex={tex} pos={pos} scale={scale} rot={rot} />;
};

const Room: React.FC<{ accent?: string; dark?: boolean }> = ({ accent = "#3b82f6", dark = false }) => (
  <group>
    <Box pos={[0, 2.3, -2.9]} args={[11, 5.6, 0.2]} color={dark ? "#141824" : "#1f2940"} />
    <Box pos={[-5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={dark ? "#121620" : "#1b2438"} />
    <Box pos={[5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={dark ? "#121620" : "#1b2438"} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#202636" roughness={1} /></mesh>
    <Box pos={[-3.2, 2.5, -2.79]} args={[1.3, 1.9, 0.05]} color={accent} />
    <Box pos={[3.2, 2.5, -2.79]} args={[1.3, 1.9, 0.05]} color="#334155" />
    <Box pos={[-4.5, 1.2, -2.4]} args={[0.7, 1.2, 0.6]} color="#111827" />
    <Box pos={[4.5, 1.2, -2.4]} args={[0.7, 1.2, 0.6]} color="#111827" />
  </group>
);

const World: React.FC<{ time: number; frame: number }> = ({ time, frame }) => {
  const { id, local, dur, speaker } = segInfo(time);
  const p = smooth(local / dur);
  const bg = ["hook", "dj", "messy", "gig"].includes(id) ? "#16162a" : "#18243a";
  const sp = (who: "guitarist" | "bassist" | "dj") => speaker === who;
  return (
    <group>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 10, 38]} />
      <ambientLight intensity={0.52} />
      <directionalLight position={[4, 7, 4]} intensity={1.15} color="#fff0d8" />
      <pointLight position={[-3, 4.2, 2]} intensity={0.8} color="#7dd3fc" distance={14} />

      {id === "hook" && (<group>
        <Room accent="#f59e0b" dark />
        <CharacterCard who="guitarist" pos={[-0.9 + p * 0.2, 2.02, 0.35]} scale={0.95} frame={frame} speaking={sp("guitarist")} />
        <CharacterCard who="bassist" pos={[0, 2.02, 0.25]} scale={0.95} frame={frame} speaking={sp("bassist")} />
        <CharacterCard who="dj" pos={[0.9, 2.02, 0.35]} scale={0.95} frame={frame} speaking={sp("dj")} />
        <PropCard file="reference/guitar-svg-reference.svg" pos={[-2.1, 1.5, -1.2]} scale={0.45} />
        <PropCard file="reference/drums-svg-reference.svg" pos={[2.2, 1.45, -1.3]} scale={0.45} />
        <pointLight position={[0, 3.2, 1.2]} intensity={1.6} color="#f59e0b" distance={10} />
      </group>)}

      {id === "cta" && (<group>
        <Room accent="#22c55e" />
        <CharacterCard who="dj" pos={[0, 2.04, 0.45]} scale={1.0} frame={frame} speaking={sp("dj")} mood="smile" />
        <PropCard file="reference/keyboard-svg-reference.svg" pos={[-1.8, 1.1, -0.8]} scale={0.55} />
        <Box pos={[2.0, 0.72, -0.6]} args={[1.8, 0.1, 0.9]} color="#3a2d24" />
      </group>)}

      {id === "past" && (<group>
        <Room accent="#60a5fa" />
        <Box pos={[0, 0.72, -0.5]} args={[3.4, 0.1, 1.1]} color="#4a3b32" />
        <CharacterCard who="bassist" pos={[-0.8, 2.02, 0.25]} scale={0.96} frame={frame} speaking={sp("bassist")} />
        <CharacterCard who="guitarist" pos={[0.8, 2.02, 0.35]} scale={0.96} frame={frame} speaking={sp("guitarist")} />
        <PropCard file="reference/guitar-svg-reference.svg" pos={[2.0, 1.4, -1.0]} scale={0.42} />
        <PropCard file="reference/bass-svg-reference.svg" pos={[-2.0, 1.4, -1.0]} scale={0.42} />
      </group>)}

      {id === "split" && (<group>
        <Room accent="#94a3b8" />
        <CharacterCard who="guitarist" pos={[-1.2 + p * 0.3, 2.02, 0.35]} scale={0.92} frame={frame} walk speaking={sp("guitarist")} />
        <CharacterCard who="bassist" pos={[1.2 - p * 0.3, 2.02, 0.35]} scale={0.92} frame={frame} walk speaking={sp("bassist")} />
        <Box pos={[0, 1.3, -2.0]} args={[2.4, 1.2, 0.05]} color="#334155" />
      </group>)}

      {id === "reunion" && (<group>
        <Room accent="#fbbf24" />
        <Box pos={[0, 0.9, -0.8]} args={[3.0, 0.8, 0.8]} color="#4b5563" />
        <CharacterCard who="bassist" pos={[-0.7, 2.02, 0.35]} scale={0.95} frame={frame} speaking={sp("bassist")} />
        <CharacterCard who="guitarist" pos={[0.7, 2.02, 0.25]} scale={0.95} frame={frame} speaking={sp("guitarist")} />
        <Box pos={[2.2, 0.45, -1.0]} args={[0.5, 0.9, 0.4]} color="#111827" />
      </group>)}

      {id === "jam" && (<group>
        <Room accent="#f97316" />
        <CharacterCard who="guitarist" pos={[0.7, 2.02, 0.35]} scale={0.96} frame={frame} speaking={sp("guitarist")} mood="smile" />
        <CharacterCard who="bassist" pos={[-0.7, 2.02, 0.25]} scale={0.96} frame={frame} speaking={sp("bassist")} />
        <PropCard file="reference/guitar-amp-svg-reference.svg" pos={[2.1, 1.2, -1.1]} scale={0.45} />
        <PropCard file="reference/drums-svg-reference.svg" pos={[-2.2, 1.35, -1.3]} scale={0.4} />
      </group>)}

      {id === "dj" && (<group>
        <Room accent="#a78bfa" dark />
        <CharacterCard who="dj" pos={[0.7, 2.02, 0.35]} scale={0.96} frame={frame} walk speaking={sp("dj")} mood="smile" />
        <CharacterCard who="guitarist" pos={[-0.9, 2.02, 0.25]} scale={0.92} frame={frame} speaking={sp("guitarist")} />
        <CharacterCard who="bassist" pos={[-0.2, 2.02, 0.45]} scale={0.92} frame={frame} speaking={sp("bassist")} />
        <PropCard file="reference/keyboard-svg-reference.svg" pos={[2.0, 1.1, -0.8]} scale={0.5} />
        <pointLight position={[2, 2.5, 0.5]} intensity={1.2} color="#a78bfa" distance={8} />
      </group>)}

      {id === "messy" && (<group>
        <Room accent="#ef4444" dark />
        <CharacterCard who="bassist" pos={[-0.9, 2.02, 0.35]} scale={0.94} frame={frame} speaking={sp("bassist")} />
        <CharacterCard who="guitarist" pos={[0, 2.02, 0.2]} scale={0.94} frame={frame} speaking={sp("guitarist")} />
        <CharacterCard who="dj" pos={[0.9, 2.02, 0.35]} scale={0.94} frame={frame} speaking={sp("dj")} />
        <PropCard file="reference/guitar-svg-reference.svg" pos={[-2.1, 1.4, -1.0]} scale={0.4} />
        <PropCard file="reference/keyboard-svg-reference.svg" pos={[2.1, 1.1, -0.9]} scale={0.45} />
        <pointLight position={[0, 3.0, 1.2]} intensity={1.3} color="#ef4444" distance={10} />
      </group>)}

      {id === "adjust" && (<group>
        <Room accent="#38bdf8" />
        <CharacterCard who="guitarist" pos={[0, 2.03, 0.45]} scale={0.98} frame={frame} speaking={sp("guitarist")} />
        <CharacterCard who="bassist" pos={[-0.95, 2.02, 0.25]} scale={0.94} frame={frame} speaking={sp("bassist")} mood="smile" />
        <CharacterCard who="dj" pos={[0.95, 2.02, 0.25]} scale={0.94} frame={frame} speaking={sp("dj")} mood="smile" />
        <Box pos={[0, 0.72, -0.6]} args={[3.6, 0.1, 1.1]} color="#3a2d24" />
      </group>)}

      {id === "click" && (<group>
        <Room accent="#22c55e" />
        <CharacterCard who="bassist" pos={[-0.9, 2.02, 0.25]} scale={0.95} frame={frame} speaking={sp("bassist")} mood="smile" />
        <CharacterCard who="guitarist" pos={[0, 2.02, 0.35]} scale={0.95} frame={frame} speaking={sp("guitarist")} mood="smile" />
        <CharacterCard who="dj" pos={[0.9, 2.02, 0.25]} scale={0.95} frame={frame} speaking={sp("dj")} mood="smile" />
        <PropCard file="reference/guitar-amp-svg-reference.svg" pos={[-2.2, 1.2, -1.1]} scale={0.4} />
        <PropCard file="reference/keyboard-svg-reference.svg" pos={[2.2, 1.1, -0.9]} scale={0.45} />
        <pointLight position={[0, 3.2, 1.2]} intensity={1.4} color="#22c55e" distance={10} />
      </group>)}

      {id === "gig" && (<group>
        <Room accent="#f59e0b" dark />
        <PropCard file="reference/stage-svg-reference.svg" pos={[0, 2.3, -1.8]} scale={[2.2, 1.8, 1]} />
        <CharacterCard who="bassist" pos={[-0.9, 2.02, 0.35]} scale={0.94} frame={frame} speaking={sp("bassist")} mood="smile" />
        <CharacterCard who="guitarist" pos={[0, 2.02, 0.45]} scale={0.94} frame={frame} speaking={sp("guitarist")} mood="smile" />
        <CharacterCard who="dj" pos={[0.9, 2.02, 0.35]} scale={0.94} frame={frame} speaking={sp("dj")} mood="smile" />
        <pointLight position={[-2.5, 4.2, 2]} intensity={1.8} color="#ff4d8d" distance={12} />
        <pointLight position={[2.5, 4.2, 2]} intensity={1.8} color="#60a5fa" distance={12} />
      </group>)}

      {id === "final" && (<group>
        <Room accent="#7CFF9B" dark />
        <PropCard file="reference/stage-svg-reference.svg" pos={[0, 2.3, -1.8]} scale={[2.2, 1.8, 1]} />
        <CharacterCard who="bassist" pos={[-0.9, 2.02, 0.35]} scale={0.96} frame={frame} speaking={sp("bassist")} mood="smile" />
        <CharacterCard who="guitarist" pos={[0, 2.04, 0.45]} scale={1.0} frame={frame} speaking={sp("guitarist")} mood="smile" />
        <CharacterCard who="dj" pos={[0.9, 2.02, 0.35]} scale={0.96} frame={frame} speaking={sp("dj")} mood="smile" />
        <pointLight position={[0, 3.3, 1.2]} intensity={1.5} color="#7CFF9B" distance={10} />
      </group>)}
    </group>
  );
};

const CameraRig: React.FC<{ time: number }> = ({ time }) => {
  const { camera } = useThree();
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const pos = new THREE.Vector3(0, 2.45, 7.2 - p * 0.2);
  const look = new THREE.Vector3(0, 1.95, 0.25);
  if (["hook", "messy", "click", "gig", "final"].includes(id)) { pos.set(0, 2.55, 7.8 - p * 0.25); look.set(0, 1.9, 0.2); }
  camera.position.copy(pos); camera.lookAt(look);
  (camera as THREE.PerspectiveCamera).fov = 38; camera.updateProjectionMatrix();
  return null;
};

const Overlay: React.FC<{ time: number }> = ({ time }) => {
  const items: { start: number; end: number; text: string; color?: string; size?: number }[] = [
    { start: 0.1, end: 5.8, text: "UMA BANDA NASCIDA\nPOR ACASO", color: "#f59e0b", size: 48 },
    { start: 6.9, end: 10.6, text: "CURTE • SEGUE • COMPARTILHA", color: "#7CFF9B", size: 40 },
    { start: 11.8, end: 17.0, text: "ELES JÁ TINHAM\nTOCADO JUNTOS", color: "#93c5fd", size: 42 },
    { start: 18.2, end: 24.0, text: "A ROTINA SEPAROU\nOS DOIS", color: "#cbd5e1", size: 42 },
    { start: 25.2, end: 30.4, text: "REENCONTRO NO\nESTÚDIO DE ENSAIO", color: "#fbbf24", size: 40 },
    { start: 31.6, end: 36.0, text: "“VAMOS TOCAR\nUM SOM?”", color: "#fdba74", size: 44 },
    { start: 37.2, end: 44.6, text: "O DJ OUVIU DA\nSALA AO LADO", color: "#c4b5fd", size: 42 },
    { start: 45.8, end: 52.8, text: "O PRIMEIRO ENSAIO\nFOI ESTRANHO", color: "#f87171", size: 42 },
    { start: 54.1, end: 62.0, text: "ELES AJUSTARAM\nJUNTOS", color: "#7dd3fc", size: 44 },
    { start: 63.2, end: 69.5, text: "O SOM COMEÇOU\nA ENCAIXAR", color: "#86efac", size: 44 },
    { start: 70.7, end: 76.3, text: "PRIMEIRO SHOW\nPEQUENO", color: "#fcd34d", size: 44 },
    { start: 77.5, end: 86.0, text: "NÃO ERA PERFEITA.\nMAS ERA REAL.", color: "#7CFF9B", size: 46 },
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
  const golden = ["hook", "gig", "final", "click"].includes(id);
  fx.grade.set(golden ? GRADES.golden : GRADES.day); fx.grade.amount = golden ? GRADE_STRENGTH.golden : GRADE_STRENGTH.day;
  return <EffectComposer multisampling={4}><primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} /><primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} /></EffectComposer>;
};

const SceneRoot: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  const { scene } = useThree(); noInkFallback(scene);
  return <><World time={time} frame={frame} /><CameraRig time={time} /><PostFX time={time} /></>;
};

export const BandRehearsalReunionV2Short: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#18243a" }}>
      <ThreeCanvas width={1080} height={1920} frameloop="demand" dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 38, position: [0, 2.45, 7.1] }}>
        <SceneRoot />
      </ThreeCanvas>
      <Overlay time={time} />
      <Audio src={staticFile("band-rehearsal-reunion-v2/voice.wav")} />
    </AbsoluteFill>
  );
};

export default BandRehearsalReunionV2Short;
