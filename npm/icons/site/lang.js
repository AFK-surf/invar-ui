// Before the first paint: the language, and the one way to change it. The words stand in English; those of each other
// language are a file of their own (words/), asked for by whoever reads it. What the first screen says is here at once.
/* global FIRST, FILES */
{
  const doc = document.documentElement;
  const first = FIRST; // { ja: { "Icons": "アイコン" } }
  const files = FILES; // { ja: "ja.0123456789ab.js" }
  const sorts = [["data-t", "textContent"], ["data-t-label", "ariaLabel"], ["data-t-hold", "placeholder"]];
  const table = (to) => self.sent?.[to]?.ui ?? first[to];
  let now = "en";
  /** `en` in the language that is read, its `{places}` filled. */
  window.told = (en, places = {}) => (table(now)?.[en] ?? en).replace(/\{(\w+)\}/g, (all, place) => places[place] ?? all);
  /** The words of one part of the page. */
  const say = (part) => {
    part.lang = now;
    for (const [mark, what] of sorts)
      for (const el of [part, ...part.querySelectorAll(`[${mark}]`)].filter((el) => el.hasAttribute(mark))) {
        el.en ??= {};
        el.en[what] ??= el[what];
        const word = told(el.en[what]);
        if (el[what] !== word) el[what] = word;
      }
  };
  /** The file of a language: its words, the ready sentences, and the icon each word stands for. */
  const bring = (to) =>
    self.sent?.[to] || !files[to] ? Promise.resolve(self.sent?.[to]) : (bring[to] ??= new Promise((done) => {
      const file = Object.assign(document.createElement("script"), { src: files[to] });
      file.onload = () => done(self.sent[to]);
      file.onerror = () => (delete bring[to], done());
      document.head.append(file);
    }));
  window.bring = bring;
  /** The whole page: what is in sight at once, and each other part when `later` has time for it. */
  window.speak = async (to, later = (f) => f()) => {
    window.wanted = to;
    await bring(to);
    if (window.wanted !== to) return false;
    now = to;
    // (each part says its own language, so that none is laid out for the change of another)
    const parts = [...document.querySelectorAll("body > :is(a, header, nav, footer, p), main > *")];
    const seen = parts.map((part) => part.getBoundingClientRect()).map((r) => r.bottom > 0 && r.top < innerHeight);
    parts.forEach((part, i) => seen[i] && say(part));
    parts.forEach((part, i) => seen[i] || later(() => now === to && say(part)));
    doc.lang = to;
    return true;
  };
  const known = (tag) => (/^zh-(tw|hk|mo|hant)/i.test(tag) ? "zh-TW" : /^zh/i.test(tag) ? "zh-CN" : ["en", ...Object.keys(files)].find((to) => to === tag.slice(0, 2).toLowerCase()));
  let to = navigator.languages.map(known).find(Boolean) ?? "en";
  try {
    to = known(localStorage.getItem("invar-icons-lang") ?? "") ?? to;
  } catch {}
  now = window.wanted = to;
  if (to !== "en") {
    doc.lang = to;
    for (const part of document.querySelectorAll("body > *, main > *")) if (part.localName !== "main") say(part);
    bring(to);
  }
  /** What came after: this runs as soon as the first screen is there. */
  window.speakRest = () => to !== "en" && speak(to);
}
