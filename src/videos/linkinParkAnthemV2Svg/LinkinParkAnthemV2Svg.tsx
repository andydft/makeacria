import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback, NOINK } from "../jimi3d/ink";
import { LensBlur } from "../jimi3d/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH } from "../jimi3d/grade";
import { useSvgTexture } from "../../characters/base/useSvgTexture";
import { MaleBaseCharacter } from "../../characters/base/MaleBaseCharacter";
import { MIKE_ORIGINAL_V1 } from "../../characters/presets/mikeOriginalV1";
import { CHESTER_ORIGINAL_V1 } from "../../characters/presets/chesterOriginalV1";

export const LPAV2_FPS = 30;
export const LPAV2_DUR = 52;
export const LPAV2_FRAMES = Math.ceil(LPAV2_DUR * LPAV2_FPS);

type SegId = "hook" | "create" | "heavy" | "reject" | "believe" | "admit" | "anthem" | "reflect" | "cta1" | "cta2";
type Speaker = "narrator" | "mike" | "chester" | "exec";

const SEGS: { id: SegId; a: number; b: number; speaker: Speaker }[] = [
  { id: "hook", a: 0.1, b: 4.633, speaker: "narrator" },
  { id: "create", a: 4.912, b: 11.148, speaker: "mike" },
  { id: "heavy", a: 11.428, b: 17.4, speaker: "chester" },
  { id: "reject", a: 17.68, b: 21.276, speaker: "chester" },
  { id: "believe", a: 21.556, b: 27.384, speaker: "mike" },
  { id: "admit", a: 27.664, b: 31.716, speaker: "chester" },
  { id: "anthem", a: 31.996, b: 36.12, speaker: "mike" },
  { id: "reflect", a: 36.4, b: 41.172, speaker: "chester" },
  { id: "cta1", a: 41.452, b: 46.8, speaker: "mike" },
  { id: "cta2", a: 47.08, b: 51.5, speaker: "chester" },
];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
const segInfo = (time: number) => {
  for (const s of SEGS) if (time >= s.a && time < s.b) return { ...s, local: time - s.a, dur: Math.max(0.001, s.b - s.a) };
  const last = SEGS[SEGS.length - 1];
  return { ...last, local: Math.max(0, Math.min(last.b - last.a, time - last.a)), dur: Math.max(0.001, last.b - last.a) };
};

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

type SimplePose = { bodyY?: number; headY?: number; armL?: number; armR?: number; eyeOpen?: number; mouth?: "neutral" | "smile" | "open" };

const makePose = (p: SimplePose) => ({
  bodyY: p.bodyY ?? 0,
  headY: p.headY ?? 0,
  headRotate: 0,
  armLeftRotate: p.armL ?? 0,
  armRightRotate: p.armR ?? 0,
  legLeftRotate: 0,
  legRightRotate: 0,
  eyeOpen: p.eyeOpen ?? 1,
  mouthShape: p.mouth === "open" ? "open" as const : p.mouth === "smile" ? "smile" as const : "neutral" as const,
});

const CharacterCard: React.FC<{ who: Speaker; pos: [number, number, number]; scale?: number; frame: number; speaking?: boolean; mood?: "neutral" | "smile" }> = ({ who, pos, scale = 1, frame, speaking = false, mood = "neutral" }) => {
  const bob = Math.sin(frame * 0.035) * -0.8;
  const eyeOpen = frame % 110 > 104 && frame % 110 < 109 ? 0.08 : 1;
  const armL = Math.sin(frame * 0.045) * 1.0;
  const armR = -Math.sin(frame * 0.045) * 1.0;
  const mouth: SimplePose["mouth"] = speaking ? (frame % 18 < 9 ? "open" : "neutral") : mood;
  const pose = makePose({ bodyY: bob, headY: bob * 0.3, armL, armR, eyeOpen, mouth });

  const element =
    who === "mike" ? (
      <MaleBaseCharacter width={512} height={768} {...MIKE_ORIGINAL_V1} pose={pose} />
    ) : who === "chester" ? (
      <MaleBaseCharacter width={512} height={768} {...CHESTER_ORIGINAL_V1} pose={pose} />
    ) : (
      <MaleBaseCharacter
        width={512}
        height={768}
        hairVariant="short"
        headAccessory="none"
        goatee={false}
        tattoos={false}
        colors={{ skin: "#E7C3A0", hair: "#3A2E28", hairDark: "#241A16", shirt: "#2A3342", shorts: "#4A5568", shoe: "#1B1B1F" }}
        pose={pose}
      />
    );

  const tex = useSvgTexture(element, [who, Math.round(frame / 3), speaking, mood], 512, 768);
  return <Card tex={tex} pos={pos} scale={scale} />;
};

