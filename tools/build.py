"""Build Grade 5 website lessons from tools/lessons/L8_1.py and so on.
python3 build.py check|slides|voice|stills|video|data 8-1 9-2 ...   (no lesson ids = all lesson files)
Working files go to $G5WORK (default ~/g5work); finished files go to assets/<lesson>/ and data.js."""
import sys, os, re, json, glob, subprocess, importlib.util, random, shutil, types, math
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, HERE)
WORK = os.environ.get("G5WORK", os.path.expanduser("~/g5work")); VOICES = os.environ.get("G5VOICES", "/home/claude/voices")
import cairocffi as cairo
from fractions import Fraction as F
from rich import *
import arabic_reshaper; from bidi.algorithm import get_display
JO = "Josefin Sans"; BOOK = "Reveal Math Grade 5, Volume 2"
META = {m[0]: dict(id=m[0], unit=int(m[1]), week=int(m[2]), title=m[3], pages=m[4]) for m in re.findall(r'id: "([\d-]+)", unit: (\d+), week: (\d+), title: "([^"]+)", pages: "([^"]+)"', open(ROOT+"/data.js").read())}

def load(lid):
    sp = importlib.util.spec_from_file_location("L"+lid, f"{HERE}/lessons/L{lid.replace('-', '_')}.py"); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m

