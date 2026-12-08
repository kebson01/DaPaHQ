/* =========================================================
   Pearl of the Island — shared data + behavior
   EDIT HERE: locations, menu, prices, media file names.
   Anything marked TODO still needs the restaurant's real value.
   ========================================================= */

const SITE = {
  name: "Pearl of the Island",
  tagline: "Restaurant & Lounge",
  email: "info@pearloftheisland.com",
  mainPhone: "(754) 205-4839",         // main line listed on pearloftheisland.com
  rsvpText: "954-225-4311",           // Hollywood birthday / table / VIP RSVP (text)
  uberEatsUrl: "https://www.ubereats.com/",  // TODO: direct store link
  doordashUrl: "https://www.doordash.com/",  // TODO: direct store link
  orderUrl: "menu.html",
  facebookUrl: "https://www.facebook.com/pearloftheislandcaribbeancuisine",
  instagramUrl: "https://www.instagram.com/",        // TODO: restaurant's Instagram
  // Reel shown on Home. Paste a Facebook or Instagram reel link. Leave "" to show a placeholder.
  facebookReelUrl: "",
  reelUrl: "https://www.instagram.com/reel/DcYpA8iB0Nx/",
  reelTitle: "Seafood Bouyon Night",
  reelText: "Snow crab, fish and dumplings in herb broth, every Monday from 7 PM to 12 AM in Oakland Park. Call 954-289-8974 for take-out.",
  logo: "images/logo.webp",            // Pearl of the Island wordmark
  taxRate: 0.07,
  nightStartsAt: 18, // 6:00 PM
  // Set to {by, email} to show a "design preview" banner (used for the dapahq.com pitch copy)
  pitch: { by: "Dapa Holdings", email: "info@dapahq.com" }
};

/* Drop your photos into /assets with these names. Missing files show a styled placeholder. */
const MEDIA = {
  hero: "images/patio-spread.jpg",            // snapper, fritay, griot & cocktails on the wood table
  heroFallback: "assets/hero-platter.jpg",
  catering: "assets/catering-spread.jpg",
  flyers: {
    fritayFriday: "images/flyer-fritay-friday.jpg",
    kompa: "assets/flyer-kompa-madness.jpg",
    bouyon: "assets/flyer-seafood-bouyon.jpg",
    vibing: "images/flyer-vibing-dining.jpg"
  },
  cocktails: "images/cocktails.jpg",
  // Missing files are hidden from the gallery automatically.
  gallery: [
    ["images/patio-spread.jpg", "Island Table Spread"],
    ["images/cocktails.jpg", "Cocktails in the Lounge"],
    ["images/pro-salmon.jpg", "Island Glazed Salmon"],
    ["images/griot.jpg", "Griot & Diri Djon Djon"],
    ["images/fried-snapper-plate.jpg", "Pwason Fri"],
    ["images/plantain-bowl.jpg", "Griot Bowl & Tostones"],
    ["images/tasso-plate.jpg", "Tasso Plate"],
    ["images/shrimp.jpg", "Shrimp Creole"],
    ["images/akra.jpg", "Akra & Pikliz"],
    ["images/pro-griot.jpg", "Griot Close-Up"],
    ["images/fritay.jpg", "Golden Fritay"],
    ["assets/grilled-snapper.jpg", "Fire-Grilled Snapper"],
    ["assets/legumes.jpg", "Seafood Legumes & Rice"],
    ["assets/signature-cocktail.jpg", "Signature Lounge Cocktail"],
    ["assets/boulet-plate.jpg", "Boulèt Plate"],
    ["assets/legim-avocado.jpg", "Legim, Rice & Avocado"],
    ["assets/fried-chicken.jpg", "Poul Fri Plate"],
    ["assets/fried-fritters.jpg", "Golden Fried Fritters"]
  ]
};

