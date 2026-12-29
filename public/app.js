/* Behavior for the Sister Sips site. Menu content and prices live in menu.js. */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = (n) => `$${n.toFixed(2).replace(/\.00$/, "")}`;
const byId = (id) => DRINKS.find((d) => d.id === id);

$$("[data-order]").forEach((a) => (a.href = SHOP.orderUrl));
$$("[data-message]").forEach((a) => (a.href = SHOP.messageUrl));

/* ---------- Hero lineup ----------
   Each cup is cut from the shop's own banner. Coordinates are pixels in the
   2172 x 724 original: x is the left edge of a 320 x 620 frame starting at
   y = 100, and outline traces the cup inside it. */
const BANNER = `${PHOTO_BASE}4a89f86e-8c0f-4b79-891c-8adc8a613622/`;
const LINEUP = [
  { id: "strawberry-shortcake", label: "Strawberry Shortcake", x: 340, outline: [[350, 278], [378, 252], [422, 236], [458, 221], [533, 206], [535, 144], [642, 144], [634, 238], [648, 270], [648, 286], [641, 296], [634, 308], [628, 342], [617, 460], [600, 640], [593, 672], [582, 694], [558, 706], [528, 714], [473, 714], [443, 706], [419, 694], [408, 672], [401, 640], [382, 460], [368, 342], [348, 314]] },
  { id: "fruity-pebble", label: "Fruity Pebble", x: 627, outline: [[643, 298], [647, 288], [656, 277], [674, 266], [707, 250], [760, 239], [812, 239], [866, 250], [901, 266], [932, 288], [932, 318], [922, 342], [905, 460], [885, 640], [878, 672], [867, 694], [843, 706], [813, 714], [763, 714], [733, 706], [709, 694], [698, 672], [691, 640], [668, 460], [649, 342], [641, 318]] },
  { id: "santas-cookies", label: "Santa’s Cookies", x: 919, outline: [[934, 290], [968, 264], [1015, 248], [1050, 238], [1120, 238], [1163, 250], [1194, 266], [1219, 288], [1220, 318], [1212, 342], [1197, 460], [1177, 640], [1170, 672], [1159, 694], [1135, 706], [1105, 714], [1053, 714], [1023, 706], [999, 694], [988, 672], [981, 640], [959, 460], [940, 342], [934, 318]] },
  { id: "coco-cloud", label: "Coco Cloud", x: 1207, outline: [[1275, 250], [1328, 243], [1330, 152], [1368, 152], [1374, 235], [1427, 235], [1462, 103], [1494, 103], [1458, 245], [1478, 266], [1492, 290], [1501, 325], [1520, 345], [1520, 372], [1507, 392], [1488, 460], [1482, 520], [1466, 640], [1459, 672], [1448, 694], [1424, 706], [1394, 714], [1341, 714], [1311, 706], [1287, 694], [1276, 672], [1269, 640], [1254, 520], [1238, 400], [1216, 375], [1216, 345], [1240, 322], [1248, 290], [1260, 266]] },
  { id: "biscoff", label: "Biscoff Cookie Butter", x: 1504, outline: [[1538, 226], [1776, 226], [1784, 262], [1796, 280], [1818, 300], [1820, 328], [1802, 345], [1794, 400], [1781, 520], [1766, 640], [1759, 672], [1748, 694], [1724, 706], [1694, 714], [1630, 714], [1600, 706], [1576, 694], [1565, 672], [1558, 640], [1545, 520], [1532, 400], [1522, 345], [1511, 325], [1511, 302], [1528, 278]] },
];

// A cup leaves the lineup when its drink is removed from menu.js.
$("#lineup").innerHTML = LINEUP.filter((cup) => byId(cup.id)).map((cup, i) => {
  const clip = cup.outline
    .map(([x, y]) => `${(((x - cup.x) / 320) * 100).toFixed(2)}% ${(((y - 100) / 620) * 100).toFixed(2)}%`)
    .join(",");
  return `<li style="--i:${i}">
    <button class="cup" data-drink="${cup.id}">
      <img src="${BANNER}-/crop/320x620/${cup.x},100/-/format/auto/-/quality/best/" width="320" height="620" alt="" style="clip-path:polygon(${clip})">
      <span class="sticker">${cup.label}</span>
    </button>
  </li>`;
}).join("");

