"""Where a drawing stands on its square.

The eye reads two centres at once: the middle of the box an object fills, and
the middle of its silhouette. A mug's handle pulls the first, a tent's broad
foot the second. A drawing stands where the mean of the two lies on the centre
of the square, as far as the margin of one unit lets it move.
"""
import math
from itertools import combinations

from icon_cut import _at, _length, _split, first, last, rail, segments
from icon_draw import Wall, depth
from icon_quality import PEN, cubic, dots_along, outline, segment, within

STEP = .5  # a whole pixel at 2x, so an edge that was sharp stays sharp
MARGIN = 1.
SLACK = .3  # nearer than this the eye sees no difference
SWAY = .5


def silhouette(drawing):
    """Box and centre of the tightest band around the ink, or None for a kind that is measured on the render."""
    if any(op not in "BVPCKLGSUQAE" for op,*_ in drawing["parts"]):
        return None
    pts = sorted({p for op,part,_,run in drawing["parts"] if part not in drawing.get("hidden",()) for p in outline(op,run)})
    band = []
    for sweep in (pts,pts[::-1]):
        side = []
        for x,y in sweep:
            while len(side) > 1:
                (a,b),(c,d) = side[-2:]
                if (c-a)*(y-b)-(d-b)*(x-a) > 0:
                    break
                side.pop()
            side.append((x,y))
        band += side[:-1]
    area = x = y = 0
    for (a,b),(c,d) in zip(band,band[1:]+band[:1]):
        w = a*d-c*b
        area,x,y = area+w,x+(a+c)*w,y+(b+d)*w
    xs,ys = zip(*band)
    return (min(xs),min(ys),max(xs),max(ys)),((x/area/3,y/area/3) if abs(area) > 1e-6 else ((min(xs)+max(xs))/2,(min(ys)+max(ys))/2))


def offset(drawing):
    """How far the eye finds the drawing from the centre, and the step that brings it nearest.

    A step never takes the box itself more than SWAY off the centre, so a tent
    rises a little and still stands on its ground."""
    seen = silhouette(drawing)
    if not seen:
        return None
    (x0,y0,x1,y1),centre = seen
    away,move = [],[]
    for lo,hi,mid in ((x0,x1,centre[0]),(y0,y1,centre[1])):
        box = (lo+hi)/2-8
        seat = (box+mid-8)/2
        best = 0.
        for k in range(1,9):
            step = -math.copysign(k*STEP,seat)
            out = lo+step < MARGIN-.02 if step < 0 else hi+step > 16-MARGIN+.02  # the edge it moves towards
            if (abs(seat) <= SLACK or out
                    or abs(box+step) > max(SWAY,abs(box))+.02 or abs(seat+step) > abs(seat+best)-.01):
                break
            best = step
        away.append(seat)
        move.append(best)
    return tuple(away),tuple(move)


def moved(rows, dx, dy):
    """The same runs a step away. A circle keeps its radius, a ring its radius and its angles."""
    return [(op,part,side,[(x+dx,y+dy) if op not in "CKDHE" or not i else (x,y) for i,(x,y) in enumerate(pts)]) for op,part,side,pts in rows]


TOUCHES = PEN+PEN/2-.05  # a round end this deep or less overlaps the wall
THROUGH = PEN+1  # an end from outside this deep or less only looks out on the other side


def walls(rows):
    return [Wall(op,side,pts) for op,_,side,pts in rows if op in "VBC"]


