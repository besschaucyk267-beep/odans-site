/* ODANS site skeleton — shared header/footer, EN/中 toggle, log-in modal, data-driven sections. */

const NAV = [
  { href: "/", key: "nav.home" },
  { href: "/rooms", key: "nav.rooms" },
  { href: "/book", key: "nav.book" },
  { href: "/terms", key: "nav.terms" },
  { href: "/about", key: "nav.about" },
  { href: "/contact", key: "nav.contact" },
];

const CONTACT = {
  email: "odanshk@gmail.com",
  phone: "+852 9249 0341",
  whatsapp: "https://wa.me/85292490341",
  urgentWhatsapp: "https://wa.me/85292261059",
  facebook: "https://www.facebook.com/odansstudiohk",
  instagram: "https://www.instagram.com/odanshk/",
  address: "Kin Tak Fung Commercial Building, 467–473 Hennessy Road, Causeway Bay, Hong Kong",
};
const LOGO = "https://static.wixstatic.com/media/ad949b_fd01a4334c91443d934fd92d98a0e142~mv2.png/v1/fill/w_348,h_348,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ODANS_TRANSPARENT.png";

const I18N = {
  en: {
    "nav.home": "Home", "nav.rooms": "Rooms & Rates", "nav.book": "Book Online", "nav.terms": "T&C",
    "nav.about": "About", "nav.contact": "Contact Us", "nav.login": "Log In", "nav.membership": "Membership & Perks",
    "cta.book": "Book now", "cta.rooms": "See rooms & rates", "cta.bookOnline": "Book Online",
    "home.title": "Strive for a healthy lifestyle and mindfulness in the heart of Causeway Bay.",
    "home.concept": "Concept",
    "home.member": "Practise more for less", "home.memberLead": "Monthly memberships with new member perks every month.",
    "visit.title": "Visit us", "visit.directions": "Get directions",
    "rooms.title": "Rooms & Rates",
    "book.pricing": "Pricing", "book.packages": "Packages", "book.services": "Book Online", "book.form": "Your booking",
    "book.peak": "Peak", "book.offpeak": "Non Peak", "book.all": "All Services", "book.peakHours": "Peak Hours", "book.offpeakHours": "Non Peak Hours",
    "book.bookNow": "Book Now", "book.explore": "Explore Plans",
    "terms.title": "Terms & Conditions", "terms.payment": "Booking & Payment", "terms.rules": "Studio Rules",
    "terms.tc": "Terms & Conditions", "terms.privacy": "Privacy Policy",
    "about.title": "About", "about.lead": "Meet the teachers who teach at ODANS.",
    "contact.title": "Contact Us", "contact.lead": "Have a question about our studio? Please reach out.",
    "member.title": "Membership & Perks", "member.perks": "This month's perks", "member.plans": "Monthly plans", "member.join": "Join",
    "auth.signup": "Sign Up", "auth.login": "Log In", "auth.haveAccount": "Already a member?", "auth.noAccount": "New to this site?",
  },
  zh: {
    "nav.home": "主頁", "nav.rooms": "場地及收費", "nav.book": "網上預約", "nav.terms": "條款",
    "nav.about": "關於我們", "nav.contact": "聯絡我們", "nav.login": "登入", "nav.membership": "會員及優惠",
    "cta.book": "立即預約", "cta.rooms": "查看場地及收費", "cta.bookOnline": "網上預約",
    "home.title": "在銅鑼灣中心，追求健康生活與身心平靜。",
    "home.concept": "理念",
    "home.member": "練得更多，付得更少", "home.memberLead": "每月會員計劃，每月更新會員專屬優惠。",
    "visit.title": "到訪我們", "visit.directions": "路線指引",
    "rooms.title": "場地及收費",
    "book.pricing": "收費", "book.packages": "套票", "book.services": "網上預約", "book.form": "你的預約",
    "book.peak": "繁忙時段", "book.offpeak": "非繁忙時段", "book.all": "所有服務", "book.peakHours": "繁忙時段", "book.offpeakHours": "非繁忙時段",
    "book.bookNow": "立即預約", "book.explore": "查看套票",
    "terms.title": "條款及細則", "terms.payment": "預約及付款", "terms.rules": "場地規則",
    "terms.tc": "條款及細則", "terms.privacy": "私隱政策",
    "about.title": "關於我們", "about.lead": "認識在 ODANS 授課的導師。",
    "contact.title": "聯絡我們", "contact.lead": "對我們的場地有任何疑問？歡迎聯絡我們。",
    "member.title": "會員及優惠", "member.perks": "本月優惠", "member.plans": "每月計劃", "member.join": "加入",
    "auth.signup": "註冊", "auth.login": "登入", "auth.haveAccount": "已經是會員？", "auth.noAccount": "第一次使用？",
  },
};

