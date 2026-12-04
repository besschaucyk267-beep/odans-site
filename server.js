/*
 * Local development server. On Vercel this file is not used: /public is served as static files
 * and /api/* runs as functions. Both use the same logic in lib/odans.js.
 * Run:  node server.js     (reads .env if present; Node 18+)
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

// --- tiny .env loader ---
const envFile = path.join(__dirname, ".env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

const { booking, subscription, contact, webhook } = require("./lib/odans");
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, "public");

const ROUTES = {
  "/api/checkout/booking": booking,
  "/api/checkout/subscription": subscription,
  "/api/contact": contact,
  "/api/stripe/webhook": webhook,
};

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon" };

function serveStatic(req, res) {
  let p = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  if (p === "/") p = "/index.html";
  if (!path.extname(p)) p += ".html"; // clean URLs: /rooms -> rooms.html (Vercel does the same via cleanUrls)
  const file = path.normalize(path.join(PUBLIC, p));
  if (!file.startsWith(PUBLIC + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(buf);
  });
}

http.createServer((req, res) => {
  const route = ROUTES[new URL(req.url, "http://localhost").pathname];
  if (route) return route(req, res);
  if (req.method === "GET" || req.method === "HEAD") return serveStatic(req, res);
  res.writeHead(405); res.end();
}).listen(PORT, () =>
  console.log(`ODANS site on http://localhost:${PORT}  (Stripe ${process.env.STRIPE_SECRET_KEY ? "configured" : "NOT configured"})`));
