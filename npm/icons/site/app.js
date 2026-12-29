// The page of the set, brought to life. It stands drawn already (each part's `html`, at build); here it is only changed.
import { motionOf, railsOf } from "./motion.js";
import { parts } from "./parts/index.js";
import { select } from "./ui.js";
import { renderLogoSvg } from "../dist/logo.js";
import { axes, code, isLogo, mannerOf, plain, presets, solid, views } from "./views.js";

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
/** What the script `name` of `FILES` brings; it is asked for the first time somebody wants it. */
const brought = (name) =>
  new Promise((done, fail) => {
    const there = () => done(self.sent[name]);
    if (self.sent?.[name]) return there();
    const file = document.querySelector(`script[src="${FILES[name]}"]`) ?? document.head.appendChild(Object.assign(document.createElement("script"), { src: FILES[name] }));
    if (file.failed) return fail();
    file.addEventListener("load", there);
    file.addEventListener("error", () => ((file.failed = true), fail()));
  });
async function bytesOf(name) {
  const text = atob(await brought(name));
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < bytes.length; i++) bytes[i] = text.charCodeAt(i);
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")));
}

/** `f` when there is nothing better to do; those that wait go one at a time. */
const waiting = [];
const idle = window.requestIdleCallback ?? ((f) => setTimeout(() => f({ timeRemaining: () => 8 }), 30));
function later(f) {
  if (waiting.push(f) === 1) idle(work);
}
function work(left) {
  do waiting[0](), waiting.shift();
  while (waiting.length && left.timeRemaining() > 6);
  if (waiting.length) idle(work);
}

/* The few icons the first screen and the controls are made of come with this script (`FEW`, by build.mjs); the page works with
   them, and what shows the whole set waits for `whole`. */
/* global FEW, READY, FILES, bring, told, speak, wanted */
const icons = new Map(FEW);
const set = { groups: [], icons: [] };
const see = views((name) => icons.get(name), set);
/** Somebody is here: a hand on the page. What the first screen does without waits for it: the drawings and the engine are nine
 *  tenths of all there is to fetch. */
const woken = new Promise((up) => {
  for (const what of ["scroll", "pointermove", "pointerdown", "touchstart", "keydown", "focusin"]) addEventListener(what, up, { once: true, passive: true });
});
const whole = woken.then(() => bytesOf("set")).then((r) => r.json()).then((packed) => {
  const rail = railsOf(packed.index, packed.blob);
  packed.names.forEach((name, i) => icons.set(name, { name, rail: rail(packed.at[i]), solid: !!packed.solid[i], filled: packed.filled[i] && { rail: rail(packed.filled[i][0]), solid: !!packed.filled[i][1] }, group: packed.group[i], words: packed.words[i] }));
  set.groups = packed.groups;
  set.icons = packed.names.map((name, i) => [name, packed.group[i], packed.words[i]]);
  return packed;
});
whole.catch(() => ($("broken").hidden = false));

/* One stop for the Tab key among many buttons; the arrows go between them, `across()` to a row */
function stop(box, at) {
  for (const b of box.querySelectorAll("[tabindex='0']")) if (b !== at) b.tabIndex = -1;
  if (at) at.tabIndex = 0;
}
const stepOf = (e, across) => (e.altKey || e.ctrlKey || e.metaKey ? undefined : { ArrowRight: 1, ArrowLeft: -1, ArrowDown: across, ArrowUp: -across, Home: -Infinity, End: Infinity }[e.key]);
function rove(box, across, press = false) {
  box.addEventListener("focusin", (e) => e.target.closest("button") && stop(box, e.target.closest("button")));
  box.addEventListener("keydown", (e) => {
    const step = stepOf(e, across?.() ?? 1);
    if (!step) return;
    const all = [...box.querySelectorAll("button")].filter((b) => b.offsetWidth);
    const to = all.indexOf(document.activeElement) + step;
    e.preventDefault();
    const next = all[Math.abs(to) === Infinity ? (to < 0 ? 0 : all.length - 1) : press ? (to + all.length) % all.length : to];
    next?.focus();
    if (press) next?.click();
  });
}
const pick = (box, value) => {
  for (const b of box.children) b.setAttribute("aria-checked", b.dataset.v === String(value));
  stop(box, box.querySelector("[aria-checked=true]"));
};
/** A row of `radios` of which one is taken. */
function choice(box, take) {
  rove(box, undefined, true);
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.ariaChecked === "true") return;
    pick(box, b.dataset.v);
    take(b.dataset.v);
  });
}

