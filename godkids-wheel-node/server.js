// Spin the Wheel — Node.js server (no dependencies, just Node 18+).
//
// Run:  node server.js
// Open: http://localhost:3000

const http = require("http");
const fs = require("fs");
const path = require("path");

/* ============================================================
   CONFIG — change things here
   ============================================================ */

const PORT = process.env.PORT || 3000;

// The prizes that exist on the wheel (must match public/script.js).
const PRIZES = [50, 100, 200, 500, 1000];

// The amount every spin results in.
// Use FIXED_PRIZE=random (or "null") to make the wheel fair.
//   Windows (PowerShell):  $env:FIXED_PRIZE="random"; node server.js
//   Mac / Linux:           FIXED_PRIZE=random node server.js
const FIXED_PRIZE = parseFixedPrize(process.env.FIXED_PRIZE, 50);

function parseFixedPrize(raw, fallback) {
  if (raw === undefined) return fallback;
  if (raw === "random" || raw === "null") return null;
  const n = Number(raw);
  return PRIZES.includes(n) ? n : fallback;
}

/* ============================================================
   Spin logic (runs on the server, so visitors can't see it)
   ============================================================ */

function decideSpin() {
  if (FIXED_PRIZE !== null) return FIXED_PRIZE;
  return PRIZES[Math.floor(Math.random() * PRIZES.length)];
}

/* ============================================================
   Tiny web server
   ============================================================ */

const PUBLIC_DIR = path.join(__dirname, "public");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // API: one spin
  if (url.pathname === "/api/spin") {
    if (req.method !== "POST") return sendJson(res, 405, { error: "Use POST" });
    return sendJson(res, 200, { value: decideSpin() });
  }

  // Static files
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405);
    return res.end();
  }

  const requested = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const filePath = path.join(PUBLIC_DIR, path.normalize(requested));

  // Don't allow escaping the public folder
  if (!filePath.startsWith(PUBLIC_DIR + path.sep)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("Not found");
    }
    const type = MIME[path.extname(filePath)] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Wheel running at http://localhost:${PORT}`);
  console.log(FIXED_PRIZE === null ? "Mode: fair (random)" : `Mode: always ₱${FIXED_PRIZE}`);
});
