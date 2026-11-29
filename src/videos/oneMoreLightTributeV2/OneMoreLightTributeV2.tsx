import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree, useFrame } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback, NOINK } from "../jimi3d/ink";
import { LensBlur } from "../jimi3d/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH } from "../jimi3d/grade";
import { useSvgTexture } from "../../characters/base/useSvgTexture";

export const OML2_FPS = 30;
export const OML2_DUR = 75.0;
export const OML2_FRAMES = Math.ceil(OML2_DUR * OML2_FPS);

type SegId = "hook" | "cta" | "release" | "meaning" | "cornell" | "after" | "fans" | "message" | "question";
const SEGS: { id: SegId; a: number; b: number }[] = [
  { id: "hook", a: 0.1, b: 4.85 },
  { id: "cta", a: 4.85, b: 9.938 },
  { id: "release", a: 9.938, b: 19.363 },
  { id: "meaning", a: 19.363, b: 26.525 },
  { id: "cornell", a: 26.525, b: 36.05 },
  { id: "after", a: 36.05, b: 44.3 },
  { id: "fans", a: 44.3, b: 53.275 },
  { id: "message", a: 53.275, b: 61.75 },
  { id: "question", a: 61.75, b: 75.0 },
];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
const segInfo = (time: number) => {
  for (const s of SEGS) if (time >= s.a && time < s.b) return { ...s, local: time - s.a, dur: Math.max(0.001, s.b - s.a) };
  const last = SEGS[SEGS.length - 1];
  return { ...last, local: Math.max(0, Math.min(last.b - last.a, time - last.a)), dur: Math.max(0.001, last.b - last.a) };
};
const makeBloom = () => new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.7, luminanceThreshold: 0.7, luminanceSmoothing: 0.3, mipmapBlur: true, levels: 6, radius: 0.7 });

const Box: React.FC<{ pos: [number, number, number]; args: [number, number, number]; color: string; rot?: [number, number, number]; emissive?: string; emissiveIntensity?: number }> = ({ pos, args, color, rot = [0, 0, 0], emissive, emissiveIntensity = 0 }) => (
  <mesh position={pos} rotation={rot} castShadow receiveShadow><boxGeometry args={args} /><meshStandardMaterial color={color} roughness={0.9} metalness={0.05} emissive={emissive ?? "#000"} emissiveIntensity={emissiveIntensity} /></mesh>
);
const Card: React.FC<{ tex: THREE.Texture | null; pos: [number, number, number]; scale?: number | [number, number, number]; rot?: [number, number, number]; opacity?: number }> = ({ tex, pos, scale = 1, rot = [0, 0, 0], opacity = 1 }) => {
  if (!tex) return null;
  return <mesh position={pos} rotation={rot} scale={scale as any} layers={NOINK}><planeGeometry args={[2.2, 3.3]} /><meshBasicMaterial map={tex} transparent alphaTest={0.05} side={THREE.DoubleSide} opacity={opacity} /></mesh>;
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
const MikeRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const bodyY = pose.bodyY ?? 0; const headY = pose.headY ?? 0; const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const legL = pose.legL ?? 0; const legR = pose.legR ?? 0;
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const eyeRY = 11 * eyeOpen;
  const mouthD = pose.mouth === "smile" ? "M185 221 Q200 228 215 221" : "M185 221 Q200 224 215 221";
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g>
        <g transform={`translate(0 ${bodyY + headY})`}><path d="M132 166 C128 148 134 134 146 128 L254 128 C266 134 272 148 268 166 Z" fill="#2B231E" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g><g transform={`rotate(${legL} 172 385)`}><rect x="160" y="385" width="24" height="105" rx="10" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" /><rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g><g transform={`rotate(${legR} 228 385)`}><rect x="216" y="385" width="24" height="105" rx="10" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" /><rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g></g>
        <g transform={`translate(0 ${bodyY})`}><g transform={`rotate(${armL} 156 272)`}><path d="M148 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M144 264 L168 272 L160 318 L130 308 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g><g transform={`rotate(${armR} 244 272)`}><path d="M252 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M256 264 L232 272 L240 318 L270 308 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g></g>
        <g transform={`translate(0 ${bodyY})`}><rect x="186" y="236" width="28" height="34" rx="8" fill="#D6A37A" stroke="#241A16" strokeWidth="4.5" /><path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#3F4248" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M152 264 L182 264 L176 354 L155 354 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M218 264 L248 264 L245 354 L224 354 Z" fill="#2D3036" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g transform={`translate(0 ${bodyY + headY})`}><path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#E8B890" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><ellipse cx="171" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="173" cy="182" r={3 * eyeOpen} fill="#181210" /><ellipse cx="229" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /><circle cx="227" cy="182" r={3 * eyeOpen} fill="#181210" /><path d={mouthD} fill="none" stroke="#241A16" strokeWidth="4" strokeLinecap="round" /></g>
        <g transform={`translate(0 ${bodyY + headY})`}><path d="M134 146 C134 102 266 102 266 146 L264 152 L136 152 Z" fill="#2B2D30" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M126 150 C156 142 244 142 274 150 L270 158 C242 151 158 151 130 158 Z" fill="#263B32" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
      </g>
    </svg>
  );
};

