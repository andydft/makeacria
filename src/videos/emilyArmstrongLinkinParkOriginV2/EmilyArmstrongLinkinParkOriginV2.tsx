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
import { MaleBaseCharacter, type MouthShape } from "../../characters/base/MaleBaseCharacter";
import { useSvgTexture } from "../../characters/base/useSvgTexture";

export const EML2_FPS = 30;
export const EML2_DUR = 87.533;
export const EML2_FRAMES = Math.ceil(EML2_DUR * EML2_FPS);

type SegId =
  | "hook"
  | "origin"
  | "y2019"
  | "notTest"
  | "explore"
  | "shift"
  | "voiceFit"
  | "turning"
  | "joeAsk"
  | "mikeSurprise"
  | "part"
  | "invite"
  | "newEra"
  | "notAudition"
  | "cta";

const SEGS: { id: SegId; a: number; b: number }[] = [
  { id: "hook", a: 0.093, b: 5.8 },
  { id: "origin", a: 5.8, b: 8.587 },
  { id: "y2019", a: 8.587, b: 17.033 },
  { id: "notTest", a: 17.033, b: 23.696 },
  { id: "explore", a: 23.696, b: 30.348 },
  { id: "shift", a: 30.348, b: 33.087 },
  { id: "voiceFit", a: 33.087, b: 41.261 },
  { id: "turning", a: 41.261, b: 44.891 },
  { id: "joeAsk", a: 44.891, b: 52.011 },
  { id: "mikeSurprise", a: 52.011, b: 58.696 },
  { id: "part", a: 58.696, b: 65.598 },
  { id: "invite", a: 65.598, b: 69.587 },
  { id: "newEra", a: 69.587, b: 75.826 },
  { id: "notAudition", a: 75.826, b: 81.859 },
  { id: "cta", a: 81.859, b: 87.533 },
];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
const segInfo = (time: number) => {
  for (const s of SEGS) if (time >= s.a && time < s.b) return { id: s.id, local: time - s.a, dur: Math.max(0.001, s.b - s.a) };
  const last = SEGS[SEGS.length - 1];
  return { id: last.id, local: Math.max(0, Math.min(last.b - last.a, time - last.a)), dur: Math.max(0.001, last.b - last.a) };
};
const makeBloom = () => new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.48, luminanceThreshold: 0.88, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 5, radius: 0.65 });

const Box: React.FC<{ pos: [number, number, number]; args: [number, number, number]; color: string; rot?: [number, number, number]; rough?: number; metal?: number }> = ({ pos, args, color, rot = [0, 0, 0], rough = 0.9, metal = 0 }) => (
  <mesh position={pos} rotation={rot} castShadow receiveShadow><boxGeometry args={args} /><meshStandardMaterial color={color} roughness={rough} metalness={metal} /></mesh>
);
const Cyl: React.FC<{ pos: [number, number, number]; args: [number, number, number, number?]; color: string; rot?: [number, number, number] }> = ({ pos, args, color, rot = [0, 0, 0] }) => (
  <mesh position={pos} rotation={rot} castShadow receiveShadow><cylinderGeometry args={args} /><meshStandardMaterial color={color} roughness={0.8} metalness={0.1} /></mesh>
);
const Card: React.FC<{ tex: THREE.Texture | null; pos: [number, number, number]; scale?: number | [number, number, number]; rot?: [number, number, number]; opacity?: number }> = ({ tex, pos, scale = 1, rot = [0, 0, 0], opacity = 1 }) => {
  if (!tex) return null;
  return <mesh position={pos} rotation={rot} scale={scale as any} layers={NOINK}><planeGeometry args={[2.2, 3.3]} /><meshBasicMaterial map={tex} transparent alphaTest={0.05} side={THREE.DoubleSide} opacity={opacity} /></mesh>;
};