/* Hours: [Sun, Mon, Tue, Wed, Thu, Fri, Sat], each "HH:MM-HH:MM" (24h), "" = closed,
   "?" = not known yet, "08:00-?" = opening time known, closing time not known. */
const LOCATIONS = [
  {
    id: "margate", name: "Margate", badge: "Main line",
    address: "1490 FL-7, Bay A", city: "Margate, FL 33063",
    phone: "(754) 205-4839",
    hours: ["09:00-19:00", "11:00-21:00", "11:00-21:00", "11:00-21:00", "11:00-21:00", "09:00-22:00", "09:00-22:00"],
    note: "Dine-in · Takeout · Catering pickup"
  },
  {
    id: "hollywood", name: "Hollywood", badge: "Restaurant & Lounge",
    address: "1832 Harrison St", city: "Hollywood, FL 33020",
    phone: "(954) 743-2101", text: "954-225-4311",
    // Tue–Sun 12 PM – 12 AM, closed Mon. Flyers: Wed opens 11 AM, Fri & Sat until 2 AM.
    hours: ["12:00-00:00", "", "12:00-00:00", "11:00-00:00", "12:00-00:00", "12:00-02:00", "12:00-02:00"],
    note: "Full bar · Hookah · Live DJs Tue, Wed, Fri & Sat · Text 954-225-4311 for tables, birthdays & VIP"
  },
  {
    id: "oakland-park", name: "Oakland Park", badge: "Breakfast from 8 AM",
    address: "2500 W Oakland Park Blvd", city: "Oakland Park, FL 33311",
    phone: "954-289-8974", phoneLabel: "Take-out", // from the Seafood Bouyon flyer
    // Flyer: opens 8 AM daily; Monday Seafood Bouyon until 12 AM. Other closing times: TODO confirm with owner.
    hours: ["08:00-?", "08:00-00:00", "08:00-?", "08:00-?", "08:00-?", "08:00-?", "08:00-?"],
    note: "Breakfast · Lunch · Dinner · Hookah · Seafood Bouyon Night Mondays 7 PM – 12 AM · Uber Eats & DoorDash"
  },
  {
    id: "palm-beach", name: "Palm Beach", badge: "Lake Park",
    address: "850 Park Ave", city: "Lake Park, FL 33403",
    phone: "(754) 205-4839", phoneLabel: "Main line", // TODO: no separate number found
    // Flyers: opens 11 AM on Tue & Wed event days; Sunday brunch 12–6 PM, party until 11 PM. Rest: TODO confirm.
    hours: ["12:00-23:00", "?", "11:00-?", "11:00-?", "?", "?", "?"],
    note: "Pate & Taco Tuesday · Rhythm & Wine Wednesday · Sunday Brunch, Beats & Vibes"
  }
];