# ---------------------------------------------------------------- slides (1280 x 720, drawn once to JPG and once to PDF)
def slides(lid, M):
    me = META[lid]; LOGO = cairo.ImageSurface.create_from_png(ROOT+"/assets/logo.png"); pages = []
    def logo(c, x, y, h):
        c.save(); c.translate(x, y); k = h/LOGO.get_height(); c.scale(k, k); c.set_source_surface(LOGO, 0, 0); c.paint(); c.restore()
    def J_(c, s, x, y, size, col=INK, b=True, a="l", maxw=None): rich(c, s, x, y, size, col, b, a, face=JO, maxw=maxw)
    def P(c, s, x, y, w, h, size, col=INK, b=False, a="l", lead=None): return para(c, s, x, y, w, h, size, col, b, a, JO, lead=lead)
    def card(c, x, y, w, h, line=TAN, f=WHITE): rr(c, x, y, w, h, 18); fill(c, f, line, 3)
    def badge(c, x, y, s, col=TERRA, r=28):
        c.new_sub_path(); c.arc(x, y, r, 0, 6.3); fill(c, col)
        if s == "✓": c.set_source_rgb(*WHITE); c.set_line_width(6); c.move_to(x-12, y+1); c.line_to(x-3, y+11); c.line_to(x+13, y-10); c.stroke()
        else: rich(c, s, x, y+10, 28, WHITE)
    def frame(c, title, page=None, sub=None):
        c.set_source_rgb(*BG); c.paint(); c.rectangle(0, 0, 1280, 112); fill(c, HEAD); c.rectangle(0, 112, 1280, 8); fill(c, TERRA)
        J_(c, title, 44, 72, 46, WHITE, maxw=1060); c.arc(1200, 56, 51, 0, 6.3); fill(c, WHITE); logo(c, 1200-42, 56-44, 88)
        J_(c, f"Grade 5 Math · Lesson {lid} {me['title']}"+(f"  ·  {BOOK}, p. {page}" if page else ""), 44, 704, 17, GREY, False, maxw=1190)
        if sub: c.rectangle(0, 120, 1280, 76); fill(c, STRIP); P(c, sub, 44, 122, 1192, 72, 29, DEEP, True, lead=1.12)
    def cover(c):
        c.set_source_rgb(*BG); c.paint(); c.rectangle(0, 532, 1280, 188); fill(c, HEAD); c.rectangle(0, 524, 1280, 8); fill(c, TERRA); logo(c, 1280/2-134, 30, 280)
        J_(c, f"Unit {me['unit']} · Lesson {lid}", 640, 362, 37, TERRA, a="c"); P(c, me["title"], 90, 376, 1100, 136, 58, INK, True, "c", 1.08)
        J_(c, "Grade 5 Math · Hamdan Bin Zayed School", 640, 608, 37, WHITE, a="c"); J_(c, f"{BOOK}, pages {me['pages']}", 640, 656, 27, WHITE, False, a="c")
    def ican(c):
        frame(c, "Today I Can", me["pages"].split("–")[0]); card(c, 58, 160, 1162, 160, GOLD); P(c, "I can "+M.ICAN, 90, 166, 1100, 148, 37, INK)
        J_(c, "Success Looks Like", 58, 384, 35, TERRA)
        for i, s in enumerate(M.CRIT): badge(c, 92, 440+i*80, "✓", GREEN); P(c, s, 144, 406+i*80, 1070, 70, 34)
    def words(c):
        frame(c, "Key Words", me["pages"].split("–")[0]); hh = min(100, 470/len(M.WORDS)); X = ((48, 326), (380, 278), (664, 568))
        for (x, w), t in zip(X, ("Word", "Arabic", "Meaning")): c.rectangle(x, 146, w, 52); fill(c, DEEP); J_(c, t, x+w/2, 181, 27, WHITE, a="c")
        for i, (en, ar, mean) in enumerate(M.WORDS):
            y = 204+i*hh
            for x, w in X: c.rectangle(x, y, w, hh-6); fill(c, hexc("FBF4E9") if i % 2 else WHITE, PILL)
            P(c, en, 62, y, 300, hh-6, 31, INK, True); rich(c, get_display(arabic_reshaper.reshape(ar)), 519, y+hh/2+8, 33, INK, True, "c", face="Noto Naskh Arabic", maxw=262); P(c, mean, 678, y, 542, hh-6, 25)
    def learn(c, s):
        frame(c, s["t"], s["p"], s.get("sub")); top = 216; cs = s.get("cards", []); H = 456
        if s.get("fig"):
            fh = s.get("fh", 250 if cs else H); card(c, 58, top, 1164, fh); figure(c, s["fig"], 88, top+14, 1104, fh-28); top += fh+14; H -= fh+14
        if cs:
            n = len(cs); w = (1164-24*(n-1))/n
            for i, (hd, body, *k) in enumerate(cs):
                x = 58+i*(w+24); card(c, x, top, w, H); hh = 0
                if hd: P(c, hd, x+12, top+8, w-24, 56, 32, COL[k[0]] if k else TERRA, True, "c"); hh = 56
                P(c, body, x+18, top+hh+6, w-36, H-hh-14, s.get("bs", 31 if s.get("fig") else 38), INK, False, "c", 1.4)
    def ex(c, s):
        frame(c, s["t"], s["p"], s["q"]); card(c, 44, 216, 560, 456)
        if s.get("fig"):
            wk = s.get("work"); fh = 428 if not wk else s.get("fh", 270); figure(c, s["fig"], 64, 230, 520, fh)
            if wk: P(c, wk, 60, 230+fh+4, 528, 424-fh, 36, INK, False, "c")
        else: P(c, s["work"], 60, 226, 528, 436, 38, INK, False, "c", 1.5)
        n = len(s["steps"]); st = min(96, 330/n)
        for i, x in enumerate(s["steps"]): badge(c, 656, 250+i*st, str(i+1)); P(c, x, 700, 250+i*st-st/2+2, 536, st-4, 29)
        ay = 216+n*st+8; card(c, 626, ay, 610, 672-ay, GREEN, hexc("EAF4EA")); P(c, s["a"], 640, ay+2, 582, 668-ay, 42, GREEN, True, "c")
    def notes(c):
        frame(c, "Key Notes · Copy These", me["pages"].split("–")[0]); card(c, 58, 148, 1164, 528, GOLD); st = min(100, 500/len(M.NOTES))
        for i, (b, r) in enumerate(M.NOTES): c.arc(92, 162+i*st+st/2, 8, 0, 6.3); fill(c, TERRA); P(c, f"{b} {r}", 116, 162+i*st, 1080, st-4, 33)
    def chk(c, ans):
        frame(c, "Check Yourself · Answers" if ans else "Check Yourself", M.CHK[0][1], None if ans else "Try these in your notebook. Then look at the next slide.")
        for i, (q, p, wk, a) in enumerate(M.CHK):
            y, h = (150+i*264, 246) if ans else (216+i*232, 216); card(c, 58, y, 1164, h, GREEN if ans else TAN); badge(c, 104, y+h/2, str(i+1), GREEN if ans else TERRA)
            P(c, [wk, (a, "g")] if ans else q, 156, y+6, 1044, h-12, 36)
    todo = [cover, ican, words]+[(lambda c, s=s: (learn if "a" not in s else ex)(c, s)) for s in M.S]+[notes, lambda c: chk(c, 0), lambda c: chk(c, 1)]
    d = f"{ROOT}/assets/{lid}"; shutil.rmtree(d+"/slides", ignore_errors=True); os.makedirs(d+"/slides")
    for f in glob.glob(d+"/*.pdf"): os.remove(f)
    pdf = cairo.PDFSurface(f"{d}/Lesson_{lid}_{re.sub('[^A-Za-z0-9]+', '_', me['title'])}_Slides.pdf", 960, 540); pc = cairo.Context(pdf); pc.scale(.75, .75)
    from PIL import Image
    for i, fn in enumerate(todo, 1):
        s = cairo.ImageSurface(cairo.FORMAT_RGB24, 1280, 720); fn(cairo.Context(s)); s.flush()
        Image.frombuffer("RGB", (1280, 720), bytes(s.get_data()), "raw", "BGRX", s.get_stride(), 1).save(f"{d}/slides/s-{i:02d}.jpg", quality=86)
        pc.save(); fn(pc); pc.restore(); pdf.show_page()
    pdf.finish()
    for lv, qs in enumerate(M.Q):   # quiz pictures
        for k, q in enumerate(qs):
            if len(q) > 5:
                w, h = (760, 300) if len(q) < 7 else q[6]; s = cairo.ImageSurface(cairo.FORMAT_RGB24, w*2, h*2); c = cairo.Context(s); c.scale(2, 2); c.set_source_rgb(1, 1, 1); c.paint(); figure(c, q[5], 20, 12, w-40, h-24); s.write_to_png(f"{d}/q{lv+1}-{k+1}.png")