type CharKind = "emily" | "mike" | "joe" | "dave";
const CharacterCard: React.FC<{
  kind: CharKind; pos: [number, number, number]; scale?: number; rot?: [number, number, number]; frame: number;
  mood?: "neutral" | "smile" | "focus" | "sing"; walk?: boolean; cap?: boolean;
}> = ({ kind, pos, scale = 1, rot = [0, 0, 0], frame, mood = "neutral", walk = false, cap = false }) => {
  const step = frame * 0.28;
  const legSwing = walk ? Math.sin(step) * 12 : 0;
  const armSwing = walk ? Math.sin(step + Math.PI) * 14 : Math.sin(frame * 0.045) * 1.2;
  const bob = walk ? Math.abs(Math.sin(step)) * -3 : Math.sin(frame * 0.035) * -0.8;
  const eyeOpen = frame % 110 > 104 && frame % 110 < 109 ? 0.08 : 1;
  // Rule: no constant mouth open/close; only when characters talk to each other. None here.
  const mouthShape: MouthShape = mood === "smile" ? "smile" : "neutral";

  const colors =
    kind === "emily"
      ? { skin: "#F2C9A7", hair: "#E7C66A", hairDark: "#C8A84A", hairHighlight: "#FFF59D", shirt: "#F4D21B", shorts: "#2B2D33", goatee: "#C8A84A" }
      : kind === "mike"
        ? { skin: "#EFC39B", hair: "#2B2118", hairDark: "#1A130E", shirt: "#3B4A66", shorts: "#2D3748", cap: "#C23B3B", capDetail: "#8F2323", hairHighlight: "#4A3A2E" }
        : kind === "joe"
          ? { skin: "#F0C8A0", hair: "#1F1A17", hairDark: "#14110F", shirt: "#2F2F35", shorts: "#25262B", hairHighlight: "#4B5563" }
          : { skin: "#EFC39B", hair: "#5A4636", hairDark: "#3E3025", shirt: "#4A5568", shorts: "#2F323A", hairHighlight: "#8B7355" };

  const hairVariant = kind === "emily" ? "feminine-long" : kind === "mike" ? "short" : "short";
  const tex = useSvgTexture(
    <MaleBaseCharacter
      width={512}
      height={768}
      hairVariant={hairVariant as any}
      headAccessory={cap ? "cap" : "none"}
      goatee={kind === "mike"}
      tattoos={false}
      colors={colors as any}
      pose={{ bodyY: bob, headY: bob * 0.35, armLeftRotate: armSwing, armRightRotate: -armSwing, legLeftRotate: legSwing, legRightRotate: -legSwing, eyeOpen, mouthShape }}
    />,
    [kind, Math.round(frame / 3), mood, walk, cap],
    512,
    768,
  );
  return <Card tex={tex} pos={pos} scale={scale} rot={rot} />;
};

const MicStand: React.FC<{ pos: [number, number, number] }> = ({ pos }) => (
  <group position={pos}>
    <Cyl pos={[0, 0.95, 0]} args={[0.03, 0.03, 1.9, 12]} color="#222" />
    <Cyl pos={[0, 0.02, 0]} args={[0.22, 0.25, 0.04, 16]} color="#1a1a1a" />
    <mesh position={[0, 1.95, 0.08]} rotation={[Math.PI / 2, 0, 0]} castShadow><sphereGeometry args={[0.09, 16, 16]} /><meshStandardMaterial color="#9aa0a6" roughness={0.35} metalness={0.7} /></mesh>
  </group>
);

const StudioDesk: React.FC<{ pos?: [number, number, number] }> = ({ pos = [0, 0, 0] }) => (
  <group position={pos}>
    <Box pos={[0, 0.72, -0.55]} args={[4.6, 0.1, 1.15]} color="#3a2d24" />
    <Cyl pos={[-2.0, 0.36, -0.55]} args={[0.05, 0.05, 0.72, 10]} color="#2a211b" />
    <Cyl pos={[2.0, 0.36, -0.55]} args={[0.05, 0.05, 0.72, 10]} color="#2a211b" />
    <Box pos={[-1.0, 1.02, -0.78]} args={[1.0, 0.58, 0.08]} color="#111827" />
    <Box pos={[0.25, 0.98, -0.75]} args={[0.95, 0.52, 0.07]} color="#18212f" />
    <Box pos={[1.35, 0.85, -0.45]} args={[0.55, 0.08, 0.35]} color="#111827" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} pos={[-1.55 + i * 0.22, 0.8, -0.35]} args={[0.16, 0.03, 0.08]} color={i % 2 ? "#374151" : "#1f2937"} />)}
    <Box pos={[-1.9, 0.95, -0.35]} args={[0.22, 0.32, 0.18]} color="#1f2937" />
    <Cyl pos={[1.9, 0.82, -0.2]} args={[0.06, 0.07, 0.18, 12]} color="#e5e7eb" />
  </group>
);

