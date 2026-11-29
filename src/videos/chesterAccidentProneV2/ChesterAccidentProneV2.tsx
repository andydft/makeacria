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

export const CAP2_FPS = 30;
export const CAP2_DUR = 55.0;
export const CAP2_FRAMES = Math.ceil(CAP2_DUR * CAP2_FPS);

type SegId = "hook" | "cta" | "spider" | "back" | "basket" | "wrist" | "comeback" | "question";
const SEGS: { id: SegId; a: number; b: number }[] = [
  { id: "hook", a: 0.096, b: 4.541 },
  { id: "cta", a: 4.541, b: 9.352 },
  { id: "spider", a: 9.352, b: 16.759 },
  { id: "back", a: 16.759, b: 21.586 },
  { id: "basket", a: 21.586, b: 25.683 },
  { id: "wrist", a: 25.683, b: 30.556 },
  { id: "comeback", a: 30.556, b: 37.963 },
  { id: "question", a: 37.963, b: 55.0 },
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
const Card: React.FC<{ tex: THREE.Texture | null; pos: [number, number, number]; scale?: number | [number, number, number]; rot?: [number, number, number] }> = ({ tex, pos, scale = 1, rot = [0, 0, 0] }) => {
  if (!tex) return null;
  return <mesh position={pos} rotation={rot} scale={scale as any} layers={NOINK}><planeGeometry args={[2.2, 3.3]} /><meshBasicMaterial map={tex} transparent alphaTest={0.05} side={THREE.DoubleSide} /></mesh>;
};

type Pose = { bodyY?: number; headY?: number; armL?: number; armR?: number; legL?: number; legR?: number; eyeOpen?: number; mouth?: "neutral" | "smile" };
const ChesterRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const eyeRY = 11 * eyeOpen;
  const mouthD = pose.mouth === "smile" ? "M186 221 Q200 228 214 221" : "M186 221 Q200 224 214 221";
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g>
        <g transform={`translate(0 ${bodyY + headY})`}><path d="M138 160 C138 126 262 126 262 160 L258 166 L142 166 Z" fill="#D8C37A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g><g transform={`rotate(${legL} 172 386)`}><path d="M158 386 L186 386 L184 490 L160 490 Z" fill="#2B2E35" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g><g transform={`rotate(${legR} 228 386)`}><path d="M214 386 L242 386 L240 490 L216 490 Z" fill="#2B2E35" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g></g>
        <g transform={`translate(0 ${bodyY})`}><g transform={`rotate(${armL} 156 272)`}><path d="M150 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><circle cx="138" cy="395" r="13" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" /></g><g transform={`rotate(${armR} 244 272)`}><path d="M250 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><circle cx="262" cy="395" r="13" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" /></g></g>
        <g transform={`translate(0 ${bodyY})`}><rect x="186" y="236" width="28" height="34" rx="8" fill="#E2B48C" stroke="#241A16" strokeWidth="4.5" /><path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#3F4248" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M164 264 L236 264 L234 352 L166 352 Z" fill="#1F2937" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g transform={`translate(0 ${bodyY + headY})`}><path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#F2C8A2" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><ellipse cx="171" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="173" cy="182" r={3 * eyeOpen} fill="#181210" /><ellipse cx="229" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="227" cy="182" r={3 * eyeOpen} fill="#181210" /><path d={mouthD} fill="none" stroke="#241A16" strokeWidth="4" strokeLinecap="round" /></g>
      </g>
    </svg>
  );
};

const Chester: React.FC<{ pos: [number, number, number]; scale?: number; frame: number; mood?: "neutral" | "smile"; pose?: Pose }> = ({ pos, scale = 1, frame, mood = "neutral", pose = {} }) => {
  const bob = Math.sin(frame * 0.035) * -0.8;
  const eyeOpen = frame % 110 > 104 && frame % 110 < 109 ? 0.08 : 1;
  const p: Pose = { bodyY: bob, headY: bob * 0.3, armL: Math.sin(frame * 0.045) * 1.2, armR: -Math.sin(frame * 0.045) * 1.2, eyeOpen, mouth: mood, ...pose };
  const tex = useSvgTexture(<ChesterRef pose={p} />, ["chester-acc", Math.round(frame / 3), mood, JSON.stringify(pose)], 512, 768);
  return <Card tex={tex} pos={pos} scale={scale} />;
};

