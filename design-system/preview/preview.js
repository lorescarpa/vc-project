const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const params = new URLSearchParams(location.search);
const isHome = document.body.dataset.page === "home";
const room = isHome ? null : ROOMS.find(r => r.id === params.get("room")) || ROOMS[0];
let lang = params.get("lang") === "en" ? "en" : "it";

const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" ${n === "wa" ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}>${ICONS[n]}</svg>`;
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
// No number yet: wa.me without one still shows the prefilled message
const wa = text => "https://wa.me/?text=" + encodeURIComponent(text);
const photoUrl = (r, p) => `../../resources/camere/${r.dir}/${p[0]}.jpg`;
const altOf = p => lang === "it" ? p[1] : p[2];
const img = (r, p) => `<img src="${photoUrl(r, p)}" alt="${altOf(p)}" width="${p[3] ? 1440 : 2560}" height="${p[3] ? 2160 : 1707}" loading="lazy">`;

// Header, footer and contact bar, shared by both pages
const langs = `<div class="langs" role="group" data-label="langLabel">
  <a data-lang="it" lang="it" hreflang="it" aria-label="IT, italiano">IT</a>
  <a data-lang="en" lang="en" hreflang="en" aria-label="EN, English">EN</a></div>`;
const links = keys => keys.map(([id, t]) => `<a data-go="${id}" data-t="${t}"></a>`).join("");
$("#main").insertAdjacentHTML("beforebegin", `
  <a class="skip" href="#main" data-t="skip"></a>
  <header class="header"><div class="wrap">
    <a class="brand" data-go="top"><img src="../../resources/logo/Icona.png" alt="" width="40" height="40"><span class="wordmark">Villa Clori</span></a>
    <nav class="nav" data-label="navLabel">${links([["camere", "navRooms"], ["comfort", "comfortTitle"], ["colazione", "navBreakfast"], ["dove-siamo", "navLocation"]])}</nav>
    ${langs}
    <a class="btn btn-primary" data-wa>${icon("wa")}WhatsApp</a>
  </div></header>`);
$("#main").insertAdjacentHTML("afterend", `
  <footer class="footer"><div class="wrap">
    <img src="../../resources/logo/Logo-colored.png" width="116" height="125" alt="B&amp;B Villa Clori">
    <nav class="footer-nav" data-label="footerLabel">${links([["benvenuti", "navWelcome"], ["camere", "navRooms"], ["comfort", "comfortTitle"], ["colazione", "navBreakfast"], ["agrumeto", "navGrove"], ["dove-siamo", "navLocation"], ["contatti", "contactTitle"]])}</nav>
    <div>${langs}<p class="legal"><span class="todo" data-t="legalTodo"></span></p></div>
  </div></footer>
  <div class="bar" role="group" data-label="contactTitle">
    <a class="btn btn-primary" data-wa>${icon("wa")}WhatsApp</a>
    <a class="btn btn-secondary" data-go="contatti">${icon("phone")}<span data-t="call"></span></a>
  </div>`);
$$("[data-icon]").forEach(e => e.outerHTML = icon(e.dataset.icon));

const card = r => `<article class="card" style="--wall:${r.wall}">${img(r, r.photos[0])}
  <div class="card-text"><h3><a href="camera.html?room=${r.id}&lang=${lang}">${r.name}</a>${icon("right")}</h3>
  ${isHome ? `<p><span class="todo">${TEXT[lang].typeTodo}</span></p><p>${r.short[lang]}</p>` : ""}</div></article>`;
// Icons follow the Italian service name, the same in both languages
const SERVICE_ICONS = [[/aria/i, "air"], [/armadio/i, "desk"], [/bagno/i, "shower"], [/balcone/i, "balcony"], [/culla/i, "cot"], [/ingresso/i, "door"], [/matrimonial/i, "bed"], [/singol/i, "single"], [/tele/i, "tv"]];
const service = (label, n) => `<li>${icon(SERVICE_ICONS.find(([re]) => re.test(room.services.it[n]))[1])}${label}</li>`;
const comfort = c => `<li>${icon(c.icon)}<div><p class="comfort-title">${c[lang][0]}</p><p>${c[lang][1]}</p></div></li>`;

function render() {
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  $$("[data-t]").forEach(e => e.textContent = t[e.dataset.t]);
  $$("[data-alt]").forEach(e => e.alt = t[e.dataset.alt]);
  $$("[data-label]").forEach(e => e.setAttribute("aria-label", t[e.dataset.label]));
  $$("[data-go]").forEach(e => e.href = (isHome ? "" : `index.html?lang=${lang}`) + "#" + e.dataset.go);
  $$("[data-lang]").forEach(e => {
    e.href = `?${room ? `room=${room.id}&` : ""}lang=${e.dataset.lang}`;
    e.dataset.lang === lang ? e.setAttribute("aria-current", "true") : e.removeAttribute("aria-current");
  });
  const message = room ? fill(room.suite ? t.msgSuite : t.msgRoom, { room: room.name }) : t.msg;
  $$("[data-wa]").forEach(e => { e.href = wa(message); e.target = "_blank"; e.rel = "noopener noreferrer"; });

  $("#cards").innerHTML = ROOMS.filter(r => r !== room).map(card).join("");
  if (!room) { $("#comforts").innerHTML = COMFORTS.map(comfort).join(""); document.title = t.title; return; }

  document.title = room.name + ", Villa Clori";
  $(".wall").style.setProperty("--wall", room.wall);
  $("#room-name").textContent = room.name;
  $("#room-desc").textContent = room.desc[lang];
  $("#services").innerHTML = room.services[lang].map(service).join("");
  $("#room-ask").textContent = fill(t.ask, { room: room.name });
  $("#room-photo").src = photoUrl(room, room.photos[0]);
  $("#room-photo").alt = altOf(room.photos[0]);
  const rest = room.photos.slice(1);
  $("#gallery").classList.toggle("three", rest.length === 3 && !rest.some(p => p[3]));
  $("#gallery").innerHTML = rest.map(p => img(room, p)).join("");
}
render();

// Same page, other language, without losing the scroll position
$$("[data-lang]").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  lang = a.dataset.lang;
  history.replaceState(null, "", a.getAttribute("href"));
  render();
}));

// Sections are filled by script, so an incoming #section needs a second jump
if (location.hash) addEventListener("load", () => document.getElementById(location.hash.slice(1))?.scrollIntoView());

// Contact bar: shown once the main buttons scroll away; on the home it stops at the contact section
const bar = $(".bar");
let past = false, atContacts = false;
const updateBar = () => bar.classList.toggle("on", past && !atContacts);
// The huge margins make "below the screen" (or "above") count as visible, so fast jumps are never missed
new IntersectionObserver(([e]) => { past = !e.isIntersecting; updateBar(); }, { rootMargin: "-64px 0px 100000px 0px" }).observe($("#main-actions"));
if (isHome) new IntersectionObserver(([e]) => { atContacts = e.isIntersecting; updateBar(); }, { rootMargin: "100000px 0px 0px 0px" }).observe($("#contatti"));
