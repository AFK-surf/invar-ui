// The set, one group at a time, or what is searched for in all of it; at its foot what is chosen, its look, and its SVG.
import { code, isLogo, meanings, opens, said } from "../views.js";

/** As many as are drawn at a time: more than the largest group. */
const LOT = 200;
const first = "Media";

export const html = (see, facts) => `
  ${opens("{total} icons", "{groups} groups. Search by name or meaning, choose one, copy its SVG.")}
  <div class="box">
    <div class="side">
      <label class="ui-field"><b data-i="search"></b><input id="find" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="Name or meaning" data-t-hold aria-label="Search the icons" data-t-label><button type="button" class="ui-clear" id="unfind" aria-label="Clear" data-t-label><b data-i="close" data-s="12"></b></button></label>
      <div class="groups" role="toolbar" aria-label="Groups" data-t-label>${see.set.groups.map((g, i) => `<button type="button" data-g="${i}" aria-pressed="${g === first}" tabindex="${g === first ? 0 : -1}"><b data-i="${facts.covers[i]}"></b>${said(g)}<i>${facts.sizes[i]}</i></button>`).join("")}</div>
    </div>
    <div class="card">
      <p class="head" role="status"></p>
      <div class="cells" role="listbox" aria-label="Icons" data-t-label></div>
      <div id="dock">
        <b id="d-icon"></b><span id="d-name">camera</span>
        <!--dock-->
        <button type="button" class="ui-btn square ghost" id="d-more" aria-expanded="false" aria-controls="d-four" aria-label="Corner, stroke, fill, stance" data-t-label><b data-i="sliders"></b></button>
        <!--four-->
        <button type="button" class="ui-btn ink" id="d-copy"><b data-i="copy"></b>${said("Copy SVG")}</button>
      </div>
    </div>
  </div>`;