/* The engine works on a grid as fine as the size: past 48 px, where the pen only grows in step, it is drawn at 48 and enlarged. */
const drawnAt = (motion, name, size, look) => {
  const svg = motion(name, Math.min(size, 48), look);
  return size > 48 ? svg.replace(/width="48" height="48"/, `width="${size}" height="${size}"`) : svg;
};

/* What is worn. A part is told at once if it is near what is seen, and else as it comes there. */
const worn = [];
const near = new IntersectionObserver((all) => {
  for (const { target, isIntersecting } of all)
    for (const one of worn) {
      if (one.el !== target) continue;
      one.near = isIntersecting;
      tell(one);
    }
}, { rootMargin: "300px" });
const wearing = ({ name, look, tint }) => `${name} ${isLogo(name) ? tint : ""} ${code(look)}`;
function tell(one) {
  const now = wearing(page.of);
  if (!one.near || one.last === now) return;
  one.last = now;
  one.f();
}

/* An engine just started runs slowly: it is run in while nothing else is to do. */
const warm = (motion) => {
  for (const name of ["bell", "camera", "teapot", "scissors", "umbrella", "box-open", "bell", "camera", "teapot", "scissors", "umbrella", "box-open"]) later(() => motion(name, 24, plain));
  return motion;
};

const first = { name: "camera", look: plain, tint: "own" };
const page = {
  see, calm, later, choice, pick, rove, stop, stepOf,
  /** What is chosen in the sheet: an icon, which other parts show too, and the look the sheet has. The rest of the page stays plain. */
  of: first,
  /** The logo `name` as it is in colour: undefined for another icon, for one drawn in one colour, and until `logos` has brought them. */
  logo: (name) => (page.of.tint === "own" ? page.marks?.[name] : undefined),
  logos: () => (page.bringing ??= bytesOf("logos").then((r) => r.json()).then((marks) => ((page.marks = marks), dock()))),
  woken, brought,
  /** The acts of the first screen, worked out at build. */
  ready: READY,
  /** The language that is read, and what it brings: `ready` sentences, and `dict`, the icon each word stands for. */
  lang: () => document.documentElement.lang,
  bring,
  /** English words in it, `{places}` filled. */
  t: (en, places) => told(en, places),
  /** A number as it is written there. */
  n: (n) => n.toLocaleString(page.lang()),
  /** Chooses a name, a look, or both. */
  set(what) {
    page.of = { ...page.of, ...what };
    dock();
    for (const one of worn) tell(one);
  },
  /** `f` whenever what is chosen is not what `el` last drew, and `el` is near what is seen. Not called for what it was built with. */
  wear(el, f) {
    worn.push({ el, f, last: wearing(first), near: false });
    // (watched anew, for one already watched is not told of again)
    near.unobserve(el);
    near.observe(el);
  },
  /** `f` as the language changes. (What is marked `data-t` changes by itself.) */
  onLang: (f) => langs.push(f),
  /** The engine's own motion, once it is there: `(name, size, look) -> svg` that moves by itself, "" for one that stands still. */
  motion: () => (page.engine ??= Promise.all([bytesOf("acts").then((r) => r.arrayBuffer()), whole]).then(async ([wasm, { index, blob }]) => warm(await motionOf(wasm, index, blob))).catch(() => () => "")),
  /** Plays the icon in `at` once: what stands in `at` is drawn anew; one that has no motion only if it is to be there `still`. */
  async play(at, name, size, look = plain, still = false) {
    if (at.until > performance.now()) return;
    at.until = Infinity;
    const motion = await page.motion();
    // (drawn anew in another look meanwhile, it is left alone)
    if (at.until !== Infinity) return;
    const svg = drawnAt(motion, name, size, look);
    at.until = 0;
    if (!svg) return void (still && (at.innerHTML = see.draw(name, size, look)));
    at.innerHTML = svg;
    const ms = parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 800;
    at.until = performance.now() + ms;
    // (some acts end as something else, a lock open: once that has been seen, the icon is itself again)
    const acted = at.firstChild;
    setTimeout(() => acted.parentNode === at && (at.innerHTML = see.draw(name, size, look)), ms + 700);
  },
  async copy(text, button) {
    let done = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = Object.assign(document.createElement("textarea"), { value: text });
      area.style.cssText = "position:fixed;opacity:0";
      document.body.append(area);
      area.select();
      done = document.execCommand("copy");
      area.remove();
    }
    $("said").textContent = done ? page.t("Copied") : page.t("Could not copy");
    const mark = button?.querySelector("b");
    if (!mark || !done) return;
    mark.innerHTML = see.draw("check", 16);
    clearTimeout(mark.said);
    mark.said = setTimeout(() => (mark.innerHTML = see.draw("copy", 16)), 1400);
  },
};
const langs = [];

