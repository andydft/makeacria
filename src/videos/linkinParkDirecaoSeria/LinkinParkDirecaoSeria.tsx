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

export const LPDS_FPS = 30;
export const LPDS_DUR = 66;
export const LPDS_FRAMES = Math.ceil(LPDS_DUR * LPDS_FPS);

type Speaker = "mike" | "chester";
type Bg = "wide" | "mike" | "chester" | "mixer";
const SEGS: { a: number; b: number; speaker: Speaker; bg: Bg; warm?: boolean }[] = [
  { a: 0.0, b: 10.008, speaker: "mike", bg: "wide" },
  { a: 10.358, b: 21.734, speaker: "chester", bg: "chester" },
  { a: 22.084, b: 33.268, speaker: "mike", bg: "mike" },
  { a: 33.618, b: 45.69, speaker: "chester", bg: "chester" },
  { a: 46.04, b: 54.896, speaker: "mike", bg: "wide", warm: true },
  { a: 55.246, b: 65.998, speaker: "chester", bg: "mixer", warm: true },
];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const segInfo = (time: number) => {
  for (const s of SEGS) if (time >= s.a && time < s.b) return { ...s, local: time - s.a, dur: Math.max(0.001, s.b - s.a) };
  const last = SEGS[SEGS.length - 1];
  return { ...last, local: Math.max(0, Math.min(last.b - last.a, time - last.a)), dur: Math.max(0.001, last.b - last.a) };
};

const Card: React.FC<{ tex: THREE.Texture | null; pos: [number, number, number]; scale?: number; opacity?: number }> = ({ tex, pos, scale = 1, opacity = 1 }) => {
  if (!tex) return null;
  return <mesh position={pos} scale={scale as any} layers={NOINK}><planeGeometry args={[2.2, 3.3]} /><meshBasicMaterial map={tex} transparent alphaTest={0.05} opacity={opacity} side={THREE.DoubleSide} /></mesh>;
};
const makePose = (p: any) => ({ bodyY: p.bodyY ?? 0, headY: p.headY ?? 0, headRotate: 0, armLeftRotate: p.armL ?? 0, armRightRotate: p.armR ?? 0, legLeftRotate: 0, legRightRotate: 0, eyeOpen: p.eyeOpen ?? 1, mouthShape: p.mouth === "open" ? "open" : p.mouth === "smile" ? "smile" : "neutral" });
const CharacterCard: React.FC<{ who: Speaker; pos: [number, number, number]; scale?: number; frame: number; speaking?: boolean; mood?: "neutral" | "smile"; opacity?: number }> = ({ who, pos, scale = 1, frame, speaking = false, mood = "neutral", opacity = 1 }) => {
  const bob = Math.sin(frame * 0.035) * -0.8;
  const eyeOpen = frame % 110 > 104 && frame % 110 < 109 ? 0.08 : 1;
  const armL = Math.sin(frame * 0.045) * 1.0;
  const armR = -Math.sin(frame * 0.045) * 1.0;
  const mouth = speaking ? (frame % 18 < 9 ? "open" : "neutral") : mood;
  const pose = makePose({ bodyY: bob, headY: bob * 0.3, armL, armR, eyeOpen, mouth });
  const element = who === "mike"
    ? <MaleBaseCharacter width={512} height={768} {...MIKE_ORIGINAL_V1} pose={pose} />
    : <MaleBaseCharacter width={512} height={768} {...CHESTER_ORIGINAL_V1} pose={pose} />;
  const tex = useSvgTexture(element, [who, Math.round(frame / 3), speaking, mood], 512, 768);
  return <Card tex={tex} pos={pos} scale={scale} opacity={opacity} />;
};

const overlayBase: React.CSSProperties = {
  position: "absolute", left: "7%", right: "13%", top: "10%", bottom: "22%", display: "flex", alignItems: "flex-start", justifyContent: "center", textAlign: "center",
  fontFamily: '"Montserrat","Bebas Neue","Arial Black",sans-serif', fontWeight: 900, lineHeight: 1.05, color: "#fff",
  textShadow: "0 4px 0 rgba(0,0,0,.7),0 10px 30px rgba(0,0,0,.8),3px 3px 0 #000,-3px -3px 0 #000,3px -3px 0 #000,-3px 3px 0 #000", letterSpacing: 1.5, pointerEvents: "none", whiteSpace: "pre-line",
};
const TextPop: React.FC<{ text: string; a: number; b: number; top?: string; fontSize?: number; color?: string }> = ({ text, a, b, top = "11%", fontSize = 56, color = "#fff" }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  if (t < a || t > b) return null;
  const enter = clamp01((t - a) / 0.18); const exit = clamp01((b - t) / 0.22);
  return <div style={{ ...overlayBase, top, fontSize, color, opacity: enter * exit, transform: `translateY(${(1 - enter) * 28}px) scale(${0.88 + 0.12 * enter})` }}>{text}</div>;
};

