import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "./theme";
import { Hook } from "./scenes/Hook";
import { SouthTown } from "./scenes/SouthTown";
import { Arcade } from "./scenes/Arcade";
import { BrickWall } from "./scenes/BrickWall";
import { Nishiyama } from "./scenes/Nishiyama";
import { Idea } from "./scenes/Idea";
import { Timeline } from "./scenes/Timeline";
import { Brothers } from "./scenes/Brothers";
import { Cta } from "./scenes/Cta";

export const TERRY_SF1_FPS = 30;
export const TERRY_SF1_DUR = 53.6;
export const TERRY_SF1_FRAMES = Math.ceil(TERRY_SF1_DUR * TERRY_SF1_FPS);

/* Janelas alinhadas aos blocos reais da narração (words.json). */
const WINDOWS = [
  { id: "hook", a: 0.0, b: 4.3 },
  { id: "south", a: 4.3, b: 13.35 },
  { id: "arcade", a: 13.35, b: 19.54 },
  { id: "brick", a: 19.54, b: 27.17 },
  { id: "nishi", a: 27.17, b: 34.24 },
  { id: "idea", a: 34.24, b: 40.9 },
  { id: "timeline", a: 40.9, b: 45.76 },
  { id: "brothers", a: 45.76, b: 49.89 },
  { id: "cta", a: 49.89, b: 53.6 },
] as const;

const Slot: React.FC<{ children: (t: number) => React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill>{children(frame / fps)}</AbsoluteFill>;
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.4 }) => (
  <Sequence from={Math.round(at * TERRY_SF1_FPS)} durationInFrames={Math.round(2.2 * TERRY_SF1_FPS)}>
    <Audio src={staticFile(`terry-bogard-sf1/${src}`)} volume={volume} />
  </Sequence>
);

export const TerryBogardSf1: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      <Audio src={staticFile("terry-bogard-sf1/music.wav")} volume={0.5} />
      <Audio src={staticFile("terry-bogard-sf1/voice.mp3")} />

      <Sfx at={0.02} src="sfx_whoosh.wav" volume={0.5} />
      <Sfx at={4.3} src="sfx_whoosh.wav" volume={0.34} />
      <Sfx at={13.35} src="sfx_rewind.wav" volume={0.4} />
      <Sfx at={13.4} src="sfx_whoosh.wav" volume={0.28} />
      <Sfx at={15.6} src="sfx_coin.wav" volume={0.5} />
      <Sfx at={21.14} src="sfx_impact.wav" volume={0.55} />
      <Sfx at={23.16} src="sfx_whoosh.wav" volume={0.34} />
      <Sfx at={27.17} src="sfx_whoosh.wav" volume={0.34} />
      <Sfx at={31.7} src="sfx_whoosh.wav" volume={0.22} />
      <Sfx at={34.24} src="sfx_whoosh.wav" volume={0.34} />
      <Sfx at={35.45} src="sfx_pop.wav" volume={0.4} />
      <Sfx at={40.9} src="sfx_whoosh.wav" volume={0.34} />
      <Sfx at={45.76} src="sfx_impact.wav" volume={0.48} />
      <Sfx at={45.8} src="sfx_whoosh.wav" volume={0.28} />
      <Sfx at={49.89} src="sfx_pop.wav" volume={0.45} />
      <Sfx at={52.4} src="sfx_ding.wav" volume={0.3} />

      {WINDOWS.map((w) => (
        <Sequence
          key={w.id}
          from={Math.round(w.a * TERRY_SF1_FPS)}
          durationInFrames={Math.round((w.b - w.a) * TERRY_SF1_FPS)}
        >
          <Slot>
            {(t) => {
              switch (w.id) {
                case "hook":
                  return <Hook t={t} />;
                case "south":
                  return <SouthTown t={t} />;
                case "arcade":
                  return <Arcade t={t} />;
                case "brick":
                  return <BrickWall t={t} />;
                case "nishi":
                  return <Nishiyama t={t} />;
                case "idea":
                  return <Idea t={t} />;
                case "timeline":
                  return <Timeline t={t} />;
                case "brothers":
                  return <Brothers t={t} />;
                case "cta":
                  return <Cta t={t} />;
                default:
                  return null;
              }
            }}
          </Slot>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
