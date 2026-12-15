"""Shared drawing helpers (cairo) for number lines — used by the slides and the video."""
import cairocffi as cairo

TERRA = (0xA5/255, 0x5F/255, 0x34/255)
DARK = (0x8A/255, 0x4E/255, 0x2B/255)
TAN = (0xD8/255, 0xB8/255, 0x98/255)
INK = (0x33/255, 0x2B/255, 0x26/255)
GREY = (0x5A/255, 0x59/255, 0x57/255)
POS = (0x1E/255, 0x6F/255, 0xB8/255)   # positive = blue
NEG = (0xC6/255, 0x28/255, 0x28/255)   # negative = red
ZERO = (0x5A/255, 0x59/255, 0x57/255)
WHITE = (1, 1, 1)
FONT = "Lexend"


def col(n):
    return POS if n > 0 else NEG if n < 0 else ZERO


def text(ctx, s, x, y, size, color=INK, bold=True, anchor="c", font=FONT):
    ctx.select_font_face(font, cairo.FONT_SLANT_NORMAL,
                         cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(size)
    xb, yb, w, h, xa, ya = ctx.text_extents(s)
    if anchor == "c":
        x = x - w / 2 - xb
    elif anchor == "r":
        x = x - w - xb
    ctx.move_to(x, y + h / 2 if False else y)
    ctx.set_source_rgb(*color)
    ctx.show_text(s)


def number_line(ctx, x0, x1, y, lo, hi, dots=(), dot_alpha=1.0, label_size=30,
                color_labels=True, highlight=None, lw=5, every=1):
    """Horizontal number line from lo..hi between x0 and x1. Returns pos(n)->x."""
    pad = 40
    step = (x1 - x0 - 2 * pad) / (hi - lo)
    pos = lambda n: x0 + pad + (n - lo) * step
    ctx.set_source_rgb(*INK)
    ctx.set_line_width(lw)
    ctx.move_to(x0 + 14, y); ctx.line_to(x1 - 14, y); ctx.stroke()
    for sx, d in ((x0, 1), (x1, -1)):  # arrowheads
        ctx.move_to(sx, y); ctx.line_to(sx + d * 26, y - 14); ctx.line_to(sx + d * 26, y + 14)
        ctx.close_path(); ctx.fill()
    for n in range(lo, hi + 1):
        x = pos(n)
        if n % every: continue
        ctx.set_source_rgb(*INK); ctx.set_line_width(lw * 0.7)
        h = 20 if n == 0 else 14
        ctx.move_to(x, y - h); ctx.line_to(x, y + h); ctx.stroke()
        c = col(n) if color_labels else INK
        if n % every: continue
        text(ctx, str(n).replace("-", "−"), x, y + 34 + label_size * 0.6, label_size, c)
    for i, n in enumerate(dots):
        a = dot_alpha[i] if isinstance(dot_alpha, (list, tuple)) else dot_alpha
        if a <= 0:
            continue
        r = 15 * (0.6 + 0.4 * min(1, a * 1.3))
        ctx.set_source_rgba(*col(n), min(1, a))
        ctx.arc(pos(n), y, r, 0, 6.2832); ctx.fill()
    return pos


def vertical_line(ctx, x, y0, y1, lo, hi, labels=None, dots=(), label_size=26, every=1):
    """Vertical number line, lo at bottom (y1) and hi at top (y0)."""
    pad = 30
    step = (y1 - y0 - 2 * pad) / (hi - lo)
    pos = lambda n: y1 - pad - (n - lo) * step
    ctx.set_source_rgb(*INK); ctx.set_line_width(5)
    ctx.move_to(x, y0 + 14); ctx.line_to(x, y1 - 14); ctx.stroke()
    for sy, d in ((y0, 1), (y1, -1)):
        ctx.move_to(x, sy); ctx.line_to(x - 14, sy + d * 26); ctx.line_to(x + 14, sy + d * 26)
        ctx.close_path(); ctx.fill()
    for n in range(lo, hi + 1, every):
        yy = pos(n)
        ctx.set_line_width(3.5); ctx.set_source_rgb(*INK)
        ctx.move_to(x - 14, yy); ctx.line_to(x + 14, yy); ctx.stroke()
        lab = (labels or {}).get(n, str(n).replace("-", "−"))
        text(ctx, lab, x - 26, yy + label_size * 0.35, label_size, col(n), anchor="r")
    for n in dots:
        ctx.set_source_rgb(*col(n)); ctx.arc(x, pos(n), 14, 0, 6.2832); ctx.fill()
    return pos


def png_number_line(path, lo, hi, dots=(), w=1600, h=230, label_size=34, every=1):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h)
    c = cairo.Context(s)
    number_line(c, 20, w - 20, 80, lo, hi, dots, label_size=label_size, every=every)
    s.write_to_png(path)