# ---------------------------------------------------------------- video
def vmod(lid, M):
    import vkit
    me = META[lid]; m = types.SimpleNamespace(); sc = []
    sc.append(("title", [("Hey everyone! Welcome back!", "wave", None), (f"Today is Lesson {lid}. {M.VT}. Let's go!", None, None)])); fn = {}
    for v in M.V:
        lines = [(l[0], f"l{i}" if len(l) > 1 and l[1] else None, l[2] if len(l) > 2 else None) for i, l in enumerate(v["say"])]; sc.append((v["id"], lines)); fn[v["id"]] = board_scene(vkit, v)
    T = M.TURN; opts = list(T["o"]); pos = list(zip("ABC", opts))
    sc += [("turn", [(T["say"], None, T.get("sp")), ("Pause the video, and think!", "countdown", None)]), ("answer", [(T["no"], "wrong", None), (T["yes"], "right", None)]),
           ("outro", [("Amazing work, everyone!", "cheer", None), ("Now, go try the quizzes. See you next time!", "wave", None)])]
    m.SCENES = sc; m.SCENE_FN = fn; m.TAG = f"Lesson {lid} · {me['title']}"; m.TITLE = (f"Unit {me['unit']} · Lesson {lid}", M.VT)
    m.TURN = {"q1": T["q1"], "q2": T["q2"], "opts": pos, "wrong": "ABC"[T["w"]], "right": "ABC"[T["r"]], "note": T["note"]}; return m

def board_scene(V, v):
    """Stack on the board: problem lines, figure, then one line for each reveal. A reveal that starts with '!' is the answer box."""
    prob = v.get("prob", []); prob = [prob] if isinstance(prob, str) else prob; rev = [l[1] for l in v["say"] if len(l) > 1 and l[1]]; ps = v.get("ps", 34)
    cues = [f"l{i}" for i, l in enumerate(v["say"]) if len(l) > 1 and l[1]]; cache = {}
    def fn(c, t, sc):
        V.heading(c, v["head"], t, sc); y = V.BY0+72; bot = V.BY1-14; a0 = V.ease((t-sc["start"]-.2)*3)
        for p in prob: hh = ps*(1.75 if "{" in p else 1.4); V.T(c, p, 454, y+hh/2+ps*.35, ps, INK, alpha=a0, maxw=800); y += hh
        rh = [78 if r[0] == "!" else 62 if "{" in r else 52 for r in rev]; fh = bot-y-sum(rh)-10
        if v.get("fig"):
            if "f" not in cache:
                s = cairo.ImageSurface(cairo.FORMAT_ARGB32, 820, max(40, int(fh))); figure(cairo.Context(s), v["fig"], 24, 4, 772, fh-8); cache["f"] = s
                if fh < 110: print("  small figure:", v["id"], int(fh))
            c.set_source_surface(cache["f"], 44, int(y)+4); c.paint_with_alpha(a0); y += fh+6
        else: y += max(0, fh)/2
        for r, cue, hh in zip(rev, cues, rh):
            k = V.since(t, V.cue_time(sc, cue))
            if k > 0:
                if r[0] == "!":
                    tx = r[1:]; w = min(R_w(c, tx, 42), 760); z = .6+.4*V.back(min(1, k*2.5)); c.save(); V.scale_at(c, 454, y+hh/2, z); V.rrect(c, 454-w/2-26, y+5, w+52, hh-10, 18); c.set_source_rgb(.92, .97, .92); c.fill_preserve(); c.set_source_rgb(*GREEN); c.set_line_width(3); c.stroke(); V.T(c, tx, 454, y+hh/2+15, 42, GREEN, maxw=760); c.restore()
                else:
                    col = INK
                    if len(r) > 2 and r[1] == "|": col = COL[r[0]]
                    tx = r[2:] if len(r) > 2 and r[1] == "|" else r; V.T(c, tx, 454, y+hh/2+12+14*(1-V.ease(k*3)), 35, col, alpha=V.ease(k*3), maxw=800)
            y += hh
    return fn
