/* TUMBLE — a coffee roaster's site told as one scroll, plain JavaScript.
 *
 * Everything you would change is in the lists just below: the brand, the
 * words of the story, the room colours, and what is for sale at the end.
 * The pictures are cut-outs in img/. Nothing under "the machinery" needs
 * touching to change the content.
 *
 * Needs js/vendor/gsap.min.js and js/vendor/ScrollTrigger.min.js, loaded
 * before this file.
 */

const BRAND = {
  name: "Tumble",
  tagline: "Small-batch roasters · Porto",
  currency: "€",
};

const NAV = ["Coffee", "Roastery", "Subscribe", "Visit"];

const HERO = {
  eyebrow: "Roasted on Tuesdays, gone by Friday",
  /** words inside *stars* are set in italic, in the accent colour */
  title: "Good things *fall* into place.",
  sub: "Scroll, and follow one handful of beans all the way to the cup.",
};

/**
 * The four beats of the story. `word` is the huge word that crosses
 * the screen behind the pictures; the rest is the small caption.
 */
const BEATS = [
  { word: "Fresh", step: "01", title: "Beans, by the handful", text: "Picked ripe in Huila and Sidama, roasted in ten-kilo batches, and never older than a week when they reach you.",
    facts: [["Origin", "Huila · Sidama"], ["Roasted", "Every Tuesday"], ["Batch", "10 kg"]] },
  { word: "Ground", step: "02", title: "Ground to order", text: "Burrs, not blades. Coarse for the press, fine for the machine, and only ever seconds before the water.",
    facts: [["Burrs", "64 mm, flat"], ["Dose", "18 g"], ["Grind", "Fine"]] },
  { word: "Pulled", step: "03", title: "Twenty-eight seconds", text: "Eighteen grams in, thirty-six out. Nine bars of pressure and a little patience.",
    facts: [["Pressure", "9 bar"], ["Yield", "36 g"], ["Time", "28 s"]] },
  { word: "Yours", step: "04", title: "And then it is yours", text: "Short, dark and sweet, with a crema the colour of toffee.",
    facts: [["Serve", "At 65 °C"], ["Notes", "Cocoa, toffee"], ["Best", "Right now"]] },
];

/** The colour of the room at each stop: the opening, then one for each beat. */
const ROOMS = ["#19110c", "#a23d1c", "#1c3a2d", "#12161d", "#99601a"];

const SHOP = {
  eyebrow: "Take it home",
  title: "A bag on your doorstep, *every other week.*",
  text: "Whole bean or ground for how you brew. Skip, pause or cancel whenever you like.",
  /** the first one is selected when the page opens */
  roasts: [
    { name: "Daybreak", notes: "Honey, apricot, black tea", origin: "Sidama, Ethiopia", price: 14 },
    { name: "Slow Hand", notes: "Cocoa, hazelnut, brown sugar", origin: "Huila, Colombia", price: 13 },
    { name: "Night Shift", notes: "Dark chocolate, cherry, smoke", origin: "A blend, roasted dark", price: 13 },
  ],
  grinds: ["Whole bean", "Espresso", "Filter", "Press"],
  button: "Start my subscription",
  done: "You’re in. The first bag ships Tuesday.",
};

const FOOTER = {
  /** words inside *stars* are set in italic, in the accent colour */
  line: "See you at the *counter.*",
  news: { label: "One email, every roast day", placeholder: "you@example.com", button: "Join", done: "You’re on the list." },
  visit: {
    title: "The roastery",
    lines: ["Rua do Almada 112", "4050-031 Porto"],
    hours: [["Tue – Fri", "8 – 18"], ["Sat – Sun", "9 – 16"], ["Mon", "Closed"]],
  },
  columns: [
    { title: "Coffee", links: ["Daybreak", "Slow Hand", "Night Shift", "Gift a bag"] },
    { title: "Tumble", links: ["Our farmers", "Brew guides", "Wholesale", "Careers"] },
    { title: "Follow", links: ["Instagram", "TikTok", "YouTube"] },
  ],
  small: "© Tumble Coffee. A fictional roaster.",
  legal: ["Privacy", "Terms"],
};