const PropCard: React.FC<{ file: string; pos: [number, number, number]; scale?: number | [number, number, number]; rot?: [number, number, number] }> = ({ file, pos, scale = 1, rot = [0, 0, 0] }) => {
  const tex = useMemo(() => { const l = new THREE.TextureLoader(); return l.load(staticFile(file)); }, [file]);
  useEffect(() => { tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; }, [tex]);
  return <Card tex={tex} pos={pos} scale={scale} rot={rot} />;
};

const Spider: React.FC<{ pos: [number, number, number]; scale?: number }> = ({ pos, scale = 1 }) => (
  <group position={pos} scale={scale}>
    <mesh castShadow><sphereGeometry args={[0.22, 16, 16]} /><meshStandardMaterial color="#1a1a1a" roughness={0.8} /></mesh>
    <mesh position={[0.22, 0.05, 0]} castShadow><sphereGeometry args={[0.14, 16, 16]} /><meshStandardMaterial color="#222" roughness={0.8} /></mesh>
    {[ -1, 1 ].flatMap((side) => [0,1,2,3].map((i) => {
      const z = -0.12 + i * 0.08;
      const rotZ = side * (0.5 + i * 0.12);
      return <mesh key={`${side}-${i}`} position={[side * 0.28, 0.02, z]} rotation={[0, 0, rotZ]}><cylinderGeometry args={[0.015, 0.01, 0.45, 6]} /><meshStandardMaterial color="#111" /></mesh>;
    }))}
  </group>
);

const Basketball: React.FC<{ pos: [number, number, number] }> = ({ pos }) => (
  <group position={pos}>
    <mesh castShadow><sphereGeometry args={[0.32, 24, 24]} /><meshStandardMaterial color="#d97706" roughness={0.7} /></mesh>
    <mesh rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.32, 0.012, 8, 32, Math.PI * 2]} /><meshBasicMaterial color="#2b1b0f" /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.32, 0.012, 8, 32, Math.PI * 2]} /><meshBasicMaterial color="#2b1b0f" /></mesh>
  </group>
);

const Suitcase: React.FC<{ pos: [number, number, number] }> = ({ pos }) => (
  <group position={pos}>
    <Box pos={[0, 0.28, 0]} args={[0.9, 0.55, 0.35]} color="#374151" />
    <Box pos={[0, 0.58, 0]} args={[0.25, 0.08, 0.06]} color="#111827" />
    <Box pos={[0, 0.28, 0.18]} args={[0.7, 0.03, 0.02]} color="#9ca3af" />
  </group>
);

