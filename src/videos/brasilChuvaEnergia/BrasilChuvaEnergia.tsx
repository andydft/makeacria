import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const BCE_FPS = 30;
export const BCE_FRAMES = Math.ceil(57 * BCE_FPS); // ~57s (narração)

type SceneDef = {
  id: string;
  start: number; // seconds
  duration: number; // seconds
};

const SCENES: SceneDef[] = [
  { id: "scene_01", start: 0, duration: 2 },
  { id: "scene_02", start: 2, duration: 3 },
  { id: "scene_03", start: 5, duration: 4 },
  { id: "scene_04", start: 9, duration: 4 },
  { id: "scene_05", start: 13, duration: 5 },
  { id: "scene_06", start: 18, duration: 5 },
  { id: "scene_07", start: 23, duration: 6 },
  { id: "scene_08", start: 29, duration: 6 },
  { id: "scene_09", start: 35, duration: 22 },
];

const SvgScene: React.FC<{ src: string }> = ({ src }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [svg, setSvg] = useState<string | null>(null);
  const [handle] = useState(() => delayRender(`svg-${src}`));

  useEffect(() => {
    fetch(src)
      .then((r) => r.text())
      .then((text) => {
        setSvg(text);
        continueRender(handle);
      })
      .catch((err) => {
        console.error(err);
        continueRender(handle);
      });
  }, [src, handle]);

  if (!svg) return <AbsoluteFill style={{ backgroundColor: "#0b1b3a" }} />;

  // Frame-sync embedded CSS animations: freeze and offset by current frame
  const t = frame / fps;
  const syncStyle = `
    svg, svg * {
      animation-play-state: paused !important;
      animation-delay: -${t}s !important;
    }
  `;

  const patched = svg.replace("</svg>", `<style>${syncStyle}</style></svg>`);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1b3a" }}>
      <div
        style={{ width: 1080, height: 1920 }}
        dangerouslySetInnerHTML={{ __html: patched }}
      />
    </AbsoluteFill>
  );
};

export const BrasilChuvaEnergia: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1b3a" }}>
      {SCENES.map((s) => (
        <Sequence
          key={s.id}
          from={Math.round(s.start * BCE_FPS)}
          durationInFrames={Math.round(s.duration * BCE_FPS)}
        >
          <SvgScene src={staticFile(`brasil-chuva-energia/scenes/${s.id}.svg`)} />
        </Sequence>
      ))}
      <Audio src={staticFile("brasil-chuva-energia/narracao.mp3")} />
    </AbsoluteFill>
  );
};