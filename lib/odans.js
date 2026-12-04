/*
 * Shared server logic: Stripe Checkout, webhook, contact form.
 * Used by the Vercel functions in /api and by server.js for local development.
 * No dependencies: talks to the Stripe REST API with fetch (Node 18+).
 */
const crypto = require("crypto");
const DATA = require("../public/data/studios.json"); // same file the site displays

const env = (k) => process.env[k] || "";

// Membership plan id -> env var holding its Stripe recurring Price ID.
const PLAN_ENV = { basic: "STRIPE_PRICE_BASIC", regular: "STRIPE_PRICE_REGULAR", pro: "STRIPE_PRICE_PRO" };

const fail = (status, msg) => Object.assign(new Error(msg), { status });

function siteUrl(req) {
  if (env("SITE_URL")) return env("SITE_URL").replace(/\/$/, "");
  const proto = req.headers["x-forwarded-proto"] || "http";
  return `${proto}://${req.headers["x-forwarded-host"] || req.headers.host}`;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.setEncoding("utf8");
    req.on("data", (c) => { data += c; if (data.length > 1e6) req.destroy(); });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

async function readJson(req) {
  try { return JSON.parse((await readBody(req)) || "{}"); } catch { throw fail(400, "Invalid request."); }
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

async function stripe(endpoint, params) {
  if (!env("STRIPE_SECRET_KEY")) throw fail(503, "Online payment isn't set up yet. Please WhatsApp us to book.");
  const res = await fetch(`https://api.stripe.com/v1${endpoint}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env("STRIPE_SECRET_KEY")}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params),
  });
  const data = await res.json();
  if (!res.ok) throw fail(502, data.error?.message || "Stripe error");
  return data;
}

// Peak: Mon–Fri 17:00–24:00, Sat–Sun 10:00–18:00. Everything else 06:00–24:00 is non-peak.
// TODO: decide how Hong Kong public holidays are priced.
function periodFor(date, time) {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay();
  const h = Number(time.slice(0, 2)) + Number(time.slice(3, 5)) / 60;
  const weekend = day === 0 || day === 6;
  return (weekend ? h >= 10 && h < 18 : h >= 17) ? "peak" : "offpeak";
}

// Wraps a handler so errors become JSON responses and only POST is accepted.
const postHandler = (fn) => async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
  try { await fn(req, res); } catch (err) { send(res, err.status || 500, { error: err.status ? err.message : "Something went wrong." }); if (!err.status) console.error(err); }
};

const returnUrls = (req) => ({
  success_url: `${siteUrl(req)}/success?session_id={CHECKOUT_SESSION_ID}`,
  cancel_url: `${siteUrl(req)}/cancel`,
});

const booking = postHandler(async (req, res) => {
  const b = await readJson(req);
  const { studios, rates, currency, hours } = DATA;
  const studio = studios.find((s) => s.id === b.studio);
  if (!studio || !["60", "90"].includes(b.duration)) throw fail(400, "Invalid studio or length.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || "") || !/^\d{2}:(00|30)$/.test(b.time || "")) throw fail(400, "Please choose a date and start time.");
  const startMin = Number(b.time.slice(0, 2)) * 60 + Number(b.time.slice(3));
  if (startMin < 6 * 60 || startMin + Number(b.duration) > 24 * 60) throw fail(400, "The studio is open 6 a.m. – 12 a.m.");
  const start = new Date(`${b.date}T${b.time}:00+08:00`); // Hong Kong time
  if (start - Date.now() < hours.bookingCutoffHours * 3600e3)
    throw fail(400, `Online booking closes ${hours.bookingCutoffHours} hours in advance. For urgent bookings, WhatsApp us at 9226 1059.`);
  const period = periodFor(b.date, b.time); // the server decides peak / non-peak, never the browser
  const amount = rates[b.studio][period][b.duration];
  // TODO: check the slot is free (and hold it) before creating the session.
  const label = `${studio.name} · ${b.duration === "90" ? "1.5 hours" : "1 hour"} · ${period === "peak" ? "Peak" : "Non-peak"}`;
  const session = await stripe("/checkout/sessions", {
    mode: "payment",
    ...returnUrls(req),
    ...(b.email ? { customer_email: String(b.email).slice(0, 200) } : {}),
    "line_items[0][quantity]": 1,
    "line_items[0][price_data][currency]": currency,
    "line_items[0][price_data][unit_amount]": amount * 100, // HKD cents
    "line_items[0][price_data][product_data][name]": label,
    "line_items[0][price_data][product_data][description]": `${b.date} at ${b.time}`,
    "metadata[type]": "booking",
    "metadata[studio]": b.studio,
    "metadata[date]": b.date,
    "metadata[time]": b.time,
    "metadata[duration]": b.duration,
    "metadata[name]": String(b.name || "").slice(0, 200),
  });
  send(res, 200, { url: session.url });
});

const subscription = postHandler(async (req, res) => {
  const { plan } = await readJson(req);
  if (!(plan in PLAN_ENV)) throw fail(400, "Unknown plan.");
  const price = env(PLAN_ENV[plan]);
  if (!price) throw fail(503, "Memberships aren't open for online sign-up yet. Please WhatsApp us.");
  const session = await stripe("/checkout/sessions", {
    mode: "subscription",
    ...returnUrls(req),
    "line_items[0][price]": price,
    "line_items[0][quantity]": 1,
    "metadata[type]": "membership",
    "metadata[plan]": plan,
  });
  send(res, 200, { url: session.url });
});

const contact = postHandler(async (req, res) => {
  const { name, email, subject, message } = await readJson(req);
  if (!name || !email || !message) throw fail(400, "Please fill in name, email and message.");
  // TODO: forward to odanshk@gmail.com (e.g. via Resend / SendGrid / SMTP).
  console.log("Contact form:", { name, email, subject, message: String(message).slice(0, 2000) });
  send(res, 200, { ok: true });
});

// Check Stripe's webhook signature (Stripe-Signature: t=...,v1=...)
function verifyStripeSignature(raw, header) {
  const secret = env("STRIPE_WEBHOOK_SECRET");
  if (!secret || !header) return false;
  const parts = Object.fromEntries(header.split(",").map((kv) => kv.split("=")));
  const expected = crypto.createHmac("sha256", secret).update(`${parts.t}.${raw}`).digest("hex");
  const given = Buffer.from(parts.v1 || "", "hex");
  const tooOld = Math.abs(Date.now() / 1000 - Number(parts.t)) > 300;
  return !tooOld && given.length === 32 && crypto.timingSafeEqual(given, Buffer.from(expected, "hex"));
}

const webhook = postHandler(async (req, res) => {
  const raw = await readBody(req);
  if (!verifyStripeSignature(raw, req.headers["stripe-signature"])) throw fail(400, "Bad signature");
  const event = JSON.parse(raw);
  if (event.type === "checkout.session.completed") {
    const s = event.data.object;
    // TODO: save the booking or membership to a database, then email the door passcode.
    console.log("Paid:", s.metadata?.type, s.metadata, s.customer_details?.email);
  }
  send(res, 200, { received: true });
});

module.exports = { booking, subscription, contact, webhook, periodFor };
