"""Trace a small raster silhouette into a clean, scalable SVG path.

Pipeline: supersample -> binary field -> marching squares -> stitch closed
rings -> Ramer-Douglas-Peucker -> Catmull-Rom to cubic Beziers.
Pure stdlib + PIL (no numpy/potrace on this machine).
"""

import math
import sys
from PIL import Image, ImageFilter

SRC = sys.argv[1]
OUT = sys.argv[2]
SCALE = 6            # supersample factor before tracing
BLUR = 1.4           # smooths the 85x100 staircase before thresholding
THRESH = 0.5
RDP_EPS = 1.1        # in supersampled pixels
SMOOTH = 0.72        # Catmull-Rom tension -> Bezier handle length
PAD = 2              # source-pixel margin so shapes touching the edge still close


def load_field():
    im = Image.open(SRC).convert("RGBA")
    w, h = im.size
    # The artwork is cropped flush to the canvas, so its outline would be an
    # open chain. A transparent margin turns every contour into a closed ring.
    padded = Image.new("RGBA", (w + 2 * PAD, h + 2 * PAD), (255, 255, 255, 0))
    padded.paste(im, (PAD, PAD))
    pw, ph = padded.size
    big = padded.resize((pw * SCALE, ph * SCALE), Image.LANCZOS)
    # "Ink" = opaque and dark. The logo is #543352 on white.
    px = big.load()
    W, H = big.size
    field = [[0.0] * W for _ in range(H)]
    for y in range(H):
        row = field[y]
        for x in range(W):
            r, g, b, a = px[x, y]
            lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
            row[x] = (a / 255.0) * (1.0 - lum)
    # blur the field to kill the pixel staircase
    tmp = Image.new("L", (W, H))
    tmp.putdata([int(max(0.0, min(1.0, field[y][x])) * 255)
                 for y in range(H) for x in range(W)])
    tmp = tmp.filter(ImageFilter.GaussianBlur(BLUR * SCALE / 4.0))
    d = list(tmp.getdata())
    for y in range(H):
        base = y * W
        for x in range(W):
            field[y][x] = d[base + x] / 255.0
    return field, W, H


def interp(p, q, vp, vq):
    """Linear crossing point of the THRESH isoline between two samples."""
    denom = vq - vp
    t = 0.5 if abs(denom) < 1e-12 else (THRESH - vp) / denom
    t = max(0.0, min(1.0, t))
    return (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)


def marching_squares(field, W, H):
    segs = []
    for y in range(H - 1):
        for x in range(W - 1):
            v0 = field[y][x]          # top-left
            v1 = field[y][x + 1]      # top-right
            v2 = field[y + 1][x + 1]  # bottom-right
            v3 = field[y + 1][x]      # bottom-left
            idx = ((1 if v0 > THRESH else 0) << 3 | (1 if v1 > THRESH else 0) << 2
                   | (1 if v2 > THRESH else 0) << 1 | (1 if v3 > THRESH else 0))
            if idx in (0, 15):
                continue
            tl, tr = (x, y), (x + 1, y)
            br, bl = (x + 1, y + 1), (x, y + 1)
            top = interp(tl, tr, v0, v1)
            right = interp(tr, br, v1, v2)
            bottom = interp(bl, br, v3, v2)
            left = interp(tl, bl, v0, v3)
            # Segments oriented so that "inside" stays on the left.
            table = {
                1: [(left, bottom)], 2: [(bottom, right)], 3: [(left, right)],
                4: [(right, top)], 6: [(bottom, top)], 7: [(left, top)],
                8: [(top, left)], 9: [(top, bottom)], 11: [(top, right)],
                12: [(right, left)], 13: [(right, bottom)], 14: [(bottom, left)],
                5: [(left, top), (bottom, right)],
                10: [(top, right), (right if False else bottom, left)],
            }
            if idx == 5:
                segs.extend([(left, top), (bottom, right)])
            elif idx == 10:
                segs.extend([(top, right), (bottom, left)])
            else:
                segs.extend(table[idx])
    return segs