/* ── the machinery ─────────────────────────────────────────────────── */

/**
 * The falling beans. `x` is how far to the side each one starts and
 * `drift` how far it wanders on the way (stage units); `at` is when it
 * lets go (0–1 within the fall); `turn` is how far it spins.
 */
const BEANS = [
  { file: "bean-2.webp", x: -7, drift: 9, at: 0.0, turn: 300, size: 5.6 },
  { file: "bean-3.webp", x: -2, drift: -8, at: 0.07, turn: -340, size: 6.4 },
  { file: "bean-5.webp", x: -5, drift: 5, at: 0.14, turn: 240, size: 5 },
  { file: "bean-4.webp", x: 0, drift: 11, at: 0.21, turn: -280, size: 5.8 },
  { file: "bean-2.webp", x: -8, drift: -11, at: 0.28, turn: 360, size: 4.6 },
  { file: "bean-5.webp", x: -3, drift: 7, at: 0.36, turn: -300, size: 6.2 },
  { file: "bean-3.webp", x: 1, drift: -6, at: 0.44, turn: 260, size: 4.8 },
  { file: "bean-4.webp", x: -6, drift: 10, at: 0.52, turn: -220, size: 5.4 },
  { file: "bean-2.webp", x: -1, drift: -9, at: 0.6, turn: 320, size: 4.4 },
  { file: "bean-5.webp", x: -4, drift: 6, at: 0.68, turn: -260, size: 5.2 },
];
/**
 * The ground coffee pouring from the grinder: many small grains, one after
 * another, so it reads as a stream. Each is the photograph of the grounds,
 * very small. `at` is when it leaves the spout (0–1), `x` how far off the
 * middle of the stream it is, `land` where in the basket it ends (both in
 * stage units), `size` its width.
 */
const GRAINS = Array.from({ length: 120 }, (_, i) => {
  const r = (n) => { const v = Math.sin((i + 1) * 12.9898 * n) * 43758.5453; return v - Math.floor(v); }; // the same "random" numbers every time
  return { at: (i + r(5) * 0.8) / 120, x: (r(1) - 0.5) * 1.3, land: (r(2) - 0.5) * 9, size: 0.6 + r(3) * 0.9, turn: (r(4) - 0.5) * 500 };
});

