import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback, NOINK } from "../jimi3d/ink";
import { LensBlur } from "../jimi3d/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH } from "../jimi3d/grade";
import { useSvgTexture } from "../../characters/base/useSvgTexture";

export const SUT_FPS = 30;
export const SUT_FRAMES = 150; // 5s

type Pose = { eyeOpen?: number; mouth?: "neutral" | "open" | "smile"; armL?: number; armR?: number; headY?: number; bodyY?: number };

const ChesterRef: React.FC<{ pose?: Pose }> = ({ pose = {} }) => {
  const eyeOpen = Math.max(0.08, Math.min(1, pose.eyeOpen ?? 1));
  const mouthD = pose.mouth === "open" ? "M184 221 Q200 235 216 221 Q200 230 184 221 Z" : "M184 221 Q200 225 216 221";
  const mouthFill = pose.mouth === "open" ? "#6B2D2D" : "none";
  const eyeRY = 11 * eyeOpen;
  const armL = pose.armL ?? 0; const armR = pose.armR ?? 0; const headY = pose.headY ?? 0; const bodyY = pose.bodyY ?? 0;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width={512} height={768}>
      <g id="character">
        <g id="hair-back" transform={`translate(0 ${bodyY + headY})`}><path d="M128 175 L108 135 L132 145 L125 98 L155 122 L170 72 L195 112 L212 68 L228 115 L255 82 L258 128 L288 108 L275 152 L295 150 L272 180 Z" fill="#C9A000" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="legs"><g id="leg-left"><rect x="160" y="385" width="24" height="105" rx="10" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" /><rect x="148" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g><g id="leg-right"><rect x="216" y="385" width="24" height="105" rx="10" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" /><rect x="212" y="510" width="40" height="10" rx="4" fill="#FFFFFF" stroke="#241A16" strokeWidth="4" /></g></g>
        <g id="arms" transform={`translate(0 ${bodyY})`}>
          <g transform={`rotate(${armL} 156 272)`}><path d="M148 272 C132 305 126 348 128 388 C128 398 148 398 150 386 C152 352 156 315 166 284 Z" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M144 264 L168 272 L162 304 L132 294 Z" fill="#232326" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
          <g transform={`rotate(${armR} 244 272)`}><path d="M252 272 C268 305 274 348 272 388 C272 398 252 398 250 386 C248 352 244 315 234 284 Z" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M256 264 L232 272 L238 304 L268 294 Z" fill="#232326" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        </g>
        <g id="body" transform={`translate(0 ${bodyY})`}><rect x="186" y="236" width="28" height="34" rx="8" fill="#E0AE84" stroke="#241A16" strokeWidth="4.5" /><path d="M156 346 L244 346 L248 408 L206 408 L200 384 L194 408 L152 408 Z" fill="#43464D" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /><path d="M152 264 L248 264 L245 354 L155 354 Z" fill="#232326" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
        <g id="head" transform={`translate(0 ${bodyY + headY})`}>
          <path d="M134 155 C134 112 266 112 266 155 L264 195 C264 230 232 248 200 248 C168 248 136 230 136 195 Z" fill="#F0C29A" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" />
          <ellipse id="eye-left-white" cx="171" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
          <ellipse id="eye-right-white" cx="229" cy="182" rx="14" ry={eyeRY} fill="#FFFFFF" stroke="#241A16" strokeWidth="4" />
          <circle cx="173" cy="182" r={3 * eyeOpen} fill="#181210" /><circle cx="227" cy="182" r={3 * eyeOpen} fill="#181210" />
          <path d="M153 166 Q171 159 187 167" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M247 166 Q229 159 213 167" fill="none" stroke="#241A16" strokeWidth="5.5" strokeLinecap="round" />
          <path id="mouth-shape" d={mouthD} fill={mouthFill} stroke="#241A16" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g id="hair-front" transform={`translate(0 ${bodyY + headY})`}><path d="M132 162 L120 120 L144 134 L145 86 L172 118 L188 74 L206 116 L230 78 L236 122 L264 98 L258 136 L278 128 L268 162 C252 142 232 146 218 156 L208 136 L195 156 L182 136 L168 156 C155 144 142 146 132 162 Z" fill="#FFD400" stroke="#241A16" strokeWidth="4.5" strokeLinejoin="round" /></g>
      </g>
    </svg>
  );
};