let lang = localStorage.getItem("lang") || "en";
const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const getJSON = (url) => fetch(url).then((r) => r.json());

const ICONS = {
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7H16l.6-4h-3.1V9c0-.6.4-1 1-1Z"/></svg>',
};

/* ---------- Header: logo, then 7 buttons + basket / Instagram / Facebook ---------- */
function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const here = location.pathname.replace(/\.html$/, "").replace(/\/index$/, "/") || "/";
  const cartCount = JSON.parse(localStorage.getItem("cart") || "[]").length;
  el.className = "site-header";
  el.innerHTML = `
    <div class="container logo-row">
      <div class="lang-toggle" role="group" aria-label="Language">
        <button type="button" data-lang="en">EN</button><button type="button" data-lang="zh">中</button>
      </div>
      <a class="logo" href="/"><img src="${LOGO}" alt="ODANS Studio"></a>
      <button class="menu-btn" aria-label="Menu" aria-controls="nav">☰</button>
    </div>
    <div class="container nav-row">
      <nav class="nav" id="nav">
        ${NAV.map((n) => `<a href="${n.href}" data-i18n="${n.key}" ${here === n.href ? 'aria-current="page"' : ""}></a>`).join("")}
        <button type="button" data-open-auth="login" data-i18n="nav.login"></button>
      </nav>
      <div class="icons">
        <a href="/cart" aria-label="Basket">${ICONS.cart}<span class="cart-count">${cartCount}</span></a>
        <a href="${CONTACT.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
        <a href="${CONTACT.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
      </div>
    </div>`;
  el.querySelector(".menu-btn").onclick = () => el.querySelector(".nav").classList.toggle("open");
  el.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.innerHTML = `<div class="container">
    <span>© ${new Date().getFullYear()} by ODANS Studio (Levitation Limited). All rights reserved.</span>
    <span><a href="/terms" data-i18n="nav.terms"></a> · <a href="/contact" data-i18n="nav.contact"></a></span></div>`;
}

/* ---------- Log in / Sign up modal — same fields as the original Wix one ---------- */
function renderAuth() {
  const d = document.createElement("dialog");
  d.className = "auth";
  d.innerHTML = `<div class="auth-inner">
    <button class="auth-close" aria-label="Close">×</button>
    <form class="form" data-mode="signup">
      <h2 data-auth-title></h2>
      <input name="first" placeholder="First Name" autocomplete="given-name" data-signup>
      <input name="last" placeholder="Last Name" autocomplete="family-name" data-signup>
      <input name="email" type="email" placeholder="Email" autocomplete="email" required>
      <input name="password" type="password" placeholder="Password" autocomplete="current-password" required>
      <label class="check" data-signup><input type="checkbox" name="community" checked> Join the community</label>
      <button class="submit" type="submit">Submit</button>
      <p class="notice" hidden data-auth-msg>Member accounts aren't connected yet in this skeleton.</p>
      <p class="switch"><span data-auth-q></span> <button type="button" data-auth-switch></button></p>
    </form></div>`;
  document.body.append(d);
  const form = d.querySelector("form");
  const setMode = (mode) => {
    form.dataset.mode = mode;
    d.querySelector("[data-auth-title]").textContent = t(mode === "signup" ? "auth.signup" : "auth.login");
    d.querySelector("[data-auth-q]").textContent = t(mode === "signup" ? "auth.haveAccount" : "auth.noAccount");
    d.querySelector("[data-auth-switch]").textContent = t(mode === "signup" ? "auth.login" : "auth.signup");
    d.querySelectorAll("[data-signup]").forEach((n) => (n.hidden = mode !== "signup"));
    d.querySelector("[data-auth-msg]").hidden = true;
  };
  d.querySelector("[data-auth-switch]").onclick = () => setMode(form.dataset.mode === "signup" ? "login" : "signup");
  d.querySelector(".auth-close").onclick = () => d.close();
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  // TODO: connect a real account system (e.g. Supabase Auth / Clerk / Firebase Auth).
  form.onsubmit = (e) => { e.preventDefault(); d.querySelector("[data-auth-msg]").hidden = false; };
  // Like the original, "Log In" opens on the Sign Up view with a switch to Log In.
  document.querySelectorAll("[data-open-auth]").forEach((b) => (b.onclick = () => { setMode("signup"); d.showModal(); }));
}

function setLang(next) {
  lang = next;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-Hant-HK" : "en";
  document.querySelectorAll("[data-i18n]").forEach((n) => (n.textContent = t(n.dataset.i18n)));
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  document.dispatchEvent(new Event("langchange"));
}