R_w = lambda c, s, z: width(c, s, z)

_K = _W = None
def voice(lid, M):
    global _K, _W
    import numpy as np, soundfile as sf, difflib
    if not _K:
        from kokoro_onnx import Kokoro; import sherpa_onnx
        _K = Kokoro(VOICES+"/kokoro-v1.0.onnx", VOICES+"/voices-v1.0.bin"); b = VOICES+"/sherpa-onnx-whisper-small.en/small.en-"
        _W = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=b+"encoder.int8.onnx", decoder=b+"decoder.int8.onnx", tokens=b+"tokens.txt", num_threads=2)
    S = vmod(lid, M).SCENES; out = f"{WORK}/{lid}"; os.makedirs(out, exist_ok=True); SR = 24000; t = .6; audio = [np.zeros(int(.6*SR), np.float32)]; tl = []; bad = 0
    cp = out+"/cache.npz"; cache = dict(np.load(cp)) if os.path.exists(cp) else {}; new = {}
    norm = lambda s: re.sub(r"[^a-z ]", "", speak(re.sub(r"(?<![{\d/])(\d+)/(\d+)", r" {\1/\2}", s)).lower().replace("-", " ")).split()
    hom = {"to": "two", "too": "two", "for": "four", "ate": "eight", "won": "one", "by": "by", "hole": "whole", "some": "sum", "ok": "okay"}
    for sid, lines in S:
        scn = {"id": sid, "start": t, "lines": []}
        for cap, cue, sp in lines:
            sp = sp or speak(cap); key = sp
            if key in cache: a = cache[key]
            else:
                a, _ = _K.create(sp, voice="am_echo", speed=1.0, lang="en-us"); a = a.astype(np.float32); nz = np.where(np.abs(a) > .01)[0]; a = a[max(0, nz[0]-600): nz[-1]+1200]
                x = np.interp(np.arange(0, len(a), SR/16000), np.arange(len(a)), a).astype(np.float32); st = _W.create_stream(); st.accept_waveform(16000, x); _W.decode_stream(st); h = st.result.text
                fx = lambda L: [hom.get(w, w) for w in L]; q = difflib.SequenceMatcher(None, fx(norm(sp)), fx(norm(h))).ratio()
                if q < .9: bad += 1; print(f"   {lid} {q:.2f} SAID {sp} | HEARD {h.strip()}")
            new[key] = a; d = len(a)/SR; scn["lines"].append(dict(start=t, end=t+d, caption=cap, cue=cue, spoken=sp)); g = .35+(4.2 if cue == "countdown" else 0); audio += [a, np.zeros(int(g*SR), np.float32)]; t += d+g
        audio.append(np.zeros(int(.7*SR), np.float32)); t += .7; scn["end"] = t; tl.append(scn)
    v = np.concatenate(audio); sf.write(out+"/voice.wav", v/max(1e-6, np.abs(v).max())*.89, SR); json.dump({"duration": t+.6, "scenes": tl}, open(out+"/timeline.json", "w")); np.savez(cp, **new)
    subprocess.run([sys.executable, HERE+"/mix.py", out], check=True, stdout=subprocess.DEVNULL); print(lid, "voice", round(t, 1), "s, lines to check:", bad)