const Person: React.FC<{ who: "chester" | "mike"; pos: [number, number, number]; scale?: number; frame: number; mood?: "neutral" | "smile"; opacity?: number }> = ({ who, pos, scale = 1, frame, mood = "neutral", opacity = 1 }) => {
  const bob = Math.sin(frame * 0.03) * -0.6;
  const eyeOpen = frame % 120 > 114 && frame % 120 < 119 ? 0.08 : 1;
  const pose: Pose = { bodyY: bob, headY: bob * 0.3, armL: Math.sin(frame * 0.04) * 0.8, armR: -Math.sin(frame * 0.04) * 0.8, eyeOpen, mouth: mood };
  const tex = useSvgTexture(who === "chester" ? <ChesterRef pose={pose} /> : <MikeRef pose={pose} />, [who, Math.round(frame / 4), mood], 512, 768);
  return <Card tex={tex} pos={pos} scale={scale} opacity={opacity} />;
};

const PropCard: React.FC<{ file: string; pos: [number, number, number]; scale?: number | [number, number, number]; rot?: [number, number, number]; opacity?: number }> = ({ file, pos, scale = 1, rot = [0, 0, 0], opacity = 1 }) => {
  const tex = useMemo(() => { const l = new THREE.TextureLoader(); return l.load(staticFile(file)); }, [file]);
  useEffect(() => { tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; }, [tex]);
  return <Card tex={tex} pos={pos} scale={scale} rot={rot} opacity={opacity} />;
};

const FloatingLights: React.FC<{ count?: number; color?: string }> = ({ count = 40, color = "#ffd36a" }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: (Math.sin(i * 12.9898) * 43758.5453 % 1) * 10 - 5,
    y: (Math.sin(i * 78.233) * 43758.5453 % 1) * 6 + 0.5,
    z: (Math.sin(i * 39.425) * 43758.5453 % 1) * 4 - 2.5,
    s: 0.03 + (Math.sin(i * 11.3) * 0.5 + 0.5) * 0.05,
    sp: 0.2 + (Math.sin(i * 7.1) * 0.5 + 0.5) * 0.4,
    ph: i * 0.7,
  })), [count]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const m = new THREE.Matrix4();
    data.forEach((d, i) => {
      const y = d.y + Math.sin(t * d.sp + d.ph) * 0.25;
      const x = d.x + Math.sin(t * d.sp * 0.6 + d.ph) * 0.15;
      m.makeScale(d.s, d.s, d.s);
      m.setPosition(x, y, d.z);
      ref.current!.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshBasicMaterial color={color} transparent opacity={0.9} />
    </instancedMesh>
  );
};