const Room: React.FC<{ accent?: string; dark?: boolean }> = ({ accent = "#3b82f6", dark = false }) => (
  <group>
    <Box pos={[0, 2.3, -2.9]} args={[11, 5.6, 0.2]} color={dark ? "#141824" : "#1f2940"} />
    <Box pos={[-5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={dark ? "#121620" : "#1b2438"} />
    <Box pos={[5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={dark ? "#121620" : "#1b2438"} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#202636" roughness={1} /></mesh>
    <Box pos={[-3.2, 2.5, -2.79]} args={[1.3, 1.9, 0.05]} color={accent} />
    <Box pos={[3.2, 2.5, -2.79]} args={[1.3, 1.9, 0.05]} color="#334155" />
  </group>
);

const World: React.FC<{ time: number; frame: number }> = ({ time, frame }) => {
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const bg = ["hook", "spider", "wrist", "comeback"].includes(id) ? "#16162a" : "#18243a";
  return (
    <group>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 10, 38]} />
      <ambientLight intensity={0.52} />
      <directionalLight position={[4, 7, 4]} intensity={1.15} color="#fff0d8" />
      <pointLight position={[-3, 4.2, 2]} intensity={0.8} color="#7dd3fc" distance={14} />

      {id === "hook" && (<group>
        <Room accent="#f59e0b" dark />
        <Chester pos={[0, 2.04, 0.45]} scale={1.02} frame={frame} mood="smile" />
        <PropCard file="reference/stage-svg-reference.svg" pos={[0, 2.3, -1.8]} scale={[2.2, 1.8, 1]} />
        <PropCard file="reference/microphone-svg-reference.svg" pos={[0.7, 1.7, 0.9]} scale={0.4} />
        <pointLight position={[0, 3.2, 1.2]} intensity={1.6} color="#f59e0b" distance={10} />
      </group>)}

      {id === "cta" && (<group>
        <Room accent="#22c55e" />
        <Chester pos={[0, 2.03, 0.45]} scale={1.0} frame={frame} mood="smile" />
        <Box pos={[-2.1, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" />
        <Box pos={[2.1, 0.45, -1.0]} args={[0.9, 0.9, 0.5]} color="#111827" />
      </group>)}

      {id === "spider" && (<group>
        <Room accent="#ef4444" dark />
        <PropCard file="reference/stage-svg-reference.svg" pos={[0, 2.3, -1.8]} scale={[2.0, 1.6, 1]} />
        <Chester pos={[-0.5, 2.02, 0.45]} scale={0.98} frame={frame} pose={{ armL: -20, armR: 20 }} />
        <Spider pos={[0.9 + p * 0.2, 1.4, 0.6]} scale={1.2} />
        <Box pos={[2.2, 0.45, -1.0]} args={[0.9, 0.9, 0.5]} color="#111827" />
        <pointLight position={[1.2, 2.0, 1.0]} intensity={1.4} color="#ef4444" distance={6} />
      </group>)}

      {id === "back" && (<group>
        <Room accent="#60a5fa" />
        <Chester pos={[-0.2, 2.0, 0.45]} scale={0.98} frame={frame} pose={{ bodyY: 2, armL: 15, armR: -10 }} />
        <Suitcase pos={[0.9, 0.6, 0.7]} />
        <Box pos={[2.2, 0.45, -1.0]} args={[0.9, 0.9, 0.5]} color="#111827" />
        <Box pos={[-2.2, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" />
      </group>)}

      {id === "basket" && (<group>
        <Room accent="#f97316" />
        <Chester pos={[-0.6, 2.02, 0.45]} scale={0.98} frame={frame} pose={{ armR: -35, armL: 10 }} />
        <Basketball pos={[0.8, 1.8 - p * 0.3, 0.7]} />
        <Box pos={[2.5, 1.8, -2.2]} args={[0.1, 2.2, 0.1]} color="#9ca3af" />
        <Box pos={[2.2, 2.5, -2.0]} args={[0.8, 0.5, 0.05]} color="#e5e7eb" />
        <mesh position={[2.0, 2.3, -1.9]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.22, 0.03, 12, 24]} /><meshStandardMaterial color="#ef4444" /></mesh>
      </group>)}

      {id === "wrist" && (<group>
        <Room accent="#a78bfa" dark />
        <PropCard file="reference/stage-svg-reference.svg" pos={[0, 2.3, -1.8]} scale={[2.2, 1.8, 1]} />
        <Chester pos={[0, 2.02, 0.45]} scale={1.0} frame={frame} pose={{ armR: -25, armL: 15 }} />
        <PropCard file="reference/microphone-svg-reference.svg" pos={[0.8, 1.7, 0.9]} scale={0.4} />
        <pointLight position={[0, 3.2, 1.2]} intensity={1.5} color="#a78bfa" distance={10} />
      </group>)}

      {id === "comeback" && (<group>
        <Room accent="#7CFF9B" dark />
        <PropCard file="reference/stage-svg-reference.svg" pos={[0, 2.3, -1.8]} scale={[2.2, 1.8, 1]} />
        <Chester pos={[0, 2.04, 0.45]} scale={1.02} frame={frame} mood="smile" />
        <PropCard file="reference/microphone-svg-reference.svg" pos={[0.7, 1.7, 0.9]} scale={0.4} />
        <pointLight position={[-2.5, 4.2, 2]} intensity={1.8} color="#ff4d8d" distance={12} />
        <pointLight position={[2.5, 4.2, 2]} intensity={1.8} color="#60a5fa" distance={12} />
      </group>)}

      {id === "question" && (<group>
        <Room accent="#f59e0b" dark />
        <Chester pos={[0, 2.03, 0.45]} scale={1.0} frame={frame} mood="smile" />
        <PropCard file="reference/stage-svg-reference.svg" pos={[0, 2.3, -1.8]} scale={[2.2, 1.8, 1]} />
        <pointLight position={[0, 3.3, 1.2]} intensity={1.5} color="#f59e0b" distance={10} />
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
  if (id === "spider") { pos.set(-0.4, 2.35, 6.6 - p * 0.2); look.set(0.2, 1.8, 0.4); }
  if (id === "basket") { pos.set(-0.3, 2.4, 6.8 - p * 0.2); look.set(0.3, 2.0, 0.2); }
  camera.position.copy(pos); camera.lookAt(look);
  (camera as THREE.PerspectiveCamera).fov = 38; camera.updateProjectionMatrix();
  return null;
};

const Overlay: React.FC<{ time: number }> = ({ time }) => {
  const items: { start: number; end: number; text: string; color?: string; size?: number }[] = [
    { start: 0.1, end: 4.3, text: "CHESTER: UMA FERA\nNO PALCO", color: "#f59e0b", size: 48 },
    { start: 5.4, end: 9.1, text: "CURTE • SEGUE • COMPARTILHA", color: "#7CFF9B", size: 40 },
    { start: 10.3, end: 16.5, text: "2001 • OZZFEST\nPICADO POR UMA ARANHA", color: "#ef4444", size: 42 },
    { start: 16.9, end: 21.3, text: "MACHUCOU AS COSTAS\nCARREGANDO BAGAGEM", color: "#93c5fd", size: 40 },
    { start: 21.7, end: 25.5, text: "RASGOU LIGAMENTO\nJOGANDO BASQUETE", color: "#fb923c", size: 42 },
    { start: 25.8, end: 30.3, text: "2007 • PULSO QUEBRADO\nNO PALCO", color: "#c4b5fd", size: 40 },
    { start: 30.7, end: 37.7, text: "MESMO ASSIM,\nELE SEMPRE VOLTAVA", color: "#7CFF9B", size: 46 },
    { start: 38.1, end: 55.0, text: "QUAL DESSAS HISTÓRIAS\nVOCÊ JÁ CONHECIA?\nCOMENTA AQUI", color: "#f59e0b", size: 40 },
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
  const golden = ["hook", "comeback", "question"].includes(id);
  fx.grade.set(golden ? GRADES.golden : GRADES.day); fx.grade.amount = golden ? GRADE_STRENGTH.golden : GRADE_STRENGTH.day;
  return <EffectComposer multisampling={4}><primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} /><primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} /></EffectComposer>;
};

const SceneRoot: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  const { scene } = useThree(); noInkFallback(scene);
  return <><World time={time} frame={frame} /><CameraRig time={time} /><PostFX time={time} /></>;
};

export const ChesterAccidentProneV2Short: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#18243a" }}>
      <ThreeCanvas width={1080} height={1920} frameloop="demand" dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 38, position: [0, 2.45, 7.2] }}>
        <SceneRoot />
      </ThreeCanvas>
      <Overlay time={time} />
      <Audio src={staticFile("chester-accident-prone-v2/voice.wav")} />
    </AbsoluteFill>
  );
};

export default ChesterAccidentProneV2Short;
