import { createHash } from "node:crypto";
import { pionDrawings } from "../src/rails.mjs";

/** The engine and the page share one copy of each packed drawing, addressed by byte offset. */
export function drawingsOf(source) {
  const byId = pionDrawings(source);
  // Match motion.py. The IDs and the byte format must agree with the cached engine.
  const numbersSrc = "packed-v1\n" + byId.map((r) => (r ? `${r.id}:${r.name}:${r.solid}:${r.mass}:${r.baseId}` : "")).join("\n") + "\n";
  const numbers = createHash("sha256").update(numbersSrc).digest("hex");
  const railAt = new Map();
  const blobParts = [];
  let blobLen = 0;
  const indexParts = [];
  const enc89 = (n) => String.fromCharCode(35 + n);
  for (let id = 0; id < byId.length; id++) {
    const r = byId[id];
    if (!r) {
      indexParts.push("####");
      continue;
    }
    let offset = railAt.get(r.rail);
    if (offset === undefined) {
      offset = blobLen;
      railAt.set(r.rail, offset);
      blobParts.push(r.rail);
      blobLen += r.rail.length;
    }
    const v = offset + 1;
    const d2 = v % 89;
    const q1 = (v - d2) / 89;
    const d1 = q1 % 89;
    const q2 = (q1 - d1) / 89;
    const d0 = q2 % 89;
    const hi = (q2 - d0) / 89;
    indexParts.push(enc89(d0) + enc89(d1) + enc89(d2) + enc89((hi << 1) | r.solid));
  }
  return { byId, index: indexParts.join(""), blob: blobParts.join(""), numbers };
}
