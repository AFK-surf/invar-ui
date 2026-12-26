"""Audit the mounted icons at every 240 Hz step through the longest one-shot gesture."""
import argparse
import csv
import os
from pathlib import Path
import subprocess

import cv2 as cv
import numpy as np

from gen_invar_icons import names

COLUMNS = 32    # `shots_icons_columns`
SCALE = 4
SIDE = 32 * SCALE
# A stroke that is written anew keeps 0.3 of its length and a wave as much of its ink, so nothing is ever gone.
LEAST = 0.25
# What may change from one frame of 240 to the next. The corner of a sheet that turns into a tick comes closest.
MOST = 0.2
# What an act has to change at its height, as a share of the ink, or nobody sees it.
SEEN = 0.01


def capture(binary, out):
    env = dict(os.environ, DESKTOP_SHOTS_ONLY="icons", DESKTOP_SHOTS_OUT=str(out))
    for mode in ("motions", "frames"):
        with (out / f"{mode}.log").open("w") as log:
            subprocess.run([binary.resolve()], env=dict(env, INVAR_AUDIT=mode),
                           stdout=log, stderr=subprocess.STDOUT, check=True)


def measure(out):
    parts = {}
    with (out / "motions.log").open() as f:
        for row in csv.reader(f):
            if row and row[0] == "part":
                _, name, index, motion = row
                actions = parts.setdefault(name, [])
                if len(actions) != int(index):
                    raise ValueError(f"Missing or duplicate part for {name}")
                actions.append(motion)
    if list(parts) != names():
        raise ValueError("Motion samples do not match the current catalog order")
    n = len(parts)
    rows = (n + COLUMNS - 1) // COLUMNS

    def cells(image):
        blocks = image.reshape(rows, SIDE, COLUMNS, SIDE).transpose(0, 2, 1, 3)
        return blocks.reshape(rows * COLUMNS, -1)[:n]

    # As many as the feel takes for the longest act: 202 in the usual one.
    steps = max((int(p.stem[5:]) for p in out.glob("step-*.png")), default=0)
    ink, changes, distance = [], [], []
    peak, most = np.zeros(n), np.zeros(n)
    for step in range(steps + 1):
        image = cv.imread(str(out / f"step-{step}.png"), cv.IMREAD_GRAYSCALE)
        if image is None or image.shape != (rows * SIDE, COLUMNS * SIDE):
            raise ValueError(f"Missing or invalid grid at frame {step}")
        image = 255 - image
        mass = cells(image).sum(axis=1)
        ink.append(mass / (255 * SCALE ** 2))
        mask = image >= 128
        # Binary support is diagnostic. A fading ray can fall below the
        # threshold without moving. Gate the continuous coverage change.
        dist = cv.distanceTransform((~mask).astype("uint8"), cv.DIST_L2, 5)
        if step == 0:
            start = image
        else:
            delta = cells(cv.absdiff(image, previous)).sum(axis=1)
            changes.append(delta / np.maximum(1, mass + last_mass))
            distance.append(cells(np.maximum(dist * last_mask, last_dist * mask)).max(axis=1) / SCALE)
        off = cells(cv.absdiff(image, start))
        peak, most = np.maximum(peak, off.sum(axis=1)), np.maximum(most, off.max(axis=1))
        previous, last_mass, last_mask, last_dist = image, mass, mask, dist

    ink, changes, distance = map(np.asarray, (ink, changes, distance))
    end_lsb = cells(cv.absdiff(image,start)).max(axis=1)
    for j, (name, actions) in enumerate(parts.items()):
        active = set(actions) != {"Still"}
        ratio = ink[:, j].min() / max(1e-9, min(ink[0, j], ink[-1, j]))
        delta = changes[:, j].max()
        # One grey level is the renderer's own rounding: a settled icon can shift by it when a neighbour stops.
        moved = most[j] > 1
        scripted = set(actions) == {"Script"}
        # A shot must land on the drawing.
        astray = scripted and end_lsb[j] > 1
        jumps = changes[:,j] * (ink[:-1,j]+ink[1:,j]) / (2*max(1e-9, ink[0,j]))
        missing, abrupt = ratio < LEAST, delta > MOST
        unseen = active and peak[j] / (255 * SCALE ** 2) < SEEN * ink[0, j]
        yield dict(name=name, parts="|".join(actions), active=active, frames=steps + 1,
                   script_return_lsb=int(end_lsb[j]) if scripted else None,
                   ink_start=ink[0, j], ink_end=ink[-1, j], ink_min=ink[:, j].min(),
                   ink_fraction=ratio, max_changed_area=peak[j] / (255 * SCALE ** 2),
                   adjacent_delta=delta, delta_frame=1 + changes[:, j].argmax(),
                   threshold_distance=distance[:, j].max(), distance_frame=1 + distance[:, j].argmax(),
                   peak_relative_to_rest=jumps.max(),
                   failed=bool(missing or abrupt or unseen or astray or active != moved or min(ink[0,j],ink[-1,j]) <= 0))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--shots", type=Path)
    args = parser.parse_args()
    out = args.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    if args.shots:
        capture(args.shots, out)
    cv.setNumThreads(2)
    rows = list(measure(out))
    with (out / "motion-audit.csv").open("w", newline="") as stream:
        writer = csv.DictWriter(stream, list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    print(f'{len(rows)} names, {sum(r["active"] for r in rows)} moving, {len(rows)*rows[0]["frames"]} samples')
    print(f'Minimum ink {min(r["ink_fraction"] for r in rows):.2%}, '
          f'maximum adjacent change {max(r["adjacent_delta"] for r in rows):.2%}')
    failed = [r["name"] for r in rows if r["failed"]]
    if failed:
        raise SystemExit("Motion regression in " + ", ".join(failed))


if __name__ == "__main__":
    main()