/* Weekly lineup, from the restaurant's flyers. */
const EVENTS = [
  { day: "Monday", title: "Seafood Bouyon Night", where: "Oakland Park", time: "7 PM – 12 AM", img: "assets/flyer-seafood-bouyon.jpg",
    video: "https://www.instagram.com/reel/DcYpA8iB0Nx/", // plays in a pop-up on the card
    desc: "Snow crab, fish and dumplings in herb broth. Take-out at 954-289-8974, or order on Uber Eats & DoorDash.", cta: ["Call 954-289-8974", "tel:9542898974"] },
  { day: "Tuesday", title: "Pate & Taco Tuesday", where: "Hollywood & Palm Beach", time: "Live music · Free admission", img: "images/flyer-pate-taco-tuesday.jpg",
    desc: "$6 griot or chicken tacos, $7 pate kode, $7 margaritas, $25 hookah.", cta: ["See the menu", "menu.html"] },
  { day: "Wednesday", title: "Rhythm & Wine", where: "Hollywood & Palm Beach", time: "DJ 7 PM – 12 AM", img: "images/flyer-rhythm-wine.jpg",
    desc: "$5 wine, $7 margaritas, tequila sunrise and lemon drops. Free hookah for the table when everyone orders an entrée.", cta: ["Text 954-225-4311", "sms:9542254311"] },
  { day: "Friday", title: "Fritay Friday", where: "Hollywood", time: "12 PM – 2 AM · Party from 8 PM", img: "images/flyer-fritay-friday.jpg",
    desc: "Music, hookah, drinks and fritay. Free admission. Casamigos Blanco or Hennessy bottles $150 plus gratuity.", cta: ["Text 954-225-4311", "sms:9542254311"] },
  { day: "Saturday", title: "Vibing & Dining", where: "Hollywood", time: "8 PM – 2 AM", img: "images/flyer-vibing-dining.jpg",
    desc: "Food, drinks, hookah and bottle specials into the night.", cta: ["Text 954-225-4311", "sms:9542254311"] },
  { day: "Sunday", title: "Brunch, Beats & Vibes", where: "Palm Beach · 850 Park Ave, Lake Park", time: "Brunch 12 – 6 PM · Party until 11 PM", img: "images/patio-spread.jpg",
    desc: "Island brunch plates and cocktails in the afternoon, then the DJ keeps it going into the evening.", cta: ["Directions", "https://www.google.com/maps/search/?api=1&query=Pearl%20of%20the%20Island%20850%20Park%20Ave%20Lake%20Park%20FL%2033403"] }
];
const EVENTS_NOTE = "Hollywood RSVP: text (954) 225-4311. No reservation needed unless your group is 10 or more.";

/* VIP table packages as listed on the Kompa Madness (Haitian Flag Celebration) flyer.
   Prices include tickets, skip-the-line, service charges, taxes, chasers and seating. They can change per event. */
const VIP_PACKAGES = [
  { name: "High Table", people: 2, details: "1 bottle", price: 450 },
  { name: "Floor Table", people: 4, details: "1 bottle", price: 600 },
  { name: "Elevated VIP", people: 4, details: "1 bottle", price: 700 },
  { name: "Elevated VIP", people: 6, details: "2 bottles · 1 hookah", price: 1200, featured: true },
  { name: "Elevated VIP", people: 10, details: "3 bottles · 2 hookahs", price: 1900 }
];

function eventCard(e) {
  const thumb = e.video
    ? `<button type="button" class="thumb play-thumb" data-video="${esc(e.video)}" aria-label="Play the ${esc(e.title)} video">${media(e.img, e.title, e.day)}<span class="play-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="play-label">Watch the clip</span></button>`
    : `<div class="thumb">${media(e.img, e.title, e.day)}</div>`;
  return `<article class="card event">
    ${thumb}
    <div class="body">
      <span class="tag">${esc(e.day)} · ${esc(e.time)}</span>
      <h3 class="serif" style="margin-top:6px">${esc(e.title)}</h3>
      <p class="muted" style="font-size:.84rem;margin-bottom:6px">${esc(e.where)}</p>
      <p class="muted" style="font-size:.88rem">${esc(e.desc)}</p>
      <a class="btn btn-primary btn-sm" href="${e.cta[1]}">${esc(e.cta[0])}</a>
    </div></article>`;
}