/* ---------- Peak / non-peak (same rule as server.js) ---------- */
// Peak: Mon–Fri 17:00–24:00, Sat–Sun 10:00–18:00. Everything else 06:00–24:00 is non-peak.
function periodFor(date, time) {
  const day = new Date(`${date}T00:00`).getDay();
  const h = Number(time.slice(0, 2)) + Number(time.slice(3, 5)) / 60;
  const weekend = day === 0 || day === 6;
  return (weekend ? h >= 10 && h < 18 : h >= 17) ? "peak" : "offpeak";
}

/* ---------- Page sections (each runs only if its container exists) ---------- */

async function rooms() {
  const el = document.getElementById("rooms");
  if (!el) return;
  const { studios } = await getJSON("/data/studios.json");
  el.innerHTML = studios.map((s) => `
    <section class="room">
      <div class="room-text">
        <h2>${esc(s.name)}</h2>
        <p class="meta">${s.sqft.toLocaleString()} sq ft · ${esc(s.location)}</p>
        <p><a class="btn btn--ghost" href="/book?studio=${s.id}#booking" data-i18n="cta.bookOnline"></a></p>
      </div>
      <div class="room-img" role="img" aria-label="${esc(s.name)}" style="background-image:url('${esc(s.photo)}')"></div>
    </section>`).join("");
}

