"""An outline written as an SVG path, as the lines and circles of the set.

For a mark that is kept as its owner draws it (`shard_zzzw_systems`, `shard_zzzz_logos`) and for nothing else: every other
drawing is made of the kit.
"""
from math import atan2, ceil, cos, dist, pi, radians, sin, tan
import re

from icon_cut import _at, _length, _turn, _way, first, last
from icon_geom import _step

NEAR = .012       # no circle lies farther than this from the bend it stands for
SMOOTH = .03      # in radians: less is no corner between two bends
SLANT = .5        # and none between two sides
MOST = 64         # and no bend is cut into more pieces
LETTERS = "MmLlHhVvCcSsQqTtAaZz"
TAKES = dict(M=2, L=2, H=1, V=1, C=6, S=4, Q=4, T=2, A=7, Z=0)
NUMBER = re.compile(r"[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?")


def _toward(p, q):
    return atan2(q[1]-p[1], q[0]-p[0])


def _circle(p, a, q):
    """The circle that leaves p in the direction a and ends in q, or the line where it is straight."""
    turn = 2*((_toward(p, q)-a+pi) % (2*pi)-pi)
    if abs(turn) < 1e-4:
        return "L", p, q
    r, k = dist(p, q)/2/sin(abs(turn)/2), 1 if turn > 0 else -1
    o = p[0]-k*r*sin(a), p[1]+k*r*cos(a)
    return "A", o, r, _toward(o, p), turn


def _two(p, a, q, b):
    """Two circles that leave p in the direction a and come to q in the direction b, one tangent where they meet."""
    u, v = (cos(a), sin(a)), (cos(b), sin(b))
    w, t = (q[0]-p[0], q[1]-p[1]), (u[0]+v[0], u[1]+v[1])
    m, n = w[0]*t[0]+w[1]*t[1], 2*(1-(u[0]*v[0]+u[1]*v[1]))
    s = w[0]**2+w[1]**2
    d = s/(2*m) if n < 1e-9 else ((m*m+n*s)**.5-m)/n
    i, j = _step(p, u, d), _step(q, v, -d)
    mid = (i[0]+j[0])/2, (i[1]+j[1])/2
    return [_circle(*x) for x in ((p, a, mid), (mid, _toward(i, j), q)) if dist(x[0], x[2]) > 1e-6]


def _off(s, x):
    """How far a point lies from a line or from the circle of an arc."""
    if s[0] == "L":
        return abs((s[2][0]-s[1][0])*(x[1]-s[1][1])-(s[2][1]-s[1][1])*(x[0]-s[1][0]))/dist(s[1], s[2])
    return abs(dist(s[1], x)-s[2])


def bend(*c):
    """A cubic as circles."""
    def at(t):
        return tuple(sum(k*p[i] for k, p in zip(((1-t)**3, 3*t*(1-t)**2, 3*t*t*(1-t), t**3), c)) for i in (0, 1))

    def way(t):
        # (a handle of no length says nothing: the way is that of the next point)
        if t in (0, 1):
            here, *others = c if t == 0 else c[::-1]
            there = next(p for p in others if dist(p, here) > 1e-6)
            return _toward(here, there) if t == 0 else _toward(there, here)
        return atan2(*(sum(k*(q[i]-p[i]) for k, p, q in zip(((1-t)**2, 2*t*(1-t), t*t), c, c[1:])) for i in (1, 0)))

    for n in range(1, MOST+1):
        ts = [i/n for i in range(n+1)]
        pieces = [(t, u, _two(at(t), way(t), at(u), way(u))) for t, u in zip(ts, ts[1:])]
        if all(min((_off(s, at(t+(u-t)*i/8)) for s in two), default=0) < NEAR for t, u, two in pieces for i in range(9)):
            return [s for *_, two in pieces for s in two]
    raise ValueError(f"no circles near {c}")


def fewer(loop, near):
    """The same way in as few circles as stay so near to it. An outline drawn by hand or by a program has a point wherever the pen
    was set down, and says one bend, or one side that is nearly straight, in many pieces. Corners stay where they are."""
    def fits(i, j):
        """The way from the piece i to before the piece j as one line or as two circles, or nothing. Most of a round is too much for two."""
        if run[i][0] == "L":
            straight = "L", run[i][1], run[j-1][2]
            return [straight] if all(_off(straight, s[2]) < near for s in run[i:j-1]) else None
        if sum(abs(s[4]) for s in run[i:j]) > 1.5*pi+1e-6:
            return None
        two = _two(first(run[i]), atan2(*_way(run[i], 0)[::-1]), last(run[j-1]), atan2(*_way(run[j-1], 1)[::-1]))
        points = [_at(s[1], s[2], s[3]+s[4]*k/4) for s in run[i:j] for k in range(5)]
        long = sum(map(_length, run[i:j]))
        return two if two and all(min(_off(s, x) for s in two) < near for x in points) and abs(sum(map(_length, two))-long) < near*2 else None

    # (it is begun at a corner, if it has one)
    smooth = lambda s, t: s[0] == t[0] and abs(_turn(_way(s, 1), _way(t, 0))) < (SMOOTH if s[0] == "A" else SLANT)
    at = next((i for i in range(len(loop)) if not smooth(loop[i-1], loop[i])), 0)
    out, rest = [], loop[at:]+loop[:at]
    while rest:
        n = next((i for i in range(1, len(rest)) if not smooth(rest[i-1], rest[i])), len(rest))
        run, rest, i = rest[:n], rest[n:], 0
        while i < n:
            best = next(((j, less) for j in range(n, i+(2 if run[i][0] == "A" else 1), -1) if (less := fits(i, j))), None)
            out += best[1] if best else [run[i]]
            i = best[0] if best else i+1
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
    out, at, takes = [], 0, TAKES[op]
    while text[at:].strip(" ,\n\t"):
        at += len(text[at:])-len(text[at:].lstrip(" ,\n\t"))
        found = re.compile("[01]").match(text, at) if op == "A" and len(out) % 7 in (3, 4) else NUMBER.match(text, at)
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