const Crowd: React.FC<{ count?: number; y?: number; z?: number; spread?: number; hype?: number }> = ({ count = 40, y = 0.2, z = -5.5, spread = 10, hype = 0.5 }) => {
  const frame = useCurrentFrame();
  const items = useMemo(() => Array.from({ length: count }, (_, i) => ({ x: (i / count - 0.5) * spread + (Math.random() - 0.5) * 0.4, h: 0.35 + Math.random() * 0.2, ph: Math.random() * Math.PI * 2 })), [count, spread]);
  return <group position={[0, y, z]}>{items.map((it, i) => { const b = Math.abs(Math.sin(frame * 0.08 * (0.5 + hype) + it.ph)) * 0.08 * hype; return <mesh key={i} position={[it.x, b, 0]} layers={NOINK}><planeGeometry args={[0.22, it.h]} /><meshBasicMaterial color="#1a1622" transparent opacity={0.85} /></mesh>; })}</group>;
};

const Stage: React.FC<{ golden?: boolean }> = ({ golden = false }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><planeGeometry args={[30, 30]} /><meshLambertMaterial color={golden ? "#2a1d10" : "#15121c"} /></mesh>
    <Box pos={[0, 0.28, -1.2]} args={[8, 0.56, 2.8]} color={golden ? "#3a2816" : "#1d1825"} />
    <Box pos={[0, 3.2, -8]} args={[20, 7, 0.4]} color={golden ? "#352414" : "#171323"} />
    <Cyl pos={[-2.5, 0.7, -0.4]} args={[0.25, 0.35, 0.5, 12]} color="#222" />
    <Cyl pos={[2.5, 0.7, -0.4]} args={[0.25, 0.35, 0.5, 12]} color="#222" />
    <mesh position={[-1.8, 1.6, -0.9]}><cylinderGeometry args={[0.03, 0.03, 2.2, 8]} /><meshLambertMaterial color="#888" /></mesh>
    <mesh position={[-1.8, 2.7, -0.9]}><sphereGeometry args={[0.1, 10, 10]} /><meshLambertMaterial color="#ddd" /></mesh>
  </group>
);

const Meeting: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><planeGeometry args={[16, 16]} /><meshLambertMaterial color="#1b2230" /></mesh>
    <Box pos={[0, 2.4, -4]} args={[12, 5, 0.3]} color="#243044" />
    <Box pos={[0, 0.72, -1]} args={[3.6, 0.08, 1.4]} color="#7fc6e8" />
    <mesh position={[-1.5, 4.5, -1.2]}><boxGeometry args={[2, 0.08, 0.4]} /><meshBasicMaterial color="#bfe8ff" /></mesh>
    <mesh position={[1.5, 4.5, -1.2]}><boxGeometry args={[2, 0.08, 0.4]} /><meshBasicMaterial color="#bfe8ff" /></mesh>
    <pointLight position={[0, 3.8, -1]} intensity={1.4} color="#9fdcff" distance={10} />
  </group>
);