async function bookOnline() {
  const pricing = document.getElementById("pricing");
  if (!pricing) return;
  const data = await getJSON("/data/studios.json");
  const { studios, rates, hours, packages } = data;
  const byId = Object.fromEntries(studios.map((s) => [s.id, s]));
  const fmtDur = (d) => (d === "90" ? "1.5 Hours" : "1 Hour");
  let filter = "all";

  const draw = () => {
    pricing.innerHTML = `<div class="table-wrap"><table>
      <thead><tr><th></th><th>${t("book.peak")}</th><th>${t("book.offpeak")}</th></tr></thead>
      <tbody>${studios.map((s) => `<tr><td><strong>${esc(s.name)}</strong> (${s.sqft} sq ft)</td>
        <td>HK$${rates[s.id].peak["60"]}</td><td>HK$${rates[s.id].offpeak["60"]}</td></tr>`).join("")}</tbody></table></div>
      <p style="margin-top:16px"><strong>${t("book.offpeakHours")}</strong><br><span class="meta">${esc(hours.offpeakText)}</span></p>
      <p><strong>${t("book.peakHours")}</strong><br><span class="meta">${esc(hours.peakText)}</span></p>`;

    document.getElementById("packages-inner").innerHTML = `
      <p class="lead">${esc(packages.intro)}</p>
      <div class="table-wrap"><table><thead><tr><th>Hours</th><th>Discount</th><th>Valid for</th></tr></thead>
      <tbody>${packages.tiers.map((p) => `<tr><td>${esc(p.hours)}</td><td>${esc(p.discount)}</td><td>${esc(p.validity)}</td></tr>`).join("")}</tbody></table></div>
      <ul class="meta" style="margin-top:16px">${packages.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`;

    const services = [];
    for (const period of ["peak", "offpeak"]) for (const dur of ["60", "90"]) for (const s of studios)
      services.push({ s, period, dur, price: rates[s.id][period][dur] });
    document.getElementById("service-tabs").innerHTML = [["all", "book.all"], ["peak", "book.peakHours"], ["offpeak", "book.offpeakHours"]]
      .map(([f, k]) => `<button type="button" data-filter="${f}" aria-pressed="${f === filter}">${t(k)}</button>`).join("");
    document.getElementById("services").innerHTML = services.filter((x) => filter === "all" || x.period === filter).map((x) => `
      <article class="card">
        <h3>${esc(x.s.name)}</h3>
        <p class="meta">${fmtDur(x.dur)} (${x.period === "peak" ? "Peak Hour" : "Non Peak Hour"}) · ${x.s.sqft} sq ft</p>
        <div class="price">HK$${x.price}</div>
        <div class="btn-row">
          <a class="btn btn--small" href="?studio=${x.s.id}&duration=${x.dur}#booking" data-pick="${x.s.id}:${x.dur}">${t("book.bookNow")}</a>
          <a class="btn btn--ghost btn--small" href="#packages">${t("book.explore")}</a>
        </div>
      </article>`).join("");
    document.querySelectorAll("[data-filter]").forEach((b) => (b.onclick = () => { filter = b.dataset.filter; draw(); }));
    document.querySelectorAll("[data-pick]").forEach((a) => (a.onclick = (e) => {
      e.preventDefault();
      const [sid, dur] = a.dataset.pick.split(":");
      form.elements.studio.value = sid; form.elements.duration.value = dur; update();
      document.getElementById("booking").scrollIntoView();
    }));
  };

  // Booking form: the period is worked out from the chosen date & time, not picked by the customer.
  const form = document.getElementById("booking-form");
  form.elements.studio.innerHTML = studios.map((s) => `<option value="${s.id}">${esc(s.name)} — ${s.sqft} sq ft</option>`).join("");
  const times = [];
  for (let m = 6 * 60; m <= 23 * 60; m += 30) times.push(`${String(m / 60 | 0).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  form.elements.time.innerHTML = times.map((x) => `<option>${x}</option>`).join("");
  form.elements.date.min = new Date().toISOString().slice(0, 10);
  const q = new URLSearchParams(location.search);
  if (byId[q.get("studio")]) form.elements.studio.value = q.get("studio");
  if (["60", "90"].includes(q.get("duration"))) form.elements.duration.value = q.get("duration");

  const out = document.getElementById("booking-summary");
  function update() {
    const f = form.elements;
    if (!f.date.value) { out.textContent = "Choose a date to see the price."; return; }
    const period = periodFor(f.date.value, f.time.value);
    const end = Number(f.time.value.slice(0, 2)) * 60 + Number(f.time.value.slice(3)) + Number(f.duration.value);
    if (end > 24 * 60) { out.textContent = "That session would run past midnight. Please pick an earlier time."; return; }
    out.textContent = `${byId[f.studio.value].name} · ${fmtDur(f.duration.value)} · ${period === "peak" ? "Peak" : "Non Peak"} — Total HK$${rates[f.studio.value][period][f.duration.value]}`;
  }
  form.addEventListener("input", update);
  update();
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    checkout("/api/checkout/booking", { studio: f.studio.value, duration: f.duration.value, date: f.date.value,
      time: f.time.value, name: f.name.value, email: f.email.value }, form.querySelector("button[type=submit]"));
  });

  draw();
  document.addEventListener("langchange", draw);
}

async function teachers() {
  const el = document.getElementById("teacher-cards");
  if (!el) return;
  const list = await getJSON("/data/teachers.json");
  el.innerHTML = list.map((p) => `
    <article class="card">
      ${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" style="border-radius:10px;aspect-ratio:4/5;object-fit:cover">` : `<div class="ph">Photo</div>`}
      <h3>${esc(p.name)}</h3>
      <div class="tags">${p.styles.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>
      <p>${esc(p.bio)}</p>
      ${p.instagram ? `<a class="meta" href="${esc(p.instagram)}" target="_blank" rel="noopener">Instagram →</a>` : ""}
    </article>`).join("");
}

async function membership() {
  const perksEl = document.getElementById("perks");
  const plansEl = document.getElementById("plans");
  const promoEl = document.getElementById("promo");
  if (!perksEl && !plansEl && !promoEl) return;
  const data = await getJSON("/data/perks.json");
  if (perksEl) {
    perksEl.innerHTML = `<p class="eyebrow">${esc(data.month)}</p><div class="grid">${data.monthlyPerks
      .map((p) => `<div class="card"><h3>${esc(p.title)}</h3><p class="meta">${esc(p.detail)}</p></div>`).join("")}</div>`;
  }
  if (plansEl) {
    plansEl.innerHTML = data.plans.map((p) => `
      <article class="card ${p.featured ? "card--featured" : ""}">
        <h3>${esc(p.name)}</h3><div class="price">${esc(p.priceLabel)}</div>
        <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <div class="btn-row"><button class="btn" data-plan="${p.id}" data-i18n="member.join"></button></div>
      </article>`).join("");
    plansEl.querySelectorAll("[data-plan]").forEach((b) => (b.onclick = () => checkout("/api/checkout/subscription", { plan: b.dataset.plan }, b)));
  }
  if (promoEl) {
    const p = data.promo;
    promoEl.innerHTML = `<h2>${esc(p.title)}</h2><ol>${p.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      <a class="btn" href="${CONTACT.whatsapp}" target="_blank" rel="noopener">WhatsApp us your screenshots</a>
      <p class="meta" style="color:#bfb5ab;margin-top:12px">${esc(p.note)}</p>`;
  }
}

function contactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("contact-msg");
    const body = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error();
      form.reset();
      msg.textContent = "Thanks! We'll get back to you soon.";
    } catch {
      msg.textContent = "Sorry, the message couldn't be sent. Please email or WhatsApp us instead.";
    }
    msg.hidden = false;
  });
}

/* Ask our server for a Stripe Checkout Session, then go to Stripe's hosted payment page. */
async function checkout(endpoint, body, button) {
  if (button) button.disabled = true;
  try {
    const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Checkout isn't available yet.");
    location.href = data.url;
  } catch (err) {
    alert(err.message);
    if (button) button.disabled = false;
  }
}

/* ---------- Boot ---------- */
renderHeader();
renderFooter();
renderAuth();
contactForm();
Promise.all([rooms(), bookOnline(), teachers(), membership()]).finally(() => setLang(lang));