(function () {
  "use strict";
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]; }); };
  var starred = function (t) { return esc(t).split("*").map(function (p, i) { return i % 2 ? "<em>" + p + "</em>" : p; }).join(""); };
  var money = function (n) { return BRAND.currency + n; };
  var $ = function (id) { return document.getElementById(id); };
  var pic = function (cls, file, style) { return '<img class="ts-obj ' + cls + '" src="img/' + file + '" alt="" aria-hidden="true" draggable="false"' + (style ? ' style="' + style + '"' : "") + ">"; };

  /* ── build the story ── */
  document.title = BRAND.name + " — coffee, from the bean to the cup";
  document.querySelectorAll("[data-brand]").forEach(function (e) { e.insertAdjacentText("afterbegin", BRAND.name); e.setAttribute("aria-label", BRAND.name); });
  $("nav").innerHTML = NAV.map(function (n) { return '<a href="#shop">' + esc(n) + "</a>"; }).join("");
  $("rail").innerHTML = BEATS.map(function (b) { return "<li><i></i>" + esc(b.step) + "</li>"; }).join("");
  $("hero").innerHTML = '<p class="ts-eyebrow">' + esc(HERO.eyebrow) + '</p><h1 class="ts-title">' + starred(HERO.title) + '</h1><p class="ts-sub">' + esc(HERO.sub) + "</p>";
  $("scene").innerHTML =
    BEATS.map(function (b) { return '<span class="ts-word" aria-hidden="true">' + esc(b.word) + "</span>"; }).join("") +
    '<i class="ts-shadow" aria-hidden="true"></i><i class="ts-shadow" aria-hidden="true"></i><i class="ts-shadow" aria-hidden="true"></i>' +
    // beans and grounds are drawn before what they fall into, so they disappear inside it
    BEANS.map(function (b) { return pic("ts-bean", b.file, "width:calc(var(--u) * " + b.size + ")"); }).join("") +
    pic("ts-scoop", "scoop.webp") + pic("ts-grinder", "grinder.webp") +
    '<div class="ts-obj ts-portafilter" aria-hidden="true"><img src="img/portafilter-empty.webp" alt="" draggable="false"><img class="ts-pf-full" src="img/portafilter.webp" alt="" draggable="false"></div>' +
    GRAINS.map(function (g) { return pic("ts-grain", "grounds.webp", "width:calc(var(--u) * " + g.size.toFixed(2) + ")"); }).join("") +
    '<div class="ts-obj ts-machine" aria-hidden="true"><img src="img/machine-1.webp" alt="" draggable="false"><img class="ts-m2" src="img/machine-2.webp" alt="" draggable="false"><img class="ts-m3" src="img/machine-3.webp" alt="" draggable="false"><img class="ts-m0" src="img/machine-0.webp" alt="" draggable="false"></div>' +
    pic("ts-saucer", "saucer.webp") + pic("ts-fly", "cup-solo.webp") +
    BEATS.map(function (b) { return '<div class="ts-cap"><p class="ts-step">' + esc(b.step) + " <i></i> " + esc(b.word) + "</p><h2>" + esc(b.title) + "</h2><p>" + esc(b.text) + "</p></div>"; }).join("") +
    BEATS.map(function (b) { return '<dl class="ts-facts">' + b.facts.map(function (f) { return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl>"; }).join("");

  /* ── the story: one timeline, driven by the scroll ── */
  gsap.registerPlugin(ScrollTrigger);
  var el = $("tumble");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  (function () {
      const q = gsap.utils.selector(el);
      const phone = () => window.innerWidth <= 860;
      // one stage unit: a hundredth of the stage's shorter side, so the pictures keep their size on any screen
      const u = () => Math.min(window.innerWidth, window.innerHeight * 1.05) / 100;
      /* The story is laid out on one tall strip, like a real drop: the scoop at the
         top, then the grinder, the basket, the machine and the cup, one screen
         apart. Scrolling moves a camera down the strip. Nothing slides in from the
         sides: the only things that move on their own are the things that fall. */
      const S = () => window.innerHeight * (phone() ? 0.9 : 0.96); // from one station to the next
      const at = (station, units = 0) => () => station * S() + units * u();
      const U = (n) => () => n * u();

      gsap.set(q(".ts-obj, .ts-word"), { xPercent: -50, yPercent: -50 });
      // where things stand on the strip
      gsap.set(q(".ts-scoop"), { x: U(10), y: U(-24), rotation: -8 });
      gsap.set(q(".ts-grinder"), { y: at(1) });
      gsap.set(q(".ts-portafilter"), { x: U(19.3), y: at(2) }); // measured from the pictures: the middle of its basket is straight under the grinder's outlet
      gsap.set(q(".ts-machine"), { y: at(3) });
      gsap.set(q(".ts-saucer"), { y: at(4) });
      /* The cup that flies is the cup in the machine: it starts exactly over it (the place
         and size were measured from the two pictures) and ends on the saucer. */
      const CUP = { x: -4.5, y: 17.2, scale: 0.468 };
      gsap.set(q(".ts-fly"), { x: U(CUP.x), y: at(3, CUP.y), scale: CUP.scale, autoAlpha: 0 });
      // each huge word stands behind its picture, a little above the middle
      q(".ts-word").forEach((w, i) => gsap.set(w, { y: at(i + 1, -9) }));
      // the soft shadow each standing picture casts on the floor: [station, how far below its middle, width]
      const floor = [[1, 33.5, 34], [3, 37, 66], [4, 22, 62]];
      q(".ts-shadow").forEach((sh, i) => gsap.set(sh, { xPercent: -50, yPercent: -50, y: at(floor[i][0], floor[i][1]), width: U(floor[i][2]) }));
      // On a wide screen the words sit in one column on the left and the figures in one on
      // the right, the same place at every stop. On a phone the words go under the picture.
      const half = [34, 12, 38, 26], factsDrop = [0, 17, 12, 0];
      const edge = () => Math.min(52, Math.max(18, window.innerWidth * 0.034)); // the page's side margin
      q(".ts-cap").forEach((c, i) => {
        gsap.set(c, phone()
          ? { xPercent: -50, yPercent: 0, x: 0, y: at(i + 1, half[i] + 5) }
          : { xPercent: 0, yPercent: -50, x: () => edge() - window.innerWidth / 2, y: at(i + 1) });
      });
      q(".ts-facts").forEach((f, i) => gsap.set(f, { xPercent: -100, yPercent: -50, x: () => window.innerWidth / 2 - edge(), y: at(i + 1, factsDrop[i]) }));
      q(".ts-stage")[0].classList.add("is-ready");

      // on a phone the camera stops a little low, so the picture sits above its caption
      const hold = () => (phone() ? 15 : 0);
      const cam = (station, units = 0) => () => -(station * S() + (station ? hold() + units : units) * u());

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: reduced ? true : 0.9, invalidateOnRefresh: true },
      });

      /* ── the camera: it travels between stations and almost rests at each one ── */
      const world = q(".ts-world");
      tl.fromTo(world, { y: cam(0, 0) }, { y: cam(0, 5), duration: 5 }, 0);
      tl.to(world, { y: cam(1, -2), duration: 21, ease: "sine.inOut" }, 5);
      tl.to(world, { y: cam(1, 3), duration: 8 }, 26);
      tl.to(world, { y: cam(2, -2), duration: 18, ease: "sine.inOut" }, 34);
      tl.to(world, { y: cam(2, 3), duration: 6 }, 52);
      tl.to(world, { y: cam(3, -2), duration: 16, ease: "sine.inOut" }, 58);
      tl.to(world, { y: cam(3, 3), duration: 15 }, 74);
      tl.to(world, { y: cam(4, 0), duration: 11, ease: "sine.inOut" }, 89);

      tl.to(q(".ts-cue"), { autoAlpha: 0, duration: 3 }, 0.5);

      /* ── the room changes colour on the way to each stop ── */
      const room = q(".ts-room");
      gsap.set(room, { backgroundColor: ROOMS[0] });
      [[9, 11], [37, 10], [60, 10], [89, 9]].forEach(([start, len], i) => tl.to(room, { backgroundColor: ROOMS[i + 1], duration: len, ease: "sine.inOut" }, start));

      /* ── the rail on the right shows which stop you are at ── */
      const ticks = q(".ts-rail li"), stops = [[14, 34], [42, 58], [66, 89], [93, 101]];
      ticks.forEach((t, i) => {
        tl.fromTo(t, { opacity: 0.35 }, { opacity: 1, duration: 3 }, stops[i][0]);
        if (i < ticks.length - 1) tl.to(t, { opacity: 0.35, duration: 3 }, stops[i][1]);
      });

      /* ── the scoop tips, and the beans fall with the camera into the hopper ── */
      tl.to(q(".ts-scoop"), { rotation: -58, x: U(9), duration: 7, ease: "power2.inOut" }, 1);
      q(".ts-bean").forEach((bean, i) => {
        const b = BEANS[i], start = 4 + b.at * 14;
        tl.fromTo(bean, { x: U(b.x - 3), y: U(-13), rotation: 0, autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1 }, start);
        // gravity: slow off the scoop, fast into the grinder; they end behind the hopper's glass
        tl.to(bean, { y: at(1, -20), rotation: b.turn, duration: 11, ease: "power1.in" }, start);
        tl.to(bean, { x: U(b.x + b.drift), duration: 5.5, ease: "sine.out" }, start);
        tl.to(bean, { x: U(b.x * 0.2), duration: 5.5, ease: "sine.in" }, start + 5.5);
        tl.to(bean, { autoAlpha: 0, duration: 0.8 }, start + 10.4);
      });

      /* ── the grounds pour from the outlet in a thin stream and land in the basket ──
         The outlet is 26 units below the grinder's middle; the basket's middle is the
         portafilter's own middle. Both were measured from the pictures. */
      q(".ts-grain").forEach((grain, i) => {
        const g = GRAINS[i], start = 33 + g.at * 15;
        tl.fromTo(grain, { x: U(g.x), y: at(1, 25.5), rotation: 0, autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, start);
        tl.to(grain, { y: at(2, -0.6), rotation: g.turn, duration: 6.5, ease: "power1.in" }, start);
        tl.to(grain, { x: U(g.land), duration: 2.2, ease: "sine.in" }, start + 4.3); // it spreads out only as it reaches the basket
        tl.to(grain, { autoAlpha: 0, duration: 0.5 }, start + 6.2);
      });

      /* ── the basket travels down and locks into the machine ── */
      // it swings out to the side on the way down, then slides in under the group head from the right
      tl.to(q(".ts-portafilter"), { y: at(3, -6.3), scale: 0.94, duration: 12, ease: "sine.inOut" }, 58.5);
      tl.to(q(".ts-portafilter"), { x: U(56), duration: 7, ease: "sine.inOut" }, 58.5);
      tl.to(q(".ts-portafilter"), { x: U(18), duration: 6.5, ease: "power2.inOut" }, 66);
      tl.to(q(".ts-portafilter"), { autoAlpha: 0, duration: 1.8 }, 72.2);

      /* ── the shot: empty cup, pouring, full ── */
      tl.fromTo(q(".ts-m2"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.5 }, 75.5);
      tl.fromTo(q(".ts-m3"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.5 }, 83.5);

      /* ── the basket fills while the grounds pour into it ── */
      tl.fromTo(q(".ts-pf-full"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 9, ease: "sine.inOut" }, 39);

      /* ── the cup leaves the machine, flies down and settles on its saucer ──
         At 86 the flying cup appears exactly over the cup in the picture and the
         picture swaps to the machine with an empty tray, so nothing seems to change. */
      const fly = q(".ts-fly");
      tl.to(fly, { autoAlpha: 1, duration: 0.6 }, 85.6);
      tl.fromTo(q(".ts-m0"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 86);
      tl.to(fly, { y: at(3, CUP.y - 5), scale: CUP.scale * 1.08, duration: 2.4, ease: "sine.inOut" }, 86.4); // lifted off the tray
      tl.to(fly, { y: at(4), scale: 1, duration: 10, ease: "power2.inOut" }, 88.6);
      tl.to(fly, { x: U(12), rotation: 9, duration: 5, ease: "sine.inOut" }, 88.6);    // a slow arc out…
      tl.to(fly, { x: 0, rotation: 0, duration: 5, ease: "sine.inOut" }, 93.6);        // …and back in over the saucer
      tl.fromTo(q(".ts-saucer"), { scale: 0.9 }, { scale: 1, duration: 9, ease: "power2.out" }, 90);

      /* ── the huge words drift sideways the whole way down ── */
      q(".ts-word").forEach((w, i) => tl.fromTo(w, { x: U(i % 2 ? -22 : 22) }, { x: U(i % 2 ? 22 : -22), duration: 100 }, 0));

      // the timeline is exactly 100 long, so a position reads as a percentage of the scroll
      tl.to({}, { duration: 0.001 }, 100);
  })();

  /* ── take it home ── */
  var roast = 0, grind = 0, done = false;
  $("shop-eyebrow").insertAdjacentText("beforeend", SHOP.eyebrow);
  $("shop-title").innerHTML = starred(SHOP.title);
  $("shop-text").textContent = SHOP.text;
  $("roasts").innerHTML = SHOP.roasts.map(function (x, i) { return '<button type="button" role="radio" data-roast="' + i + '"><b>' + esc(x.name) + "</b><span>" + esc(x.notes) + "</span><small>" + esc(x.origin) + "</small><em>" + money(x.price) + "</em></button>"; }).join("");
  $("grinds").innerHTML = SHOP.grinds.map(function (g, i) { return '<button type="button" role="radio" data-grind="' + i + '">' + esc(g) + "</button>"; }).join("");
  function renderShop() {
    var r = SHOP.roasts[roast];
    $("roasts").querySelectorAll("button").forEach(function (b, i) { b.classList.toggle("is-on", i === roast); b.setAttribute("aria-checked", String(i === roast)); });
    $("grinds").querySelectorAll("button").forEach(function (b, i) { b.classList.toggle("is-on", i === grind); b.setAttribute("aria-checked", String(i === grind)); });
    // the bag is blank in the photograph; the roast is printed on it here
    $("print").innerHTML = "<small>" + esc(BRAND.name) + " · N° " + String(roast + 1).padStart(2, "0") + "</small><b>" + esc(r.name) + "</b><span>" + esc(r.notes) + "</span><i>250 g</i>";
    $("go").innerHTML = done ? "✓ " + esc(SHOP.done) : esc(SHOP.button) + " · " + money(r.price) + ' <i aria-hidden="true">→</i>';
    $("choice").textContent = r.name + ", " + SHOP.grinds[grind].toLowerCase() + ", every two weeks.";
  }
  $("roasts").addEventListener("click", function (e) { var b = e.target.closest("[data-roast]"); if (b) { roast = +b.dataset.roast; done = false; renderShop(); } });
  $("grinds").addEventListener("click", function (e) { var b = e.target.closest("[data-grind]"); if (b) { grind = +b.dataset.grind; renderShop(); } });
  // This only shows a message. Send the choice (SHOP.roasts[roast], SHOP.grinds[grind]) to your own system here.
  $("go").addEventListener("click", function () { done = true; renderShop(); });
  renderShop();

  /* ── footer ── */
  $("foot-line").innerHTML = starred(FOOTER.line);
  $("news-label").textContent = FOOTER.news.label;
  $("news-email").placeholder = FOOTER.news.placeholder;
  $("news-button").insertAdjacentText("afterbegin", FOOTER.news.button + " ");
  // This only shows a message. Send the address to your own mailing list here.
  $("news").addEventListener("submit", function (e) { e.preventDefault(); $("news-row").outerHTML = '<p role="status">✓ ' + esc(FOOTER.news.done) + "</p>"; });
  $("visit").innerHTML = "<h3>" + esc(FOOTER.visit.title) + "</h3><address>" + FOOTER.visit.lines.map(function (l) { return "<span>" + esc(l) + "</span>"; }).join("") + "</address><dl>" +
    FOOTER.visit.hours.map(function (h) { return "<div><dt>" + esc(h[0]) + "</dt><dd>" + esc(h[1]) + "</dd></div>"; }).join("") + "</dl>";
  $("visit").insertAdjacentHTML("afterend", FOOTER.columns.map(function (c) { return '<nav class="tfoot-col" aria-label="' + esc(c.title) + '"><h3>' + esc(c.title) + "</h3>" + c.links.map(function (l) { return '<a href="#">' + esc(l) + "</a>"; }).join("") + "</nav>"; }).join(""));
  $("foot-small").textContent = FOOTER.small;
  $("foot-legal").innerHTML = FOOTER.legal.map(function (l) { return '<a href="#">' + esc(l) + "</a>"; }).join("");

  /* ── things rise into place the first time they are seen ── */
  var rise = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); rise.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll("[data-rv]").forEach(function (x) { rise.observe(x); });
})();
