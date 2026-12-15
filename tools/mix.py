"""Synthesize cheerful music + SFX, duck music under voice, mix to final wav."""
import json, sys
import numpy as np, soundfile as sf

d = sys.argv[1]
SR = 44100
tl = json.load(open(d + "/timeline.json"))
dur = tl["duration"]
N = int(dur * SR)
voice, vsr = sf.read(d + "/voice.wav")
# resample voice 24k -> 44.1k
xi = np.linspace(0, len(voice) - 1, int(len(voice) * SR / vsr))
voice = np.interp(xi, np.arange(len(voice)), voice)
V = np.zeros(N); V[:min(N, len(voice))] = voice[:N]
rng = np.random.default_rng(3)


def env(n, a=0.005, r=0.3):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / r)


def tone(f, n, a=0.005, r=0.3, harm=(1, 0.3, 0.1)):
    t = np.arange(n) / SR
    w = sum(h * np.sin(2 * np.pi * f * (i + 1) * t) for i, h in enumerate(harm))
    return w * env(n, a, r)


def nf(m): return 440 * 2 ** ((m - 69) / 12)


# ---- music: I–V–vi–IV in C, 116 bpm, pluck arpeggio + bass + soft shaker
bpm = 116; beat = 60 / bpm; eighth = beat / 2
chords = [(60, 64, 67), (55, 59, 62), (57, 60, 64), (53, 57, 60)]
M = np.zeros(N)
bar = 4 * beat
nb = int(dur / bar) + 1
for b in range(nb):
    ch = chords[b % 4]
    t0 = b * bar
    pat = [0, 1, 2, 1, 0 + 12, 2, 1, 2]
    for i, p in enumerate(pat):
        m = ch[p % 3] + 12 + (12 if p >= 12 else 0)
        s = int((t0 + i * eighth) * SR); n = int(0.35 * SR)
        if s + n < N: M[s:s + n] += 0.16 * tone(nf(m), n, 0.003, 0.18, (1, 0.5, 0.15))
    for i in (0, 2):  # bass on beats 1 and 3
        s = int((t0 + i * beat) * SR); n = int(0.6 * SR)
        if s + n < N: M[s:s + n] += 0.22 * tone(nf(ch[0] - 24), n, 0.01, 0.35, (1, 0.2))
    for i in range(8):  # shaker
        s = int((t0 + i * eighth) * SR); n = int(0.05 * SR)
        if s + n < N: M[s:s + n] += (0.025 if i % 2 else 0.015) * rng.standard_normal(n) * env(n, 0.001, 0.015)
# fade in/out
fade = int(1.5 * SR); M[:fade] *= np.linspace(0, 1, fade); M[-fade:] *= np.linspace(1, 0, fade)

# ---- ducking from voice envelope
win = int(0.05 * SR)
e = np.sqrt(np.convolve(V ** 2, np.ones(win) / win, mode="same"))
talk = (e > 0.02).astype(float)
k = np.ones(int(0.25 * SR)) / int(0.25 * SR)
talk = np.clip(np.convolve(talk, k, mode="same") * 1.5, 0, 1)
duck = 1 - 0.72 * talk
M *= duck

# ---- SFX
S = np.zeros(N)


def put(x, t, g=1.0):
    s = int(t * SR); e_ = min(N, s + len(x))
    if s < N: S[s:e_] += g * x[:e_ - s]


def ding():
    n = int(1.2 * SR)
    return 0.5 * tone(nf(88), n, 0.002, 0.5, (1, 0.4, 0.2)) + 0.35 * np.pad(tone(nf(93), n - int(0.09 * SR), 0.002, 0.5), (int(0.09 * SR), 0))


def bonk():
    n = int(0.45 * SR); t = np.arange(n) / SR
    f = 220 * np.exp(-t * 5)
    return 0.6 * np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.15)


def pop():
    n = int(0.12 * SR); t = np.arange(n) / SR
    f = 500 + 1600 * t / 0.12
    return 0.45 * np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.04)


def swoosh():
    n = int(0.45 * SR); w = rng.standard_normal(n)
    # crude band sweep via moving average of varying length
    out = np.zeros(n); t = np.arange(n) / n
    for L in (3, 6, 12):
        out += np.convolve(w, np.ones(L) / L, mode="same") * np.sin(np.pi * t) ** 2
    return 0.18 * out


def tick():
    n = int(0.08 * SR); return 0.35 * tone(1200, n, 0.001, 0.02, (1,))


def sparkle():
    x = np.zeros(int(1.4 * SR))
    for i, m in enumerate((84, 88, 91, 96)):
        y = tone(nf(m), int(0.8 * SR), 0.002, 0.3); s = int(i * 0.08 * SR); x[s:s + len(y)] += 0.3 * y
    return x


for sc in tl["scenes"]:
    if sc["id"] != "title":
        put(swoosh(), sc["start"] - 0.15)
    for ln in sc["lines"]:
        c, t = ln["cue"], ln["start"]
        if c in ("d0", "d1", "d2"): put(pop(), ln["end"] - 0.35)
        elif c and c not in ("wave", "countdown", "wrong", "right", "cheer"): put(pop(), t, 0.7)
        elif c == "countdown":
            for i in range(4): put(tick(), ln["end"] + 0.4 + i)
        elif c == "wrong": put(bonk(), ln["start"] + 0.35)
        elif c == "right": put(ding(), ln["start"] + 0.3)
        elif c == "cheer": put(sparkle(), t)
put(sparkle(), 0.4, 0.8)

mix = V * 1.0 + M * 0.9 + S * 0.8
mix = mix / max(1e-6, np.abs(mix).max()) * 0.95
sf.write(d + "/mix.wav", np.stack([mix, mix], 1), SR)
# per-frame mouth envelope for the renderer (24 fps)
fps = 24; spf = SR // fps
fr = int(dur * fps)
mouth = [float(np.sqrt(np.mean(V[i * spf:(i + 1) * spf] ** 2))) for i in range(fr)]
mx = max(mouth) or 1
json.dump([min(1, m / mx * 2.2) for m in mouth], open(d + "/mouth.json", "w"))
print("mixed", round(dur, 1), "s")
