# Spin the Wheel 🎡 (Node.js)

A colourful prize wheel for my godchildren, served by a small Node.js server.
No dependencies — you only need [Node.js](https://nodejs.org) 18 or newer.

Prizes: ₱50, ₱100, ₱200, ₱500, ₱1000.

## Run it

```bash
npm start
```

Then open http://localhost:3000

(`npm start` just runs `node server.js`. There's nothing to `npm install`.)

## How it works

- The browser shows the wheel and the animation (`public/`).
- When someone spins, the browser asks the server (`POST /api/spin`) what they won.
- The server decides the result in `server.js`, so it isn't visible in the page source.
- The wheel then spins and stops on a slice with that amount.

## Settings

The wheel always lands on ₱50 by default. To change it, set `FIXED_PRIZE` when starting the server:

```bash
# Always ₱100
FIXED_PRIZE=100 npm start

# Fair wheel (random)
FIXED_PRIZE=random npm start
```

On Windows PowerShell:

```powershell
$env:FIXED_PRIZE="random"; npm start
```

You can also change the default at the top of `server.js`. Use a different port with `PORT=8080 npm start`.

## Deploy

Needs a host that runs Node.js (not just static files), such as Render, Railway, or Fly.io.
Use `npm start` as the start command. The host sets `PORT` automatically.

## Files

- `server.js` – web server and the spin result
- `public/index.html` – page
- `public/style.css` – look and feel
- `public/script.js` – wheel drawing and animation
- `package.json` – project info and `npm start`
