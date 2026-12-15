"""Video kit: shared drawing, cartoon Mr. Ramsey, generic scenes, frame + captions.
Call init(dir, lesson_module) before rendering. A lesson module provides SCENES (script), TAG ("Lesson 4-2 · ..."),
TITLE (top, main), TURN (your-turn question) and SCENE_FN for its own scenes."""
import json, math, sys, os
import cairocffi as cairo
sys.path.insert(0, os.path.dirname(__file__))
import draw as D
import rich as R

W, H, FPS = 1280, 720, 24
LOGO = cairo.ImageSurface.create_from_png(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "logo_small.png"))
BG = (0xF5/255, 0xF0/255, 0xEA/255)
TERRA, DARK, GOLD, INK = D.TERRA, R.DEEP, (0xC9/255, 0xA2/255, 0x27/255), D.INK
GREEN = (0x2E/255, 0x7D/255, 0x32/255)
SKIN = (0.40, 0.26, 0.17); SKIN_D = (0.32, 0.20, 0.13)
HAIR = (0.09, 0.07, 0.06)
SUIT = (0.67, 0.71, 0.77); SUIT_D = (0.55, 0.59, 0.66)
TIE = (0.13, 0.17, 0.33); TIE_S = (0.86, 0.72, 0.30)
BX0, BY0, BX1, BY1 = 28, 88, 880, 604  # board
D.TAN = (0xD8/255, 0xB8/255, 0x98/255)
tl = None; mouth = []; L = None; DUR = 0


def init(d, lesson_mod):
    global tl, mouth, L, DUR
    tl = json.load(open(d + "/timeline.json")); mouth[:] = json.load(open(d + "/mouth.json"))
    DUR = tl["duration"]; L = lesson_mod

# ------------------------------------------------------------------ helpers
def ease(x):
    x = max(0, min(1, x)); return 1 - (1 - x) ** 3


def back(x):  # overshoot ease for pops
    x = max(0, min(1, x)); c = 1.70158
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2


def rrect(c, x, y, w, h, r):
    c.new_sub_path()
    c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
    c.close_path()


def T(c, s, x, y, size, color=INK, bold=True, anchor="c", alpha=1.0, maxw=None):
    return R.rich(c, s, x, y, size, color, bold, anchor, alpha, maxw=maxw)


def wrap(c, s, size, maxw): return R.wrap(c, s, size, maxw)


def scale_at(c, x, y, s):
    c.translate(x, y); c.scale(s, s); c.translate(-x, -y)


def scene_at(t):
    for sc in tl["scenes"]:
        if sc["start"] <= t < sc["end"]: return sc
    return tl["scenes"][-1] if t >= tl["scenes"][-1]["start"] else tl["scenes"][0]


def cue_time(sc, cue, which="start"):
    for ln in sc["lines"]:
        if ln["cue"] == cue: return ln[which]
    return None


def since(t, t0):
    return -1 if t0 is None else t - t0