/* ---------- Menu grids ---------- */
const card = (d) => `<li>
  <button class="card" data-drink="${d.id}">
    <span class="shield"><img loading="lazy" src="${photo(d.photo, 480)}" width="480" height="640" alt=""></span>
    <span class="card__name">${d.name}</span>
    <span class="card__price">from ${money(d.price)}</span>
  </button>
</li>`;

for (const menu of ["signature", "holiday"]) {
  const drinks = DRINKS.filter((d) => d.menu === menu);
  $(`#grid-${menu}`).innerHTML = drinks.map(card).join("");
  $(`#tab-${menu}`).hidden = !drinks.length;
}

$("#valentine-list").innerHTML = VALENTINES.map(
  (g) => `<h4>${g.group}</h4><dl>${g.items.map((i) => `<div><dt>${i.name}</dt><dd>${i.text}</dd></div>`).join("")}</dl>`
).join("");

$("#treats").innerHTML = `
  <div>
    <h3>Banana pudding</h3>
    <dl>${TREATS.map((t) => `<div><dt>${t.name} <span>${t.detail}, ${money(t.price)}</span></dt><dd>${t.text}</dd><dd><button class="link" data-treat="${t.id}" aria-label="Add ${t.name} to order">Add to order</button></dd></div>`).join("")}</dl>
  </div>
  <div>
    <h3>Handcrafted hot cocoa</h3>
    <p>${COCOA.text}</p>
    <ul class="flavors">${COCOA.flavors.map((f) => `<li>${f}</li>`).join("")}</ul>
  </div>`;

/* ---------- Reviews ---------- */
$("#review-featured").textContent = `“${REVIEWS.featured}”`;
$("#review-stickers").innerHTML = REVIEWS.short.map((r) => `<li><q>${r}</q></li>`).join("");

/* ---------- Tabs ---------- */
const tabs = $$('[role="tab"]').filter((t) => !t.hidden);
function selectTab(tab, focus = true) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  }
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    selectTab(tabs[(to + tabs.length) % tabs.length]);
  });
});

/* ---------- Craving picker ---------- */
let mood = MOODS[0].id;
let turn = 0;

$("#moods").innerHTML = MOODS.map(
  (m, i) => `<label><input type="radio" name="mood" value="${m.id}"${i ? "" : " checked"}><span>${m.label}</span></label>`
).join("");

function showMatch() {
  const options = DRINKS.filter((d) => d.moods.includes(mood));
  const d = options[turn % options.length];
  $("#match").innerHTML = `
    <div class="shield match__photo"><img src="${photo(d.photo, 640)}" width="640" height="853" alt=""></div>
    <div class="match__copy">
      <h3>${d.name}</h3>
      <p>${d.text}</p>
      <div class="actions">
        <button class="btn" data-drink="${d.id}">Choose size and add-ons</button>
        ${options.length > 1 ? `<button class="link" id="another">Show me another</button>` : ""}
      </div>
    </div>`;
}
$("#moods").addEventListener("change", (e) => {
  mood = e.target.value;
  turn = 0;
  showMatch();
});
$("#match").addEventListener("click", (e) => {
  if (e.target.id !== "another") return;
  turn += 1;
  showMatch();
  $("#another").focus();
});
showMatch();

/* ---------- Barista slideshow ----------
   Moves on by itself, and can be swiped. It waits while someone is pointing at
   it, while it is off screen, and for visitors who ask for less motion. */
const SHOW_STAY = 4500;
const show = $("#barista-show");
const track = $("#barista-photos");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