const World: React.FC<{ time: number; frame: number }> = ({ time, frame }) => {
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const bg = "#0d1020";
  return (
    <group>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 8, 30]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[2, 6, 4]} intensity={0.4} color="#aab8ff" />
      <pointLight position={[0, 4.5, 1.5]} intensity={2.2} color="#ffd36a" distance={12} decay={2} />
      <pointLight position={[0, 1.5, 2.5]} intensity={0.6} color="#fff2cc" distance={8} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#141828" roughness={1} />
      </mesh>
      <Box pos={[0, 2.3, -3.2]} args={[12, 6, 0.2]} color="#0b0f1d" />
      <Box pos={[-5.5, 2.3, -0.2]} args={[0.2, 6, 6]} color="#0b0f1d" />
      <Box pos={[5.5, 2.3, -0.2]} args={[0.2, 6, 6]} color="#0b0f1d" />

      <FloatingLights count={45} color="#ffd36a" />
      <FloatingLights count={20} color="#ffffff" />

      <PropCard file="reference/stage-svg-reference.svg" pos={[0, 2.1, -1.9]} scale={[2.0, 1.6, 1]} opacity={0.85} />
      <PropCard file="reference/microphone-svg-reference.svg" pos={[0.8, 1.7, 0.8]} scale={0.35} />

      {(id === "hook" || id === "cta") && (
        <group>
          <Person who="chester" pos={[0, 2.02, 0.45]} scale={1.02} frame={frame} mood="neutral" />
          <pointLight position={[0, 4.2, 1.2]} intensity={2.8} color="#ffd36a" distance={10} />
        </group>
      )}

      {id === "release" && (
        <group>
          <Person who="chester" pos={[-0.7, 2.02, 0.35]} scale={0.96} frame={frame} mood="neutral" />
          <Person who="mike" pos={[0.7, 2.02, 0.25]} scale={0.96} frame={frame} mood="neutral" />
          <Box pos={[0, 2.7, -2.78]} args={[3.2, 0.8, 0.05]} color="#1a2035" emissive="#ffd36a" emissiveIntensity={0.15} />
        </group>
      )}

      {id === "meaning" && (
        <group>
          <Person who="chester" pos={[0, 2.03, 0.45]} scale={1.0} frame={frame} mood="neutral" />
          <pointLight position={[0, 4.0, 1.2]} intensity={2.5} color="#ffcc66" distance={10} />
        </group>
      )}

      {id === "cornell" && (
        <group>
          <Person who="chester" pos={[0, 2.02, 0.45]} scale={1.0} frame={frame} mood="neutral" />
          <Box pos={[-2.2, 1.4, -1.0]} args={[0.02, 2.2, 0.02]} color="#ffd36a" emissive="#ffd36a" emissiveIntensity={1.2} />
          <mesh position={[-2.2, 2.55, -1.0]}><sphereGeometry args={[0.12, 16, 16]} /><meshBasicMaterial color="#ffd36a" /></mesh>
          <pointLight position={[-2.2, 2.5, -0.8]} intensity={1.8} color="#ffd36a" distance={6} />
        </group>
      )}

      {id === "after" && (
        <group>
          <Person who="chester" pos={[0, 2.02, 0.45]} scale={1.0} frame={frame} mood="neutral" opacity={0.92} />
          <Person who="mike" pos={[-1.4, 2.0, 0.15]} scale={0.88} frame={frame} mood="neutral" opacity={0.85} />
          <pointLight position={[0, 4.0, 1.2]} intensity={2.0} color="#c7d2fe" distance={10} />
        </group>
      )}

      {id === "fans" && (
        <group>
          <Person who="mike" pos={[0, 2.02, 0.45]} scale={0.98} frame={frame} mood="smile" />
          {Array.from({ length: 9 }).map((_, i) => {
            const x = -2.4 + i * 0.6;
            const y = 0.8 + Math.sin(i * 1.7) * 0.15;
            return (
              <group key={i} position={[x, y, -0.5 + (i % 2) * 0.3]}>
                <mesh><sphereGeometry args={[0.055, 10, 10]} /><meshBasicMaterial color="#ffd36a" /></mesh>
                <pointLight position={[0, 0, 0]} intensity={0.25} color="#ffd36a" distance={1.8} />
              </group>
            );
          })}
        </group>
      )}

      {id === "message" && (
        <group>
          <Person who="chester" pos={[0, 2.03, 0.45]} scale={1.03} frame={frame} mood="smile" />
          <pointLight position={[0, 4.5, 1.2]} intensity={3.0} color="#ffd36a" distance={11} />
        </group>
      )}

      {id === "question" && (
        <group>
          {(() => {
            const fade = smooth((p - 0.15) / 0.3);
            const chesterOpacity = 1 - fade;
            const lightY = 2.2 + smooth((p - 0.2) / 0.8) * 4.2;
            const lightScale = 0.08 + smooth((p - 0.2) / 0.4) * 0.06;
            const lightOpacity = smooth((p - 0.15) / 0.2);
            return (
              <>
                {chesterOpacity > 0.01 && <Person who="chester" pos={[-0.6, 2.02, 0.35]} scale={0.96} frame={frame} mood="smile" opacity={chesterOpacity} />}
                <Person who="mike" pos={[0.6, 2.02, 0.25]} scale={0.96} frame={frame} mood="smile" />
                {lightOpacity > 0.01 && (
                  <group position={[-0.6, lightY, 0.45]}>
                    <mesh><sphereGeometry args={[lightScale, 16, 16]} /><meshBasicMaterial color="#ffd36a" transparent opacity={lightOpacity} /></mesh>
                    <pointLight position={[0, 0, 0]} intensity={2.5 * lightOpacity} color="#ffd36a" distance={6} />
                  </group>
                )}
                <pointLight position={[0, 4.2, 1.2]} intensity={2.6} color="#ffd36a" distance={11} />
              </>
            );
          })()}
        </group>
      )}
    </group>
  );
};