def video(lid, M, stills=False):
    import vkit
    out = f"{WORK}/{lid}"; L = vmod(lid, M); vkit._bg = None; vkit.init(out, L); s = cairo.ImageSurface(cairo.FORMAT_RGB24, 1280, 720); c = cairo.Context(s)
    if stills:
        from PIL import Image
        ims = []
        for sc in vkit.tl["scenes"]:
            if sc["id"] in ("title", "outro", "turn"): continue
            tt = sc["end"]-.9; vkit.frame(c, tt, int(tt*24)); s.flush(); ims.append(Image.frombuffer("RGB", (1280, 720), bytes(s.get_data()), "raw", "BGRX", s.get_stride(), 1).resize((760, 428)))
        S = Image.new("RGB", (760*2, 428*math.ceil(len(ims)/2)))
        for i, im in enumerate(ims): S.paste(im, (760*(i % 2), 428*(i//2)))
        S.save(f"{out}/stills.jpg", quality=88); return
    d = f"{ROOT}/assets/{lid}"; n = int(vkit.DUR*24)
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", "1280x720", "-r", "24", "-i", "-", "-i", out+"/mix.wav", "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-shortest", "-movflags", "+faststart", d+"/video.mp4"], stdin=subprocess.PIPE)
    for i in range(n): vkit.frame(c, i/24, i); s.flush(); ff.stdin.write(s.get_data())
    ff.stdin.close(); assert ff.wait() == 0
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "3.2", "-i", d+"/video.mp4", "-frames:v", "1", "-vf", "scale=960:-1", "-q:v", "3", d+"/poster.jpg"], check=True); print(lid, "video", n//24, "s", round(os.path.getsize(d+"/video.mp4")/1e6, 1), "MB", flush=True)

# ---------------------------------------------------------------- checks
NUM = r"(?:\d[\d,]*)?\{\d+/\d+\}|\d[\d,]*(?:\.\d+)?"
def ev(s):
    s = s.strip().replace("$", "")
    if not re.search(r"\d", s): return None
    def one(m):
        x = m[0].replace(",", ""); k = re.fullmatch(r"(\d+)?\{(\d+)/(\d+)\}", x)
        return f"(F({k[1] or 0})+F({k[2]},{k[3]}))" if k else f"F('{x}')"
    try: return eval(re.sub(NUM, one, s).replace("÷", "/").replace("×", "*").replace("−", "-"), {"F": F})
    except Exception: return None
def eqs(s):
    """Every a = b (= c) statement in a text must be true."""
    bad = []
    for run in re.findall(r"[\d.,{}/()÷×+−=$ ]*=[\d.,{}/()÷×+−=$ ]*", re.sub(r"\.(?= |$)|  +|, ", " ; ", s)):
        v = [ev(p.strip(" .,")) for p in run.split("=")]; v = [x for x in v if x is not None]
        if len(v) > 1 and len(set(v)) > 1: bad.append(run.strip())
    return bad
def texts(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for v in o.values(): yield from texts(v)
    elif isinstance(o, (list, tuple)):
        for v in o: yield from texts(v)
def check(lid, M):
    er = []; say = lambda *a: er.append(" ".join(map(str, a))); keys = {s["k"] for s in M.S}; vids = {v["id"] for v in M.V}
    lo, hi = map(int, META[lid]["pages"].split("–"))
    for t in texts([M.S, M.NOTES, M.CHK, M.WORDS, M.V, M.TURN["yes"], M.TURN["note"]]):
        for b in eqs(t): say("FALSE EQUATION", b)
        if "—" in t: say("EM DASH", t)
        if re.fullmatch(r"\d+/\d+", t): continue   # a value inside a figure
        if re.search(r"(?<![\d{/])\d+/\d+(?![\d}])", re.sub(r"\{[^}]*\}", "", t)): say("FLAT FRACTION", t)
    assert len(M.Q) == 3 and all(len(x) == 5 for x in M.Q), "need 3 x 5 questions"; seen = set()
    for lv, qs in enumerate(M.Q):
        for k, q in enumerate(qs):
            w = f"Q{lv+1}.{k+1}"; qt, o, why, p, key = q[:5]
            if key not in keys: say(w, "bad slide key", key)
            if not lo <= p <= hi: say(w, "page out of lesson", p)
            if len(set(o)) != len(o) or len(o) < 3: say(w, "options repeat or too few")
            if qt in seen: say(w, "repeated question")
            seen.add(qt)
            vals = [ev(x) if re.fullmatch(r"[\d.,{}/$ ]+", x) else ev(re.match(r"[\d.,{}/$]+", x)[0]) if re.match(r"[\d$]|\{", x) and not re.search("[=÷×+−]", x) else None for x in o]
            nn = [(v, re.sub(r"[\d.,{}/$]+", "", x)) for v, x in zip(vals, o) if v is not None]
            if len(set(nn)) != len(nn) and not M.__dict__.get("EQOK", set()) & {w}: say(w, "two options have the same value:", o)
            for b in eqs(why): say(w, "FALSE EQUATION in why:", b)
            for b in (eqs(o[0]) if w not in getattr(M, "FALSE_OK", ()) else []): say(w, "correct option is a false equation:", b)
            if vals[0] is not None and re.fullmatch(r"[\d.,{}/$]+( [A-Za-z° ]{1,22})?", o[0]) and not any(ev(n) == vals[0] for n in re.findall(NUM, why)): say(w, "answer", o[0], "is not in the explanation:", why)
            m = re.search(r"(?:What is|Find|quotient of|sum of|product of|Solve)\s+([\d.,{}/()÷×+−$ ]+[\d}])\s*[?.]", qt)
            if m and vals[0] is not None and ev(m[1]) is not None and ev(m[1]) != vals[0]: say(w, "WRONG ANSWER", m[1], o[0])
            for t in (qt, why, *o):
                if "—" in t or re.search(r"(?<![\d{/])\d+/\d+(?![\d}])", re.sub(r"\{[^}]*\}", "", t)): say(w, "style", t)
    for s in M.S:
        if "v" in s and s["v"] not in vids: say("bad video link", s["v"])
    print(lid, "OK" if not er else "\n  "+"\n  ".join(er)); return not er

# ---------------------------------------------------------------- data.js
def data(lid, M):
    me = META[lid]; a = f"assets/{lid}"; J = lambda o: json.dumps(o, ensure_ascii=False); tl = json.load(open(f"{WORK}/{lid}/timeline.json")); T = {s["id"]: round(s["start"], 1) for s in tl["scenes"]}
    n = len(glob.glob(f"{ROOT}/{a}/slides/*.jpg")); idx = {s["k"]: i+4 for i, s in enumerate(M.S)}; sl = {s["k"]: s for s in M.S}; rnd = random.Random(lid); lv_out = []
    for lv, qs in enumerate(M.Q):
        order = [0, 1, 2, 3]; rnd.shuffle(order); order.append(rnd.choice(order[:3])); rows = []
        for k, q in enumerate(qs):
            qt, o, why, p, key = q[:5]; wr = list(o[1:]); rnd.shuffle(wr); pos = order[k] % len(o); wr.insert(pos, o[0]); s = sl[key]; vid = s.get("v") or (key if key in T else M.V[0]["id"])
            d = dict(q=qt, o=wr, a=pos, why=why, p=p, ex=[idx[key], f"{s['t']} · p. {s['p']}"], t=T[vid])
            if len(q) > 5: d["img"] = f"{a}/q{lv+1}-{k+1}.png"
            rows.append("        "+J(d))
        lv_out.append("      [\n"+",\n".join(rows)+"\n      ]")
    pdf = os.path.basename(glob.glob(f"{ROOT}/{a}/*_Slides.pdf")[0])
    e = f'''  {{ id: "{lid}", unit: {me["unit"]}, week: {me["week"]}, title: {J(me["title"])}, pages: "{me["pages"]}", published: true,
    ican: {J("I can "+M.ICAN)},
    video: "{a}/video.mp4", poster: "{a}/poster.jpg",
    slides: Array.from({{ length: {n} }}, (_, i) => `{a}/slides/s-${{String(i + 1).padStart(2, "0")}}.jpg`),
    pdf: "{a}/{pdf}",
    words: {J([list(w) for w in M.WORDS])},
    notes: {J([f"{b} {r}" for b, r in M.NOTES])},
    quizzes: [
'''+",\n".join(lv_out)+"\n    ] }"
    f = ROOT+"/data.js"; s = open(f).read(); i = s.index(f'  {{ id: "{lid}",'); m = re.search(r',\n  \{ id: "|\n\];', s[i:]); open(f, "w").write(s[:i]+e+s[i+m.start():]); print(lid, "published")

if __name__ == "__main__":
    cmd, ids = sys.argv[1], sys.argv[2:] or sorted((os.path.basename(f)[1:-3].replace("_", "-") for f in glob.glob(HERE+"/lessons/L*.py")), key=lambda x: tuple(map(int, x.split("-")))); ok = True
    for lid in ids:
        M = load(lid)
        if cmd == "stills": video(lid, M, True)
        else: ok = {"check": check, "slides": slides, "voice": voice, "video": video, "data": data}[cmd](lid, M) is not False and ok
    sys.exit(not ok)
