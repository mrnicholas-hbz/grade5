"""Text with stacked fractions, math figures, and number-to-words, shared by slides, videos and quiz pictures.
Write {3/4} for a fraction and 2{3/4} for a mixed number."""
import re, math
import cairocffi as cairo
from fractions import Fraction
TOK = re.compile(r"\{([^{}/]+)/([^{}/]+)\}")
hexc = lambda h: tuple(int(h[i:i+2], 16)/255 for i in (0, 2, 4))
TERRA, HEAD, DEEP, PILL, STRIP = map(hexc, ("A55F34", "5A5957", "43423F", "DCD4CA", "E7DCCA"))
BG, INK, GOLD, GREEN, BLUE, RED, TAN, GREY = map(hexc, ("F5F0EA", "332B26", "C9A227", "2E7D32", "1E6FB8", "C62828", "D8B898", "6B6963"))
WHITE = (1, 1, 1)
COL = {"t": TERRA, "d": DEEP, "g": GREEN, "b": BLUE, "r": RED, "k": INK, "o": GOLD}
PALE = [hexc(x) for x in ("E8A87C", "9CC4E4", "A9D3A5", "F0D38A", "CDB4DB", "F2B5B0", "B8D8D8", "D9C2A7", "C5D6A0", "E4C1F9", "FBC4AB", "BCCCDC")]

def font(c, size, bold=True, face="Lexend"):
    c.select_font_face(face, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL); c.set_font_size(size)

def runs(s, face):   # Josefin Sans has a tiny multiplication sign, so borrow the one from Lexend
    return [(p, "Lexend" if p == "×" else face) for p in re.split("(×)", s) if p] if face.startswith("Jos") else [(s, face)]
def adv(c, s, size, bold, face):
    w = 0
    for p, f in runs(s, face): font(c, size, bold, f); w += c.text_extents(p)[4]
    return w
def show(c, s, x, y, size, bold, face):
    for p, f in runs(s, face): font(c, size, bold, f); c.move_to(x, y); c.show_text(p); x += c.text_extents(p)[4]
    c.new_path(); return x

def width(c, s, size, bold=True, face="Lexend"):
    w = 0; i = 0
    for m in TOK.finditer(s):
        w += adv(c, s[i:m.start()], size, bold, face) + max(adv(c, m[1], size*.76, bold, face), adv(c, m[2], size*.76, bold, face)) + size*.26; i = m.end()
    return w + adv(c, s[i:], size, bold, face)

def rich(c, s, x, y, size, color=INK, bold=True, anchor="c", alpha=1.0, face="Lexend", maxw=None):
    """y = baseline. Returns the width drawn."""
    w = width(c, s, size, bold, face)
    if maxw and w > maxw: size *= maxw/w; w = width(c, s, size, bold, face)
    if anchor == "c": x -= w/2
    elif anchor == "r": x -= w
    c.new_path(); c.set_source_rgba(*color, alpha); i = 0; f = size*.76
    for m in TOK.finditer(s):
        x = show(c, s[i:m.start()], x, y, size, bold, face); wn, wd = adv(c, m[1], f, bold, face), adv(c, m[2], f, bold, face); W = max(wn, wd) + size*.16
        x += size*.05; mid = y - size*.34
        show(c, m[1], x+(W-wn)/2, mid-size*.12, f, bold, face); show(c, m[2], x+(W-wd)/2, mid+size*.14+f*.74, f, bold, face)
        c.rectangle(x, mid-size*.025, W, max(1.2, size*.055)); c.fill(); x += W + size*.05; i = m.end()
    show(c, s[i:], x, y, size, bold, face); return w

def wrap(c, s, size, maxw, bold=True, face="Lexend"):
    out, cur = [], ""
    toks = []
    for wd in s.split():
        if toks and toks[-1].split(" ")[-1] in "×÷+−=": toks[-1] += " " + wd
        else: toks.append(wd)
    for wd in toks:
        t = (cur + " " + wd).strip()
        if cur and width(c, t, size, bold, face) > maxw: out.append(cur); cur = wd
        else: cur = t
    return out + [cur] if cur else out