# ------------------------------------------------------------------ teacher
def teacher(c, t, fi, sc):
    cx, fy = 1080, 632
    m = mouth[fi] if fi < len(mouth) else 0
    talking = m > 0.08
    hop = 0
    for cue in ("right", "cheer"):
        for s_ in tl["scenes"]:
            tt = cue_time(s_, cue)
            if tt is not None and 0 <= t - tt - 0.3 < 1.0:
                hop = max(hop, abs(math.sin((t - tt - 0.3) * math.pi * 2)) * 38)
    bob = math.sin(t * 6) * 2.5 if talking else math.sin(t * 1.5) * 1.5
    c.save(); c.translate(cx, fy - hop + bob)
    # shadow
    c.save(); c.translate(0, hop - bob); c.scale(1, 0.18); c.set_source_rgba(0, 0, 0, 0.15 * (1 - hop / 60))
    c.arc(0, 0, 95, 0, 2 * math.pi); c.fill(); c.restore()
    # legs + shoes
    c.set_source_rgb(*SUIT_D)
    for lx in (-38, 8): rrect(c, lx, -170, 32, 160, 10); c.fill()
    c.set_source_rgb(0.22, 0.13, 0.08)
    for lx in (-48, 6): rrect(c, lx, -18, 46, 20, 9); c.fill()
    # gesture state
    wave = pointing = False
    for ln in sc["lines"]:
        if ln["cue"] == "wave" and ln["start"] <= t < ln["end"] + 0.4: wave = True
    for ln in sc["lines"]:
        if ln["cue"] not in (None, "wave", "cheer", "countdown") and ln["start"] <= t < ln["start"] + 2.2: pointing = True
    if sc["id"] in ("graph", "turn") and talking: pointing = True
    cheer = any(ln["cue"] in ("cheer", "right") and ln["start"] <= t < ln["end"] for ln in sc["lines"])
    # back arm (right side of body = viewer's right)
    def arm(sx, sy, ex, ey, hx, hy):
        c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND)
        c.set_source_rgb(*SUIT); c.set_line_width(30)
        c.move_to(sx, sy); c.line_to(ex, ey); c.line_to(hx, hy); c.stroke()
        c.set_source_rgb(1, 1, 1); c.arc(hx, hy, 15, 0, 2 * math.pi); c.fill()  # cuff
        c.set_source_rgb(*SKIN); c.arc(hx + (hx - ex) * 0.14, hy + (hy - ey) * 0.14, 19, 0, 2 * math.pi); c.fill()
    if wave or cheer:
        a = math.sin(t * 10) * 0.35
        arm(62, -318, 108, -385, 108 + 40 * math.sin(a), -450)
    else:
        arm(62, -318, 82, -240, 76, -170)
    # torso jacket
    c.set_source_rgb(*SUIT)
    c.move_to(-75, -330); c.line_to(75, -330); c.line_to(82, -160); c.line_to(-82, -160); c.close_path(); c.fill()
    # shirt + tie
    c.set_source_rgb(1, 1, 1); c.move_to(-30, -332); c.line_to(30, -332); c.line_to(0, -230); c.close_path(); c.fill()
    c.set_source_rgb(*TIE); c.move_to(-9, -322); c.line_to(9, -322); c.line_to(13, -228); c.line_to(0, -212); c.line_to(-13, -228); c.close_path(); c.fill()
    c.save(); c.move_to(-9, -322); c.line_to(9, -322); c.line_to(13, -228); c.line_to(0, -212); c.line_to(-13, -228); c.close_path(); c.clip()
    c.set_source_rgb(*TIE_S); c.set_line_width(4)
    for k in range(8): c.move_to(-20, -330 + k * 16); c.line_to(20, -315 + k * 16); c.stroke()
    c.restore()
    # lapels
    c.set_source_rgb(*SUIT_D)
    c.move_to(-34, -332); c.line_to(-8, -232); c.line_to(-28, -262); c.line_to(-52, -300); c.close_path(); c.fill()
    c.move_to(34, -332); c.line_to(8, -232); c.line_to(28, -262); c.line_to(52, -300); c.close_path(); c.fill()
    c.set_source_rgb(*SUIT_D); c.arc(0, -200, 4, 0, 2 * math.pi); c.fill(); c.arc(0, -178, 4, 0, 2 * math.pi); c.fill()
    # front arm (viewer's left) - points at board
    if pointing:
        arm(-62, -318, -128, -300, -190, -318)
        c.set_source_rgb(*SKIN); c.set_line_width(9); c.set_line_cap(cairo.LINE_CAP_ROUND)
        c.move_to(-200, -320); c.line_to(-222, -326); c.stroke()
    elif cheer:
        a = math.sin(t * 10 + 1) * 0.35
        arm(-62, -318, -108, -385, -108 - 40 * math.sin(a), -450)
    else:
        arm(-62, -318, -82, -240, -76, -170)
    # neck + head
    c.set_source_rgb(*SKIN_D); rrect(c, -18, -360, 36, 34, 8); c.fill()
    hx, hy = 0, -412
    c.set_source_rgb(*SKIN)
    for ex in (-58, 58): c.arc(hx + ex, hy + 6, 13, 0, 2 * math.pi); c.fill()
    c.save(); c.translate(hx, hy); c.scale(1, 1.08); c.arc(0, 0, 58, 0, 2 * math.pi); c.restore(); c.fill()
    # hair (short, neat)
    c.set_source_rgb(*HAIR)
    c.save(); c.translate(hx, hy); c.scale(1, 1.08)
    c.arc(0, 0, 59, math.pi * 1.05, math.pi * 1.95); c.line_to(52, -14); c.curve_to(30, -40, -30, -40, -52, -14); c.close_path(); c.fill()
    c.restore()
    # eyes (blink)
    blink = (t % 4.1) < 0.12
    look = -3 if pointing else 0
    for ex in (-21, 21):
        if blink:
            c.set_source_rgb(*HAIR); c.set_line_width(3); c.move_to(hx + ex - 9, hy - 4); c.line_to(hx + ex + 9, hy - 4); c.stroke()
        else:
            c.set_source_rgb(1, 1, 1); c.save(); c.translate(hx + ex, hy - 4); c.scale(1, 1.15); c.arc(0, 0, 10, 0, 2 * math.pi); c.restore(); c.fill()
            c.set_source_rgb(0.12, 0.08, 0.05); c.arc(hx + ex + look, hy - 3, 5.5, 0, 2 * math.pi); c.fill()
            c.set_source_rgb(1, 1, 1); c.arc(hx + ex + look + 2, hy - 5, 1.8, 0, 2 * math.pi); c.fill()
    # brows
    lift = 4 if (talking and math.sin(t * 3) > 0.6) else 0
    c.set_source_rgb(*HAIR); c.set_line_width(5); c.set_line_cap(cairo.LINE_CAP_ROUND)
    for ex in (-21, 21):
        c.move_to(hx + ex - 11, hy - 20 - lift); c.curve_to(hx + ex - 4, hy - 26 - lift, hx + ex + 4, hy - 26 - lift, hx + ex + 11, hy - 21 - lift); c.stroke()
    # nose
    c.set_source_rgb(*SKIN_D); c.set_line_width(3.5)
    c.move_to(hx - 6, hy + 14); c.curve_to(hx - 3, hy + 19, hx + 3, hy + 19, hx + 6, hy + 14); c.stroke()
    # mouth
    op = m * 16 if talking else 0
    c.set_source_rgb(0.30, 0.08, 0.08)
    c.move_to(hx - 20, hy + 28); c.curve_to(hx - 10, hy + 36 + op * 1.4, hx + 10, hy + 36 + op * 1.4, hx + 20, hy + 28)
    c.curve_to(hx + 8, hy + 31, hx - 8, hy + 31, hx - 20, hy + 28); c.close_path(); c.fill_preserve()
    c.save(); c.clip(); c.set_source_rgb(1, 1, 1); c.rectangle(hx - 20, hy + 26, 40, 7); c.fill(); c.restore()
    c.restore()


