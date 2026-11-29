import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import wordsData from "../../../public/linhas-no-mapa/04-rios-fronteira/words.json";

export const LNM04A_FPS = 30;
export const LNM04A_FRAMES = Math.ceil(50.0 * LNM04A_FPS);
type SceneDef = { id: string; start: number; duration: number };
const SCENES: SceneDef[] = [
  { id: "scene_01", start: 0.0, duration: 5.3 }, { id: "scene_02", start: 5.3, duration: 5.6 },
  { id: "scene_03", start: 10.9, duration: 6.7 }, { id: "scene_04", start: 17.6, duration: 6.8 },
  { id: "scene_05", start: 24.4, duration: 7.4 }, { id: "scene_06", start: 31.8, duration: 8.2 },
  { id: "scene_07", start: 40.0, duration: 4.8 }, { id: "scene_08", start: 44.8, duration: 5.2 },
];
const TRANSITIONS = [5.3, 10.9, 17.6, 24.4, 31.8, 40.0, 44.8];
const SvgScene: React.FC<{ src: string }> = ({ src }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const [svg, setSvg] = useState<string | null>(null);
  const [handle] = useState(() => delayRender(`svg-${src}`));
  useEffect(() => { fetch(src).then((r) => r.text()).then((text) => { setSvg(text); continueRender(handle); }).catch((e) => { console.error(e); continueRender(handle); }); }, [src, handle]);
  if (!svg) return <AbsoluteFill style={{ backgroundColor: "#0F172A" }} />;
  const t = frame / fps;
  const patched = svg.replace("</svg>", `<style>svg, svg * { animation-play-state: paused !important; animation-delay: -${t}s !important; }</style></svg>`);
  return <AbsoluteFill style={{ backgroundColor: "#0F172A" }}><div style={{ width: 1080, height: 1920 }} dangerouslySetInnerHTML={{ __html: patched }} /></AbsoluteFill>;
};
type Word = { text: string; offset: number; duration: number };
const Subtitle: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const words = (wordsData as any).words as Word[];
  const active = words.filter((w) => t >= w.offset - 0.05 && t <= w.offset + w.duration + 0.12);
  const recent = words.filter((w) => w.offset <= t).slice(-5);
  const line = (active.length ? active : recent).map((w) => w.text).join(" ");
  if (!line) return null;
  return <div style={{ position: "absolute", bottom: 120, left: 70, right: 70, textAlign: "center", fontFamily: "Montserrat, Arial Black, Arial, sans-serif", fontSize: 46, lineHeight: 1.25, fontWeight: 900, color: "#FFFFFF", textShadow: "0 4px 18px rgba(0,0,0,0.75)", padding: "18px 24px", borderRadius: 20, background: "rgba(15,23,42,0.45)" }}>{line}</div>;
};
export const LinhasNoMapa04RiosFronteiraAmbiente: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0F172A" }}>
    {SCENES.map((s) => (<Sequence key={s.id} from={Math.round(s.start * LNM04A_FPS)} durationInFrames={Math.round(s.duration * LNM04A_FPS)}><SvgScene src={staticFile(`linhas-no-mapa/04-rios-fronteira/scenes/${s.id}.svg`)} /></Sequence>))}
    <Audio src={staticFile("linhas-no-mapa/04-rios-fronteira/narracao.mp3")} volume={1} />
    <Audio src={staticFile("linhas-no-mapa/04-rios-fronteira/ambient.wav")} volume={0.12} />
    {TRANSITIONS.map((t, i) => (<Sequence key={`sfx-${i}`} from={Math.round(t * LNM04A_FPS)} durationInFrames={21}><Audio src={staticFile("linhas-no-mapa/04-rios-fronteira/whoosh.wav")} volume={0.16} /></Sequence>))}
    <Subtitle />
  </AbsoluteFill>
);