def stitch(segs):
    """Link segments into closed rings.

    Traversal is undirected: every isoline vertex joins exactly two segments
    (saddles aside), so walking either way recovers the ring. Winding direction
    is then irrelevant because the SVG fills with fill-rule="evenodd".
    """
    from collections import defaultdict

    def key(p):
        return (round(p[0], 3), round(p[1], 3))

    incident = defaultdict(list)           # vertex key -> [segment index]
    for i, (a, b) in enumerate(segs):
        incident[key(a)].append(i)
        incident[key(b)].append(i)

    used = [False] * len(segs)
    rings = []
    for i0 in range(len(segs)):
        if used[i0]:
            continue
        used[i0] = True
        a0, b0 = segs[i0]
        start = key(a0)
        ring = [a0, b0]
        cur = b0
        while True:
            nxt = None
            for j in incident.get(key(cur), ()):
                if used[j]:
                    continue
                a, b = segs[j]
                # step to whichever endpoint is not the one we arrived on
                nxt = (j, b if key(a) == key(cur) else a)
                break
            if nxt is None:
                break
            used[nxt[0]] = True
            cur = nxt[1]
            ring.append(cur)
            if key(cur) == start:
                break
        if len(ring) > 12 and key(ring[-1]) == start:
            rings.append(ring)
    return rings


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    ax, ay = pts[0]
    bx, by = pts[-1]
    dx, dy = bx - ax, by - ay
    norm = math.hypot(dx, dy)
    worst, wi = -1.0, 0
    for i in range(1, len(pts) - 1):
        px, py = pts[i]
        if norm < 1e-12:
            d = math.hypot(px - ax, py - ay)
        else:
            d = abs(dy * px - dx * py + bx * ay - by * ax) / norm
        if d > worst:
            worst, wi = d, i
    if worst > eps:
        left = rdp(pts[:wi + 1], eps)
        right = rdp(pts[wi:], eps)
        return left[:-1] + right
    return [pts[0], pts[-1]]


def to_bezier(ring, xf):
    """Closed Catmull-Rom through the points, emitted as cubic Beziers."""
    p = ring[:-1] if ring[0] == ring[-1] else ring[:]
    n = len(p)
    if n < 3:
        return ""

    def P(i):
        return xf(*p[i % n])

    d = ["M %.2f %.2f" % P(0)]
    for i in range(n):
        p0, p1, p2, p3 = P(i - 1), P(i), P(i + 1), P(i + 2)
        c1 = (p1[0] + (p2[0] - p0[0]) / 6.0 * SMOOTH,
              p1[1] + (p2[1] - p0[1]) / 6.0 * SMOOTH)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6.0 * SMOOTH,
              p2[1] - (p3[1] - p1[1]) / 6.0 * SMOOTH)
        d.append("C %.2f %.2f %.2f %.2f %.2f %.2f" % (c1[0], c1[1], c2[0], c2[1], p2[0], p2[1]))
    d.append("Z")
    return " ".join(d)


def main():
    field, W, H = load_field()
    segs = marching_squares(field, W, H)
    rings = stitch(segs)
    rings.sort(key=len, reverse=True)
    print("rings:", [len(r) for r in rings][:10], file=sys.stderr)

    src_w, src_h = Image.open(SRC).size
    vb_w, vb_h = float(src_w), float(src_h)

    def xf(x, y):
        """Supersampled+padded space -> original artwork coordinates."""
        return (x / SCALE - PAD, y / SCALE - PAD)

    paths = []
    for ring in rings:
        simp = rdp(ring, RDP_EPS)
        if len(simp) < 4:
            continue
        paths.append(to_bezier(simp, xf))

    body = "".join('<path d="%s"/>' % p for p in paths)
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %g %g" '
        'fill="currentColor" fill-rule="evenodd" aria-hidden="true">%s</svg>'
        % (vb_w, vb_h, body)
    )
    open(OUT, "w").write(svg)
    print("wrote", OUT, len(svg), "bytes,", len(paths), "paths", file=sys.stderr)


main()
