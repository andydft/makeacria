import React from "react";
import { AbsoluteFill } from "remotion";
import { Arrow, BigText, C, Char, CutFlash, Grain, Halftone, SceneFrame, Scanlines, Vignette, clamp01, easeOut, rnd, smooth } from "../theme";

const SplitPanel: React.FC<{
  side: "left" | "right";
  t: number;
  title: string;
  sub: string;
  year: string;
  pose: string;
  charW: number;
  charTop: number;
  bg: string;
  accent: string;
}> = ({ side, t, title, sub, year, pose, charW, charTop, bg, accent }) => {
  const inT = easeOut(clamp01((t - 2.9) / 0.65));
  const dir = side === "left" ? -1 : 1;
  const bob = Math.sin(t * 1.9 + (side === "left" ? 0 : 1.4)) * 6;
  const labelIn = easeOut(clamp01((t - 3.5) / 0.4));

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: side === "left" ? 0 : 540,
        width: 540,
        background: bg,
        overflow: "hidden",
        transform: `translateX(${(1 - inT) * dir * 560}px)`,
        borderRight: side === "left" ? `6px solid ${C.ink}` : undefined,
      }}
    >
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, rgba(255,243,214,0.10), transparent 62%)" }} />
      <Halftone color="rgba(255,243,214,0.10)" size={13} opacity={0.55} />
      {/* faixas */}
      <AbsoluteFill
        style={{
          background: `repeating-linear-gradient(115deg, ${accent}22 0px, ${accent}22 18px, transparent 18px, transparent 58px)`,
          opacity: 0.6,
        }}
      />
      <div style={{ position: "absolute", top: 238, left: 0, right: 0, textAlign: "center", opacity: labelIn }}>
        <div
          style={{
            display: "inline-block",
            background: C.ink,
            border: `4px solid ${accent}`,
            color: C.cream,
            padding: "7px 14px",
            fontFamily: '"Arial Black",Arial,sans-serif',
            fontWeight: 900,
            fontSize: 22,
            letterSpacing: 1.5,
            transform: "rotate(-1deg)",
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 6, fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 50, color: accent }}>{year}</div>
      </div>

      <div style={{ position: "absolute", inset: 0, transform: `translateY(${bob}px)` }}>
        <Char pose={pose} x={270} y={charTop} w={charW} filter="drop-shadow(0 24px 30px rgba(0,0,0,0.55))" />
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, bottom: 110, textAlign: "center", opacity: labelIn }}>
        <span style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 22, letterSpacing: 3, color: "rgba(255,243,214,0.78)" }}>{sub}</span>
      </div>
    </div>
  );
};