const World: React.FC<{ time: number }> = ({ time }) => {
  const frame = useCurrentFrame();
  const { speaker, bg, warm } = segInfo(time);
  const mood = warm ? "smile" : "neutral";
  // Character placement tuned per background
  const wide = bg === "wide";
  const mixer = bg === "mixer";
  const showMike = wide || bg === "mike" || mixer;
  const showChester = wide || bg === "chester" || mixer;
  const mikePos: [number, number, number] = bg === "mike" ? [-0.15, 1.45, -0.9] : wide ? [0.55, 1.45, -1.0] : mixer ? [0.45, 1.35, -1.0] : [0.55, 1.45, -1.0];
  const chesterPos: [number, number, number] = bg === "chester" ? [0.15, 1.5, -0.9] : wide ? [-0.55, 1.5, -0.9] : mixer ? [-0.45, 1.4, -0.9] : [-0.55, 1.5, -0.9];
  const mikeScale = bg === "mike" ? 1.05 : wide ? 0.82 : 0.72;
  const chesterScale = bg === "chester" ? 1.05 : wide ? 0.86 : 0.75;
  const mikeOpacity = bg === "chester" ? 0 : 1;
  const chesterOpacity = bg === "mike" ? 0 : 1;

  return (
    <group>
      <ambientLight intensity={warm ? 0.7 : 0.55} color={warm ? "#ffdcb0" : "#dce6ff"} />
      <directionalLight position={[3, 6, 4]} intensity={warm ? 1.4 : 1.1} color={warm ? "#ffe0a8" : "#c8d8ff"} />
      <pointLight position={[0, 3, -2]} intensity={warm ? 1.2 : 0.8} color={warm ? "#ffcc88" : "#8899ff"} distance={10} />
      {showMike && <CharacterCard who="mike" pos={mikePos} scale={mikeScale} frame={frame} speaking={speaker === "mike"} mood={mood} opacity={mikeOpacity} />}
      {showChester && <CharacterCard who="chester" pos={chesterPos} scale={chesterScale} frame={frame} speaking={speaker === "chester"} mood={mood} opacity={chesterOpacity} />}
    </group>
  );
};

const CameraAndPost: React.FC<{ time: number }> = ({ time }) => {
  const { camera, scene } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const { speaker, bg, warm } = segInfo(time);
  const pos = new THREE.Vector3(0, 1.55, 5.4);
  const look = new THREE.Vector3(0, 1.45, -1.0);
  if (bg === "mike") { pos.set(-0.1, 1.55, 4.2); look.set(-0.15, 1.55, -0.9); }
  else if (bg === "chester") { pos.set(0.1, 1.58, 4.2); look.set(0.15, 1.6, -0.9); }
  else if (bg === "mixer") { pos.set(0, 1.6, 5.0); look.set(0, 1.45, -1.0); }
  else { pos.set(0, 1.55, 5.2); look.set(0, 1.45, -0.95); }
  // subtle speaker nudge
  if (speaker === "chester" && bg === "wide") { pos.x -= 0.15; look.x -= 0.2; }
  if (speaker === "mike" && bg === "wide") { pos.x += 0.15; look.x += 0.2; }
  cam.position.copy(pos); cam.lookAt(look); cam.fov = 42; cam.near = 0.1; cam.far = 120; cam.updateProjectionMatrix();
  const fx = useMemo(() => ({
    ink: new InkPass(scene, cam, { strength: 0.72, widthNear: 4.0, widthFar: 2.4 }),
    lens: new LensBlur({ maxCoC: 14, nearScale: 1.0 }),
    bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.4, luminanceThreshold: 0.92, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 5, radius: 0.6 }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, 0.8),
  }), [scene, cam]);
  fx.lens.focus = Math.max(0.5, pos.distanceTo(look)); fx.lens.cInf = 2.2;
  fx.grade.set(warm ? GRADES.golden : GRADES.day);
  fx.grade.amount = warm ? 0.9 : 0.75;
  fx.bloom.intensity = warm ? 0.6 : 0.4;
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

