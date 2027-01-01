"""An outline written as an SVG path, as the lines and circles of the set.

For a mark that is kept as its owner draws it (`shard_zzzw_systems`, `shard_zzzz_logos`) and for nothing else: every other
drawing is made of the kit.
"""
from math import atan2, ceil, cos, dist, hypot, pi, radians, sin, tan
import re

from icon_cut import _at, _length, _turn, _way, first, last

NEAR = .012       # no circle lies farther than this from the bend it stands for
SMOOTH = .03      # in radians: less is no corner between two bends
SLANT = .5        # and none between two sides
MOST = 64         # and no bend is cut into more pieces
LETTERS = "MmLlHhVvCcSsQqTtAaZz"
TAKES = dict(M=2, L=2, H=1, V=1, C=6, S=4, Q=4, T=2, A=7, Z=0)
NUMBER = re.compile(r"[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?")
FLAG = re.compile("[01]")
SKIP = re.compile(r"[ ,\n\t]*")


def _toward(p, q):
    return atan2(q[1]-p[1], q[0]-p[0])


def _circle(p, a, q):
    """The circle that leaves p in the direction a and ends in q, or the line where it is straight."""
    px, py = p
    qx, qy = q
    dx, dy = qx-px, qy-py
    turn = 2*((atan2(dy, dx)-a+pi) % (2*pi)-pi)
    if abs(turn) < 1e-4:
        return "L", p, q
    r, k = hypot(dx, dy)/2/sin(abs(turn)/2), 1 if turn > 0 else -1
    o = px-k*r*sin(a), py+k*r*cos(a)
    return "A", o, r, atan2(py-o[1], px-o[0]), turn


def _two(p, a, q, b):
    """Two circles that leave p in the direction a and come to q in the direction b, one tangent where they meet."""
    ca, sa = cos(a), sin(a)
    cb, sb = cos(b), sin(b)
    px, py = p
    qx, qy = q
    wx, wy = qx-px, qy-py
    tx, ty = ca+cb, sa+sb
    m, n = wx*tx+wy*ty, 2*(1-(ca*cb+sa*sb))
    s = wx*wx+wy*wy
    d = s/(2*m) if n < 1e-9 else ((m*m+n*s)**.5-m)/n
    ix, iy = px+ca*d, py+sa*d
    jx, jy = qx-cb*d, qy-sb*d
    mx, my = (ix+jx)/2, (iy+jy)/2
    mid = (mx, my)
    out = []
    if hypot(mx-px, my-py) > 1e-6:
        out.append(_circle(p, a, mid))
    if hypot(qx-mx, qy-my) > 1e-6:
        out.append(_circle(mid, atan2(jy-iy, jx-ix), q))
    return out


def _off(s, x):
    """How far a point lies from a line or from the circle of an arc."""
    if s[0] == "L":
        p, q = s[1], s[2]
        dx, dy = q[0]-p[0], q[1]-p[1]
        return abs(dx*(x[1]-p[1])-dy*(x[0]-p[0]))/hypot(dx, dy)
    o = s[1]
    return abs(hypot(x[0]-o[0], x[1]-o[1])-s[2])


def _prep(two):
    """Precompute fast distance tuples for a list of 1 or 2 segments."""
    out = []
    for s in two:
        if s[0] == "L":
            p, q = s[1], s[2]
            dx, dy = q[0]-p[0], q[1]-p[1]
            out.append((True, p[0], p[1], dx, dy, hypot(dx, dy)))
        else:
            o = s[1]
            out.append((False, o[0], o[1], s[2], 0., 0.))
    return out


def _near_any(prepped, x, y, near):
    for is_line, ax, ay, dx, dy, ln in prepped:
        if is_line:
            if abs(dx*(y-ay)-dy*(x-ax))/ln < near:
                return True
        else:
            if abs(hypot(x-ax, y-ay)-dx) < near:
                return True
    return False


