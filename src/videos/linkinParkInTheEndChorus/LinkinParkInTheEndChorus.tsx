import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const LPITE_FPS = 30;
export const LPITE_DUR = 58;
export const LPITE_FRAMES = Math.ceil(LPITE_DUR * LPITE_FPS);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

const SegText: React.FC<{ text: string; pt?: string; a: number; b: number; color?: string; size?: number; top?: string }> = ({
  text,
  pt,
  a,
  b,
  color = "#fff",
  size = 64,
  top = "8%",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < a - 0.1 || t > b + 0.1) return null;
  const enter = clamp01((t - a) / 0.22);
  const exit = clamp01((b - t) / 0.28);
  const y = (1 - enter) * 28;
  const scale = 0.92 + 0.08 * enter;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "6%",
        right: "6%",
        textAlign: "center",
        fontFamily: '"Montserrat","Arial Black",sans-serif',
        fontWeight: 900,
        lineHeight: 1.05,
        opacity: enter * exit,
        transform: `translateY(${y}px) scale(${scale})`,
      }}
    >
      <div
        style={{
          fontSize: size,
          color,
          whiteSpace: "pre-line",
          textShadow:
            "0 4px 0 rgba(0,0,0,.7),0 10px 30px rgba(0,0,0,.8),3px 3px 0 #000,-3px -3px 0 #000,3px -3px 0 #000,-3px 3px 0 #000",
        }}
      >
        {text}
      </div>
      {pt ? (
        <div
          style={{
            marginTop: 12,
            fontSize: Math.round(size * 0.46),
            color: "#ffffff",
            whiteSpace: "pre-line",
            fontWeight: 800,
            letterSpacing: 0.5,
            textShadow:
              "0 3px 0 rgba(0,0,0,.75),0 8px 20px rgba(0,0,0,.8),2px 2px 0 #000,-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000",
            opacity: 0.95,
          }}
        >
          {pt}
        </div>
      ) : null}
    </div>
  );
};

const Char: React.FC<{
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  a: number;
  b: number;
  flip?: boolean;
  pulse?: boolean;
  altSrc?: string;
  talkSpeed?: number;
}> = ({ src, x, y, w, h, a, b, flip, pulse, altSrc, talkSpeed = 0.18 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const visible = t >= a - 0.15 && t <= b + 0.15;
  if (!visible) return null;
  const enter = clamp01((t - (a - 0.15)) / 0.25);
  const exit = clamp01((b + 0.15 - t) / 0.25);
  const bob = pulse ? Math.sin(frame * 0.18) * 4 : Math.sin(frame * 0.06) * 2;
  const imgSrc = altSrc && pulse ? (Math.sin(frame * talkSpeed) > 0 ? src : altSrc) : src;
  return (
    <Img
      src={staticFile(imgSrc)}
      style={{
        position: "absolute",
        left: x,
        top: y + bob,
        width: w,
        height: h,
        objectFit: "contain",
        opacity: enter * exit,
        transform: `scale(${0.92 + 0.08 * enter}) ${flip ? "scaleX(-1)" : ""}`,
        transformOrigin: "bottom center",
        filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.55))",
      }}
    />
  );
};