# ------------------------------------------------------------------ board scenes
def board(c):
    c.set_source_rgba(0, 0, 0, 0.08); rrect(c, BX0 + 4, BY0 + 6, BX1 - BX0, BY1 - BY0, 22); c.fill()
    c.set_source_rgb(1, 1, 1); rrect(c, BX0, BY0, BX1 - BX0, BY1 - BY0, 22); c.fill()
    c.set_source_rgb(0xD8/255, 0xB8/255, 0x98/255); c.set_line_width(3); rrect(c, BX0, BY0, BX1 - BX0, BY1 - BY0, 22); c.stroke()


def heading(c, s, t, sc):
    a = ease((t - sc["start"]) * 3)
    T(c, s, (BX0 + BX1) / 2, BY0 + 54 - 20 * (1 - a), 36, TERRA, alpha=a, maxw=800)


def pop_dot(c, x, y, r, col, k):
    if k <= 0: return
    c.set_source_rgb(*col); c.new_sub_path(); c.arc(x, y, r * back(min(1, k * 3)), 0, 2 * math.pi); c.fill()


def s_title(c, t, sc):
    k = ease((t - 0.2) * 1.5)
    c.save(); scale_at(c, 454, 250, 0.6 + 0.4 * back(min(1, (t - 0.1) * 1.8)))
    c.set_source_surface(LOGO, 454 - 80, 250 - 80 - 40); c.paint_with_alpha(k)
    c.restore()
    T(c, L.TITLE[0], 454, 375, 36, DARK, alpha=ease((t - 0.6) * 2))
    k2 = back(min(1, max(0, (t - 1.0) * 2)))
    c.save(); scale_at(c, 454, 450, max(0.01, k2)); T(c, L.TITLE[1], 454, 470, 52, INK, maxw=790); c.restore()
    T(c, "Grade 5 Math · Hamdan Bin Zayed School", 454, 545, 24, D.GREY, False, alpha=ease((t - 1.6) * 2))


