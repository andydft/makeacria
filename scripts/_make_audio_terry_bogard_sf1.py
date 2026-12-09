"""Trilha e SFX originais para o short Terry Bogard x Street Fighter 1.

Gera:
  public/terry-bogard-sf1/music.wav      (bed synthwave/8-bit, 53.6 s)
  public/terry-bogard-sf1/sfx_whoosh.wav
  public/terry-bogard-sf1/sfx_impact.wav
  public/terry-bogard-sf1/sfx_coin.wav
  public/terry-bogard-sf1/sfx_rewind.wav
  public/terry-bogard-sf1/sfx_pop.wav
  public/terry-bogard-sf1/sfx_ding.wav

Nada e sample de terceiros: tudo sintetizado em numpy.
"""
from __future__ import annotations

import math
import wave
from pathlib import Path

import numpy as np

SR = 44100
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "terry-bogard-sf1"

DUR = 53.6
BPM = 112.0
BEAT = 60.0 / BPM
BAR = BEAT * 4.0
STEP = BEAT / 4.0  # semicolcheia
N = int(DUR * SR)


def t_axis(n: int) -> np.ndarray:
    return np.arange(n, dtype=np.float64) / SR


def env_ad(n: int, attack: float, decay: float) -> np.ndarray:
    t = t_axis(n)
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    d = np.exp(-t / max(decay, 1e-4))
    return a * d


def lowpass(x: np.ndarray, cutoff: float) -> np.ndarray:
    """One-pole lowpass simples."""
    a = math.exp(-2.0 * math.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1.0 - a) * v + a * acc
        y[i] = acc
    return y


def highpass(x: np.ndarray, cutoff: float) -> np.ndarray:
    return x - lowpass(x, cutoff)


def place(buf: np.ndarray, sig: np.ndarray, at: float, gain: float = 1.0) -> None:
    i = int(at * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i] * gain


def sq(freq: float, n: int, duty: float = 0.5) -> np.ndarray:
    t = t_axis(n)
    ph = (freq * t) % 1.0
    return np.where(ph < duty, 1.0, -1.0)


def tri(freq: float, n: int) -> np.ndarray:
    t = t_axis(n)
    ph = (freq * t) % 1.0
    return 4.0 * np.abs(ph - 0.5) - 1.0


def saw(freq: float, n: int) -> np.ndarray:
    t = t_axis(n)
    return 2.0 * ((freq * t) % 1.0) - 1.0