const Studio: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><planeGeometry args={[16, 16]} /><meshLambertMaterial color="#151318" /></mesh>
    <Box pos={[0, 2.4, -4]} args={[12, 5, 0.3]} color="#1d1a24" />
    <Box pos={[1.8, 0.75, -1.4]} args={[2.2, 0.12, 1]} color="#2a2733" />
    <Box pos={[1.8, 0.9, -1.4]} args={[1.6, 0.08, 0.45]} color="#111" />
    <mesh position={[-2.2, 3.0, -3.8]}><boxGeometry args={[1.4, 0.08, 0.08]} /><meshBasicMaterial color="#ff3b4a" /></mesh>
    <mesh position={[2.2, 3.2, -3.8]}><boxGeometry args={[1.4, 0.08, 0.08]} /><meshBasicMaterial color="#39ff88" /></mesh>
    <pointLight position={[-2, 2.6, -2.5]} intensity={1.1} color="#ff4a5a" distance={7} />
    <pointLight position={[2, 2.7, -2.5]} intensity={1.0} color="#3aff90" distance={7} />
  </group>
);

const overlayBase: React.CSSProperties = {
  position: "absolute", left: "7%", right: "13%", top: "10%", bottom: "22%", display: "flex", alignItems: "flex-start", justifyContent: "center", textAlign: "center",
  fontFamily: '"Montserrat","Bebas Neue","Arial Black",sans-serif', fontWeight: 900, lineHeight: 1.05, color: "#fff",
  textShadow: "0 4px 0 rgba(0,0,0,.6),0 10px 30px rgba(0,0,0,.6),3px 3px 0 #000,-3px -3px 0 #000,3px -3px 0 #000,-3px 3px 0 #000", letterSpacing: 1.5, pointerEvents: "none", whiteSpace: "pre-line",
};
const TextPop: React.FC<{ text: string; a: number; b: number; top?: string; fontSize?: number; color?: string }> = ({ text, a, b, top = "11%", fontSize = 60, color = "#fff" }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  if (t < a || t > b) return null;
  const enter = clamp01((t - a) / 0.18); const exit = clamp01((b - t) / 0.22);
  return <div style={{ ...overlayBase, top, fontSize, color, opacity: enter * exit, transform: `translateY(${(1 - enter) * 28}px) scale(${0.88 + 0.12 * enter})` }}>{text}</div>;
};

const World: React.FC<{ time: number }> = ({ time }) => {
  const frame = useCurrentFrame();
  const { id, speaker } = segInfo(time);
  const onStage = id === "anthem" || id === "reflect" || id === "cta1" || id === "cta2";
  const inMeeting = id === "reject";
  const inStudio = !onStage && !inMeeting;
  const golden = onStage;
  const sky = golden ? "#2a1a0e" : inMeeting ? "#0f1624" : "#120f18";
  const fog = golden ? "#4a3018" : inMeeting ? "#1a2740" : "#221828";

  const chSpeaking = speaker === "chester";
  const miSpeaking = speaker === "mike";
  const hype = id === "anthem" ? 1 : (id === "cta1" || id === "cta2") ? 0.5 : 0.3;

  const mikePos: [number, number, number] = inMeeting ? [0.15, 1.39, -1.0] : [0.35, 1.58, -1.05];
  const chesterPos: [number, number, number] = inMeeting ? [-0.75, 1.45, -0.8] : [-0.65, 1.65, -0.8];
  return (
    <group>
      {!inMeeting && <color attach="background" args={[sky]} />}
      {!inMeeting && <fog attach="fog" args={[fog, 7, 26]} />}
      <ambientLight intensity={golden ? 0.55 : 0.45} color={golden ? "#ffdcb0" : "#cfdcff"} />
      <directionalLight position={[4, 7, 4]} intensity={golden ? 1.6 : 1} color={golden ? "#ffe0a8" : "#c8d8ff"} />
      {inStudio && <Studio />}
      {onStage && <Stage golden={golden} />}
      {onStage && <Crowd count={70} y={0.15} z={-5.5} spread={12} hype={hype} />}
      {onStage && <Crowd count={60} y={0.8} z={-7} spread={14} hype={hype * 0.8} />}
      <CharacterCard who="mike" pos={mikePos} scale={inMeeting ? 0.84 : 0.96} frame={frame} speaking={miSpeaking} mood={onStage ? "smile" : "neutral"} />
      <CharacterCard who="chester" pos={chesterPos} scale={inMeeting ? 0.88 : 1} frame={frame} speaking={chSpeaking} mood={onStage ? "smile" : "neutral"} />
      {onStage && <pointLight position={[0, 4, 0]} intensity={2.2} color="#ffd080" distance={12} />}
    </group>
  );
};