const Card: React.FC<{ tex: THREE.Texture | null; pos: [number, number, number]; scale?: number }> = ({ tex, pos, scale = 1 }) => {
  if (!tex) return null;
  return <mesh position={pos} scale={scale} layers={NOINK}><planeGeometry args={[2.2, 3.3]} /><meshBasicMaterial map={tex} transparent alphaTest={0.05} side={THREE.DoubleSide} /></mesh>;
};

const SceneRoot: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const { scene, camera } = useThree();
  noInkFallback(scene);
  const shout = frame >= 45 && frame <= 90;
  const eyeOpen = frame % 100 > 94 ? 0.08 : 1;
  const pose: Pose = shout ? { eyeOpen, mouth: "open", armL: -20, armR: 20, headY: -2, bodyY: -2 } : { eyeOpen, mouth: "neutral", armL: Math.sin(frame * 0.05) * 2, armR: -Math.sin(frame * 0.05) * 2 };
  const tex = useSvgTexture(<ChesterRef pose={pose} />, ["sut", frame, shout], 512, 768);
  const fx = useMemo(() => ({ ink: new InkPass(scene, camera as THREE.PerspectiveCamera, { strength: 0.75, widthNear: 4.0, widthFar: 2.5 }), lens: new LensBlur({ maxCoC: 14, nearScale: 1.0 }), bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.55, luminanceThreshold: 0.85, luminanceSmoothing: 0.25, mipmapBlur: true }), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day) }), [scene, camera]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  fx.lens.focus = 5.0; fx.lens.cInf = 5.0;
  (camera as THREE.PerspectiveCamera).position.set(0, 2.4, 6.6);
  camera.lookAt(0, 2.0, 0.2);
  (camera as THREE.PerspectiveCamera).fov = 38; camera.updateProjectionMatrix();
  return (
    <>
      <color attach="background" args={["#141824"]} />
      <fog attach="fog" args={["#141824", 10, 30]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 7, 4]} intensity={1.2} color="#fff0d8" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[30, 30]} /><meshStandardMaterial color="#23293a" roughness={1} /></mesh>
      <mesh position={[0, 2.4, -2.5]}><planeGeometry args={[12, 6]} /><meshStandardMaterial color="#1b2233" /></mesh>
      <Card tex={tex} pos={[0, 2.05, 0.3]} scale={1.05} />
      <EffectComposer multisampling={4}><primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} /><primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} /></EffectComposer>
    </>
  );
};

export const ChesterShutUpTest: React.FC = () => {
  const frame = useCurrentFrame();
  const show = frame >= 45 && frame <= 95;
  const o = show ? interpolate(frame, [45, 50, 90, 95], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#141824" }}>
      <ThreeCanvas width={1080} height={1920} frameloop="demand" dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 38, position: [0, 2.4, 6.6] }}>
        <SceneRoot />
      </ThreeCanvas>
      {o > 0 && <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 140, pointerEvents: "none" }}><div style={{ opacity: o, fontFamily: "Arial Black, Arial, sans-serif", fontSize: 72, color: "#ff4d4d", textShadow: "0 8px 30px rgba(0,0,0,0.8)" }}>SHUT UP!</div></AbsoluteFill>}
      <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", color: "rgba(255,255,255,0.45)", fontFamily: "Arial", fontSize: 22 }}>placeholder mudo - sem áudio protegido</div>
    </AbsoluteFill>
  );
};

export default ChesterShutUpTest;
