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

export const MMR2_FPS = 30;
export const MMR2_DUR = 46.667;
export const MMR2_FRAMES = Math.ceil(MMR2_DUR * MMR2_FPS);

type SegId = "hook" | "cta" | "multi" | "sound" | "art" | "identity" | "both" | "final";
const SEGS: { id: SegId; a: number; b: number }[] = [
  { id: "hook", a: 0.096, b: 5.513 },
  { id: "cta", a: 5.513, b: 10.324 },
  { id: "multi", a: 10.324, b: 16.03 },
  { id: "sound", a: 16.03, b: 21.528 },
  { id: "art", a: 21.528, b: 25.556 },
  { id: "identity", a: 25.556, b: 31.678 },
  { id: "both", a: 31.678, b: 39.062 },
  { id: "final", a: 39.062, b: 46.667 },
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
const Card: React.FC<{ tex: THREE.Texture | null; pos: [number, number, number]; scale?: number | [number, number, number]; rot?: [number, number, number] }> = ({ tex, pos, scale = 1, rot = [0, 0, 0] }) => {
  if (!tex) return null;
  return <mesh position={pos} rotation={rot} scale={scale as any} layers={NOINK}><planeGeometry args={[2.2, 3.3]} /><meshBasicMaterial map={tex} transparent alphaTest={0.05} side={THREE.DoubleSide} /></mesh>;
};

type Pose = { bodyY?: number; headY?: number; armL?: number; armR?: number; legL?: number; legR?: number; eyeOpen?: number; mouth?: "neutral" | "smile" | "open" };
const MikeRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const mouthD = pose.mouth === "open" ? "M185 221 Q200 231 215 221 Q200 227 185 221 Z" : pose.mouth === "smile" ? "M185 221 Q200 228 215 221" : "M185 221 Q200 224 215 221";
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

const MikeCard: React.FC<{ pos: [number, number, number]; scale?: number; frame: number; walk?: boolean; mood?: "neutral" | "smile" }> = ({ pos, scale = 1, frame, walk = false, mood = "neutral" }) => {
  const step = frame * 0.16; const bob = walk ? Math.abs(Math.sin(step)) * -1.2 : Math.sin(frame * 0.035) * -0.8;
  const eyeOpen = frame % 115 > 109 && frame % 115 < 114 ? 0.08 : 1;
  const armL = walk ? Math.sin(step + Math.PI) * 5 : Math.sin(frame * 0.045) * 1.2;
  const armR = walk ? -Math.sin(step + Math.PI) * 5 : -Math.sin(frame * 0.045) * 1.2;
  const legL = walk ? Math.sin(step) * 5 : 0;
  const legR = walk ? -Math.sin(step) * 5 : 0;
  const tex = useSvgTexture(<MikeRef pose={{ bodyY: bob, headY: bob * 0.3, armL, armR, legL, legR, eyeOpen, mouth: mood }} />, ["mike-ref", Math.round(frame / 3), walk, mood], 512, 768);
  return <Card tex={tex} pos={pos} scale={scale} />;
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
const MicStand: React.FC<{ pos: [number, number, number] }> = ({ pos }) => (<group position={pos}><Cyl pos={[0, 0.95, 0]} args={[0.03, 0.03, 1.9, 12]} color="#222" /><Cyl pos={[0, 0.02, 0]} args={[0.22, 0.25, 0.04, 16]} color="#1a1a1a" /><mesh position={[0, 1.95, 0.08]} rotation={[Math.PI / 2, 0, 0]} castShadow><sphereGeometry args={[0.09, 16, 16]} /><meshStandardMaterial color="#9aa0a6" roughness={0.35} metalness={0.7} /></mesh></group>);
const Keyboard: React.FC<{ pos: [number, number, number] }> = ({ pos }) => (<group position={pos}><Box pos={[0, 0.36, 0]} args={[2.0, 0.08, 0.6]} color="#1a1a1f" /><Box pos={[0, 0.41, 0.02]} args={[1.85, 0.03, 0.45]} color="#f5f5f5" /></group>);
const Guitar: React.FC<{ pos: [number, number, number]; color?: string }> = ({ pos, color = "#1d4ed8" }) => (<group position={pos} rotation={[0, 0.2, 0.15]}><Box pos={[0, 0.95, 0]} args={[0.08, 1.1, 0.05]} color="#3a2a1a" /><mesh position={[0, 0.28, 0]} castShadow><sphereGeometry args={[0.26, 16, 16]} /><meshLambertMaterial color={color} /></mesh></group>);
const ArtDesk: React.FC<{ pos: [number, number, number] }> = ({ pos }) => (<group position={pos}><Box pos={[0, 0.72, -0.5]} args={[3.4, 0.1, 1.1]} color="#4a3b32" /><Box pos={[-0.8, 1.05, -0.75]} args={[0.9, 0.6, 0.04]} color="#f8fafc" /><Box pos={[0.3, 0.95, -0.72]} args={[0.7, 0.5, 0.04]} color="#e2e8f0" /><Box pos={[1.2, 0.82, -0.25]} args={[0.35, 0.18, 0.22]} color="#111827" /></group>);

const World: React.FC<{ time: number; frame: number }> = ({ time, frame }) => {
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const bg = id === "hook" || id === "sound" ? "#16162a" : "#18243a";
  return (
    <group>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 10, 38]} />
      <ambientLight intensity={0.52} />
      <directionalLight position={[4, 7, 4]} intensity={1.15} color="#fff0d8" />
      <pointLight position={[-3, 4.2, 2]} intensity={0.8} color="#7dd3fc" distance={14} />

      {id === "hook" && (<group><Room accent="#f59e0b" dark /><MikeCard pos={[-0.3 + p * 0.5, 2.04, 0.45]} scale={1.02} frame={frame} walk mood="smile" /><MicStand pos={[0.8, 0.6, 0.95]} /><Keyboard pos={[-1.6, 0.6, -0.4]} /><Guitar pos={[2.2, 0.95, -1.0]} /><pointLight position={[0, 3.2, 1.2]} intensity={1.6} color="#f59e0b" distance={10} /></group>)}
      {id === "cta" && (<group><Room accent="#22c55e" /><MikeCard pos={[0, 2.03, 0.45]} scale={1.0} frame={frame} mood="smile" /><MicStand pos={[0.7, 0.6, 0.95]} /><Box pos={[-2.2, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" /></group>)}
      {id === "multi" && (<group><Room accent="#3b82f6" /><MikeCard pos={[0, 2.03, 0.45]} scale={1.0} frame={frame} mood="neutral" /><Keyboard pos={[-1.5, 0.6, -0.2]} /><Guitar pos={[1.9, 0.95, -0.9]} color="#dc2626" /><MicStand pos={[0.7, 0.6, 0.95]} /><Box pos={[0, 0.72, -0.7]} args={[3.2, 0.1, 1.0]} color="#3a2d24" /></group>)}
      {id === "sound" && (<group><Room accent="#a78bfa" dark /><MikeCard pos={[-0.2 + p * 0.3, 2.03, 0.45]} scale={1.0} frame={frame} mood="smile" /><Box pos={[0, 0.72, -0.6]} args={[3.6, 0.1, 1.1]} color="#3a2d24" /><Box pos={[-0.9, 1.02, -0.78]} args={[1.0, 0.58, 0.08]} color="#111827" /><Box pos={[0.25, 0.98, -0.75]} args={[0.95, 0.52, 0.07]} color="#18212f" /><Keyboard pos={[1.3, 0.6, -0.3]} /><pointLight position={[0, 3.0, 1.2]} intensity={1.4} color="#a78bfa" distance={10} /></group>)}
      {id === "art" && (<group><Room accent="#f472b6" /><ArtDesk pos={[0, 0, -0.2]} /><MikeCard pos={[0.9, 2.02, 0.35]} scale={0.96} frame={frame} mood="neutral" /><Box pos={[-2.2, 1.2, -1.2]} args={[0.7, 0.9, 0.05]} color="#f8fafc" /></group>)}
      {id === "identity" && (<group><Room accent="#fbbf24" /><ArtDesk pos={[0, 0, -0.2]} /><MikeCard pos={[0.8, 2.02, 0.35]} scale={0.96} frame={frame} mood="smile" /><Box pos={[-2.4, 2.5, -2.79]} args={[1.0, 1.4, 0.05]} color="#111827" /><Box pos={[-1.2, 2.5, -2.79]} args={[1.0, 1.4, 0.05]} color="#e5e7eb" /><Box pos={[0.0, 2.5, -2.79]} args={[1.0, 1.4, 0.05]} color="#ef4444" /></group>)}
      {id === "both" && (<group><Room accent="#60a5fa" dark /><MikeCard pos={[0, 2.04, 0.45]} scale={1.02} frame={frame} mood="smile" /><Keyboard pos={[-1.7, 0.6, -0.3]} /><ArtDesk pos={[1.8, 0, -0.6]} /><MicStand pos={[0.7, 0.6, 0.95]} /><pointLight position={[0, 3.2, 1.2]} intensity={1.5} color="#60a5fa" distance={10} /></group>)}
      {id === "final" && (<group><Room accent="#7CFF9B" /><MikeCard pos={[0, 2.05, 0.45]} scale={1.03} frame={frame} mood="smile" /><MicStand pos={[0.7, 0.6, 0.95]} /><pointLight position={[0, 3.3, 1.2]} intensity={1.3} color="#7CFF9B" distance={10} /></group>)}
    </group>
  );
};

const CameraRig: React.FC<{ time: number }> = ({ time }) => {
  const { camera } = useThree();
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const pos = new THREE.Vector3(0, 2.45, 7.1 - p * 0.2);
  const look = new THREE.Vector3(0, 1.98, 0.25);
  if (id === "multi" || id === "both") { pos.set(0, 2.5, 7.4 - p * 0.2); look.set(0, 1.95, 0.2); }
  camera.position.copy(pos); camera.lookAt(look);
  (camera as THREE.PerspectiveCamera).fov = 38; camera.updateProjectionMatrix();
  return null;
};

const Overlay: React.FC<{ time: number }> = ({ time }) => {
  const items: { start: number; end: number; text: string; color?: string; size?: number }[] = [
    { start: 0.1, end: 5.2, text: "MIKE SHINODA NÃO ERA\nSÓ O RAPPER", color: "#f59e0b", size: 48 },
    { start: 6.4, end: 10.1, text: "CURTE • SEGUE • COMPARTILHA", color: "#7CFF9B", size: 40 },
    { start: 11.2, end: 15.8, text: "VOZ • GUITARRA • TECLADO\nCOMPÕE E PRODUZ", color: "#93c5fd", size: 40 },
    { start: 16.9, end: 21.3, text: "O SOM DO LINKIN PARK\nPASSOU POR ELE", color: "#c4b5fd", size: 42 },
    { start: 22.4, end: 25.4, text: "ELE TAMBÉM ESTUDOU\nARTE E DESIGN", color: "#f9a8d4", size: 42 },
    { start: 26.4, end: 31.4, text: "ILUSTRAÇÃO + IDENTIDADE VISUAL\nNOS PRIMEIROS ANOS", color: "#fbbf24", size: 38 },
    { start: 32.6, end: 38.8, text: "NÃO SÓ O SOM\nTAMBÉM A CARA DA BANDA", color: "#60a5fa", size: 44 },
    { start: 39.9, end: 46.5, text: "QUAL OUTRO LADO DO MIKE\nTE SURPREENDE?", color: "#7CFF9B", size: 42 },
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
  const golden = ["hook", "both", "final"].includes(id);
  fx.grade.set(golden ? GRADES.golden : GRADES.day); fx.grade.amount = golden ? GRADE_STRENGTH.golden : GRADE_STRENGTH.day;
  return <EffectComposer multisampling={4}><primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} /><primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} /></EffectComposer>;
};

const SceneRoot: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  const { scene } = useThree(); noInkFallback(scene);
  return <><World time={time} frame={frame} /><CameraRig time={time} /><PostFX time={time} /></>;
};

export const MikeMoreThanRapperV2Short: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#18243a" }}>
      <ThreeCanvas width={1080} height={1920} frameloop="demand" dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 38, position: [0, 2.45, 7.1] }}>
        <SceneRoot />
      </ThreeCanvas>
      <Overlay time={time} />
      <Audio src={staticFile("mike-more-than-rapper-v2/voice.wav")} />
    </AbsoluteFill>
  );
};

export default MikeMoreThanRapperV2Short;