def option(c, x, y, lab, txt, state, k, t):
    shake = 0
    if state == "wrong": shake = math.sin(k * 40) * 8 * max(0, 1 - k * 1.5)
    x += shake
    fill = (1, 1, 1); edge = D.TAN if hasattr(D, "TAN") else (0.85, 0.72, 0.6)
    if state == "wrong": fill = (0.99, 0.91, 0.91); edge = D.NEG
    if state == "right": fill = (0.90, 0.97, 0.90); edge = GREEN
    c.set_source_rgb(*fill); rrect(c, x - 115, y - 60, 230, 120, 20); c.fill()
    c.set_source_rgb(*edge); c.set_line_width(5); rrect(c, x - 115, y - 60, 230, 120, 20); c.stroke()
    T(c, lab, x - 80, y + 14, 30, DARK)
    T(c, txt, x + 8, y + 18, 42, INK, maxw=118)
    if state == "wrong":
        c.set_source_rgba(*D.NEG, ease(k * 4)); c.set_line_width(9)
        c.move_to(x + 70, y - 40); c.line_to(x + 105, y - 5); c.move_to(x + 105, y - 40); c.line_to(x + 70, y - 5); c.stroke()
    if state == "right":
        c.set_source_rgba(*GREEN, ease(k * 4)); c.set_line_width(10); c.set_line_cap(cairo.LINE_CAP_ROUND)
        c.move_to(x + 68, y - 22); c.line_to(x + 82, y - 6); c.line_to(x + 108, y - 44); c.stroke()


def s_turn(c, t, sc, answer=None):
    T(c, "Your Turn!", 454, BY0 + 60, 46, TERRA)
    T(c, L.TURN["q1"], 454, 212, 32, INK, False, maxw=800)
    T(c, L.TURN["q2"], 454, 268, 40, INK, maxw=800)
    st = {"A": None, "B": None, "C": None}; ks = {}
    if answer:
        kw = since(t, cue_time(answer, "wrong")); kr = since(t, cue_time(answer, "right"))
        if kw > 0.35: st[L.TURN["wrong"]] = "wrong"; ks[L.TURN["wrong"]] = kw - 0.35
        if kr > 0.3: st[L.TURN["right"]] = "right"; ks[L.TURN["right"]] = kr - 0.3
    for (lab, txt), x in zip(L.TURN["opts"], (214, 454, 694)):
        option(c, x, 390, lab, txt, st[lab], ks.get(lab, 0), t)
    if answer is None:
        tend = cue_time(sc, "countdown", "end")
        if tend is not None and t > tend + 0.4:
            n = 3 - int(t - tend - 0.4)
            if n >= 1:
                f = (t - tend - 0.4) % 1
                c.set_source_rgb(*GOLD); c.arc(454, 535, 44 * back(min(1, f * 4)), 0, 2 * math.pi); c.fill()
                T(c, str(n), 454, 552, 50, (1, 1, 1))
    else:
        kr = since(t, cue_time(answer, "right"))
        if kr > 0.3:
            T(c, L.TURN["note"], 454, 540, 34, GREEN, alpha=ease((kr - 0.3) * 3), maxw=800)