def coord_plane(ctx, cx, cy, unit, lo=-5, hi=5, points=(), quad_labels=False, label_size=20, grid_alpha=1.0, quad_alpha=1.0):
    """Coordinate plane centred at (cx, cy); unit = pixels per 1. points: (x, y, label, color[, alpha]).
    Returns (px, py) converters."""
    px = lambda x: cx + x * unit
    py = lambda y: cy - y * unit
    ctx.set_source_rgba(0.85, 0.78, 0.70, grid_alpha); ctx.set_line_width(1.5)
    for n in range(lo, hi + 1):
        ctx.move_to(px(n), py(lo)); ctx.line_to(px(n), py(hi)); ctx.stroke()
        ctx.move_to(px(lo), py(n)); ctx.line_to(px(hi), py(n)); ctx.stroke()
    if quad_labels and quad_alpha > 0:
        for name, qx, qy in (("II", -1, 1), ("I", 1, 1), ("III", -1, -1), ("IV", 1, -1)):
            ctx.set_source_rgba(*TERRA, 0.18 * quad_alpha)
            ctx.rectangle(px(0) if qx > 0 else px(lo), py(hi) if qy > 0 else py(0), (hi if qx > 0 else -lo) * unit, (hi if qy > 0 else -lo) * unit); ctx.fill()
            text(ctx, "Quadrant " + name, px(qx * (hi - lo) / 4), py(qy * (hi - lo) * 0.43) + 10, label_size + 8, DARK)
    ctx.set_source_rgb(*INK); ctx.set_line_width(3.5)
    ctx.move_to(px(lo) - 14, py(0)); ctx.line_to(px(hi) + 14, py(0)); ctx.stroke()
    ctx.move_to(px(0), py(lo) + 14); ctx.line_to(px(0), py(hi) - 14); ctx.stroke()
    for (ax, ay, dx, dy) in ((px(hi) + 24, py(0), -1, 0), (px(lo) - 24, py(0), 1, 0), (px(0), py(hi) - 24, 0, 1), (px(0), py(lo) + 24, 0, -1)):
        ctx.move_to(ax, ay)
        if dx: ctx.line_to(ax + dx * 14, ay - 8); ctx.line_to(ax + dx * 14, ay + 8)
        else: ctx.line_to(ax - 8, ay + dy * 14); ctx.line_to(ax + 8, ay + dy * 14)
        ctx.close_path(); ctx.fill()
    text(ctx, "x", px(hi) + 34, py(0) + 8, label_size + 4, INK, anchor="l")
    text(ctx, "y", px(0) + 10, py(hi) - 22, label_size + 4, INK, anchor="l")
    for n in range(lo, hi + 1):
        if n == 0: continue
        text(ctx, str(n).replace("-", "−"), px(n), py(0) + label_size + 8, label_size, GREY, bold=False)
        text(ctx, str(n).replace("-", "−"), px(0) - 10, py(n) + label_size * 0.35, label_size, GREY, bold=False, anchor="r")
    text(ctx, "0", px(0) - 10, py(0) + label_size + 6, label_size, GREY, bold=False, anchor="r")
    for p in points:
        x, y, lab, colr = p[:4]; a = p[4] if len(p) > 4 else 1
        if a <= 0: continue
        ctx.set_source_rgba(*colr, min(1, a)); ctx.new_sub_path(); ctx.arc(px(x), py(y), 9 + 3 * min(1, a), 0, 6.2832); ctx.fill()
        side = p[5] if len(p) > 5 else "r"
        if lab: text(ctx, lab, px(x) + (14 if side == "r" else -14), py(y) - 12, label_size + 6, colr, anchor="l" if side == "r" else "r")
    return px, py