def bend(*c):
    """A cubic as circles."""
    (x0, y0), (x1, y1), (x2, y2), (x3, y3) = c
    dx0, dy0 = x1-x0, y1-y0
    dx1, dy1 = x2-x1, y2-y1
    dx2, dy2 = x3-x2, y3-y2
    there0 = next(p for p in (c[1], c[2], c[3]) if dist(p, c[0]) > 1e-6)
    w0 = atan2(there0[1]-y0, there0[0]-x0)
    there1 = next(p for p in (c[2], c[1], c[0]) if dist(p, c[3]) > 1e-6)
    w1 = atan2(y3-there1[1], x3-there1[0])

    for n in range(1, MOST+1):
        inv_n = 1.0/n
        pts = [(x0, y0)]
        wys = [w0]
        for i in range(1, n):
            t = i*inv_n
            mt = 1.0-t
            mt2 = mt*mt
            t2 = t*t
            k0, k1, k2, k3 = mt2*mt, 3.0*mt2*t, 3.0*mt*t2, t2*t
            pts.append((k0*x0+k1*x1+k2*x2+k3*x3, k0*y0+k1*y1+k2*y2+k3*y3))
            b0, b1, b2 = mt2, 2.0*mt*t, t2
            wys.append(atan2(b0*dy0+b1*dy1+b2*dy2, b0*dx0+b1*dx1+b2*dx2))
        pts.append((x3, y3))
        wys.append(w1)

        out = []
        ok = True
        for j in range(n):
            two = _two(pts[j], wys[j], pts[j+1], wys[j+1])
            if two:
                prepped = _prep(two)
                t0 = j*inv_n
                dt = inv_n*0.125
                for i in range(1, 8):
                    t = t0+i*dt
                    mt = 1.0-t
                    mt2 = mt*mt
                    t2 = t*t
                    k0, k1, k2, k3 = mt2*mt, 3.0*mt2*t, 3.0*mt*t2, t2*t
                    if not _near_any(prepped, k0*x0+k1*x1+k2*x2+k3*x3, k0*y0+k1*y1+k2*y2+k3*y3, NEAR):
                        ok = False
                        break
                if not ok:
                    break
                out.extend(two)
        if ok:
            return out
    raise ValueError(f"no circles near {c}")


def fewer(loop, near):
    """The same way in as few circles as stay so near to it. An outline drawn by hand or by a program has a point wherever the pen
    was set down, and says one bend, or one side that is nearly straight, in many pieces. Corners stay where they are."""
    # (it is begun at a corner, if it has one)
    smooth = lambda s, t: s[0] == t[0] and abs(_turn(_way(s, 1), _way(t, 0))) < (SMOOTH if s[0] == "A" else SLANT)
    at = next((i for i in range(len(loop)) if not smooth(loop[i-1], loop[i])), 0)
    out, rest = [], loop[at:]+loop[:at]
    near2 = near*2
    limit = 1.5*pi+1e-6
    while rest:
        n = next((i for i in range(1, len(rest)) if not smooth(rest[i-1], rest[i])), len(rest))
        run, rest, i = rest[:n], rest[n:], 0
        if run[0][0] == "L":
            ends = [s[2] for s in run]
            while i < n:
                p = run[i][1]
                px, py = p
                best = None
                for j in range(n, i+1, -1):
                    q = ends[j-1]
                    dx, dy = q[0]-px, q[1]-py
                    ln = hypot(dx, dy)
                    ok = True
                    for k in range(i, j-1):
                        ex, ey = ends[k]
                        if abs(dx*(ey-py)-dy*(ex-px))/ln >= near:
                            ok = False
                            break
                    if ok:
                        best = j, [("L", p, q)]
                        break
                if best:
                    out.extend(best[1])
                    i = best[0]
                else:
                    out.append(run[i])
                    i += 1
        else:
            firsts = []
            lasts = []
            wa0 = []
            wa1 = []
            plen = [0.0]
            psweep = [0.0]
            spts = []
            for s in run:
                o, r, a0, sw = s[1], s[2], s[3], s[4]
                ox, oy = o
                k = 1 if sw > 0 else -1
                a1 = a0+sw
                firsts.append((ox+r*cos(a0), oy+r*sin(a0)))
                lasts.append((ox+r*cos(a1), oy+r*sin(a1)))
                wa0.append(atan2(k*cos(a0), -k*sin(a0)))
                wa1.append(atan2(k*cos(a1), -k*sin(a1)))
                asw = abs(sw)
                plen.append(plen[-1]+asw*r)
                psweep.append(psweep[-1]+asw)
                qsw = sw*0.25
                spts.append([(ox+r*cos(a0+qsw*m), oy+r*sin(a0+qsw*m)) for m in range(5)])
            while i < n:
                best = None
                pi_len = plen[i]
                pi_sw = psweep[i]
                fi = firsts[i]
                w0 = wa0[i]
                for j in range(n, i+2, -1):
                    if psweep[j]-pi_sw > limit:
                        continue
                    two = _two(fi, w0, lasts[j-1], wa1[j-1])
                    if not two:
                        continue
                    two_len = 0.0
                    for s in two:
                        two_len += hypot(s[2][0]-s[1][0], s[2][1]-s[1][1]) if s[0] == "L" else abs(s[4])*s[2]
                    if abs(two_len-(plen[j]-pi_len)) >= near2:
                        continue
                    prepped = _prep(two)
                    ok = True
                    for k in range(i, j):
                        for x, y in spts[k]:
                            if not _near_any(prepped, x, y, near):
                                ok = False
                                break
                        if not ok:
                            break
                    if ok:
                        best = j, two
                        break
                if best:
                    out.extend(best[1])
                    i = best[0]
                else:
                    out.append(run[i])
                    i += 1
    return out