def s_outro(c, t, sc):
    k = t - sc["start"]
    c.save(); scale_at(c, 454, 300, max(0.01, back(min(1, k * 2))))
    T(c, "Amazing work,", 454, 280, 64, TERRA); T(c, "everyone!", 454, 360, 64, TERRA)
    c.restore()
    for i in range(7):
        a = i * 0.9 + k * 1.3
        x = 454 + math.cos(a) * 330; y = 320 + math.sin(a) * 170
        star(c, x, y, 16 + 6 * math.sin(k * 5 + i), GOLD)
    T(c, "Now try the quizzes!", 454, 470, 36, DARK, alpha=ease((k - 1.2) * 2))


def star(c, x, y, r, col):
    c.set_source_rgb(*col); c.move_to(x, y - r)
    for i in range(1, 10):
        a = -math.pi / 2 + i * math.pi / 5; rr = r if i % 2 == 0 else r * 0.45
        c.line_to(x + math.cos(a) * rr, y + math.sin(a) * rr)
    c.close_path(); c.fill()



GENERIC = {"title": s_title, "turn": s_turn, "outro": s_outro}


def caption(c, t):
    for sc in tl["scenes"]:
        for ln in sc["lines"]:
            if ln["start"] - 0.05 <= t < ln["end"] + 0.25:
                lines = R.wrap(c, ln["caption"], 28, 1150, False)
                lh = 50 if "{" in ln["caption"] else 40; h = 22 + lh * len(lines)
                c.set_source_rgba(0.13, 0.10, 0.08, 0.86); rrect(c, 40, 706 - h, 1200, h, 16); c.fill()
                for i, s in enumerate(lines):
                    T(c, s, 640, 706 - h + 11 + lh * (i + .5) + 10, 28, (1, 1, 1), bold=False)
                return


_bg = None
def _static():
    global _bg
    if _bg: return _bg
    _bg = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); c = cairo.Context(_bg)
    c.set_source_rgb(*BG); c.paint()
    c.set_source_rgba(*D.TAN, 0.25)
    for gx in range(0, W, 64):
        for gy in range(80, H, 64): c.arc(gx + 32, gy, 3, 0, 2 * math.pi); c.fill()
    c.set_source_rgb(*R.HEAD); c.rectangle(0, 0, W, 66); c.fill()
    c.set_source_rgb(*TERRA); c.rectangle(0, 66, W, 6); c.fill()
    T(c, L.TAG, 30, 44, 30, (1, 1, 1), anchor="l", maxw=1120)
    c.set_source_rgb(1, 1, 1); c.arc(W - 46, 34, 30, 0, 2 * math.pi); c.fill()
    c.save(); c.translate(W - 74, 6); c.scale(56 / LOGO.get_width(), 56 / LOGO.get_width()); c.set_source_surface(LOGO, 0, 0); c.paint(); c.restore()
    board(c); return _bg


def frame(c, t, fi):
    c.set_source_surface(_static(), 0, 0); c.paint()
    sc = scene_at(t)
    c.save(); rrect(c, BX0, BY0, BX1 - BX0, BY1 - BY0, 22); c.clip()
    k = ease((t - sc["start"] + 0.15) * 4)
    if k < 1: c.push_group()
    if sc["id"] == "answer": s_turn(c, t, [s for s in tl["scenes"] if s["id"] == "turn"][0], answer=sc)
    else: (L.SCENE_FN.get(sc["id"]) or GENERIC[sc["id"]])(c, t, sc)
    if k < 1: c.pop_group_to_source(); c.paint_with_alpha(k)
    c.restore(); teacher(c, t, fi, sc); caption(c, t)