const CameraAndPost: React.FC<{ time: number }> = ({ time }) => {
  const { camera, scene } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const { id, local, dur, speaker } = segInfo(time);
  const p = smooth(local / dur);
  const inMeeting = id === "reject";
  const pos = new THREE.Vector3(); const look = new THREE.Vector3();
  let focus = new THREE.Vector3(0, 1.45, -1.0);

  // Base framing - keep everyone in scene
  if (id === "hook") { pos.set(0, 1.55, 6.0); look.set(0, 1.35, -1.0); focus.set(0, 1.35, -1.0); }
  else if (id === "create") { pos.set(0, 1.55, 5.6); look.set(0.1, 1.4, -1.0); focus.set(0.2, 1.4, -1.0); }
  else if (id === "heavy") { pos.set(0, 1.55, 5.6); look.set(-0.1, 1.4, -0.9); focus.set(-0.2, 1.4, -0.9); }
  else if (id === "reject") { pos.set(0, 1.55, 6.0); look.set(0, 1.35, -1.0); focus.set(0, 1.35, -1.0); }
  else if (id === "believe") { pos.set(0, 1.55, 5.4); look.set(0.1, 1.4, -0.9); focus.set(0.1, 1.4, -0.9); }
  else if (id === "admit") { pos.set(0, 1.55, 5.2); look.set(-0.2, 1.4, -0.9); focus.set(-0.3, 1.4, -0.9); }
  else if (id === "anthem") { pos.set(0, 2.2 - p * 0.2, 8.0 - p * 1.0); look.set(0, 1.4, -1.5); focus.set(0, 1.4, -0.9); }
  else { pos.set(0, 1.75, 5.8 - p * 0.2); look.set(0, 1.4, -1.0); focus.set(0, 1.4, -1.0); }

  // Speaker zoom-ins (face/upper body) when speaking
  if (speaker === "chester") {
    const chester = inMeeting ? new THREE.Vector3(-0.75, 1.6, -0.8) : new THREE.Vector3(-0.65, 1.78, -0.8);
    pos.lerp(new THREE.Vector3(chester.x + 0.1, chester.y, chester.z + 3.2), 0.55);
    look.lerp(new THREE.Vector3(chester.x, chester.y, chester.z), 0.7);
    focus.copy(chester);
  } else if (speaker === "mike") {
    const mike = inMeeting ? new THREE.Vector3(0.15, 1.55, -1.0) : new THREE.Vector3(0.35, 1.72, -1.05);
    pos.lerp(new THREE.Vector3(mike.x - 0.05, mike.y, mike.z + 3.2), 0.55);
    look.lerp(new THREE.Vector3(mike.x, mike.y, mike.z), 0.7);
    focus.copy(mike);
  } else if (speaker === "exec" && inMeeting) {
    // Exec is SVG overlay; nudge camera right and slightly in for emphasis
    pos.lerp(new THREE.Vector3(0.35, 1.5, 5.2), 0.35);
    look.lerp(new THREE.Vector3(0.25, 1.35, -1.0), 0.35);
    focus.set(0.2, 1.35, -1.0);
  }

  cam.position.copy(pos); cam.lookAt(look); cam.fov = 42; cam.near = 0.1; cam.far = 120; cam.updateProjectionMatrix();

  const fx = useMemo(() => ({
    ink: new InkPass(scene, cam, { strength: 0.8, widthNear: 4.2, widthFar: 2.6 }),
    lens: new LensBlur({ maxCoC: 16, nearScale: 1.0 }),
    bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.45, luminanceThreshold: 0.92, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 5, radius: 0.6 }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
  }), [scene, cam]);
  const golden = id === "anthem" || id === "reflect" || id === "cta1" || id === "cta2";
  fx.lens.focus = Math.max(0.5, pos.distanceTo(focus));
  fx.lens.cInf = golden ? 2.2 : 2.3;
  fx.grade.set(golden ? GRADES.golden : GRADES.day);
  fx.grade.amount = golden ? GRADE_STRENGTH.golden : 0.85;
  (fx.bloom as BloomEffect).intensity = id === "anthem" ? 0.75 : golden ? 0.55 : 0.4;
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
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const time = frame / fps;
  const { scene } = useThree(); noInkFallback(scene);
  return (<><World time={time} /><CameraAndPost time={time} /></>);
};