def _oval(p, rx, ry, lean, large, sweep, q):
    """The arc of an SVG path: a circle where it is one, bends where it is an oval."""
    lean, rx, ry = radians(lean), abs(rx), abs(ry)
    u, v = cos(lean), sin(lean)
    flat = lambda x, y: ((x*u+y*v)/rx, (y*u-x*v)/ry)     # to where the oval is a circle of one unit
    back = lambda x, y: (x*rx*u-y*ry*v, x*rx*v+y*ry*u)
    a, b = flat(*p), flat(*q)
    half = dist(a, b)/2
    if half > 1:                                          # too small to reach: as large as it has to be
        return _oval(p, rx*half, ry*half, lean*180/pi, large, sweep, q)
    # (a half round is one exactly: the root would make a millionth of the last digit, another one on each machine)
    k = 0 if half > 1-1e-9 else (1-half*half)**.5*(-1 if large == sweep else 1)
    o = (a[0]+b[0])/2-k*(b[1]-a[1])/2/half, (a[1]+b[1])/2+k*(b[0]-a[0])/2/half
    start = _toward(o, a)
    turn = (_toward(o, b)-start) % (2*pi)
    turn = turn if sweep else turn-2*pi
    if abs(rx-ry) < 1e-6*rx:
        return [("A", back(*o), rx, start+lean, turn)]
    n = max(1, ceil(abs(turn)/(pi/2)-1e-9))
    out, h = [], 4/3*tan(turn/n/4)
    for i in range(n):
        s, t = start+turn*i/n, start+turn*(i+1)/n
        c = (cos(s), sin(s)), (cos(s)-h*sin(s), sin(s)+h*cos(s)), (cos(t)+h*sin(t), sin(t)-h*cos(t)), (cos(t), sin(t))
        out += bend(*(back(o[0]+x, o[1]+y) for x, y in c))
    return out


def _numbers(op, text):
    """The numbers of one command. The two flags of an arc may stand without a space before what follows."""
    out, at, takes, length = [], 0, TAKES[op], len(text)
    is_arc = op == "A"
    while True:
        at = SKIP.match(text, at).end()
        if at >= length:
            break
        found = (FLAG if is_arc and len(out) % 7 in (3, 4) else NUMBER).match(text, at)
        if not found:
            raise ValueError(f"no number in {text[at:at+20]!r}")
        out.append(float(found[0]))
        at = found.end()
    if takes and (not out or len(out) % takes) or not takes and out:
        raise ValueError(f"{op} with {len(out)} numbers")
    return [out[i:i+takes] for i in range(0, len(out), takes)] if takes else [()]


def loops(d, scale=1., dx=0., dy=0., shut=True):
    """Every way of an SVG path as lines and circles, scaled and then moved. Each is shut, the way a fill sees it, or left as it ends."""
    put = lambda x, y: (x*scale+dx, y*scale+dy)
    out, run = [], []
    p = start = ctrl = (0., 0.)
    before = ""

    def done(back):
        if run:
            if back and dist(p, start) > 1e-6:
                run.append(("L", put(*p), put(*start)))
            out.append(list(run))
            run.clear()

    for letter, text in re.findall(f"([{LETTERS}])([^{LETTERS}]*)", d):
        op, near = letter.upper(), letter.islower()
        for turn, n in enumerate(_numbers(op, text)):
            if op == "Z":
                done(True)
                p, before = start, op
                continue
            if op == "M" and not turn:
                done(shut)
                p = start = (n[0]+p[0], n[1]+p[1]) if near else tuple(n)
                before = op
                continue
            ox, oy = p if near else (0., 0.)
            if op == "A":
                points = [(n[5]+ox, n[6]+oy)]
            elif op == "H":
                points = [(n[0]+ox, p[1])]
            elif op == "V":
                points = [(p[0], n[0]+oy)]
            else:
                points = [(x+ox, y+oy) for x, y in zip(n[::2], n[1::2])]
            q = points[-1]
            # (a smooth bend goes on from the one before it)
            on = (2*p[0]-ctrl[0], 2*p[1]-ctrl[1]) if before in dict(S="CS", T="QT").get(op, ()) else p
            if op in "CS":
                a, b = points[:2] if op == "C" else (on, points[0])
                ctrl = b
            elif op in "QT":
                ctrl = points[0] if op == "Q" else on
                a, b = (tuple(k+(m-k)*2/3 for k, m in zip(e, ctrl)) for e in (p, q))
            if op in "CSQT":
                if max(dist(p, x) for x in (a, b, q)) > 1e-6:
                    run += bend(*(put(*x) for x in (p, a, b, q)))
            elif dist(p, q) > 1e-6:
                if op == "A" and n[0] and n[1]:
                    run += _oval(put(*p), n[0]*scale, n[1]*scale, n[2], n[3], n[4], put(*q))
                else:
                    run.append(("L", put(*p), put(*q)))
            p, before = q, op
    done(shut)
    return out