/* Prices are sample values — confirm against the restaurant's current menu. */
const MENU = [
  { cat: "entrees", catName: "Entrées", note: "Served with rice & beans or diri djon djon, plus pikliz", items: [
    { id: "pwason-fri", name: "Pwason Fri (Fried Whole Snapper)", desc: "Whole red snapper fried crisp with tostones, diri djon djon, pikliz & ti-malice sauce.", price: 27.99, tags: ["seafood", "signature"], img: "images/fried-snapper-plate.jpg" },
    { id: "snapper-grill", name: "Fire-Grilled Snapper", desc: "Whole snapper marinated in epis and lime, grilled over open coals.", price: 27.99, tags: ["grill", "seafood"], img: "assets/grilled-snapper.jpg" },
    { id: "griot", name: "Griot (Fried Pork)", desc: "Citrus-marinated pork, slow-cooked then fried crisp. Diri djon djon, tostones, pasta salad & pikliz.", price: 18.99, tags: ["grill", "signature"], img: "images/griot.jpg" },
    { id: "legumes", name: "Seafood Legumes", desc: "Slow-cooked eggplant, cabbage & spinach legume with crab legs, served with a white-rice tower and sòs pwa.", price: 21.99, tags: ["seafood", "stew"], img: "assets/legumes.jpg" /* add "signature" back once legumes.jpg is in assets */ },
    { id: "oxtail", name: "Braised Oxtail", desc: "Fall-off-the-bone oxtail in a rich, scotch-bonnet gravy.", price: 24.99, tags: ["stew", "signature"], img: "assets/oxtail.jpg" },
    { id: "tasso", name: "Tasso (Fried Beef or Goat)", desc: "Epis-marinated beef or goat, braised then fried. Diri ak pwa, pikliz, salad, ti-malice & garlic sauce.", price: 22.99, tags: ["grill", "signature"], img: "images/tasso-plate.jpg" },
    { id: "legim", name: "Legim Plate", desc: "Mashed Haitian vegetable stew with white rice, sòs pwa, fried plantains & avocado.", price: 18.99, tags: ["stew"], img: "assets/legume-pot.jpg" },
    { id: "kribich", name: "Kribich an Sòs (Shrimp Creole)", desc: "Shrimp in a creole tomato & pepper sauce with diri ak pwa, tostones, pasta salad & tomato.", price: 23.99, tags: ["seafood", "stew"], img: "images/shrimp.jpg" },
    { id: "salmon", name: "Island Glazed Salmon", desc: "Grilled salmon in a sweet-spicy island glaze with diri djon djon, tostones, pasta salad & pikliz.", price: 24.99, tags: ["grill", "seafood"], img: "images/pro-salmon.jpg" },
    { id: "poisson", name: "Poisson Gros Sel", desc: "Whole red snapper poached in lime, garlic & scotch bonnet broth.", price: 26.99, tags: ["seafood"] },
    { id: "lambi", name: "Lambi en Sauce (Conch)", desc: "Tender conch simmered in a creole tomato sauce.", price: 25.99, tags: ["seafood", "stew"] },
    { id: "poul-fri", name: "Poul Fri (Fried Chicken)", desc: "Crispy fried chicken with tostones, diri djon djon, pikliz & ti-malice sauce.", price: 17.99, tags: ["grill"], img: "assets/fried-chicken.jpg" },
    { id: "boulet", name: "Boulèt Plate (Haitian Meatballs)", desc: "Seasoned beef boulèt with rice & peas, tostones, pasta, pikliz & sauce.", price: 17.99, tags: ["stew"], img: "assets/boulet-plate.jpg" },
    { id: "poulet", name: "Poulet Creole", desc: "Stewed chicken in epis, peppers & tomato.", price: 16.99, tags: ["stew"] },
    { id: "jerk", name: "Jerk Chicken", desc: "Charred on the grill with our island jerk rub.", price: 16.99, tags: ["grill"] }
  ]},
  { cat: "fritay", catName: "Fritay Platters", note: "Friday favorites — available every day", items: [
    { id: "fritay-solo", name: "Fritay Solo", desc: "Griot or tasso, sausage, bannann peze, akra, marinad & pikliz.", price: 19.99, tags: ["grill"], img: "images/plantain-bowl.jpg" },
    { id: "fritay-duo", name: "Fritay for Two", desc: "Griot and tasso with double fried sides and pikliz.", price: 36.99, tags: ["grill"] },
    { id: "griot-taco", name: "Griot Tacos", desc: "Pate & Taco Tuesday special, Hollywood.", price: 6.00, tags: ["grill"] },
    { id: "chicken-taco", name: "Chicken Tacos", desc: "Pate & Taco Tuesday special, Hollywood.", price: 6.00, tags: [] },
    { id: "pate-kode", name: "Pate Kode", desc: "Flaky fried Haitian patty. $7 on Pate & Taco Tuesday.", price: 7.00, tags: [] },
    { id: "akra", name: "Akra (6 pc)", desc: "Crispy malanga fritters with pikliz.", price: 7.99, tags: [], img: "images/akra.jpg" },
    { id: "marinad", name: "Marinad (6 pc)", desc: "Seasoned Haitian fritters.", price: 6.99, tags: [] }
  ]},
  { cat: "soups", catName: "Soups & Sides", note: "Soup Joumou every Sunday", items: [
    { id: "joumou", name: "Soup Joumou", desc: "The Haitian freedom soup: squash, beef, pasta & vegetables. Sundays.", price: 13.99, tags: ["stew"] },
    { id: "seafood-bouyon", name: "Seafood Bouyon", desc: "Snow crab, fish, potato, corn & dumplings in a green herb broth. Monday nights, 7 PM – 12 AM, Oakland Park.", price: 24.99, tags: ["seafood", "stew", "signature"], img: "assets/flyer-seafood-bouyon.jpg" },
    { id: "bouyon", name: "Bouyon", desc: "Hearty beef & vegetable broth with dumplings. Saturdays.", price: 13.99, tags: ["stew"] },
    { id: "djondjon", name: "Diri Djon Djon", desc: "Black-mushroom rice.", price: 6.99, tags: [] },
    { id: "riceandbeans", name: "Diri ak Pwa", desc: "Rice & red beans.", price: 5.49, tags: [] },
    { id: "peze", name: "Bannann Peze", desc: "Twice-fried green plantains.", price: 5.49, tags: [] },
    { id: "pikliz", name: "Pikliz (8 oz)", desc: "Spicy pickled cabbage & scotch bonnet.", price: 4.99, tags: [] }
  ]},
  { cat: "drinks", catName: "Juices & Kremas", note: "Made fresh daily", items: [
    { id: "grenadia", name: "Grenadia (Passion Fruit)", desc: "Fresh passion-fruit juice.", price: 5.99, tags: [] },
    { id: "korosol", name: "Korosol (Soursop)", desc: "Creamy soursop juice.", price: 5.99, tags: [] },
    { id: "carrot", name: "Carrot-Beet Juice", desc: "With ginger & lime.", price: 5.99, tags: [] },
    { id: "cocktail", name: "Tropical Cocktails", desc: "Passion-fruit mojito, strawberry margarita, rum punch & more. $7 margaritas, lemon drops & tequila sunrise on Tue & Wed. 21+.", price: 12.99, tags: [], img: "images/cocktails.jpg" },
    { id: "wine", name: "House Wine (glass)", desc: "$5 every Wednesday at Rhythm & Wine, Hollywood. 21+.", price: 9.00, tags: [] },
    { id: "kremas", name: "House Kremas", desc: "Spiced coconut-cream liqueur. 21+, Hollywood lounge.", price: 9.99, tags: [] }
  ]}
];