export const Idea: React.FC<{ t: number }> = ({ t }) => {
  const phaseA = 1 - clamp01((t - 2.55) / 0.4);
  const splitIn = clamp01((t - 2.85) / 0.4);
  const titleIn = easeOut(clamp01((t - 3.35) / 0.45));
  const chip1 = easeOut(clamp01((t - 4.15) / 0.35));
  const chip2 = easeOut(clamp01((t - 4.75) / 0.35));
  const noteIn = easeOut(clamp01((t - 5.15) / 0.4));
  const aIn = easeOut(clamp01((t - 0.1) / 0.5));

  return (
    <SceneFrame bg={C.redDeep}>
      {/* fase A */}
      {phaseA > 0 && (
        <AbsoluteFill style={{ opacity: phaseA }}>
          <AbsoluteFill style={{ background: "linear-gradient(170deg, #3A0C12 0%, #6B1218 48%, #2A0810 100%)" }} />
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 38%, rgba(242,193,46,0.28), transparent 52%)" }} />
          <Halftone color="rgba(255,243,214,0.13)" size={15} opacity={0.7} />
          <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.22 }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <rect key={i} x={i * 140 - 20} y="0" width="64" height="1920" fill={i % 2 === 0 ? C.gold : C.cream} opacity="0.18" />
            ))}
          </svg>

          <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", opacity: aIn }}>
            <span
              style={{
                display: "inline-block",
                background: C.red,
                border: `5px solid ${C.ink}`,
                color: C.cream,
                padding: "10px 26px",
                fontFamily: '"Arial Black",Arial,sans-serif',
                fontWeight: 900,
                fontSize: 30,
                letterSpacing: 4,
                transform: "rotate(-2deg)",
              }}
            >
              AGORA NA SNK
            </span>
          </div>

          <BigText size={134} color={C.gold} stroke={C.ink} strokeW={10} top={330} align="center" opacity={aIn} style={{ transform: `scale(${1.4 - 0.4 * aIn})`, transformOrigin: "50% 50%" }}>
            FATAL FURY
          </BigText>
          <BigText size={54} color={C.cream} stroke={C.ink} strokeW={7} top={486} align="center" opacity={easeOut(clamp01((t - 0.5) / 0.4))}>
            NISHIYAMA TRABALHOU AQUI
          </BigText>

          <div style={{ position: "absolute", top: 650, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: easeOut(clamp01((t - 0.55) / 0.4)) }}>
            <div
              style={{
                width: 290,
                height: 290,
                borderRadius: "50%",
                border: `7px solid ${C.gold}`,
                background: "rgba(10,7,16,0.35)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                transform: `rotate(${-t * 5}deg)`,
              }}
            >
              <div style={{ fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 58, color: C.cream, lineHeight: 1 }}>SNK</div>
              <div style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 18, letterSpacing: 4, color: C.gold, marginTop: 6 }}>1991</div>
            </div>
          </div>

          <div style={{ position: "absolute", inset: 0, opacity: easeOut(clamp01((t - 0.8) / 0.5)), transform: `translateY(${(1 - easeOut(clamp01((t - 0.8) / 0.5))) * 90}px)` }}>
            <Char pose="terry_fight" x={540} y={930} w={430} filter="drop-shadow(0 26px 36px rgba(0,0,0,0.55))" />
          </div>

          <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", opacity: easeOut(clamp01((t - 1.0) / 0.4)) }}>
            <span style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 900, fontSize: 26, letterSpacing: 4, color: C.cream }}>
              E A IDEIA DO LUTADOR...
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* fase B: split */}
      {splitIn > 0 && (
        <AbsoluteFill style={{ opacity: splitIn }}>
          <SplitPanel
            side="left"
            t={t}
            title="STREET FIGHTER"
            sub="O CARA DA ABERTURA"
            year="1987"
            pose="misterioso_costas"
            charW={420}
            charTop={966}
            bg="#3A0E14"
            accent={C.red}
          />
          <SplitPanel
            side="right"
            t={t}
            title="TERRY"
            sub="FATAL FURY · 1991"
            year="1991"
            pose="terry_fight"
            charW={430}
            charTop={940}
            bg="#0E1C32"
            accent={C.gold}
          />

          {/* divisória */}
          <div style={{ position: "absolute", left: 534, top: 0, bottom: 0, width: 12, background: C.ink, boxShadow: "0 0 0 4px rgba(242,193,46,0.55)" }} />
          <div
            style={{
              position: "absolute",
              left: 540,
              top: 760,
              width: 104,
              height: 104,
              marginLeft: -52,
              borderRadius: "50%",
              background: C.gold,
              border: `7px solid ${C.ink}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: '"Arial Black",Arial,sans-serif',
              fontWeight: 900,
              fontSize: 58,
              color: C.ink,
              transform: `scale(${0.6 + 0.4 * easeOut(clamp01((t - 3.2) / 0.35))})`,
            }}
          >
            →
          </div>

          {/* título */}
          <div style={{ position: "absolute", top: 30, left: 0, right: 0, textAlign: "center", opacity: titleIn }}>
            <BigText size={64} color={C.cream} stroke={C.ink} strokeW={7} top={0} align="center">
              A IDEIA VIROU
            </BigText>
            <BigText size={96} color={C.gold} stroke={C.ink} strokeW={8} top={68} align="center">
              TERRY
            </BigText>
          </div>

          {/* chips */}
          <div style={{ position: "absolute", left: 34, top: 600, opacity: chip1, transform: `translateY(${(1 - chip1) * 20}px)` }}>
            <span style={{ display: "inline-block", background: C.cream, border: `4px solid ${C.ink}`, padding: "7px 14px", fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 24, color: C.ink, transform: "rotate(-3deg)" }}>
              JAQUETA
            </span>
          </div>
          <Arrow x1={120} y1={700} x2={255} y2={1365} color={C.gold} width={8} head={20} opacity={chip1} dash="14 10" />

          <div style={{ position: "absolute", right: 34, top: 620, opacity: chip2, transform: `translateY(${(1 - chip2) * 20}px)` }}>
            <span style={{ display: "inline-block", background: C.cream, border: `4px solid ${C.ink}`, padding: "7px 14px", fontFamily: '"Arial Black",Arial,sans-serif', fontWeight: 900, fontSize: 24, color: C.ink, transform: "rotate(3deg)" }}>
              CABELO
            </span>
          </div>
          <Arrow x1={930} y1={700} x2={985} y2={1210} color={C.gold} width={8} head={20} opacity={chip2} dash="14 10" />

          {/* nota de silhueta no centro */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 900,
              textAlign: "center",
              opacity: noteIn,
            }}
          >
            <span
              style={{
                display: "inline-block",
                background: C.ink,
                border: `3px solid ${C.cream}`,
                color: C.cream,
                padding: "6px 14px",
                fontFamily: '"Trebuchet MS",Arial,sans-serif',
                fontWeight: 900,
                fontSize: 18,
                letterSpacing: 3,
              }}
            >
              MESMA SILHUETA
            </span>
          </div>

          <div style={{ position: "absolute", left: 40, right: 40, bottom: 56, textAlign: "center", opacity: noteIn }}>
            <span style={{ fontFamily: '"Trebuchet MS",Arial,sans-serif', fontWeight: 700, fontSize: 18, lineHeight: 1.25, color: "rgba(255,243,214,0.72)" }}>
              inspiração visual apontada pelos criadores
            </span>
          </div>
        </AbsoluteFill>
      )}

      <Scanlines opacity={0.04} />
      <Vignette strength={0.68} />
      <Grain opacity={0.11} seed={19} />
      <CutFlash t={t} times={[0.0, 2.95]} color="#FFF3D6" />
    </SceneFrame>
  );
};