async function startShow() {
  const loaded = await Promise.all(BARISTA_PHOTOS.map(({ file, alt }) => new Promise((done) => {
    const img = new Image();
    img.onload = () => done(img);
    img.onerror = () => done(null); // a missing photo is skipped
    img.alt = alt;
    img.src = `photos/${file}`;
  })));
  const slides = loaded.filter(Boolean);
  if (slides.length < 2) return; // keep the photo that is already in the page

  // A copy of the first photo at the end lets the last one move on to it.
  const copy = slides[0].cloneNode();
  copy.alt = "";
  track.replaceChildren(...slides, copy);
  const stops = [...slides, copy];

  const dots = $("#barista-dots");
  dots.innerHTML = slides.map((_, i) => `<button aria-label="Photo ${i + 1} of ${slides.length}"></button>`).join("");
  const play = $("#barista-play");
  $("#barista-bar").hidden = false;

  let playing = !calm.matches;
  let inView = false;
  let timer;
  let settle;

  const at = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = (i, smooth = true) => track.scrollTo({ left: stops[i].offsetLeft, behavior: smooth && !calm.matches ? "smooth" : "instant" });
  const mark = () => [...dots.children].forEach((dot, i) => {
    if (i === at() % slides.length) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
  const wait = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      const busy = show.matches(":focus-within") && show.querySelector(":focus-visible");
      const pointed = matchMedia("(hover: hover)").matches && show.matches(":hover");
      if (playing && inView && !document.hidden && !busy && !pointed) go(at() + 1);
    }, SHOW_STAY);
  };
  const setPlaying = (on) => {
    playing = on;
    play.setAttribute("aria-label", on ? "Pause slideshow" : "Play slideshow");
    play.classList.toggle("is-paused", !on);
  };

  track.addEventListener("scroll", () => {
    mark();
    wait();
    clearTimeout(settle);
    settle = setTimeout(() => at() === slides.length && go(0, false), 120);
  }, { passive: true });
  dots.addEventListener("click", (e) => {
    const i = [...dots.children].indexOf(e.target);
    if (i >= 0) go(i);
  });
  play.addEventListener("click", () => {
    setPlaying(!playing);
    if (playing) go(at() + 1);
  });
  new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), { threshold: 0.4 }).observe(track);

  setPlaying(playing);
  mark();
  wait();
}

// Fetch the photos only when the section is about to be seen.
new IntersectionObserver((entries, watcher) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  watcher.disconnect();
  startShow();
}, { rootMargin: "600px" }).observe(show);

/* ---------- The order ----------
   Lives in this browser only. The site never sends it anywhere: the customer
   copies a message and sends it on Instagram. Each line stores choices, not
   prices, so a price change in menu.js always applies. */
const STORE = "sister-sips-order";
const MAX_QTY = 20;
const sizesOf = (d) => [
  { label: "16 oz", price: 0 },
  { label: "18 oz", price: 1 },
  { label: "20 oz", price: d.large },
];
const milksOf = (d) => d.milks || MILKS;
const extraPrice = (d, key) => d.extraPrices?.[key] ?? EXTRAS[key].price;

// Name, details and price of one line, or null if the menu no longer has it.
function describe(line) {
  const treat = TREATS.find((t) => t.id === line.id);
  if (treat) return { name: treat.name, detail: treat.detail, each: treat.price };
  const d = byId(line.id);
  if (!d || !Array.isArray(line.extras) || !line.extras.every((key) => d.extras.includes(key))) return null;
  const size = sizesOf(d).find((s) => s.label === line.size);
  const milk = milksOf(d).find((m) => m.label === line.milk);
  if (!size || !milk) return null;
  return {
    name: d.name,
    detail: [size.label, milk.label.toLowerCase(), ...line.extras.map((key) => EXTRAS[key].label.toLowerCase())].join(", "),
    each: d.price + size.price + milk.price + line.extras.reduce((sum, key) => sum + extraPrice(d, key), 0),
  };
}

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    return saved.filter((l) => Number.isInteger(l.qty) && l.qty > 0 && l.qty <= MAX_QTY && describe(l));
  } catch {
    return [];
  }
}
let bag = loadBag();
const bagTotal = () => bag.reduce((sum, l) => sum + describe(l).each * l.qty, 0);
const sameItem = (a, b) => ["id", "size", "milk"].every((k) => a[k] === b[k]) && String(a.extras) === String(b.extras);

function saveBag() {
  try { localStorage.setItem(STORE, JSON.stringify(bag)); } catch { /* private browsing: the order lasts until the tab closes */ }
  const count = bag.reduce((n, l) => n + l.qty, 0);
  $("#bag-count").textContent = count;
  $("#bag-count").hidden = !count;
  $("#bag-button").setAttribute("aria-label", count ? `Order, ${count} ${count === 1 ? "item" : "items"}` : "Order");
}
function addLine(line, at) {
  if (at !== undefined) bag.splice(at, 1);
  const match = bag.find((l) => sameItem(l, line));
  if (match) match.qty = Math.min(MAX_QTY, match.qty + line.qty);
  else bag.splice(at ?? bag.length, 0, line);
  saveBag();
}
saveBag();

const stepper = (qty, name) => `<div class="stepper" role="group" aria-label="Quantity, ${name}">
  <button type="button" data-step="-1" aria-label="One less">−</button><output>${qty}</output><button type="button" data-step="1" aria-label="One more">+</button>
</div>`;