/* =========================================================
   Helpers
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => "$" + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Missing images: try data-alt, else hide (data-hide) or swap in the branded placeholder. */
document.addEventListener("error", e => {
  const img = e.target;
  if (!img || img.tagName !== "IMG") return;
  if (img.dataset.alt) { const a = img.dataset.alt; delete img.dataset.alt; img.src = a; return; }
  if (img.dataset.hide) { img.closest(img.dataset.hide)?.remove(); return; }
  const m = img.closest(".media");
  if (m && m.dataset.fb) { m.outerHTML = m.dataset.fb; return; }
  img.closest(".logo-pill")?.classList.add("nologo");
}, true);

/* Image with a branded placeholder if the file is missing. */
function media(src, label, sub = "", alt2 = "") {
  const fb = `<div class="media fallback" role="img" aria-label="${esc(label)}"><div><span>${esc(label)}</span>${sub ? `<small>${esc(sub)}</small>` : ""}</div></div>`;
  if (!src) return fb;
  return `<div class="media"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy" ${alt2 ? `data-alt="${esc(alt2)}"` : ""}></div>`
    .replace('class="media"', `class="media" data-fb="${esc(fb)}"`);
}

/* Video pop-up for event clips (Instagram reels play in Instagram's own embed). */
function openVideo(url) {
  const embed = url.replace(/\/?(\?.*)?$/, "/") + "embed/";
  let d = $(".video-modal");
  if (!d) {
    d = document.createElement("dialog");
    d.className = "video-modal";
    d.innerHTML = `<button type="button" class="video-x" aria-label="Close video">×</button><div class="video-frame"></div><a class="video-ig" target="_blank" rel="noopener">Open on Instagram ↗</a>`;
    document.body.appendChild(d);
    d.querySelector(".video-x").addEventListener("click", () => d.close());
    d.addEventListener("click", ev => { if (ev.target === d) d.close(); });
    d.addEventListener("close", () => { d.querySelector(".video-frame").innerHTML = ""; });
  }
  d.querySelector(".video-frame").innerHTML = `<iframe src="${esc(embed)}" title="Event video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen scrolling="no"></iframe>`;
  d.querySelector(".video-ig").href = url;
  d.showModal();
}
document.addEventListener("click", ev => { const b = ev.target.closest("[data-video]"); if (b) openVideo(b.dataset.video); });