def para(c, s, x, y, w, h, size, color=INK, bold=False, align="l", face="Lexend", valign="m", lead=None, minsize=11):
    """Fit wrapped text in a box. s: string or list of strings / (string, color)."""
    items = s if isinstance(s, list) else [s]
    while True:
        rows = []
        for it in items:
            t, col, b = (it[0], COL.get(it[1], it[1]), True) if isinstance(it, tuple) else (it, color, bold)
            for r in (wrap(c, t, size, w, b, face) or [""]): rows.append((r, col, b))
        hs = [size*(1.62 if TOK.search(r[0]) else (lead or 1.3)) for r in rows]
        if (sum(hs) <= h and all(width(c, r[0], size, r[2], face) <= w+1 for r in rows)) or size <= minsize: break
        size *= .95
    yy = y + ((h-sum(hs))/2 if valign == "m" else 0)
    for (r, col, b), hh in zip(rows, hs):
        rich(c, r, x if align == "l" else x+w/2, yy + hh/2 + size*.35, size, col, b, align, face=face); yy += hh
    return size

def rr(c, x, y, w, h, r=14):
    c.new_sub_path(); p = math.pi
    c.arc(x+w-r, y+r, r, -p/2, 0); c.arc(x+w-r, y+h-r, r, 0, p/2); c.arc(x+r, y+h-r, r, p/2, p); c.arc(x+r, y+r, r, p, 1.5*p); c.close_path()

def fill(c, col, line=None, lw=2):
    c.set_source_rgb(*col)
    if line: c.fill_preserve(); c.set_source_rgb(*line); c.set_line_width(lw); c.stroke()
    else: c.fill()

# ------------------------------------------------------------------ figures
PLACES = [(3, "Thousands"), (2, "Hundreds"), (1, "Tens"), (0, "Ones"), (-1, "Tenths"), (-2, "Hundredths"), (-3, "Thousandths"), (-4, "Ten-thousandths")]

def f_pv(c, x, y, w, h, rows):
    """rows: [(label, number)]. Place-value chart."""
    def dig(n):
        a, _, b = n.replace(",", "").partition("."); d = {len(a)-1-i: ch for i, ch in enumerate(a)}; d.update({-1-i: ch for i, ch in enumerate(b)}); return d
    ds = [(l, dig(n)) for l, n in rows]; hi = max(max(d) for _, d in ds); lo = min(min(d) for _, d in ds); lo = min(lo, -1)
    cols = [p for p in PLACES if lo <= p[0] <= hi]; lw = w*.24; cw = (w-lw)/len(cols); rh = min(h/(len(rows)+1), 72); y += (h-rh*(len(rows)+1))/2
    for i, (p, nm) in enumerate(cols):
        c.rectangle(x+lw+i*cw, y, cw, rh); fill(c, HEAD, WHITE); rich(c, nm, x+lw+i*cw+cw/2, y+rh*.6, min(19, rh*.4), WHITE, maxw=cw-8)
    for r, (l, d) in enumerate(ds):
        yy = y+(r+1)*rh; c.rectangle(x, yy, lw, rh); fill(c, STRIP, WHITE); rich(c, l, x+lw/2, yy+rh*.62, min(24, rh*.45), DEEP, maxw=lw-10)
        for i, (p, _) in enumerate(cols):
            c.rectangle(x+lw+i*cw, yy, cw, rh); fill(c, WHITE, PILL)
            if p in d: rich(c, d[p], x+lw+i*cw+cw/2, yy+rh*.68, min(34, rh*.62), TERRA)
        if lo < 0: c.arc(x+lw+(hi+1)*cw if hi >= 0 else x+lw, yy+rh*.78, 5, 0, 6.3); fill(c, INK)