/* The dock: the four choices, and the six manners that are choices made together */
const selects = Object.fromEntries(
  ["manner", "tint", ...Object.keys(axes)].map((id) => [
    id,
    select($(`d-${id}`), { draw: (name, size) => see.draw(name, size), onChange: (v) => page.set(id === "tint" ? { tint: v } : { look: id === "manner" ? presets.get(v) : { ...page.of.look, [id]: id === "stroke" ? +v : v } }) }),
  ]),
);
function dock() {
  const { name, look } = page.of;
  // (a logo is its owner's: no style changes it)
  $("dock").classList.toggle("logo", isLogo(name));
  const logo = page.logo(name);
  selects.manner.value = mannerOf(look) ?? "";
  for (const axis of Object.keys(axes)) selects[axis].value = look[axis];
  $("d-icon").innerHTML = logo ? see.mark(logo, 24) : see.draw(name, 24, look);
  $("d-name").textContent = name;
}
// (the four stand folded behind the style)
const unfold = (to) => $("d-more").setAttribute("aria-expanded", $("dock").classList.toggle("open", to));
$("d-more").addEventListener("click", () => unfold());
document.addEventListener("pointerdown", (e) => $("dock").contains(e.target) || unfold(false));
document.addEventListener("focusin", (e) => $("dock").contains(e.target) || unfold(false));
$("dock").addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || e.defaultPrevented || !$("dock").classList.contains("open")) return;
  unfold(false);
  $("d-more").focus();
});
$("d-copy").addEventListener("click", (e) => {
  const logo = page.logo(page.of.name);
  page.copy(logo ? renderLogoSvg(logo) : see.draw(page.of.name, 24, page.of.look).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'), e.currentTarget);
});

/* Every `<b data-i="name" data-s="size">` is an icon of the set, drawn at build. It moves as a pointer comes over it, or over
   the button or link it stands in; a finger taps. */
const host = (e) => e.target.closest?.("a, button, label, summary") ?? e.target.closest?.("[data-i]");
const stir = (el) => {
  if (calm.matches) return;
  // (the act of `copy` ends in a tick, which here says that it is copied: it is left to `page.copy`)
  for (const b of el.matches("[data-i]") ? [el] : el.querySelectorAll("[data-i]:not([data-i=copy])")) page.play(b, b.dataset.i, +(b.dataset.s ?? 16), b.hasAttribute("data-f") ? solid : plain);
};
document.addEventListener("pointerover", (e) => {
  const el = host(e);
  if (!el || e.pointerType === "touch" || el.contains(e.relatedTarget)) return;
  stir(el);
});
document.addEventListener("focusin", (e) => e.target.matches(":focus-visible") && host(e) && stir(host(e)));
document.addEventListener("click", (e) => e.pointerType === "touch" && host(e) && stir(host(e)));

/* Each part, as it comes near; those that show the set at large, once it is here */
const shows = new Set(["stage", "sheet", "say", "eg", "over"]);
const come = new IntersectionObserver((all) => {
  for (const { target, isIntersecting } of all) {
    if (!isIntersecting) continue;
    come.unobserve(target);
    const start = () => parts[target.id].start(page, target);
    if (shows.has(target.id)) whole.then(start, () => {});
    else start();
  }
}, { rootMargin: "900px" });
for (const id of Object.keys(parts)) come.observe($(id));

const tongues = ["lang", "tongue"].map((id) => select($(id), {
  draw: (name, size) => see.draw(name, size),
  onChange: async (to) => {
    for (const one of tongues) one.value = to;
    try {
      localStorage.setItem("invar-icons-lang", to);
    } catch {}
    if (!(await speak(to, later))) return;
    // (and again after the parts out of sight, whose words are changed when there is time)
    const heard = () => langs.forEach((f) => f());
    heard();
    later(heard);
  },
}));
for (const one of tongues) one.value = wanted;
// (the foot may lie under the page still as the keys come to it)
document.querySelector("footer").addEventListener("focusin", (e) => e.target.matches(":focus-visible") && scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
$("menu").addEventListener("click", (e) => e.target.closest("a") && $("menu").hidePopover());
dock();
woken.then(page.motion);
document.documentElement.dataset.ready = "";