def note(name: str) -> float:
    names = {"C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5,
             "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11}
    pitch = name[:-1]
    octave = int(name[-1])
    midi = 12 * (octave + 1) + names[pitch]
    return 440.0 * 2.0 ** ((midi - 69) / 12.0)


# Am - F - C - G  (i - VI - III - VII)
PROG = [
    ["A2", "C3", "E3", "A3"],
    ["F2", "A2", "C3", "F3"],
    ["C3", "E3", "G3", "C4"],
    ["G2", "B2", "D3", "G3"],
]


def build_music() -> np.ndarray:
    left = np.zeros(N, dtype=np.float64)
    right = np.zeros(N, dtype=np.float64)

    bars = int(math.ceil(DUR / BAR))
    rng = np.random.default_rng(1987)

    for bar in range(bars):
        chord = PROG[bar % len(PROG)]
        bar_t = bar * BAR
        if bar_t >= DUR:
            break

        # ---- pad (acorde sustentado) ----
        pad_n = int(BAR * SR)
        pad = np.zeros(pad_n)
        for k, nm in enumerate(chord):
            f = note(nm) * (1.0 if k < 2 else 2.0)
            pad += saw(f, pad_n) * 0.5 + saw(f * 1.004, pad_n) * 0.5
        pad = lowpass(pad, 1200.0)
        pad_env = np.ones(pad_n)
        fade = int(0.12 * SR)
        pad_env[:fade] = np.linspace(0, 1, fade)
        pad_env[-fade:] = np.linspace(1, 0, fade)
        pad *= pad_env * 0.045
        place(left, pad, bar_t, 0.85)
        place(right, pad, bar_t, 1.0)

        # ---- bass (colcheias) ----
        root = note(chord[0])
        for s in range(8):
            at = bar_t + s * (BEAT / 2)
            dur = BEAT / 2 * 0.86
            n = int(dur * SR)
            f = root * (2.0 if s in (3, 7) else 1.0)
            sig = sq(f, n, 0.42) * 0.55 + np.sin(2 * math.pi * f * t_axis(n)) * 0.45
            sig = lowpass(sig, 900.0)
            sig *= env_ad(n, 0.006, 0.16)
            g = 0.16 if s in (0, 4) else 0.11
            place(left, sig, at, g)
            place(right, sig, at, g)

        # ---- arpejo (semicolcheias) ----
        tones = [note(nm) for nm in chord] + [note(chord[0]) * 2]
        pattern = [0, 1, 2, 3, 2, 1, 3, 2, 0, 2, 1, 3, 2, 1, 0, 2]
        for s in range(16):
            at = bar_t + s * STEP
            f = tones[pattern[s] % len(tones)] * 2.0
            n = int(STEP * 0.8 * SR)
            sig = tri(f, n) * 0.7 + sq(f, n, 0.25) * 0.3
            sig *= env_ad(n, 0.004, 0.09)
            g = 0.055 if s % 4 == 0 else 0.035
            place(left, sig, at, g * 0.8)
            place(right, sig, at + 0.008, g)

        # ---- bateria ----
        for b in range(4):
            at = bar_t + b * BEAT
            if b in (0, 2):
                n = int(0.22 * SR)
                tt = t_axis(n)
                f = 120.0 * np.exp(-tt * 16.0) + 44.0
                phase = 2 * math.pi * np.cumsum(f) / SR
                kick = np.sin(phase) * env_ad(n, 0.001, 0.11)
                place(left, kick, at, 0.30)
                place(right, kick, at, 0.30)
            if b in (1, 3):
                n = int(0.18 * SR)
                noise = rng.standard_normal(n)
                noise = highpass(noise, 1400.0) * 0.8 + np.sin(2 * math.pi * 185 * t_axis(n)) * 0.35
                snare = noise * env_ad(n, 0.001, 0.075)
                place(left, snare, at, 0.16)
                place(right, snare, at, 0.14)
        for s in range(8):
            at = bar_t + s * (BEAT / 2)
            n = int(0.045 * SR)
            hat = highpass(rng.standard_normal(n), 6500.0)
            hat *= env_ad(n, 0.001, 0.018)
            g = 0.055 if s % 2 == 0 else 0.03
            place(left, hat, at, g)
            place(right, hat, at, g)

    # pequeno eco no arpejo (direita)
    delay = int(0.20 * SR)
    echo = np.zeros_like(right)
    echo[delay:] = right[:-delay] * 0.18
    right += echo

    # sidechain suave do pad/bass no kick
    mix = np.stack([left, right], axis=1)
    peak = np.max(np.abs(mix))
    mix = mix / max(peak, 1e-9) * 0.24
    mix = np.tanh(mix * 1.25) / math.tanh(1.25)
    return mix


def build_whoosh(seed: int = 1, dur: float = 0.5) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = t_axis(n)
    noise = rng.standard_normal(n)
    # varredura de brilho
    bright = lowpass(noise, 3200.0)
    dark = lowpass(noise, 700.0)
    x = np.linspace(0, 1, n)
    sig = dark * (1 - x) + bright * x
    sig *= np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.6
    sig /= max(np.max(np.abs(sig)), 1e-9)
    return sig * 0.7


def build_impact() -> np.ndarray:
    n = int(0.45 * SR)
    t = t_axis(n)
    rng = np.random.default_rng(7)
    f = 95.0 * np.exp(-t * 9.0) + 38.0
    low = np.sin(2 * math.pi * np.cumsum(f) / SR) * env_ad(n, 0.001, 0.16)
    crack = highpass(rng.standard_normal(n), 900.0) * env_ad(n, 0.001, 0.035)
    sig = low * 0.9 + crack * 0.5
    sig /= max(np.max(np.abs(sig)), 1e-9)
    return sig * 0.9


def build_coin() -> np.ndarray:
    n = int(0.34 * SR)
    out = np.zeros(n)
    a = int(0.07 * SR)
    b = int(0.22 * SR)
    t1 = t_axis(a)
    s1 = sq(988.0, a, 0.5) * np.exp(-t1 * 14.0)
    t2 = t_axis(b)
    s2 = (sq(1319.0, b, 0.5) * 0.7 + np.sin(2 * math.pi * 1319.0 * t2) * 0.3) * np.exp(-t2 * 9.0)
    out[:a] += s1 * 0.6
    out[a:a + b] += s2 * 0.6
    out = lowpass(out, 6000.0)
    out /= max(np.max(np.abs(out)), 1e-9)
    return out * 0.55


def build_rewind() -> np.ndarray:
    n = int(0.75 * SR)
    t = t_axis(n)
    f = 1200.0 * np.exp(-t * 3.2) + 140.0
    phase = 2 * math.pi * np.cumsum(f) / SR
    sig = np.sign(np.sin(phase)) * 0.5 + np.sin(phase) * 0.5
    flutter = 0.65 + 0.35 * np.sign(np.sin(2 * math.pi * 28 * t))
    sig *= flutter * env_ad(n, 0.005, 0.5)
    sig = lowpass(sig, 4200.0)
    sig /= max(np.max(np.abs(sig)), 1e-9)
    return sig * 0.5


def build_pop() -> np.ndarray:
    n = int(0.14 * SR)
    t = t_axis(n)
    f = 500.0 + 700.0 * (t / max(t[-1], 1e-9))
    sig = np.sin(2 * math.pi * np.cumsum(f) / SR) * env_ad(n, 0.002, 0.04)
    sig /= max(np.max(np.abs(sig)), 1e-9)
    return sig * 0.45


def build_ding() -> np.ndarray:
    n = int(1.4 * SR)
    t = t_axis(n)
    sig = (np.sin(2 * math.pi * 880 * t) * 0.6 + np.sin(2 * math.pi * 1320 * t) * 0.4)
    sig *= env_ad(n, 0.003, 0.45)
    sig /= max(np.max(np.abs(sig)), 1e-9)
    return sig * 0.35


def write_wav(path: Path, data: np.ndarray) -> None:
    if data.ndim == 1:
        data = np.stack([data, data], axis=1)
    pcm = np.clip(data, -1, 1)
    pcm = (pcm * 32767).astype("<i2")
    with wave.open(str(path), "wb") as fh:
        fh.setnchannels(2)
        fh.setsampwidth(2)
        fh.setframerate(SR)
        fh.writeframes(pcm.tobytes())
    print(f"  {path.name:22s} {data.shape[0] / SR:6.2f}s")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    print("Gerando audio original...")
    write_wav(OUT / "music.wav", build_music())
    write_wav(OUT / "sfx_whoosh.wav", build_whoosh(1))
    write_wav(OUT / "sfx_impact.wav", build_impact())
    write_wav(OUT / "sfx_coin.wav", build_coin())
    write_wav(OUT / "sfx_rewind.wav", build_rewind())
    write_wav(OUT / "sfx_pop.wav", build_pop())
    write_wav(OUT / "sfx_ding.wav", build_ding())
    print("OK")


if __name__ == "__main__":
    main()
