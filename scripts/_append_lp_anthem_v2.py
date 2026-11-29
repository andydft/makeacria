from pathlib import Path
p = Path(r"C:\Users\Pichau\cartoon-short\jimi-broom-short\src\videos\linkinParkAnthemV2Svg\LinkinParkAnthemV2Svg.tsx")
rest = r'''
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
  const onStage = id === "explode" || id === "courage" || id === "cta";
  const inMeeting = id === "hook" || id === "label" || id === "cut";
  const inStudio = id === "refuse" || id === "defend";
  const golden = onStage;
  const sky = golden ? "#2a1a0e" : inMeeting ? "#0f1624" : "#120f18";
  const fog = golden ? "#4a3018" : inMeeting ? "#1a2740" : "#221828";

  const chSpeaking = speaker === "chester";
  const miSpeaking = speaker === "mike";
  const exSpeaking = speaker === "exec";
  const showExec = inMeeting;
  const hype = id === "explode" ? 1 : id === "cta" ? 0.5 : 0.3;

  return (
    <group>
      <color attach="background" args={[sky]} />
      <fog attach="fog" args={[fog, 7, 26]} />
      <ambientLight intensity={golden ? 0.55 : 0.45} color={golden ? "#ffdcb0" : "#cfdcff"} />
      <directionalLight position={[4, 7, 4]} intensity={golden ? 1.6 : 1.0} color={golden ? "#ffe0a8" : "#c8d8ff"} />
      {inMeeting && <Meeting />}
      {inStudio && <Studio />}
      {onStage && <Stage golden={golden} />}
      {onStage && <Crowd count={70} y={0.15} z={-5.5} spread={12} hype={hype} />}
      {onStage && <Crowd count={60} y={0.8} z={-7} spread={14} hype={hype * 0.8} />}
      {showExec && <CharacterCard who="exec" pos={[2.2, 1.42, -1.9]} scale={0.92} frame={frame} speaking={exSpeaking} mood="neutral" />}
      <CharacterCard who="mike" pos={[1.15, 1.48, -1.1]} scale={1.0} frame={frame} speaking={miSpeaking} mood={onStage ? "smile" : "neutral"} />
      <CharacterCard who="chester" pos={[-0.85, 1.52, -0.7]} scale={1.06} frame={frame} speaking={chSpeaking} mood={onStage ? "smile" : "neutral"} />
      {onStage && <pointLight position={[0, 4, 0]} intensity={2.2} color="#ffd080" distance={12} />}
    </group>
  );
};

const CameraAndPost: React.FC<{ time: number }> = ({ time }) => {
  const { camera, scene } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const { id, local, dur } = segInfo(time);
  const p = smooth(local / dur);
  const pos = new THREE.Vector3(); const look = new THREE.Vector3();
  let focus = new THREE.Vector3(-0.2, 1.5, -0.9);
  if (id === "hook") { pos.set(0, 1.75, 4.4); look.set(-0.1, 1.5, -0.9); }
  else if (id === "label" || id === "cut") { pos.set(0.2 + p * 0.2, 1.72, 4.2); look.set(0.2, 1.48, -1.1); focus.set(0.6, 1.45, -1.3); }
  else if (id === "refuse") { pos.set(-0.2, 1.72, 3.9); look.set(-0.7, 1.52, -0.7); focus.set(-0.85, 1.52, -0.7); }
  else if (id === "defend") { pos.set(0.2, 1.72, 4.0); look.set(0.4, 1.5, -0.9); focus.set(0.9, 1.48, -1.0); }
  else if (id === "explode") { pos.set(0, 2.4 - p * 0.3, 7.2 - p * 1.5); look.set(0, 1.5, -1.5); focus.set(0, 1.5, -0.9); }
  else if (id === "courage") { pos.set(-0.1, 1.75, 4.1); look.set(-0.2, 1.55, -0.7); focus.set(-0.3, 1.55, -0.7); }
  else { pos.set(0, 2.1, 5.4 - p * 0.4); look.set(0, 1.55, -0.9); focus.set(0, 1.52, -0.8); }
  cam.position.copy(pos); cam.lookAt(look); cam.fov = 42; cam.near = 0.1; cam.far = 120; cam.updateProjectionMatrix();

  const fx = useMemo(() => ({
    ink: new InkPass(scene, cam, { strength: 0.8, widthNear: 4.2, widthFar: 2.6 }),
    lens: new LensBlur({ maxCoC: 16, nearScale: 1.0 }),
    bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.45, luminanceThreshold: 0.92, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 5, radius: 0.6 }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
  }), [scene, cam]);
  const golden = id === "explode" || id === "courage" || id === "cta";
  fx.lens.focus = Math.max(0.5, pos.distanceTo(focus));
  fx.lens.cInf = golden ? 2.2 : 2.3;
  fx.grade.set(golden ? GRADES.golden : GRADES.day);
  fx.grade.amount = golden ? GRADE_STRENGTH.golden : 0.85;
  (fx.bloom as BloomEffect).intensity = id === "explode" ? 0.75 : golden ? 0.55 : 0.4;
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
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0912" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap');`}</style>
      <ThreeCanvas width={1080} height={1920} camera={{ fov: 42, position: [0, 1.6, 4.4], near: 0.1, far: 140 }} gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}>
        <SceneRoot />
      </ThreeCanvas>
      <TextPop text={"A MAIOR MÚSICA DO\nLINKIN PARK..."} a={0.2} b={2.6} top="12%" fontSize={58} />
      <TextPop text={"QUASE FICOU\nFORA DO ÁLBUM"} a={2.7} b={4.2} top="12%" fontSize={62} color="#ff3b3b" />
      <TextPop text={"\"RISCO COMERCIAL\""} a={11.2} b={13.3} top="13%" fontSize={64} color="#ff3b3b" />
      <TextPop text={"TIRA ESSA FAIXA\nDO DISCO"} a={14.8} b={17.0} top="13%" fontSize={60} color="#ff3b3b" />
      <TextPop text={"CHESTER E MIKE\nNÃO RECUARAM"} a={17.4} b={20.8} top="13%" fontSize={58} />
      <TextPop text={"ELES BANCARAM\nA IDEIA"} a={26.6} b={29.4} top="13%" fontSize={60} />
      <TextPop text={"IN THE END\nEXPLODIU"} a={34.8} b={37.6} top="12%" fontSize={66} color="#ffd36b" />
      <TextPop text={"UM HINO MUNDIAL"} a={37.7} b={40.0} top="13%" fontSize={64} color="#ffd36b" />
      <TextPop text={"A ARTE PRECISA\nDE CORAGEM"} a={41.1} b={45.4} top="13%" fontSize={58} />
      <TextPop text={"COMENTA \"LP\""} a={47.9} b={50.2} top="12%" fontSize={66} color="#ff3b3b" />
      <TextPop text={"MANDA PRA QUEM\nAMA IN THE END"} a={50.3} b={62.0} top="12%" fontSize={52} color="#ffd36b" />
      <Audio src={staticFile("linkin-park-anthem-v2-svg/voice.wav")} />
    </AbsoluteFill>
  );
};

export default LinkinParkAnthemV2Svg;
'''
p.write_text(p.read_text(encoding='utf-8') + rest, encoding='utf-8')
print('ok')