let toastTimer;
function toast(name) {
  $("#toast").innerHTML = `<span>${name} added</span><button class="link link--light" data-bag>View order</button>`;
  $("#toast").classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("is-on"), 6000);
}

/* ---------- Drink sheet ---------- */
const sheet = $("#sheet");
const added = (n) => (n ? `+${money(n)}` : "included");

// Pass the position of a line in the order to change that line.
function openDrink(id, at) {
  const d = byId(id);
  const was = bag[at] || { size: "16 oz", milk: milksOf(d)[0].label, extras: [], qty: 1 };
  let qty = was.qty;

  const radios = (name, options) =>
    options
      .map((o) => `<label class="opt"><input type="radio" name="${name}" value="${o.label}"${o.label === was[name] ? " checked" : ""}><span>${o.label}<small>${name === "size" ? money(d.price + o.price) : added(o.price)}</small></span></label>`)
      .join("");

  $("#sheet-body").innerHTML = `
    <div class="sheet__photo"><img src="${photo(d.photo, 640)}" width="640" height="853" alt=""></div>
    <form class="sheet__form">
      <h2 id="sheet-name">${d.name}</h2>
      <p>${d.text}</p>
      <fieldset><legend>Size</legend><div class="opts opts--3">${radios("size", sizesOf(d))}</div>${d.moods.includes("cereal") ? `<p class="sheet__note">${CEREAL_NOTE}</p>` : ""}</fieldset>
      <fieldset><legend>Milk</legend><div class="opts opts--3">${radios("milk", milksOf(d))}</div></fieldset>
      <fieldset><legend>Add-ons</legend><div class="checks">${d.extras
        .map((key) => `<label class="check"><input type="checkbox" name="extra" value="${key}"${was.extras.includes(key) ? " checked" : ""}><span>${EXTRAS[key].label}</span><small>${extraPrice(d, key) ? added(extraPrice(d, key)) : "free"}</small></label>`)
        .join("")}</div></fieldset>
      <div class="sheet__total">
        <div class="sheet__sum">${stepper(qty, d.name)}<p>Total <output id="total"></output></p></div>
        <button class="btn">${bag[at] ? "Save changes" : "Add to order"}</button>
      </div>
    </form>`;

  const form = $(".sheet__form", sheet);
  const line = () => {
    const data = new FormData(form);
    return { id, size: data.get("size"), milk: data.get("milk"), extras: data.getAll("extra"), qty };
  };
  const update = () => {
    $(".stepper output", form).textContent = qty;
    $("#total").textContent = money(describe(line()).each * qty);
  };
  form.addEventListener("change", update);
  form.addEventListener("click", (e) => {
    const step = Number(e.target.dataset.step);
    if (!step) return;
    qty = Math.min(MAX_QTY, Math.max(1, qty + step));
    update();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const changing = Boolean(bag[at]);
    addLine(line(), changing ? at : undefined);
    sheet.close();
    if (changing) openBag();
    else toast(d.name);
  });
  update();

  sheet.showModal();
  $("#sheet-body").scrollTop = 0;
}

/* ---------- Order window ---------- */
const bagBox = $("#bag");
const bagForm = $("#bag-form");

$("#bag-pay").innerHTML = SHOP.payments
  .map((p) => `<label class="opt"><input type="radio" name="pay" value="${p}"><span>${p}</span></label>`)
  .join("");

function renderBag() {
  const empty = !bag.length;
  $("#bag-lines").innerHTML = bag.map((l, i) => {
    const { name, detail, each } = describe(l);
    return `<li data-line="${i}">
      <p class="lines__name">${name}</p>
      <p class="lines__price">${money(each * l.qty)}</p>
      <p class="lines__detail">${detail}</p>
      <div class="lines__tools">${stepper(l.qty, name)}
        ${byId(l.id) ? `<button type="button" class="link" data-change aria-label="Change ${name}">Change</button>` : ""}
        <button type="button" class="link" data-remove aria-label="Remove ${name}">Remove</button>
      </div>
    </li>`;
  }).join("");
  $("#bag-total").textContent = money(bagTotal());
  $("#bag-empty").hidden = !empty;
  $("#bag-sum").hidden = empty;
  bagBox.classList.toggle("is-empty", empty);
  showSend(false);
}

// Swaps between the form and the finished message.
function showSend(on) {
  $("#bag-send").hidden = !on;
  bagForm.hidden = on || !bag.length;
}