def f_g10(c, x, y, w, h, tenths, group=None, dim=0):
    """Tenths grids. group = tenths in each group (colored)."""
    n = math.ceil(tenths/10); s = min((w-(n-1)*14)/n, h*(.78 if group else 1), 190); x += (w-(n*s+(n-1)*14))/2; y += (h-s-(26 if group else 0))/2
    cen = {}
    for g in range(n):
        gx = x+g*(s+14)
        for i in range(10):
            k = g*10+i; col = WHITE if k >= tenths else PALE[(k//group) % 12] if group else PALE[0]
            c.rectangle(gx+i*s/10, y, s/10, s); fill(c, col, HEAD, 1.2)
            if group and k < tenths: cen.setdefault(k//group, []).append(gx+(i+.5)*s/10)
        c.rectangle(gx, y, s, s); c.set_source_rgb(*DEEP); c.set_line_width(2.5); c.stroke()
    if group:
        for g, xs in cen.items(): rich(c, str(len(xs)), sum(xs)/len(xs), y+s+24, 20, DEEP)

def f_g100(c, x, y, w, h, hund, group=None):
    n = math.ceil(hund/100); s = min((w-(n-1)*16)/n, h, 230); x += (w-(n*s+(n-1)*16))/2; y += (h-s)/2; q = s/10
    for g in range(n):
        gx = x+g*(s+16)
        for k in range(100):
            K = g*100+k; col = WHITE if K >= hund else PALE[(K//group) % 12] if group else PALE[0]
            c.rectangle(gx+(k//10)*q, y+(k % 10)*q, q, q); fill(c, col, HEAD, .8)
        c.rectangle(gx, y, s, s); c.set_source_rgb(*DEEP); c.set_line_width(2.5); c.stroke()

def f_tiles(c, x, y, w, h, rows, whole=1):
    """rows: [[(count, den, colorIndex[, 'x'])]]. Fraction tiles; row width = whole units. 'x' = taken away (crossed out)."""
    n = len(rows); rh = min((h-(n-1)*8)/n, 62); y += (h-n*rh-(n-1)*8)/2; u = w/whole
    for r, row in enumerate(rows):
        xx = x; yy = y+r*(rh+8)
        for t in row:
            k, d, ci = t[:3]
            for _ in range(k):
                tw = u/d; c.rectangle(xx, yy, tw, rh); fill(c, PALE[ci], HEAD, 1.6)
                lab = "1" if d == 1 else "{1/%d}" % d
                rich(c, lab, xx+tw/2, yy+rh*.62, min(rh*.42, 24), DEEP, maxw=tw-3)
                if len(t) > 3: c.set_source_rgba(*RED, .85); c.set_line_width(3); c.move_to(xx+4, yy+rh-4); c.line_to(xx+tw-4, yy+4); c.stroke()
                xx += tw

def f_nl(c, x, y, w, h, hi, marks, pts):
    """Number line 0..hi. marks: [(value as 'a/b', label)], pts: [(value, label, colorKey)]."""
    v = lambda s: float(Fraction(s)); X = lambda s: x+30+(w-60)*v(s)/hi; y0 = y+h*.58
    c.set_source_rgb(*INK); c.set_line_width(4); c.move_to(x+10, y0); c.line_to(x+w-10, y0); c.stroke()
    for m, l in marks:
        c.set_source_rgb(*INK); c.set_line_width(3); c.move_to(X(m), y0-14); c.line_to(X(m), y0+14); c.stroke(); rich(c, l, X(m), y0+52, 27, INK)
    for p, l, k in pts:
        c.arc(X(p), y0, 10, 0, 6.3); fill(c, COL[k]); rich(c, l, X(p), y0-32, 29, COL[k])

def f_bars(c, x, y, w, h, n, den, sh, color=0):
    """n equal bars, each cut in den parts, sh shaded."""
    cols = 1 if n <= 4 else 2; per = math.ceil(n/cols); g = 12; bw = min((w-(cols-1)*40)/cols, 520); bh = min((h-(per-1)*g)/per, 54)
    x += (w-cols*bw-(cols-1)*40)/2; y += (h-per*bh-(per-1)*g)/2
    for i in range(n):
        bx, by = x+(i//per)*(bw+40), y+(i % per)*(bh+g)
        for j in range(den): c.rectangle(bx+j*bw/den, by, bw/den, bh); fill(c, PALE[color] if j < sh else WHITE, HEAD, 1.8)

def f_frac(c, x, y, w, h, a, b, cc, d, la=None, lb=None):
    """Area model for {a/b} x {cc/d}: a of b columns blue, cc of d rows orange, overlap green."""
    s = min(w-90, h-50, 330); W = min(w-90, s*1.35); X = x+(w-W)/2+30; Y = y+(h-s)/2+18
    for i in range(b):
        for j in range(d):
            p, q = i < a, j < cc; col = PALE[2] if p and q else PALE[1] if p else PALE[0] if q else WHITE
            c.rectangle(X+i*W/b, Y+j*s/d, W/b, s/d); fill(c, col, HEAD, 1.8)
            if p and q: c.arc(X+(i+.5)*W/b, Y+(j+.5)*s/d, 5, 0, 6.3); fill(c, GREEN)
    c.rectangle(X, Y, W, s); c.set_source_rgb(*DEEP); c.set_line_width(3.5); c.stroke()
    rich(c, la or "{%d/%d}" % (a, b), X+a*W/b/2, Y-14, 27, BLUE); rich(c, lb or "{%d/%d}" % (cc, d), X-12, Y+cc*s/d/2+9, 27, TERRA, anchor="r")

def f_am(c, x, y, w, h, cols, rows, cells, cw=None, rh=None):
    """Area model with labels. cw, rh = relative sizes."""
    cw = cw or [1.6]+[1]*(len(cols)-1); rh = rh or [1.4]+[1]*(len(rows)-1); W, H = w-80, h-46; X, Y = x+74, y+42; k = 0; yy = Y
    for j, r in enumerate(rows):
        hh = H*rh[j]/sum(rh); xx = X
        for i, cl in enumerate(cols):
            ww = W*cw[i]/sum(cw); c.rectangle(xx, yy, ww, hh); fill(c, PALE[k % 12], DEEP, 2.5); k += 1
            if j == 0: rich(c, cl, xx+ww/2, Y-14, 28, DEEP)
            para(c, cells[j][i], xx+8, yy+4, ww-16, hh-8, 34, INK, True, "c"); xx += ww
        rich(c, r, X-12, yy+hh/2+10, 28, DEEP, anchor="r"); yy += hh

def f_tbl(c, x, y, w, h, head, rows, hot=None):
    """Table. hot: set of (row, col) to highlight."""
    n = len(head); cw = w/n; rh = min(h/(len(rows)+1), 62); y += (h-rh*(len(rows)+1))/2
    for i, t in enumerate(head): c.rectangle(x+i*cw, y, cw, rh); fill(c, HEAD, WHITE); rich(c, t, x+i*cw+cw/2, y+rh*.64, min(23, rh*.42), WHITE, maxw=cw-10)
    for r, row in enumerate(rows):
        for i, t in enumerate(row):
            c.rectangle(x+i*cw, y+(r+1)*rh, cw, rh); fill(c, hexc("FBE9B7") if hot and (r, i) in hot else WHITE, PILL); rich(c, t, x+i*cw+cw/2, y+(r+1)*rh+rh*.64, min(26, rh*.46), INK, maxw=cw-10)

def f_rect(c, x, y, w, h, top, side, mid, ratio=1.7, color=1):
    H = min(h-46, (w-110)/ratio); W = H*ratio; X = x+(w-W)/2+30; Y = y+(h-H)/2+18
    c.rectangle(X, Y, W, H); fill(c, PALE[color], DEEP, 3.5); rich(c, top, X+W/2, Y-14, 27, DEEP); rich(c, side, X-12, Y+H/2+10, 27, DEEP, anchor="r"); para(c, mid, X+8, Y, W-16, H, 28, INK, True, "c")

def f_tiling(c, x, y, w, h, nx, dx, ny, dy):
    """Unit square 1 by 1 cut into dx by dy tiles with nx by ny shaded, side labels."""
    s = min(h-70, w-160, 330); X = x+(w-s)/2+16; Y = y+(h-s)/2+14
    for i in range(dx):
        for j in range(dy): c.rectangle(X+i*s/dx, Y+j*s/dy, s/dx, s/dy); fill(c, PALE[1] if i < nx and j < ny else WHITE, HEAD, 1.8)
    c.rectangle(X, Y, s, s); c.set_source_rgb(*DEEP); c.set_line_width(3.5); c.stroke()
    rich(c, "{%d/%d}" % (nx, dx), X+nx*s/dx/2, Y-14, 26, BLUE); rich(c, "{%d/%d}" % (ny, dy), X-12, Y+ny*s/dy/2+9, 26, BLUE, anchor="r"); rich(c, "1", X+s/2, Y+s+30, 24, DEEP); rich(c, "1", X+s+18, Y+s/2+8, 24, DEEP)

def f_scale(c, x, y, w, h, rows, mx):
    """Bars to compare sizes. rows: [(label, value 'a/b', colorIndex)], mx = largest value."""
    n = len(rows); rh = min(h/n, 80); y += (h-rh*n)/2; lw = w*.33
    for i, (l, v, k) in enumerate(rows):
        yy = y+i*rh; rich(c, l, x+lw-14, yy+rh*.58, 24, INK, anchor="r", maxw=lw-16); c.rectangle(x+lw, yy+rh*.16, (w-lw)*float(Fraction(v))/mx, rh*.68); fill(c, PALE[k], HEAD, 2)

def f_col(c, x, y, w, h, op, a, b, res=None):
    """Stacked addition or subtraction. a, b: strings like '3{1/2} = 3{3/6}'. res: answer under the line."""
    n = 3 if res else 2; z = min(h/(n*1.75), 52); W = max(width(c, a, z), width(c, b, z))
    if W > w-70: z *= (w-70)/W; W = w-70
    lh = z*1.7; X = x+w/2+W/2+16; Y = y+(h-n*lh)/2
    rich(c, a, X, Y+lh*.68, z, INK, anchor="r"); rich(c, b, X, Y+lh*1.68, z, INK, anchor="r"); rich(c, op, X-W-34, Y+lh*1.68, z, TERRA)
    if res:
        c.rectangle(X-W-52, Y+lh*2.06, W+60, 4); fill(c, DEEP); rich(c, res, X, Y+lh*2.74, z, GREEN, anchor="r")

def f_whole(c, x, y, w, h, wholes, den, extra, split=0):
    """Whole bars plus extra unit tiles. split = how many wholes are cut into den parts."""
    n = wholes; g = 7; bh = min((h-(n-1)*g)/n, 46); y += (h-n*bh-(n-1)*g)/2; bw = w*.7
    for i in range(n):
        yy = y+i*(bh+g)
        if i >= n-split:
            for j in range(den): c.rectangle(x+j*bw/den, yy, bw/den, bh); fill(c, PALE[0], HEAD, 1.6); rich(c, "{1/%d}" % den, x+(j+.5)*bw/den, yy+bh*.64, min(20, bh*.45), DEEP, maxw=bw/den-3)
        else: c.rectangle(x, yy, bw, bh); fill(c, PALE[1], HEAD, 1.6); rich(c, "1", x+bw/2, yy+bh*.68, 24, DEEP)
    for j in range(extra): c.rectangle(x+bw+10+j*bw/den, y, bw/den, bh); fill(c, PALE[0], HEAD, 1.6); rich(c, "{1/%d}" % den, x+bw+10+(j+.5)*bw/den, y+bh*.64, min(20, bh*.45), DEEP, maxw=bw/den-3)

def f_units(c, x, y, w, h, n, num, den, rows, top=None, side=None):
    """Rectangle of unit squares: n whole columns and num/den of one more column, rows rows. Shaded = the rectangle."""
    tot = n+(1 if num else 0); u = min((w-110)/tot, (h-50)/rows, 80); X = x+(w-tot*u)/2+30; Y = y+(h-rows*u)/2+18
    for j in range(rows):
        for i in range(n): c.rectangle(X+i*u, Y+j*u, u, u); fill(c, PALE[3], HEAD, 1.8)
        for k in range(den if num else 0): c.rectangle(X+n*u+k*u/den, Y+j*u, u/den, u); fill(c, PALE[0] if k < num else WHITE, HEAD, 1.2)
    W = (n+(num/den if num else 0))*u; c.rectangle(X, Y, W, rows*u); c.set_source_rgb(*DEEP); c.set_line_width(4); c.stroke()
    rich(c, top or (f"{n}{{{num}/{den}}}" if num else str(n)), X+W/2, Y-13, 27, DEEP); rich(c, side or str(rows), X-14, Y+rows*u/2+9, 27, DEEP, anchor="r")

def figure(c, fig, x, y, w, h): globals()["f_"+fig[0]](c, x, y, w, h, *fig[1:])

# ------------------------------------------------------------------ numbers to words
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "x x twenty thirty forty fifty sixty seventy eighty ninety".split()
def iw(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n//10] + (" "+ONES[n % 10] if n % 10 else "")
    if n < 1000: return ONES[n//100]+" hundred" + (" "+iw(n % 100) if n % 100 else "")
    return iw(n//1000)+" thousand" + (" "+iw(n % 1000) if n % 1000 else "")
ORD = {2: "half", 3: "third", 5: "fifth", 8: "eighth", 9: "ninth", 12: "twelfth"}
def den(d, pl):
    if d == 2: return "halves" if pl else "half"
    if d < 20: w = ORD.get(d) or iw(d)+"th"
    elif d % 10 == 0: w = iw(d)[:-1]+"ieth" if d < 100 else iw(d)+"th"
    else: w = iw(d - d % 10)+" "+den(d % 10, False) if d % 10 != 1 and d % 10 != 2 else iw(d - d % 10)+(" first" if d % 10 == 1 else " second")
    return w+("s" if pl else "")
def nw(s):
    s = s.replace(",", "")
    if "." in s:
        a, b = s.split("."); return iw(int(a or 0))+" point "+" ".join(ONES[int(x)] for x in b)
    return iw(int(s))
def speak(s):
    s = re.sub(r"Lesson (\d+)-(\d+)", lambda m: f"lesson {iw(int(m[1]))} {iw(int(m[2]))}", s)
    def fr(m):
        n, d = m[2], m[3]
        if n.isdigit() and d.isdigit(): f = iw(int(n))+" "+den(int(d), int(n) != 1)
        else: f = f"{n} over {d}"
        return (iw(int(m[1]))+" and " if m[1] else "")+f+" "
    s = re.sub(r"(\d+)?\{([^{}/]+)/([^{}/]+)\}", fr, s)
    def usd(m):
        d, ct = int(m[1].replace(",", "")), int(m[2] or 0)
        return " and ".join(([f"{iw(d)} dollar{'s' if d != 1 else ''}"] if d or not ct else [])+([f"{iw(ct)} cents"] if ct else []))
    s = re.sub(r"\$(\d[\d,]*)(?:\.(\d\d))?", usd, s)
    for a, b in (("÷", " divided by "), ("×", " times "), ("+", " plus "), ("−", " minus "), ("=", ", equals "), ("≈", " is about "), ("<", " is less than "), (">", " is greater than ")): s = s.replace(a, b)
    s = re.sub(r"\d[\d,]*\.\d+|\d{1,3}(?:,\d{3})+|\d+", lambda m: nw(m[0]), s)
    s = re.sub(r"\s+", " ", s); return re.sub(r" ([.,!?:])", r"\1", s).strip()