function toast(msg) {
  let t = $(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}

/* =========================================================
   Theme: auto (Day before 6 PM, Night from 6 PM) + manual override
   ========================================================= */
const Theme = {
  pref() { return localStorage.getItem("pearl-theme") || "auto"; },
  resolve(p = this.pref()) { return p === "auto" ? (new Date().getHours() >= SITE.nightStartsAt || new Date().getHours() < 5 ? "night" : "day") : p; },
  apply() {
    const p = this.pref();
    document.documentElement.dataset.mode = this.resolve(p);
    $$(".theme-switch button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === p)));
    const lbl = $("#themeLabel");
    if (lbl) lbl.textContent = this.resolve(p) === "night" ? "Night Party · Miami Vice & Little Haiti" : "Day · Miami Beach Brunch & Wynwood";
  },
  set(m) { localStorage.setItem("pearl-theme", m); this.apply(); }
};
Theme.apply();
setInterval(() => Theme.pref() === "auto" && Theme.apply(), 60000);

/* =========================================================
   Order bag (shared across pages)
   ========================================================= */
const ALL_ITEMS = MENU.flatMap(c => c.items);
const Bag = {
  get() { try { return JSON.parse(localStorage.getItem("pearl-bag")) || {}; } catch { return {}; } },
  save(b) { localStorage.setItem("pearl-bag", JSON.stringify(b)); document.dispatchEvent(new Event("bag")); },
  add(id) { const b = this.get(); b[id] = (b[id] || 0) + 1; this.save(b); const it = ALL_ITEMS.find(i => i.id === id); toast(`Added ${it ? it.name : "item"} to your bag`); },
  change(id, d) { const b = this.get(); b[id] = (b[id] || 0) + d; if (b[id] <= 0) delete b[id]; this.save(b); },
  count() { return Object.values(this.get()).reduce((a, n) => a + n, 0); },
  lines() { return Object.entries(this.get()).map(([id, q]) => ({ item: ALL_ITEMS.find(i => i.id === id), q })).filter(l => l.item); }
};
document.addEventListener("click", e => {
  const a = e.target.closest("[data-add]"); if (a) Bag.add(a.dataset.add);
  const m = e.target.closest("[data-theme-mode]"); if (m) Theme.set(m.dataset.themeMode);
});
document.addEventListener("bag", () => $$(".bag-count").forEach(c => c.textContent = Bag.count()));

/* =========================================================
   Hours / open-now
   ========================================================= */
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function fmt12(t) { let [h, m] = t.split(":").map(Number); const ap = h >= 12 && h < 24 ? "PM" : "AM"; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, "0")} ${ap}` : `${h} ${ap}`; }
function fmtRange(r) {
  if (!r) return "Closed";
  if (r === "?") return "Call for hours";
  const [a, b] = r.split("-");
  return b === "?" ? `Opens ${fmt12(a)}` : `${fmt12(a)} – ${fmt12(b)}`;
}
/* true / false, or null when today's hours aren't fully known */
function isOpen(loc, now = new Date()) {
  const d0 = now.getDay();
  const unknown = r => r && r.includes("?");
  if (unknown(loc.hours[d0]) || unknown(loc.hours[(d0 + 6) % 7])) return null;
  const mins = now.getHours() * 60 + now.getMinutes();
  const check = (r, offset) => {
    if (!r) return false;
    const [a, b] = r.split("-").map(t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; });
    const end = b <= a ? b + 1440 : b;
    const t = mins + offset;
    return t >= a && t < end;
  };
  const d = now.getDay();
  return check(loc.hours[d], 0) || check(loc.hours[(d + 6) % 7], 1440);
}
function mapsLink(loc) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`Pearl of the Island Caribbean ${loc.address.startsWith("TODO") ? "" : loc.address + " "}${loc.city}`); }

function locationCard(loc, full = false) {
  const today = new Date().getDay();
  const open = isOpen(loc);
  const addr = loc.address.startsWith("TODO") ? `<span class="todo">Street address to confirm</span>` : esc(loc.address);
  const phone = (loc.phone ? `${esc(loc.phoneLabel || "Call")}: <a href="tel:${loc.phone.replace(/\D/g, "")}">${esc(loc.phone)}</a>` : `<span class="todo">Phone to confirm</span>`)
    + (loc.text ? `<br>Text to RSVP: <a href="sms:${loc.text.replace(/\D/g, "")}">${esc(loc.text)}</a>` : "");
  const rows = full
    ? DAYS.map((d, i) => `<tr class="${i === today ? "today" : ""}"><td>${d}</td><td>${fmtRange(loc.hours[i])}</td></tr>`).join("")
    : `<tr class="today"><td>Today</td><td>${fmtRange(loc.hours[today])}</td></tr>`;
  return `<article class="card loc">
    <div class="row"><h3 class="serif">${esc(loc.name)}</h3><span class="badge">${esc(loc.badge)}</span></div>
    ${open === null ? `<span class="open-pill closed">Call to confirm today's hours</span>` : `<span class="open-pill ${open ? "open" : "closed"}">${open ? "Open now" : "Closed now"}</span>`}
    <p class="muted" style="margin:10px 0 0;font-size:.88rem">${addr}<br>${esc(loc.city)}<br>${phone}</p>
    <table class="hours">${rows}</table>
    ${full ? `<p class="muted" style="font-size:.82rem">${esc(loc.note)}</p>` : ""}
    <div class="chips">
      <a class="btn btn-primary btn-sm" href="menu.html?loc=${loc.id}">Order pickup</a>
      <a class="btn btn-ghost btn-sm" href="${mapsLink(loc)}" target="_blank" rel="noopener">Directions</a>
    </div>
  </article>`;
}

/* =========================================================
   Shared header / footer
   ========================================================= */
function renderChrome() {
  const page = document.body.dataset.page;
  const navItems = [
    ["menu.html", "Menu", "menu"],
    ["index.html#after-dark", "After Dark", "after-dark"],
    ["catering.html", "Events", "catering"],
    ["index.html#gallery", "Gallery", "gallery"],
    ["locations.html", "Locations", "locations"]
  ];
  const logo = `<span class="logo-pill"><img src="${SITE.logo}" alt="${SITE.name}"></span>`;
  const header = `
  <a class="skip" href="#main">Skip to content</a>
  <div class="topbar"><div class="wrap">
    <span>🌴 Four South Florida kitchens · <span id="themeLabel"></span></span>
    <div class="theme-switch" role="group" aria-label="Theme">
      <button data-theme-mode="auto" data-mode="auto">Auto</button>
      <button data-theme-mode="day" data-mode="day">Day</button>
      <button data-theme-mode="night" data-mode="night">Night</button>
    </div>
  </div></div>
  <header class="site-header"><div class="wrap" style="position:relative">
    <a class="brand" href="index.html">${logo}<span class="brand-name brand-tag"><small>${SITE.tagline}</small></span></a>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
    <nav class="nav" aria-label="Main">${navItems.map(([h, l, k]) => `<a href="${h}" ${k === page ? 'aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
    <div class="header-actions">
      <a class="btn btn-ghost btn-sm" href="catering.html#quote">Book catering</a>
      <a class="btn btn-primary btn-sm bag-btn" href="menu.html#bag">Order <span class="bag-count">0</span></a>
    </div>
  </div></header>`;
  document.body.insertAdjacentHTML("afterbegin", header);
  if (SITE.pitch) {
    const hidden = (() => { try { return sessionStorage.getItem("pitch-hidden") === "1"; } catch { return false; } })();
    if (!hidden) {
      document.body.insertAdjacentHTML("afterbegin", `<div class="pitch" role="note">
        <span><b>Design preview for ${esc(SITE.name)}</b>, prepared by ${esc(SITE.pitch.by)}. This is not the restaurant's official website, and no orders or forms are sent.</span>
        <span class="pitch-actions"><a class="btn btn-primary btn-sm" href="mailto:${esc(SITE.pitch.email)}?subject=${encodeURIComponent("Claim the " + SITE.name + " website")}">Claim this site</a><span class="pitch-mail">${esc(SITE.pitch.email)}</span><button class="pitch-x" aria-label="Hide this notice">×</button></span>
      </div>`);
      $(".pitch-x").addEventListener("click", () => { $(".pitch").remove(); try { sessionStorage.setItem("pitch-hidden", "1"); } catch {} });
    }
  }

  const footer = `
  <footer class="site-footer"><div class="wrap">
    <div>
      <a class="brand" href="index.html">${logo}</a>
      <p class="muted" style="margin-top:14px;max-width:340px">Authentic Haitian food across South Florida: Margate, Hollywood, Oakland Park & Palm Beach.</p>
      <p style="margin-top:10px"><a href="mailto:${SITE.email}">${SITE.email}</a></p>
    </div>
    <nav aria-label="Footer"><strong>Visit</strong>${LOCATIONS.map(l => `<a href="locations.html#${l.id}"><b style="color:inherit">${esc(l.name)}</b><br>${esc(l.address)}, ${esc(l.city)}${l.id === "oakland-park" || l.id === "palm-beach" ? "" : " · <span style=\"white-space:nowrap\">" + esc(l.phone) + "</span>"}</a>`).join("")}</nav>
    <nav aria-label="Explore"><strong>Explore</strong><a href="menu.html">Full Menu</a><a href="catering.html">Catering & Fritay</a><a href="index.html#after-dark">After Dark</a><a href="${SITE.facebookUrl}" target="_blank" rel="noopener">Facebook</a><a href="${SITE.instagramUrl}" target="_blank" rel="noopener">Instagram</a></nav>
    <div class="legal"><span>© ${new Date().getFullYear()} ${SITE.name} Caribbean Cuisine</span><span>Kremas & bar service 21+. Please drink responsibly.</span></div>
  </div></footer>`;
  document.body.insertAdjacentHTML("beforeend", footer);

  const tgl = $(".menu-toggle"), nav = $(".nav");
  tgl.addEventListener("click", () => { const o = nav.classList.toggle("open"); tgl.setAttribute("aria-expanded", String(o)); });
  Theme.apply();
  document.dispatchEvent(new Event("bag"));
}
renderChrome();