// Open days and times from SHOP.hours, starting now in shop time.
function openDays() {
  const now = shopNow();
  const days = [];
  for (let i = 0; i < 21 && days.length < SHOP.orderDays; i += 1) {
    const h = SHOP.hours[(now.day + i) % 7];
    if (h.open === null) continue;
    const times = [];
    for (let t = h.open; t < h.close; t += SHOP.orderStep / 60) if (i || t > now.hour) times.push(clock(t));
    if (!times.length) continue;
    const date = new Date(`${now.date}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() + i);
    const dateText = (length) => date.toLocaleDateString("en-US", { weekday: length, month: length, day: "numeric", timeZone: "UTC" });
    days.push({ name: dateText("long"), label: ["Today", "Tomorrow"][i] || dateText("short"), times });
  }
  return days;
}

// Refills both menus and keeps the current choice. False if that choice has passed.
function renderTimes() {
  const days = openDays();
  const [day, time] = [$("#bag-day"), $("#bag-time")];
  const had = [day.value, time.value];
  const fill = (select, options, keep) => {
    select.innerHTML = options.map((o) => `<option value="${o.name}">${o.label}</option>`).join("");
    if (options.some((o) => o.name === keep)) select.value = keep;
  };
  fill(day, days, had[0]);
  const today = days.find((d) => d.name === day.value);
  fill(time, (today?.times || []).map((t) => ({ name: t, label: t })), had[1]);
  return !had[0] || (day.value === had[0] && time.value === had[1]);
}

function orderMessage() {
  const f = Object.fromEntries(new FormData(bagForm));
  const when = f.day ? `${f.day} at ${f.time}` : "please let me know what works";
  const delivery = f.how === "Delivery";
  return [
    "Hi Sister Sips! I’d like to order:",
    "",
    ...bag.map((l) => {
      const { name, detail, each } = describe(l);
      return `${l.qty} x ${name} (${detail}) ${money(each * l.qty)}`;
    }),
    "",
    `Estimated total: ${money(bagTotal())}${delivery ? " plus delivery" : ""}`,
    `${f.how}: ${when}`,
    ...(delivery ? [`Deliver to: ${f.place.trim()}`] : []),
    ...(f.taste ? [`I like my coffee: ${f.taste}`] : []),
    `Paying with: ${f.pay}`,
    ...(f.notes.trim() ? [`Allergies or requests: ${f.notes.trim()}`] : []),
  ].join("\n");
}

async function copyMessage() {
  const box = $("#bag-message");
  let copied = true;
  try {
    await navigator.clipboard.writeText(box.value);
  } catch {
    box.focus();
    box.select();
    copied = document.execCommand("copy");
  }
  $("#send-title").textContent = copied ? "Order copied" : "Your order is ready";
  $("#send-help").textContent = copied
    ? "Open our Instagram chat, paste it in and send. We’ll reply to confirm."
    : "Your browser blocked copying. Select the message below, copy it, then paste it into our Instagram chat.";
}

function openBag() {
  renderBag();
  renderTimes();
  if (!bagBox.open) bagBox.showModal();
  $("#bag-body").scrollTop = 0;
}

$("#bag-lines").addEventListener("click", (e) => {
  const at = Number(e.target.closest("[data-line]")?.dataset.line);
  const line = bag[at];
  if (!line) return;
  const step = Number(e.target.dataset.step);
  if ("change" in e.target.dataset) {
    bagBox.close();
    openDrink(line.id, at);
    return;
  }
  if (!step && !("remove" in e.target.dataset)) return;
  if (step) line.qty = Math.min(MAX_QTY, line.qty + step);
  if (!step || line.qty < 1) bag.splice(at, 1);
  saveBag();
  renderBag();
  // The list was redrawn, so put the keyboard back where it was.
  const again = step && bag[at] === line ? $(`[data-line="${at}"] [data-step="${step}"]`) : $("#bag-title");
  if (again.id) again.tabIndex = -1;
  again.focus();
});

bagForm.addEventListener("change", (e) => {
  if (e.target.name === "how") {
    const delivery = e.target.value === "Delivery";
    $("#place-field").hidden = !delivery;
    $("#bag-fee").hidden = !delivery;
  }
  if (e.target.name === "day") renderTimes();
});
// Clears on input, not on leaving the field: a line vanishing mid-tap would move the next button away.
bagForm.addEventListener("input", () => $$(".error", bagForm).forEach((p) => (p.textContent = "")));
bagForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(bagForm));
  const problems = [
    [f.how === "Delivery" && !f.place.trim(), "place", "Add your address or nearest cross streets, so we can work out the fee.", "#bag-place"],
    [!renderTimes(), "time", "That time has just passed. Check the new one and copy again.", "#bag-time"],
    [!f.pay, "pay", "Choose how you’ll pay.", "#bag-pay input"],
  ];
  for (const [wrong, key, text] of problems) $(`#${key}-error`).textContent = wrong ? text : "";
  const first = problems.find(([wrong]) => wrong);
  if (first) return $(first[3]).focus();

  const text = orderMessage();
  $("#bag-message").value = text;
  $("#send-long").hidden = text.length <= 1000;
  await copyMessage();
  showSend(true);
  const box = $("#bag-message");
  box.style.height = "auto";
  box.style.height = `${box.scrollHeight + 2}px`; // show the whole message without scrolling inside it
  $("#bag-send").scrollIntoView({ block: "start" }); // on phones it sits below the list
  $("#send-title").focus();
});
$("#send-again").addEventListener("click", copyMessage);
$("#send-back").addEventListener("click", () => {
  showSend(false);
  $("[name=how]:checked", bagForm).focus();
});
$("#send-clear").addEventListener("click", () => {
  bag = [];
  saveBag();
  bagForm.reset();
  $("#place-field").hidden = true;
  $("#bag-fee").hidden = true;
  bagBox.close();
});

document.addEventListener("click", (e) => {
  const drink = e.target.closest("[data-drink]");
  if (drink) openDrink(drink.dataset.drink);
  const treat = e.target.closest("[data-treat]");
  if (treat) {
    addLine({ id: treat.dataset.treat, qty: 1 });
    toast(describe({ id: treat.dataset.treat }).name);
  }
  if (e.target.closest("[data-bag]")) {
    $("#toast").classList.remove("is-on");
    openBag();
  }
  if (e.target.closest("[data-close-bag]")) bagBox.close();
  // A click on the backdrop lands on the dialog element itself.
  if (e.target === sheet || e.target === bagBox) e.target.close();
});

/* ---------- Hours and dates, always in shop time ---------- */
const clock = (h) => {
  const minutes = Math.round((h % 1) * 60);
  return `${Math.floor(h) % 12 || 12}${minutes ? `:${String(minutes).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
};

function shopNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: SHOP.timeZone, hourCycle: "h23", weekday: "long",
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
    }).formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  return {
    day: SHOP.hours.findIndex((h) => h.day === parts.weekday),
    hour: Number(parts.hour) + Number(parts.minute) / 60,
    date: `${parts.year}-${parts.month}-${parts.day}`,
  };
}