def held(rows, hidden=()):
    """Lines end in the wall they meet, neither short of it nor through it.

    A frame keeps its outer edge when the pen grows, and its wall is as thick as
    the pen, so there is one depth at which a round end is covered from 1 to 2.
    One that touches the wall but stops shallower comes off it in the light
    setting, and the solid cannot tell whether it parts the plate: it goes on.
    One from outside that runs through and looks out as a round nub goes back.
    What is not there at rest (`hidden`) meets nothing."""
    frames = walls(rows)
    out = []
    for op,part,side,pts in rows:
        if op in "LGUQTA" and pts[0] != pts[-1] and part not in hidden:
            tick = sum(map(_length,segments(pts))) if op in "UQT" else sum(math.dist(a,b) for a,b in zip(pts,pts[1:]))
            tick = tick < THROUGH+.01  # it crosses the wall on purpose, like the marks of a sight
            for turned in (False,True):
                run = pts[::-1] if turned else pts
                for wall in frames:
                    x0,y0,x1,y1 = wall.box
                    if not (x0 < run[-1][0] < x1 and y0 < run[-1][1] < y1):
                        continue
                    foot = first(segments(run)[-1]) if op in "UQT" else run[-2]
                    inner = all(within(p,wall.edge) for p in run[:-1])
                    now, goal = wall.deep(run[-1],inner), wall.goal(run[-1],run[-2],inner)
                    short = inner and goal+.01 < now and depth(run[-1],wall.edge) < TOUCHES
                    if not (short or (0 < now < goal-.01 if inner else goal+.01 < now < (1.5 if tick else THROUGH) and not within(foot,wall.edge))):
                        continue
                    path = segments(run) if op in "UQT" else [("L",a,b) for a,b in zip(run,run[1:])]
                    s = path[-1]
                    spot = lambda t: _at(s[1],s[2],s[3]+t*s[4]) if s[0] == "A" else (s[1][0]+t*(s[2][0]-s[1][0]),s[1][1]+t*(s[2][1]-s[1][1]))
                    off = lambda t: wall.deep(spot(t),inner)-goal
                    if short:  # on along the same line or circle
                        far = 1+2/_length(s)
                        circle = s[0] == "L" or all(abs(math.dist(p,s[1])-s[2]) < .01 for p in (run[-1],cubic(run[-4:],.5)))
                        if off(far) > 0 or not circle:
                            continue
                        lo,hi = 1.,far
                        for _ in range(40):
                            mid = (lo+hi)/2
                            lo,hi = (mid,hi) if off(mid) > 0 else (lo,mid)
                        path[-1] = (*s[:4],s[4]*lo) if s[0] == "A" else (s[0],s[1],spot(lo))
                        run = rail(path) if op in "UQT" else [first(path[0])]+[last(x) for x in path]
                        continue
                    home = off(1)
                    turn = next((k/64 for k in range(63,-1,-1) if off(k/64)*home < 0),None)  # the nearest place that is right
                    if turn is None:
                        continue
                    lo,hi = turn,1.
                    for _ in range(40):
                        mid = (lo+hi)/2
                        lo,hi = (lo,mid) if off(mid)*home > 0 else (mid,hi)
                    if (1-lo)*_length(s) > max(1.5,1.4*(now-goal)):  # it runs along the wall, not into it
                        continue
                    path[-1] = _split(s,[lo])[0]
                    run = rail(path) if op in "UQT" else [first(path[0])]+[last(x) for x in path]
                pts = run[::-1] if turned else run
        out.append((op,part,side,pts))
    return joined(out,hidden)


NEAR = .95  # an end no further past the line it meets than this was meant to stop there
OPEN = "LSUT"


def path_of(op, pts):
    """The axis of an open line, as points close together."""
    return dots_along(pts,12) if op in "UT" else list(pts)