const CameraRig: React.FC<{ time: number }> = ({ time }) => {
  const { camera } = useThree();
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const pos = new THREE.Vector3(0, 2.45, 7.0 - p * 0.25);
  const look = new THREE.Vector3(0, 2.0, 0.3);
  if (id === "fans") { pos.set(0, 2.3, 7.6 - p * 0.2); look.set(0, 1.8, 0.1); }
  camera.position.copy(pos); camera.lookAt(look);
  (camera as THREE.PerspectiveCamera).fov = 38; camera.updateProjectionMatrix();
  return null;
};

const Overlay: React.FC<{ time: number }> = ({ time }) => {
  const items: { start: number; end: number; text: string; color?: string; size?: number }[] = [
    { start: 0.1, end: 4.6, text: "ALGUMAS MÚSICAS\nSÃO UM ABRAÇO", color: "#ffd36a", size: 48 },
    { start: 5.8, end: 9.7, text: "CURTE • SEGUE • COMPARTILHA", color: "#7CFF9B", size: 40 },
    { start: 10.9, end: 19.1, text: "ONE MORE LIGHT\nLINKIN PARK • 2017", color: "#c7d2fe", size: 44 },
    { start: 19.5, end: 26.3, text: "CADA VIDA IMPORTA", color: "#ffd36a", size: 50 },
    { start: 26.7, end: 35.8, text: "EM HOMENAGEM A\nCHRIS CORNELL", color: "#bfdbfe", size: 42 },
    { start: 36.2, end: 44.1, text: "A MÚSICA GANHOU\nOUTRO SIGNIFICADO", color: "#e9d5ff", size: 40 },
    { start: 44.4, end: 53.0, text: "FÃS DO MUNDO INTEIRO\nACENDERAM LUZES", color: "#ffd36a", size: 42 },
    { start: 53.4, end: 61.5, text: "QUANDO UMA LUZ SE APAGA\nALGUÉM SENTE FALTA", color: "#fde68a", size: 40 },
    { start: 61.9, end: 75.0, text: "QUAL MÚSICA DO LINKIN PARK\nTE AJUDOU EM UM MOMENTO DIFÍCIL?\nCOMENTA AQUI", color: "#7CFF9B", size: 38 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {items.map((it, i) => {
        const visible = time >= it.start && time <= it.end;
        const o = visible ? interpolate(time, [it.start, it.start + 0.25, it.end - 0.25, it.end], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
        if (o <= 0) return null;
        return <div key={i} style={{ position: "absolute", left: 70, right: 70, top: 115, textAlign: "center", opacity: o, transform: `translateY(${(1 - o) * 16}px)` }}><div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: it.size ?? 42, color: it.color, lineHeight: 1.15, textShadow: "0 6px 24px rgba(0,0,0,0.85)", whiteSpace: "pre-line" }}>{it.text}</div></div>;
      })}
    </AbsoluteFill>
  );
};

const PostFX: React.FC = () => {
  const { scene, camera } = useThree();
  const fx = useMemo(() => ({ ink: new InkPass(scene, camera as THREE.PerspectiveCamera, { strength: 0.65, widthNear: 3.8, widthFar: 2.2 }), lens: new LensBlur({ maxCoC: 16, nearScale: 1.0 }), bloom: makeBloom(), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.golden, GRADE_STRENGTH.golden) }), [scene, camera]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  fx.lens.focus = 5.0; fx.lens.cInf = 5.2;
  fx.grade.set(GRADES.golden); fx.grade.amount = 0.28;
  return <EffectComposer multisampling={4}><primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} /><primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} /></EffectComposer>;
};

const SceneRoot: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  const { scene } = useThree(); noInkFallback(scene);
  return <><World time={time} frame={frame} /><CameraRig time={time} /><PostFX /></>;
};

export const OneMoreLightTributeV2Short: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1020" }}>
      <ThreeCanvas width={1080} height={1920} frameloop="demand" dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 38, position: [0, 2.45, 7.0] }}>
        <SceneRoot />
      </ThreeCanvas>
      <Overlay time={time} />
      <Audio src={staticFile("one-more-light-tribute-v2/voice.wav")} />
    </AbsoluteFill>
  );
};

export default OneMoreLightTributeV2Short;
