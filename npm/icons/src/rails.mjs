// The Pion generator writes one byte per character, escaping backslashes and non-printable bytes.
// Keep the bytes intact for the motion engine. Static renderers take the printable drawing below.
export function pionDrawings(source) {
  const byId = [];
  const byFn = new Map();
  const drawn = /^pub fn (\w+)\(\) -> Icon \{ icon_drawn\((\d+), "([a-z0-9-]+)", "((?:[^"\\]|\\.)*)"(?:,\s*mass=(\d+))?\) \}$/gm;
  for (const [, fn, number, name, raw, mass] of source.matchAll(drawn)) {
    const id = Number(number);
    const rail = raw.replace(/\\\\|\\x([\da-fA-F]{2})/g, (_, hex) => hex ? String.fromCharCode(parseInt(hex, 16)) : "\\");
    byId[id] = { id, name, rail, solid: 0, mass: mass ? Number(mass) : -1, baseId: -1 };
    byFn.set(fn, byId[id]);
  }
  if (!byFn.size) throw new Error("Missing icon_drawn entries in data.pion");
  const filled = /^pub fn \w+\(\) -> Icon \{ icon_solid\((\w+)\(\), (\d+), "([a-z0-9-]+)"\) \}$/gm;
  for (const [, fn, number, name] of source.matchAll(filled)) {
    const base = byFn.get(fn);
    const id = Number(number);
    if (!base || base.mass !== id) throw new Error("Orphan filled drawing in data.pion: " + name);
    byId[id] = { id, name, rail: base.rail, solid: 1, mass: -1, baseId: base.id };
  }
  return byId;
}

/** Undo scripts/icon_codec.py's packing, including straight segments omitted from cubic runs. */
export function unpackRail(bytes) {
  const digit = (i) => bytes.charCodeAt(i) - 35;
  let at = 8 + 4 * digit(0);
  const rail = [bytes.slice(0, at)];
  for (let run = 0; run < digit(1); run++) {
    const start = at;
    const cubic = digit(at) % 8 === 1;
    const n = Math.floor(digit(at + 2) / 16) * 89 + digit(at + 3);
    const field = digit(at + 4) * 89 + digit(at + 5);
    rail.push(bytes.slice(at, at + 4), field & 1 ? bytes.slice(at + 6, at + 8) : "##");
    at += 6 + 2 * (field & 1);
    let straight = 0;
    if (cubic) {
      const end = at + Math.floor((n + 14) / 18);
      for (let i = at; i < end; i++) {
        for (let mask = digit(i); mask > 0; mask &= mask - 1) straight++;
      }
      rail.push(String.fromCharCode(35 + straight), bytes.slice(at, end));
      at = end;
    }
    const last = [3840, 3840];
    for (let i = 0; i < 2 * (n - 2 * straight); i++) {
      const axis = i % 2;
      const code = bytes.charCodeAt(at++);
      if (code < 99) last[axis] = (code - 35 + 8) * 96;
      else if (code !== 99) last[axis] = (last[axis] + (code - 112) * 64 + digit(at++)) & 8191;
      const v = last[axis];
      rail.push(String.fromCharCode(35 + Math.floor(v / 89), 35 + v % 89));
    }
    if (cubic) {
      const end = at + 1 + 3 * digit(at);
      rail.push(bytes.slice(at, end));
      at = end;
    }
    if (at !== start + (field >> 1)) throw new Error("Invalid icon run length");
  }
  if (at !== bytes.length) throw new Error("Invalid icon drawing length");
  return rail.join("");
}