def joined(rows, hidden=()):
    """An open line that ends on another open line ends on its axis.

    The two are as wide as each other at every pen, so there the round end is covered. A little further on it looks out on
    the other side: the frame that gave a corner away to a mark is no closed wall any more, and `held` did not see it.
    Where the other one ends there itself, this is its foot or its lid, and what is over is a ledge that was meant."""
    lines = [(i,part,path_of(op,pts)) for i,(op,part,_,pts) in enumerate(rows) if op in OPEN and part not in hidden and len(pts) > 1]
    out = []
    for i,(op,part,side,pts) in enumerate(rows):
        if op in OPEN and pts[0] != pts[-1] and part not in hidden:
            for turned in (False,True):
                run = pts[::-1] if turned else pts
                path = segments(run) if op in "UT" else [("L",a,b) for a,b in zip(run,run[1:])]
                s = path[-1]
                if s[0] != "L":
                    continue
                (ax,ay),(bx,by) = s[1:3]
                long,best = math.dist(s[1],s[2]),None
                for j,_,other in lines:
                    for (cx,cy),(dx,dy) in zip(other,other[1:]) if j != i else ():
                        u,v,w,z = bx-ax,by-ay,dx-cx,dy-cy
                        way = u*z-v*w
                        if abs(way) < .34*long*math.hypot(w,z):  # they run along each other
                            continue
                        t,k = ((cx-ax)*z-(cy-ay)*w)/way,((cx-ax)*v-(cy-ay)*u)/way
                        past = (1-t)*long
                        if min(math.dist(end,(ax+t*u,ay+t*v)) for end in (other[0],other[-1])) < .3:
                            continue
                        if -.001 <= k <= 1.001 and .01 < past < min(NEAR,long-.5) and (best is None or t < best):
                            best = t
                if best is not None:
                    path[-1] = ("L",s[1],(ax+best*(bx-ax),ay+best*(by-ay)))
                    run = rail(path) if op in "UT" else [first(path[0])]+[last(x) for x in path]
                    pts = run[::-1] if turned else run
        out.append((op,part,side,pts))
    return out


def standing(rows):
    """Which lines stay where they are drawn as the pen changes, and which keep to the edge of the box.

    A straight line along an axis is an edge itself, a sill or a row, and goes with the walls beside it. One that is bent, round or
    aslant is a sign, and what stands with it in one part belongs to it: moved point by point, a head would lean on its shaft and a
    ray turn about its foot. So are two that cross in their middles: of a plus in a corner only the outer arms would get longer. A straight line that runs on from a wall goes with that wall whatever else is there."""
    edges = [wall.box for wall in walls(rows)]
    level = lambda pts: next((k for k in (0,1) if max(p[k] for p in pts)-min(p[k] for p in pts) < 1e-6),None)
    signs = {part for op,part,_,pts in rows if op == "L" and level(pts) is None}
    lines = [(part,[(a+b)/2 for a,b in zip(*pts)]) for op,part,_,pts in rows if op == "L" and len(pts) == 2]
    signs |= {part for (part,here),(other,there) in combinations(lines,2) if part == other and math.dist(here,there) < .02}

    def runs_on(pts):
        k = level(pts)
        return k is not None and any(abs(pts[0][k]-edge) < .02 for box in edges for edge in (box[k]+PEN/2,box[k+2]-PEN/2))
    # A bent line stays where it is at every pen. A straight one that meets it stays with it, or its end comes out on the other side.
    bends = [path_of(op,pts) for op,_,_,pts in rows if op in "UT"]
    near = lambda p,line: any(segment(p,a,b) < .3 for a,b in zip(line,line[1:]))

    def meets_bend(pts):
        return any(near(p,line) for line in bends for p in (pts[0],pts[-1])) or any(near(p,pts) for line in bends for p in (line[0],line[-1]))
    return [("S" if op == "L" and (part in signs and not runs_on(pts) or meets_bend(pts)) else "U" if op == "T" else op,part,side,pts) for op,part,side,pts in rows]


def placed(drawing):
    """The drawing on its seat."""
    found = offset(drawing)
    if not found or not any(found[1]):
        return drawing
    dx,dy = found[1]
    return dict(drawing,parts=moved(drawing["parts"],dx,dy),solid=moved(drawing["solid"],dx,dy),
                body=moved(drawing["body"],dx,dy) if drawing.get("body") else drawing.get("body"),
                **{of: [(x+dx,y+dy) for x,y in drawing[of]] for of in ("pivots","turned")})
