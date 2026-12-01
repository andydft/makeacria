import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import wordsData from "../../../public/linhas-no-mapa/11-noronha-longe/words.json";
export const LNM11A_FPS = 30;
export const LNM11A_FRAMES = 1136;
type SceneDef = { id: string; start: number; duration: number };
const SCENES: SceneDef[] = [
  { id: "scene_01", start: 0.053, duration: 4.684 }, { id: "scene_02", start: 4.687, duration: 5.379 }, { id: "scene_03", start: 10.016, duration: 4.879 }, { id: "scene_04", start: 14.845, duration: 5.563 }, { id: "scene_05", start: 20.358, duration: 4.8 }, { id: "scene_06", start: 25.108, duration: 5.839 }, { id: "scene_07", start: 30.897, duration: 3.037 }, { id: "scene_08", start: 33.884, duration: 3.511 },
];
const TRANSITIONS = [4.687, 10.016, 14.845, 20.358, 25.108, 30.897, 33.884];
const SvgScene: React.FC<{ src: string }> = ({ src }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const [svg, setSvg] = useState<string | null>(null);
  const [handle] = useState(() => delayRender(`svg-${src}`));
  useEffect(() => { fetch(src).then(r=>r.text()).then(t=>{setSvg(t);continueRender(handle);}).catch(e=>{console.error(e);continueRender(handle);}); }, [src, handle]);
  if (!svg) return <AbsoluteFill style={{ backgroundColor: "#0F172A" }} />;
  const t = frame / fps + 1;
  const patched = svg.replace("</svg>", `<style>svg, svg * { animation-play-state: paused !important; animation-delay: -${t}s !important; }</style></svg>`);
  return <AbsoluteFill style={{ backgroundColor: "#0F172A" }}><div style={{ width: 1080, height: 1920 }} dangerouslySetInnerHTML={{ __html: patched }} /></AbsoluteFill>;
};
type Word = { text: string; offset: number; duration: number };
const Subtitle: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const words = (wordsData as any).words as Word[];
  const active = words.filter(w => t >= w.offset - 0.05 && t <= w.offset + w.duration + 0.12);
  const recent = words.filter(w => w.offset <= t).slice(-5);
  const line = (active.length ? active : recent).map(w => w.text).join(" ");
  if (!line) return null;
  return <div style={{ position:"absolute", bottom:120, left:70, right:70, textAlign:"center", fontFamily:"Montserrat, Arial Black, Arial, sans-serif", fontSize:46, lineHeight:1.25, fontWeight:900, color:"#FFFFFF", textShadow:"0 4px 18px rgba(0,0,0,0.75)", padding:"18px 24px", borderRadius:20, background:"rgba(15,23,42,0.45)" }}>{line}</div>;
};
export const LinhasNoMapa11NoronhaLongeAmbiente: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0F172A" }}>
    {SCENES.map(s => (<Sequence key={s.id} from={Math.round(s.start * LNM11A_FPS)} durationInFrames={Math.round(s.duration * LNM11A_FPS)}><SvgScene src={staticFile(`linhas-no-mapa/11-noronha-longe/scenes/${s.id}.svg`)} /></Sequence>))}
    <Audio src={staticFile("linhas-no-mapa/11-noronha-longe/narracao.mp3")} volume={1} />
    <Audio src={staticFile("linhas-no-mapa/11-noronha-longe/ambient.wav")} volume={0.12} />
    {TRANSITIONS.map((tr, i) => (<Sequence key={`sfx-${i}`} from={Math.round(tr * LNM11A_FPS)} durationInFrames={21}><Audio src={staticFile("linhas-no-mapa/11-noronha-longe/whoosh.wav")} volume={0.16} /></Sequence>))}
    <Subtitle />
  </AbsoluteFill>
);