export const LinkinParkInTheEndChorus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const bgScale = interpolate(frame, [0, durationInFrames - 1], [1.02, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgX = interpolate(frame, [0, durationInFrames - 1], [0, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 20, durationInFrames - 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.12);

  return (
    <AbsoluteFill style={{ backgroundColor: "#080412", opacity: fadeIn * fadeOut }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap');`}</style>

      <AbsoluteFill style={{ transform: `scale(${bgScale}) translateX(${bgX}px)`, transformOrigin: "center center" }}>
        <Img
          src={staticFile("linkin-park-direcao-seria/cenario-1-arena.svg")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(120,80,255,0.18) 0%, rgba(0,0,0,0.0) 45%, rgba(0,0,0,0.35) 100%)",
          opacity: 0.7 + pulse * 0.15,
        }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.0) 35%, rgba(0,0,0,0.22) 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.45) 100%)" }} />

      {/* Mike */}
      <Char src="linkin-park-direcao-seria/mike-guitarra-cantando.svg" altSrc="linkin-park-direcao-seria/mike-guitarra-cantando-fechado.svg" x={120} y={820} w={420} h={660} a={0} b={27} pulse />
      <Char src="linkin-park-direcao-seria/mike-guitarra.svg" x={120} y={820} w={420} h={660} a={27} b={32} />
      <Char src="linkin-park-direcao-seria/mike-guitarra-cantando.svg" altSrc="linkin-park-direcao-seria/mike-guitarra-cantando-fechado.svg" x={120} y={820} w={420} h={660} a={32} b={36} pulse />
      <Char src="linkin-park-direcao-seria/mike-guitarra.svg" x={120} y={820} w={420} h={660} a={36} b={58} />

      {/* Chester */}
      <Char src="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={0} b={8} />
      <Char src="linkin-park-direcao-seria/chester-cantando-frente.svg" altSrc="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={8} b={12} pulse />
      <Char src="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={12} b={18} />
      <Char src="linkin-park-direcao-seria/chester-cantando-frente.svg" altSrc="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={18} b={21} pulse />
      <Char src="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={21} b={27} />

      <Char src="linkin-park-direcao-seria/chester-cantando.svg" altSrc="linkin-park-direcao-seria/chester-cantando-fechado.svg" x={520} y={830} w={460} h={680} a={27} b={29} pulse />
      <Char src="linkin-park-direcao-seria/chester-cantando-frente.svg" altSrc="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={29} b={32} pulse />
      <Char src="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={32} b={36} />

      <Char src="linkin-park-direcao-seria/chester-cantando.svg" altSrc="linkin-park-direcao-seria/chester-cantando-fechado.svg" x={520} y={830} w={460} h={680} a={36} b={38} pulse />
      <Char src="linkin-park-direcao-seria/chester-cantando-frente.svg" altSrc="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={38} b={42} pulse />
      <Char src="linkin-park-direcao-seria/chester-cantando.svg" altSrc="linkin-park-direcao-seria/chester-cantando-fechado.svg" x={520} y={830} w={460} h={680} a={42} b={45} pulse />
      <Char src="linkin-park-direcao-seria/chester-cantando-frente.svg" altSrc="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={45} b={49} pulse />
      <Char src="linkin-park-direcao-seria/chester-cantando.svg" altSrc="linkin-park-direcao-seria/chester-cantando-fechado.svg" x={520} y={830} w={460} h={680} a={49} b={52} pulse />
      <Char src="linkin-park-direcao-seria/chester-cantando-frente.svg" altSrc="linkin-park-direcao-seria/chester-frente-esperando.svg" x={560} y={800} w={420} h={680} a={52} b={58} pulse />

      {/* Lyrics */}
      <SegText text={"ONE THING...\nI DON'T KNOW WHY"} pt={"UMA COISA...\nEU NÃO SEI POR QUÊ"} a={0.5} b={5.5} color="#7dd3fc" size={58} />
      <SegText text={"IT DOESN'T EVEN MATTER\nHOW HARD YOU TRY"} pt={"NEM IMPORTA\nO QUANTO VOCÊ TENTE"} a={5.6} b={11.5} color="#7dd3fc" size={52} />
      <SegText text={"KEEP THAT IN MIND"} pt={"TENHA ISSO EM MENTE"} a={11.6} b={15.5} color="#7dd3fc" size={62} />
      <SegText text={"I DESIGNED THIS RHYME\nTO REMIND MYSELF"} pt={"EU FIZ ESSA RIMA\nPARA ME LEMBRAR"} a={15.6} b={22.0} color="#7dd3fc" size={50} />
      <SegText text={"HOW I TRIED SO HARD"} pt={"DO QUANTO EU ME ESFORCEI"} a={22.1} b={26.8} color="#7dd3fc" size={58} />

      <SegText text={"IN THE END"} pt={"NO FIM"} a={27.2} b={31.8} color="#ffd36b" size={88} top="7%" />
      <SegText text={"IT DOESN'T EVEN MATTER"} pt={"NEM IMPORTA"} a={32.2} b={35.8} color="#7dd3fc" size={56} />

      <SegText text={"I TRIED SO HARD\nAND GOT SO FAR"} pt={"EU TENTEI TANTO\nE CHEGUEI TÃO LONGE"} a={36.2} b={42.5} color="#ffd36b" size={60} />
      <SegText text={"BUT IN THE END\nIT DOESN'T EVEN MATTER"} pt={"MAS NO FIM\nNEM IMPORTA"} a={42.6} b={49.5} color="#ffd36b" size={56} />
      <SegText text={"I HAD TO FALL\nTO LOSE IT ALL"} pt={"EU TIVE QUE CAIR\nPARA PERDER TUDO"} a={49.6} b={54.0} color="#ffd36b" size={62} />
      <SegText text={"BUT IN THE END\nIT DOESN'T EVEN MATTER"} pt={"MAS NO FIM\nNEM IMPORTA"} a={54.1} b={57.8} color="#ffd36b" size={56} />

      <Audio src={staticFile("linkin-park-in-the-end/chorus.mp3")} />
    </AbsoluteFill>
  );
};

export default LinkinParkInTheEndChorus;