export function start(page, el) {
  const { see } = page;
  const { icons, groups } = see.set;
  const [side, cells, head, find, unfind, name] = [".groups", ".cells", ".head", "#find", "#unfind", "#d-name"].map((s) => el.querySelector(s));
  const members = groups.map((_, g) => icons.flatMap(([, own], i) => (own === g ? [i] : [])));

  /* What stands in the card */
  let group = groups.indexOf(first);
  let list = []; // the icons of it, by their place in the set
  let drawn = 0; // how many of them are there yet
  let look = "";
  // (the chosen one stands on black)
  const pic = (name) => (page.logo(name) ? see.mark(page.logo(name), 24, name === page.of.name) : see.draw(name, 24, page.of.look));
  const cell = (i) => `<button type="button" role="option" data-n="${icons[i][0]}" aria-label="${icons[i][0]}" aria-selected="${icons[i][0] === page.of.name}" tabindex="-1">${pic(icons[i][0])}</button>`;
  function more() {
    if (drawn >= list.length) return;
    const lot = list.slice(drawn, (drawn += LOT));
    cells.insertAdjacentHTML("beforeend", lot.map(cell).join(""));
    if (!page.marks && lot.some((i) => isLogo(icons[i][0]))) page.logos().then(() => paint(isLogo), () => {});
  }
  /** Draws those anew that `which` names. */
  function paint(which) {
    for (const b of cells.children) if (which(b.dataset.n)) (b.innerHTML = pic(b.dataset.n)), (b.until = 0);
  }
  const taken = () => cells.querySelector("[aria-selected=true]");
  function show(of) {
    list = of;
    drawn = 0;
    look = code(page.of.look);
    cells.replaceChildren();
    cells.scrollTo(0, 0);
    more();
    page.stop(cells, taken() ?? cells.firstChild);
  }
  cells.addEventListener("scroll", () => {
    if (cells.scrollTop + cells.clientHeight * 2 > cells.scrollHeight && cells.scrollLeft + cells.clientWidth * 2 > cells.scrollWidth) more();
  }, { passive: true });

  /* Which: a group, or what is found */
  const parts = icons.map(([name, g, words]) => [name, name.split("-"), words.split(" "), groups[g].toLowerCase(), g]);
  function found(asked) {
    // (a word of another language stands for the icons it is said by in a sentence)
    const said = new Map(asked.map((q) => [q, new Set([...own].filter(([word]) => word.startsWith(q)).map(([, name]) => name))]));
    const there = groups.map((group) => page.t(group).toLowerCase());
    // How well each word is met: by the name's first word, another of its words, the meaning, the category.
    const met = ([, parts, words, group, g], q) => (said.get(q).has(parts.join("-")) ? 1 : parts[0] === q ? 0 : parts[0].startsWith(q) ? 1 : parts.some((w) => w.startsWith(q)) ? 2 : words.some((w) => w.startsWith(q)) ? 3 : group.startsWith(q) || there[g].startsWith(q) ? 4 : NaN);
    const whole = asked.join("-");
    return parts
      .flatMap((p, i) => {
        const rank = p[0] === whole ? -1 : asked.reduce((sum, q) => sum + met(p, q), 0);
        return Number.isNaN(rank) ? [] : [[i, rank]];
      })
      .sort((a, b) => a[1] - b[1] || a[0] - b[0])
      .map(([i]) => i);
  }
  const asked = () => find.value.trim().toLowerCase().split(/[\s-]+/).filter(Boolean);
  function title() {
    head.innerHTML = !asked().length
      ? `<strong>${page.t(groups[group])}</strong> ${list.length}`
      : list.length ? `<strong>${page.t("Found")}</strong> ${page.t("{n} of {all}", { n: page.n(list.length), all: page.n(icons.length) })}` : page.t("No icons found");
  }
  /** The words of the language that is read; and Chinese ones wherever they are typed. */
  let own = new Map();
  async function learn() {
    const to = /[\u4e00-\u9fff]/.test(find.value) && !/^(zh|ja)/.test(page.lang()) ? "zh-CN" : page.lang();
    if (own.of === to) return;
    own = Object.assign(new Map(), { of: to });
    own = Object.assign(meanings((await page.bring(to))?.dict), { of: to });
    if (asked().length) search();
  }
  function search() {
    learn();
    const words = asked();
    for (const b of side.children) b.ariaPressed = !words.length && +b.dataset.g === group;
    show(words.length ? found(words) : members[group]);
    title();
  }
  find.addEventListener("input", search);
  find.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && find.value) (find.value = ""), search();
    else if ((e.key === "Enter" || e.key === "ArrowDown") && list.length && !e.isComposing) {
      // (under a thumb the first is in sight, and the keyboard only has to go)
      if (matchMedia("(hover: none)").matches) find.blur();
      else cells.firstChild.focus({ focusVisible: true });
    } else return;
    e.preventDefault();
  });
  unfind.addEventListener("click", () => {
    find.value = "";
    search();
    find.focus();
  });
  const reach = (b, behavior) => side.scrollTo({ left: b.offsetLeft - (side.clientWidth - b.offsetWidth) / 2, behavior });
  page.rove(side);
  side.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    group = +b.dataset.g;
    find.value = "";
    search();
    reach(b, page.calm.matches ? "instant" : "smooth");
  });

  /* One of them: named at the foot and moving as it is pointed at, chosen by a press */
  const of = (e) => e.target.closest("[data-n]");
  const tell = (b) => (name.textContent = b?.dataset.n ?? page.of.name);
  const stir = (b) => page.calm.matches || page.logo(b.dataset.n) || page.play(b, b.dataset.n, 24, page.of.look);
  cells.addEventListener("pointerover", (e) => {
    const b = of(e);
    if (e.pointerType === "touch" || !b || b.contains(e.relatedTarget)) return;
    tell(b);
    stir(b);
  });
  cells.addEventListener("pointerleave", () => tell());
  cells.addEventListener("focusin", (e) => {
    page.stop(cells, of(e));
    if (e.target.matches(":focus-visible")) tell(of(e)), stir(of(e));
  });
  cells.addEventListener("focusout", () => tell());
  cells.addEventListener("click", (e) => {
    const b = of(e);
    if (!b) return;
    page.set({ name: b.dataset.n });
    if (e.pointerType === "touch") stir(b);
  });
  cells.addEventListener("keydown", (e) => {
    const all = [...cells.children];
    const sideways = getComputedStyle(cells).gridAutoFlow.startsWith("column");
    // (as many as stand in line with the first)
    const line = Math.max(1, all.findIndex((b) => (sideways ? b.offsetLeft > all[0].offsetLeft : b.offsetTop > all[0].offsetTop)));
    const step = page.stepOf(e, line);
    if (!step) return;
    e.preventDefault();
    const by = sideways && Math.abs(step) !== Infinity ? (e.key === "ArrowRight" || e.key === "ArrowLeft" ? step * line : step / line) : step;
    const to = all.indexOf(document.activeElement) + by;
    (Math.abs(to) === Infinity ? all.at(to < 0 ? 0 : -1) : all[to])?.focus();
  });

  search();
  reach(side.children[group], "instant");
  page.onLang(() => (learn(), title()));
  let { name: chosen, tint } = page.of;
  page.wear(el, () => {
    const [was, now] = [chosen, page.of.name];
    if (look !== code(page.of.look)) paint(() => true);
    else if (tint !== page.of.tint) paint(isLogo);
    else paint((name) => isLogo(name) && (name === was || name === now));
    [look, tint, chosen] = [code(page.of.look), page.of.tint, now];
    for (const b of cells.children) b.ariaSelected = b.dataset.n === page.of.name;
    tell();
  });
}