const Guitar: React.FC<{ pos: [number, number, number]; rot?: [number, number, number]; color?: string; scale?: number }> = ({ pos, rot = [0, 0.2, 0.15], color = "#b45309", scale = 1 }) => (
  <group position={pos} scale={scale} rotation={rot}>
    <Box pos={[0, 0.95, 0]} args={[0.08, 1.1, 0.05]} color="#3a2a1a" />
    <Box pos={[0, 1.55, 0]} args={[0.14, 0.22, 0.06]} color="#1a1a1a" />
    <mesh position={[0, 0.28, 0]} castShadow><sphereGeometry args={[0.26, 16, 16]} /><meshLambertMaterial color={color} /></mesh>
    <mesh position={[0, -0.02, 0]} castShadow><sphereGeometry args={[0.22, 16, 16]} /><meshLambertMaterial color={color} /></mesh>
  </group>
);

const StudioRoom: React.FC<{ mood?: "blue" | "purple" | "warm" | "stage" }> = ({ mood = "blue" }) => {
  const wall = mood === "purple" ? "#241a3a" : mood === "warm" ? "#2a2430" : mood === "stage" ? "#161827" : "#1e2840";
  const accentA = mood === "purple" ? "#6d28d9" : mood === "stage" ? "#ef4444" : "#2563eb";
  const accentB = mood === "purple" ? "#ec4899" : mood === "stage" ? "#3b82f6" : "#7c3aed";
  return (
    <group>
      <Box pos={[0, 2.3, -2.9]} args={[11, 5.6, 0.2]} color={wall} />
      <Box pos={[-5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={wall} />
      <Box pos={[5.3, 2.3, -0.2]} args={[0.2, 5.6, 5.8]} color={wall} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#202636" roughness={1} /></mesh>
      {/* acoustic panels / posters */}
      <Box pos={[-3.6, 2.4, -2.79]} args={[1.1, 1.6, 0.05]} color="#111827" />
      <Box pos={[-2.2, 2.4, -2.79]} args={[1.1, 1.6, 0.05]} color="#1f2937" />
      <Box pos={[2.2, 2.5, -2.79]} args={[1.3, 1.9, 0.05]} color={accentA} />
      <Box pos={[3.7, 2.5, -2.79]} args={[1.3, 1.9, 0.05]} color={accentB} />
      {/* speakers */}
      <Box pos={[-4.5, 1.2, -2.4]} args={[0.7, 1.2, 0.6]} color="#111827" />
      <Box pos={[4.5, 1.2, -2.4]} args={[0.7, 1.2, 0.6]} color="#111827" />
      <Cyl pos={[-4.5, 1.35, -2.08]} args={[0.18, 0.18, 0.05, 20]} color="#374151" rot={[Math.PI / 2, 0, 0]} />
      <Cyl pos={[4.5, 1.35, -2.08]} args={[0.18, 0.18, 0.05, 20]} color="#374151" rot={[Math.PI / 2, 0, 0]} />
      {/* amp/cables/props */}
      <Box pos={[-3.8, 0.35, -1.4]} args={[0.9, 0.7, 0.5]} color="#0f172a" />
      <Box pos={[3.8, 0.32, -1.4]} args={[0.8, 0.64, 0.45]} color="#111827" />
      <Box pos={[0, 0.03, -0.2]} args={[7.5, 0.06, 0.03]} color="#111827" />
      <Box pos={[1.8, 0.03, 0.3]} args={[3.2, 0.06, 0.03]} color="#111827" rot={[0, 0.4, 0]} />
    </group>
  );
};

const World: React.FC<{ time: number; frame: number }> = ({ time, frame }) => {
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const bg = id === "newEra" ? "#13162a" : id === "notAudition" || id === "cta" ? "#151b30" : "#18243a";

  return (
    <group>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 10, 38]} />
      <ambientLight intensity={0.52} />
      <directionalLight position={[4, 7, 4]} intensity={1.15} color="#fff0d8" />
      <pointLight position={[-3, 4.2, 2]} intensity={0.8} color="#7dd3fc" distance={14} />
      <pointLight position={[3, 4.0, 2]} intensity={0.7} color="#f4d21b" distance={14} />

      {(id === "hook" || id === "shift" || id === "invite" || id === "notAudition" || id === "cta") && (
        <group>
          <StudioRoom mood={id === "cta" || id === "newEra" ? "stage" : "blue"} />
          <CharacterCard kind="emily" pos={[0, 2.06, 0.45]} scale={1.02} frame={frame} mood={id === "cta" ? "smile" : "neutral"} />
          <MicStand pos={[0.75, 0.6, 0.95]} />
          <Guitar pos={[-2.2, 0.95, -1.0]} rot={[0, 0.3, 0.12]} color="#2563eb" />
          <Box pos={[2.4, 0.55, -1.1]} args={[0.7, 1.1, 0.5]} color="#0f172a" />
        </group>
      )}

      {id === "origin" && (
        <group>
          <StudioRoom mood="blue" />
          <StudioDesk />
          <CharacterCard kind="mike" pos={[-0.55, 2.03, 0.45]} scale={0.96} frame={frame} mood="neutral" cap />
          <CharacterCard kind="emily" pos={[0.65, 2.03, 0.25]} scale={0.96} frame={frame} mood="neutral" />
          <CharacterCard kind="joe" pos={[-1.65, 2.0, -0.35]} scale={0.9} frame={frame} mood="focus" />
          <Guitar pos={[2.2, 0.95, -0.9]} rot={[0, -0.2, 0.12]} color="#1d4ed8" />
        </group>
      )}

      {(id === "y2019" || id === "notTest") && (
        <group>
          <StudioRoom mood="purple" />
          <StudioDesk />
          <CharacterCard kind="mike" pos={[-0.75, 2.03, 0.45]} scale={0.96} frame={frame} mood="neutral" cap />
          <CharacterCard kind="emily" pos={[0.75, 2.03, 0.25]} scale={0.96} frame={frame} mood={id === "notTest" ? "smile" : "neutral"} />
          <MicStand pos={[1.45, 0.6, 0.85]} />
          <Box pos={[-2.2, 1.1, -1.2]} args={[0.6, 0.35, 0.4]} color="#111827" />
          <Box pos={[-2.2, 1.3, -1.2]} args={[0.45, 0.25, 0.03]} color="#60a5fa" />
        </group>
      )}

      {id === "explore" && (
        <group>
          <StudioRoom mood="blue" />
          <StudioDesk />
          <CharacterCard kind="mike" pos={[-1.25, 2.02, 0.25]} scale={0.92} frame={frame} mood="focus" cap />
          <CharacterCard kind="joe" pos={[-0.1, 2.0, -0.05]} scale={0.9} frame={frame} mood="neutral" />
          <CharacterCard kind="dave" pos={[1.0, 2.0, -0.25]} scale={0.9} frame={frame} mood="neutral" />
          <CharacterCard kind="emily" pos={[1.95, 1.98, -0.75]} scale={0.86} frame={frame} mood="neutral" />
          <Guitar pos={[-2.3, 0.95, -1.0]} rot={[0, 0.25, 0.12]} color="#b45309" />
        </group>
      )}

      {id === "voiceFit" && (
        <group>
          <StudioRoom mood="purple" />
          <StudioDesk />
          <CharacterCard kind="emily" pos={[0.35, 2.05, 0.45]} scale={1.0} frame={frame} mood="smile" />
          <CharacterCard kind="mike" pos={[-0.95, 2.02, 0.15]} scale={0.94} frame={frame} mood="focus" cap />
          <MicStand pos={[0.95, 0.6, 0.95]} />
          <pointLight position={[0.8, 3.0, 1.2]} intensity={1.4} color="#f4d21b" distance={9} />
        </group>
      )}

      {id === "turning" && (
        <group>
          <StudioRoom mood="blue" />
          <StudioDesk />
          <CharacterCard kind="mike" pos={[-0.85, 2.02, 0.35]} scale={0.94} frame={frame} mood="neutral" cap />
          <CharacterCard kind="joe" pos={[0.75, 2.02, 0.1]} scale={0.94} frame={frame} mood="focus" />
          <Box pos={[0.0, 0.82, -0.35]} args={[0.3, 0.02, 0.22]} color="#f8fafc" rot={[0, 0.15, 0]} />
        </group>
      )}

      {id === "joeAsk" && (
        <group>
          <StudioRoom mood="blue" />
          <StudioDesk />
          <CharacterCard kind="mike" pos={[-1.15, 2.02, 0.25]} scale={0.92} frame={frame} mood="neutral" cap />
          <CharacterCard kind="joe" pos={[-0.05, 2.02, 0.05]} scale={0.92} frame={frame} mood="focus" />
          <CharacterCard kind="dave" pos={[0.95, 2.0, -0.25]} scale={0.9} frame={frame} mood="neutral" />
          <CharacterCard kind="emily" pos={[1.85, 1.98, -0.75]} scale={0.84} frame={frame} mood="neutral" />
          <MicStand pos={[2.1, 0.6, -0.2]} />
        </group>
      )}

      {id === "mikeSurprise" && (
        <group>
          <StudioRoom mood="blue" />
          <StudioDesk />
          <CharacterCard kind="mike" pos={[-0.55, 2.04, 0.4]} scale={0.98} frame={frame} mood="focus" cap />
          <CharacterCard kind="joe" pos={[0.85, 2.02, 0.1]} scale={0.94} frame={frame} mood="smile" />
          <Box pos={[0.15, 1.35, -0.7]} args={[0.45, 0.28, 0.03]} color="#93c5fd" />
        </group>
      )}

      {id === "part" && (
        <group>
          <StudioRoom mood="purple" />
          <CharacterCard kind="emily" pos={[0.0, 2.06, 0.45]} scale={1.0} frame={frame} mood="smile" />
          <CharacterCard kind="mike" pos={[-1.1, 2.01, 0.0]} scale={0.92} frame={frame} mood="neutral" cap />
          <CharacterCard kind="joe" pos={[1.1, 2.0, -0.1]} scale={0.9} frame={frame} mood="neutral" />
          <MicStand pos={[0.65, 0.6, 0.95]} />
          <Guitar pos={[-2.2, 0.95, -1.0]} rot={[0, 0.25, 0.12]} color="#1d4ed8" />
        </group>
      )}

      {id === "newEra" && (
        <group>
          <StudioRoom mood="stage" />
          <CharacterCard kind="emily" pos={[0, 2.08, 0.45]} scale={1.04} frame={frame} mood="smile" />
          <CharacterCard kind="mike" pos={[-1.1, 2.02, 0.05]} scale={0.94} frame={frame} mood="smile" cap />
          <MicStand pos={[0.65, 0.6, 0.95]} />
          <MicStand pos={[-1.1, 0.6, 0.6]} />
          <pointLight position={[-2.5, 4.2, 2]} intensity={1.8} color="#4da6ff" distance={12} />
          <pointLight position={[2.5, 4.2, 2]} intensity={1.8} color="#ff4d8d" distance={12} />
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
  if (id === "hook") { pos.set(0, 2.45, 7.0 - p * 0.2); look.set(0, 2.0, 0.3); }
  if (id === "origin" || id === "y2019" || id === "notTest") { pos.set(0.15 - p * 0.2, 2.45, 7.1 - p * 0.2); look.set(0, 1.98, 0.2); }
  if (id === "explore" || id === "joeAsk") { pos.set(0, 2.5, 7.5 - p * 0.2); look.set(0.2, 1.95, 0.1); }
  if (id === "voiceFit" || id === "part" || id === "newEra") { pos.set(0, 2.45, 7.0 - p * 0.2); look.set(0, 2.02, 0.3); }
  if (id === "cta") { pos.set(0, 2.46, 7.0 - p * 0.15); look.set(0, 2.02, 0.3); }
  camera.position.copy(pos);
  camera.lookAt(look);
  (camera as THREE.PerspectiveCamera).fov = 38;
  camera.updateProjectionMatrix();
  return null;
};

const Overlay: React.FC<{ time: number }> = ({ time }) => {
  const items: { start: number; end: number; text: string; color?: string; size?: number }[] = [
    { start: 0.2, end: 4.6, text: "NÃO FOI UMA AUDIÇÃO", color: "#F4D21B", size: 52 },
    { start: 6.6, end: 8.4, text: "UMA IDEIA DE JOE HAHN", color: "#7fd4ff", size: 44 },
    { start: 9.5, end: 12.0, text: "2019", color: "#F4D21B", size: 64 },
    { start: 17.2, end: 21.0, text: "SESSÕES DE COMPOSIÇÃO", color: "#7fd4ff", size: 42 },
    { start: 23.9, end: 27.5, text: "A BANDA ESTAVA RECOMEÇANDO", color: "#ffffff", size: 40 },
    { start: 33.3, end: 38.0, text: "A VOZ COMEÇOU A ENCAIXAR", color: "#F4D21B", size: 42 },
    { start: 45.1, end: 49.5, text: "E SE ELA CANTASSE A MÚSICA INTEIRA?", color: "#ffd166", size: 38 },
    { start: 52.2, end: 56.0, text: "JOE TAMBÉM ACREDITOU", color: "#7fd4ff", size: 42 },
    { start: 58.9, end: 63.0, text: "A CONEXÃO VIROU MÚSICA", color: "#F4D21B", size: 42 },
    { start: 65.8, end: 69.0, text: "O CONVITE", color: "#F4D21B", size: 54 },
    { start: 69.8, end: 74.0, text: "UMA NOVA FASE", color: "#ffffff", size: 52 },
    { start: 82.0, end: 87.3, text: "EMILY COMBINA COM O\nNOVO LINKIN PARK?", color: "#F4D21B", size: 42 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {items.map((it, i) => {
        const visible = time >= it.start && time <= it.end;
        const o = visible ? interpolate(time, [it.start, it.start + 0.25, it.end - 0.25, it.end], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
        if (o <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 70, right: 70, top: 118, textAlign: "center", opacity: o, transform: `translateY(${(1 - o) * 16}px)` }}>
            <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: it.size ?? 42, color: it.color ?? "#fff", lineHeight: 1.15, textShadow: "0 6px 24px rgba(0,0,0,0.72)", whiteSpace: "pre-line" }}>{it.text}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const PostFX: React.FC<{ time: number }> = ({ time }) => {
  const { scene, camera } = useThree();
  const { id } = segInfo(time);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera, { strength: 0.72, widthNear: 4.0, widthFar: 2.5 }),
    lens: new LensBlur({ maxCoC: 14, nearScale: 1.0 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
  }), [scene, camera]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  fx.lens.focus = 5.0; fx.lens.cInf = 5.0;
  const golden = ["newEra", "cta"].includes(id);
  fx.grade.set(golden ? GRADES.golden : GRADES.day);
  fx.grade.amount = golden ? GRADE_STRENGTH.golden : GRADE_STRENGTH.day;
  return (
    <EffectComposer multisampling={4}>
      <primitive object={fx.ink} dispose={null} />
      <primitive object={fx.lens.pre} dispose={null} />
      <primitive object={fx.lens.main} dispose={null} />
      <primitive object={fx.bloom} dispose={null} />
      <primitive object={fx.tone} dispose={null} />
      <primitive object={fx.grade} dispose={null} />
    </EffectComposer>
  );
};

const SceneRoot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const { scene } = useThree();
  noInkFallback(scene);
  return <><World time={time} frame={frame} /><CameraRig time={time} /><PostFX time={time} /></>;
};

export const EmilyArmstrongLinkinParkOriginV2Short: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const { id } = segInfo(time);
  const bg = id === "newEra" ? "#13162a" : "#18243a";
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <ThreeCanvas width={1080} height={1920} frameloop="demand" dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 38, position: [0, 2.45, 7.2] }}>
        <SceneRoot />
      </ThreeCanvas>
      <Overlay time={time} />
      <Audio src={staticFile("emily-armstrong-linkin-park-origin/voice.wav")} />
    </AbsoluteFill>
  );
};

export default EmilyArmstrongLinkinParkOriginV2Short;