function renderHours() {
  const now = shopNow();
  const today = SHOP.hours[now.day];
  const open = today.open !== null && now.hour >= today.open && now.hour < today.close;

  let text;
  if (open) {
    text = `Open now until ${clock(today.close)}`;
  } else if (today.open !== null && now.hour < today.open) {
    text = `Opens today at ${clock(today.open)}`;
  } else if (SHOP.hours.every((h) => h.open === null)) {
    text = "Closed for now";
  } else {
    let ahead = 1;
    while (SHOP.hours[(now.day + ahead) % 7].open === null) ahead += 1;
    const next = SHOP.hours[(now.day + ahead) % 7];
    text = `Closed now, opens ${ahead === 1 ? "tomorrow" : next.day} at ${clock(next.open)}`;
  }
  $("#status").textContent = text;
  $("#status").classList.toggle("is-open", open);
  $("#status-long").textContent = `${text}.`;

  // Monday first, Sunday last.
  $("#hours").innerHTML = [1, 2, 3, 4, 5, 6, 0]
    .map((i) => {
      const h = SHOP.hours[i];
      const time = h.open === null ? "Closed" : `${clock(h.open)} to ${clock(h.close)}`;
      return `<tr${i === now.day ? ' class="today" aria-current="date"' : ""}><th scope="row">${h.day}</th><td>${time}</td></tr>`;
    })
    .join("");

  const here = now.date >= SHOP.valentinesStart;
  const start = new Date(`${SHOP.valentinesStart}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
  $("#next-up").textContent = here ? "The Valentine’s menu is here" : `Valentine’s menu arrives ${start}`;
  $("#valentine-date").textContent = here ? "Here now, for a limited time." : `Arrives ${start}. Pre-orders are welcome.`;
  $(".valentine .btn").textContent = here ? "Message us to order" : "Message us to pre-order";
}
renderHours();
setInterval(renderHours, 60_000);