export const LinkinParkAnthemV2Svg: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { id } = segInfo(t);
  const showExec = id === "reject";
  const inMeeting = showExec;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0912" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap');`}</style>
      <Img src={staticFile("linkin-park-anthem-v2-svg/gravadora-bg.svg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: inMeeting ? 1 : 0 }} />
      <ThreeCanvas width={1080} height={1920} camera={{ fov: 42, position: [0, 1.6, 4.4], near: 0.1, far: 140 }} gl={{ antialias: false, stencil: false, alpha: true, powerPreference: "high-performance", toneMappingExposure: 1.0 }} style={{ position: "absolute", inset: 0 }}>
        <SceneRoot />
      </ThreeCanvas>
      <Img src={staticFile("linkin-park-anthem-v2-svg/executivo.svg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", opacity: showExec ? 1 : 0 }} />
      <TextPop text={"CHESTER NÃO QUERIA\nESSA MÚSICA..."} a={0.2} b={2.8} top="12%" fontSize={58} />
      <TextPop text={"A MÚSICA QUE VIRARIA\nLENDA"} a={2.9} b={4.5} top="12%" fontSize={60} color="#ffd36b" />
      <TextPop text={"MIKE CRIOU\nIN THE END"} a={5.0} b={8.5} top="12%" fontSize={64} />
      <TextPop text={"PIANO + RAP\n+ REFRÃO"} a={8.6} b={11.0} top="13%" fontSize={58} color="#ffd36b" />
      <TextPop text={"CHESTER QUERIA\nMAIS PESADO"} a={11.5} b={14.5} top="13%" fontSize={60} color="#ff3b3b" />
      <TextPop text={"ELE NÃO QUERIA\nNO ÁLBUM"} a={17.8} b={21.2} top="12%" fontSize={64} color="#ff3b3b" />
      <TextPop text={"MIKE ACREDITOU\nNELA"} a={21.7} b={24.5} top="13%" fontSize={62} />
      <TextPop text={"CHESTER ADMITIU:\nESTAVA ERRADO"} a={27.8} b={31.6} top="12%" fontSize={58} />
      <TextPop text={"VIROU UM HINO\nDO LINKIN PARK"} a={32.1} b={36.0} top="12%" fontSize={62} color="#ffd36b" />
      <TextPop text={"COMPARTILHA ESSE\nVÍDEO"} a={41.6} b={46.7} top="12%" fontSize={60} color="#ff3b3b" />
      <TextPop text={"SEGUE A PÁGINA"} a={47.2} b={51.4} top="12%" fontSize={64} color="#ffd36b" />
      <Audio src={staticFile("linkin-park-anthem-v2-svg/voice.wav")} />
    </AbsoluteFill>
  );
};

export default LinkinParkAnthemV2Svg;