const bgFor = (bg: Bg) => {
  if (bg === "mike") return "linkin-park-direcao-seria/bg-mike.svg";
  if (bg === "chester") return "linkin-park-direcao-seria/bg-chester.svg";
  if (bg === "mixer") return "linkin-park-direcao-seria/bg-mixer.svg";
  return "linkin-park-direcao-seria/bg-wide.svg";
};

export const LinkinParkDirecaoSeria: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const { bg, warm } = segInfo(t);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0912" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap');`}</style>
      <Img src={staticFile(bgFor(bg))} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      {warm && <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(255,180,80,0.18) 0%, rgba(80,30,0,0.25) 100%)", mixBlendMode: "screen" }} />}
      <ThreeCanvas width={1080} height={1920} camera={{ fov: 42, position: [0, 1.6, 4.4], near: 0.1, far: 140 }} gl={{ antialias: false, stencil: false, alpha: true, powerPreference: "high-performance", toneMappingExposure: 1.0 }} style={{ position: "absolute", inset: 0 }}>
        <SceneRoot />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.0) 35%, rgba(0,0,0,0.0) 70%, rgba(0,0,0,0.25) 100%)" }} />
      <Img src={staticFile("linkin-park-direcao-seria/aoki.svg")} style={{ position: "absolute", right: 40, bottom: 260, width: 320, height: 480, objectFit: "contain", opacity: t >= 0.5 && t <= 5.5 ? 1 : 0, transform: `translateY(${t >= 0.5 && t <= 5.5 ? 0 : 30}px)`, transition: "opacity 0.2s" }} />
      <Img src={staticFile("linkin-park-direcao-seria/empresario.svg")} style={{ position: "absolute", right: 40, bottom: 260, width: 320, height: 480, objectFit: "contain", opacity: t >= 5.0 && t <= 10.2 ? 1 : 0, transform: `translateY(${t >= 5.0 && t <= 10.2 ? 0 : 30}px)` }} />
      <Img src={staticFile("linkin-park-direcao-seria/empresario.svg")} style={{ position: "absolute", left: 40, bottom: 260, width: 300, height: 450, objectFit: "contain", opacity: t >= 46.0 && t <= 50.5 ? 0.95 : 0 }} />
      <TextPop text={"DEPOIS DO AOKI...\nA PRESSÃO VEIO"} a={0.3} b={4.5} top="11%" fontSize={58} color="#ffd36b" />
      <TextPop text={"ESPERAVAM QUE O LP\nVIRASSE POP/EDM"} a={4.6} b={9.8} top="11%" fontSize={54} />
      <TextPop text={"MAS POR DENTRO...\nA BANDA TAVA DIVIDIDA"} a={10.5} b={15.5} top="11%" fontSize={54} color="#ffcc66" />
      <TextPop text={"CHESTER QUERIA PESO\nGUITARRA E BATERIA"} a={15.6} b={21.5} top="11%" fontSize={54} color="#ffcc66" />
      <TextPop text={"MIKE MOSTROU\nGUILTY ALL THE SAME"} a={22.3} b={27.5} top="11%" fontSize={56} />
      <TextPop text={"\"NÃO QUERO MAIS\nESSE CAMINHO\""} a={27.6} b={33.0} top="11%" fontSize={60} color="#ff6666" />
      <TextPop text={"CHESTER ARREPIOU\n\"É ISSO!\""} a={33.8} b={38.5} top="11%" fontSize={62} color="#ffcc66" />
      <TextPop text={"UM DISCO PESADO\nHONESTO, SEM DESCULPA"} a={38.6} b={45.5} top="11%" fontSize={54} color="#ffcc66" />
      <TextPop text={"NÃO ERA A ESCOLHA\nMAIS SEGURA"} a={46.2} b={50.5} top="11%" fontSize={58} />
      <TextPop text={"MAS ERA A MAIS\nVERDADEIRA"} a={50.6} b={54.7} top="11%" fontSize={62} color="#ffd36b" />
      <TextPop text={"NÃO ERA SÓ SOBRE SOM\nERA SOBRE IDENTIDADE"} a={55.4} b={61.0} top="11%" fontSize={52} color="#ffd36b" />
      <TextPop text={"CORAGEM DE SER\nLINKIN PARK"} a={61.1} b={65.8} top="11%" fontSize={64} color="#ffd36b" />
      <Audio src={staticFile("linkin-park-direcao-seria/voice.mp3")} />
    </AbsoluteFill>
  );
};
export default LinkinParkDirecaoSeria;
