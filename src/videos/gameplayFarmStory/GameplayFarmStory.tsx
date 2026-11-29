import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";

export const GFS_FPS = 30;
export const GFS_DUR = 45;
export const GFS_FRAMES = Math.ceil(GFS_DUR * GFS_FPS);

export const GameplayFarmStory: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / GFS_FPS;

  const inHook = t < 3;
  const inD1 = t >= 3 && t < 12;
  const inD3 = t >= 12 && t < 30;
  const inD7 = t >= 30 && t < 42;
  const inEnd = t >= 42;

  // simple animated progress
  const day3Prog = Math.min(1, Math.max(0, (t - 12) / 6));
  const day7Prog = Math.min(1, Math.max(0, (t - 30) / 6));

  return (
    <AbsoluteFill style={{ background: "#87CEEB" }}>
      <Audio src={staticFile("gameplay-farm-story/voice.wav")} />

      {/* ground */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "55%", background: "linear-gradient(180deg, #7cb342 0%, #558b2f 100%)" }} />

      {inHook && (
        <>
          <div style={{ position: "absolute", left: "50%", top: "22%", transform: "translateX(-50%)", width: 900, textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", fontSize: 46, color: "#fff", lineHeight: 1.2, textShadow: "0 6px 24px rgba(0,0,0,0.7)", padding: "0 24px" }}>
            COMECEI COM UM TERRENO VAZIO…
          </div>
          <div style={{ position: "absolute", left: "50%", top: "38%", transform: "translateX(-50%)", width: 860, textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: 34, color: "#fffde7", lineHeight: 1.3, textShadow: "0 4px 18px rgba(0,0,0,0.6)", padding: "0 24px" }}>
            em 7 dias virou uma fazenda.
          </div>
          {/* empty plot */}
          <div style={{ position: "absolute", left: "18%", bottom: "18%", width: "64%", height: "22%", background: "#6d4c41", borderRadius: 20, border: "6px solid #4e342e" }} />
        </>
      )}

      {inD1 && (
        <>
          <div style={{ position: "absolute", left: 40, top: 120, fontFamily: "Arial Black, Arial, sans-serif", fontSize: 40, color: "#1b5e20", textShadow: "0 3px 0 #fff" }}>DIA 1</div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 200, fontFamily: "Arial, sans-serif", fontSize: 28, color: "#1b5e20", lineHeight: 1.4, background: "rgba(255,255,255,0.75)", padding: 16, borderRadius: 12 }}>
            Limpei o mato, plantei sementes e torci pra dar certo.
          </div>
          {/* planted rows */}
          {[0,1,2,3].map((i) => (
            <div key={i} style={{ position: "absolute", left: `${18 + i*16}%`, bottom: "20%", width: "10%", height: "18%", background: "#5d4037", borderRadius: 8 }} />
          ))}
          {[0,1,2,3].map((i) => (
            <div key={"p"+i} style={{ position: "absolute", left: `${20 + i*16}%`, bottom: `${28 + (i%2)*2}%`, width: 18, height: 28, background: "#4caf50", borderRadius: "50% 50% 40% 40%" }} />
          ))}
        </>
      )}

      {inD3 && (
        <>
          <div style={{ position: "absolute", left: 40, top: 120, fontFamily: "Arial Black, Arial, sans-serif", fontSize: 40, color: "#1b5e20", textShadow: "0 3px 0 #fff" }}>DIA 3</div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 200, fontFamily: "Arial, sans-serif", fontSize: 28, color: "#1b5e20", lineHeight: 1.4, background: "rgba(255,255,255,0.75)", padding: 16, borderRadius: 12 }}>
            Colheita veio, comprei cerca e organizei o espaço.
          </div>
          {/* crops grown */}
          {[0,1,2,3,4].map((i) => (
            <div key={i} style={{ position: "absolute", left: `${14 + i*14}%`, bottom: "18%", width: "9%", height: `${20 + day3Prog*10}%`, background: "#795548", borderRadius: 8 }} />
          ))}
          {[0,1,2,3,4].map((i) => (
            <div key={"c"+i} style={{ position: "absolute", left: `${15 + i*14}%`, bottom: `${32 + day3Prog*8}%`, width: 36, height: 36, background: "#8bc34a", borderRadius: "50%", transform: `scale(${0.8 + day3Prog*0.4})` }} />
          ))}
          {/* fence */}
          <div style={{ position: "absolute", left: "10%", bottom: "16%", width: `${80 * day3Prog}%`, height: 10, background: "#8d6e63", borderRadius: 4 }} />
          <div style={{ position: "absolute", left: "10%", bottom: "16%", width: 8, height: 60, background: "#6d4c41" }} />
          <div style={{ position: "absolute", right: "10%", bottom: "16%", width: 8, height: 60, background: "#6d4c41" }} />
        </>
      )}

      {inD7 && (
        <>
          <div style={{ position: "absolute", left: 40, top: 120, fontFamily: "Arial Black, Arial, sans-serif", fontSize: 40, color: "#1b5e20", textShadow: "0 3px 0 #fff" }}>DIA 7</div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 200, fontFamily: "Arial, sans-serif", fontSize: 28, color: "#1b5e20", lineHeight: 1.4, background: "rgba(255,255,255,0.75)", padding: 16, borderRadius: 12 }}>
            Celeiro pronto, galinhas chegando… e o lugar já tinha vida.
          </div>
          {/* barn */}
          <div style={{ position: "absolute", right: "12%", bottom: "20%", width: 280 * day7Prog, height: 220 * day7Prog, background: "#c62828", border: "6px solid #8e0000", borderRadius: 8 }} />
          <div style={{ position: "absolute", right: "12%", bottom: `calc(20% + ${220*day7Prog}px - 10px)`, width: 300 * day7Prog, height: 0, borderLeft: `${150*day7Prog}px solid transparent`, borderRight: `${150*day7Prog}px solid transparent`, borderBottom: `${90*day7Prog}px solid #b71c1c` }} />
          {/* chickens */}
          {[0,1,2].map((i) => (
            <div key={i} style={{ position: "absolute", left: `${22 + i*12}%`, bottom: "18%", width: 50, height: 40, background: "#fff9c4", borderRadius: "50%", border: "3px solid #f9a825", opacity: day7Prog }} />
          ))}
        </>
      )}

      {inEnd && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: "30%", textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", fontSize: 42, color: "#fff", textShadow: "0 6px 24px rgba(0,0,0,0.8)", padding: "0 32px" }}>
            VOCÊ COMEÇARIA POR ONDE?
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: "46%", textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: 30, color: "#fffde7", textShadow: "0 4px 18px rgba(0,0,0,0.7)", padding: "0 40px" }}>
            Comenta e segue pra mais histórias assim!
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
