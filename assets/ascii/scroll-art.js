/*
 * scroll-art.js: <scroll-art> draws the terminal look's pictures in small
 * characters on a canvas. A picture never moves by itself. It changes only
 * while the page scrolls, by as much as the page scrolled, and stops with it.
 *
 *   photo="santorini"          a photo of us, from photos/<name>.webp: grey,
 *                              cropped, with the contrast already raised
 *   piece="nyc-skyline-night"  a scene from pieces/, whose clock is the scroll
 *   data-ratio="0.9"           width over height, so the space is held early
 *   data-width="542"           the widest it gets, in px
 *
 * Photos: every character is picked by how much ink it has, measured in the
 * page's own font, so more detail comes from smaller cells and not from a
 * special set of characters. Scrolling swaps them: every character changes
 * once per TURN px. The cells are only a few px wide, so a swap between
 * characters of the same weight can't be seen. Each swap therefore also moves
 * the cell a little lighter or darker (GRAIN), and now and then a lot (SPARK).
 * The picture shimmers while it scrolls and holds the last frame at rest.
 */
const BASE = new URL(".", import.meta.url).href;
const FONT = '"Berkeley Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace';
const TURN = 100;         // px of scroll in which every character changes once
const SCENE_SPEED = 50;   // px of scroll that move a scene by one second
const SCENE_STEP = 20;    // a scene redraws every this many px
const LEVELS = 48;
const GRAIN = 0.12;       // how far a swap moves a cell's grey, as a share of it all
const SPARK = 0.05;       // the share of cells that jump about three times as far
const HIGHLIGHT = "#90e874";  // one step above --bright, for the lightest greys
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

const hash = (x, y) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/* ── the scroll clock: distance only, no time ────────────────────────────── */
const live = new Set();
let lastY = scrollY, travelled = 0, frame = 0, rest = 0;

const move = () => {
  // on a slow device, leave a few frames free between redraws so the scroll
  // itself stays smooth; the distance is kept, so nothing is lost
  if (rest-- > 0) { frame = requestAnimationFrame(move); return; }
  frame = 0;
  const from = performance.now();
  travelled += Math.abs(scrollY - lastY);
  lastY = scrollY;
  for (const el of live) el.move();
  rest = Math.min(3, Math.floor((performance.now() - from) / 5));
};

addEventListener("scroll", () => {
  if (reduced.matches || !live.size) { lastY = scrollY; return; }
  if (!frame) frame = requestAnimationFrame(move);
}, { passive: true });

/* ── cell size: smaller on a phone, where the picture is smaller too ─────── */
function cellFor(width) {
  const dpr = Math.min(3, devicePixelRatio || 1);
  const w = Math.max(4, Math.round(Math.max(width < 500 ? 2.1 : 3, width / 300) * dpr));
  return { dpr, w, h: Math.round(w * 1.66) };
}

/* ── characters sorted by ink, kept as cell-sized masks ──────────────────── */
const inks = new Map();
function inkFor(cell) {
  if (inks.has(cell.w)) return inks.get(cell.w);
  const chars = Array.from({ length: 94 }, (_, i) => String.fromCharCode(33 + i));
  const sheet = document.createElement("canvas");
  sheet.width = cell.w * chars.length;
  sheet.height = cell.h;
  const ctx = sheet.getContext("2d", { willReadFrequently: true });
  ctx.font = `500 ${cell.w / 0.6}px ${FONT}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  chars.forEach((c, i) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(i * cell.w, 0, cell.w, cell.h);
    ctx.clip();
    ctx.fillText(c, (i + 0.5) * cell.w, cell.h * 0.54);
    ctx.restore();
  });
  const px = ctx.getImageData(0, 0, sheet.width, cell.h).data;
  const glyphs = chars.map((c, i) => {
    const mask = new Float32Array(cell.w * cell.h);
    let sum = 0;
    for (let y = 0, k = 0; y < cell.h; y++)
      for (let x = 0; x < cell.w; x++, k++) sum += mask[k] = px[(y * sheet.width + i * cell.w + x) * 4 + 3] / 255;
    return { mask, ink: sum / mask.length };
  }).sort((a, b) => a.ink - b.ink);
  const most = glyphs[glyphs.length - 4].ink;
  // the few characters that carry a weight (0 to 1) equally well
  const near = (v) => [...glyphs].sort((a, b) => Math.abs(a.ink - v * most) - Math.abs(b.ink - v * most)).slice(0, 6);
  inks.set(cell.w, near);
  return near;
}

/* ── the files, each fetched once and kept ────────────────────────────────── */
const files = new Map();
const once = (key, get) => {
  if (!files.has(key)) files.set(key, get().catch((e) => { files.delete(key); throw e; }));
  return files.get(key);
};
const photoFile = (name, early) => once("photo " + name, async () => {
  const img = new Image();
  if (early) img.fetchPriority = "low";
  img.src = `${BASE}photos/${name}.webp`;
  await img.decode();
  return img;
});
const sceneFile = (name) => once("piece " + name, () => import(`${BASE}pieces/${name}.js`));

const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const pixel = (r, g, b, a) => ((a * 255) << 24 | b << 16 | g << 8 | r) >>> 0;

/* for each grey level, a tone and ready-made cells in that tone */
const tileSets = new Map();
function tilesFor(cell, tones) {
  const key = [cell.w, ...tones].join();
  if (tileSets.has(key)) return tileSets.get(key);
  const near = inkFor(cell), colours = tones.map(rgb);
  const lum = colours.map(([r, g, b]) => 0.21 * r + 0.72 * g + 0.07 * b);
  const set = Array.from({ length: LEVELS }, (_, l) => {
    const v = l / (LEVELS - 1);
    if (v < 0.035) return null;
    const i = v < 0.22 ? 0 : v < 0.52 ? 1 : v < 0.8 ? 2 : 3;
    const weight = Math.min(1, (v * lum[3]) / lum[i]);
    // characters alone never fill a cell, so lighter greys get a glow behind them
    const glow = Math.max(0, v - 0.3) * 0.62;
    return near(weight).map(({ mask }) => Uint32Array.from(mask, (m) => pixel(...colours[i], 1 - (1 - glow) * (1 - m))));
  });
  tileSets.set(key, set);
  return set;
}

class ScrollArt extends HTMLElement {
  connectedCallback() {
    if (!this.canvas) {
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = "<style>:host{display:block}canvas{display:block}</style><canvas aria-hidden='true'></canvas>";
      this.canvas = root.querySelector("canvas");
      this.ctx = this.canvas.getContext("2d");
      this.setAttribute("role", "img");
    }
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { live.add(this); this.build(); } else live.delete(this);
    }, { rootMargin: "25%" });
    this.ro = new ResizeObserver(() => this.reserve());
    this.reserve();
    this.io.observe(this);
    this.ro.observe(this.parentElement);
  }

  disconnectedCallback() {
    this.io.disconnect();
    this.ro.disconnect();
    live.delete(this);
  }

  /* hold the picture's space, and redraw it when its width has changed */
  reserve() {
    const room = this.parentElement.clientWidth;
    if (!room) return;
    const width = Math.min(room, +this.dataset.width || room);
    const cell = cellFor(width);
    const cols = Math.floor((width * cell.dpr) / cell.w);
    const rows = Math.round((width * cell.dpr) / (+this.dataset.ratio || 1) / cell.h);
    if (this.cols === cols && this.rows === rows && this.cell.w === cell.w) return;
    Object.assign(this, { cell, cols, rows, built: false, image: null });
    this.canvas.style.width = (cols * cell.w) / cell.dpr + "px";
    this.canvas.style.height = (rows * cell.h) / cell.dpr + "px";
    if (live.has(this)) this.build();
  }

  async build() {
    if (this.built || !this.cols) return;
    this.built = true;
    const { cols, rows, cell } = this;
    try {
      await (this.getAttribute("piece") ? this.loadScene() : this.loadPhoto());
    } catch (e) { this.built = false; return; }
    if (cols !== this.cols || cell !== this.cell) return;   // resized meanwhile
    this.canvas.width = cols * cell.w;
    this.canvas.height = rows * cell.h;
    this.image = this.ctx.createImageData(this.canvas.width, this.canvas.height);
    this.pixels = new Uint32Array(this.image.data.buffer);
    this.stride = this.canvas.width;
    if (this.scene) this.startScene(); else this.startPhoto();
    this.paint(travelled, 0, rows);
    this.ctx.putImageData(this.image, 0, 0);
    this.dispatchEvent(new Event("drawn"));
  }

  move() {
    if (!this.paint || !this.image) return;
    // only a photo's rows in view (or about to be) are worth redrawing; the
    // others catch up from the distance when they arrive
    const box = this.canvas.getBoundingClientRect();
    const each = this.cell.h / this.cell.dpr, spare = innerHeight / 4;
    if (box.bottom < -spare || box.top > innerHeight + spare) return;
    if (this.scene) {
      if (this.paint(travelled)) this.ctx.putImageData(this.image, 0, 0);
      return;
    }
    const top = Math.max(0, Math.floor((-spare - box.top) / each));
    const bottom = Math.min(this.rows, Math.ceil((innerHeight + spare - box.top) / each));
    if (bottom <= top) return;
    this.paint(travelled, top, bottom);
    this.ctx.putImageData(this.image, 0, 0, 0, top * this.cell.h, this.canvas.width, (bottom - top) * this.cell.h);
  }

  /* ---- a photo */
  async loadPhoto() {
    if (this.photo) return;
    [this.photo] = await Promise.all([photoFile(this.getAttribute("photo")), document.fonts.load(`500 12px ${FONT}`)]);
  }

  startPhoto() {
    const { cols, rows, cell } = this;
    const css = getComputedStyle(this);
    const tones = [...["--dim", "--phosphor", "--bright"].map((v) => css.getPropertyValue(v).trim()), HIGHLIGHT];
    const tiles = tilesFor(cell, tones);
    const small = document.createElement("canvas");
    small.width = cols;
    small.height = rows;
    const s = small.getContext("2d", { willReadFrequently: true });
    s.imageSmoothingQuality = "high";
    s.drawImage(this.photo, 0, 0, cols, rows);
    const grey = s.getImageData(0, 0, cols, rows).data;
    const n = cols * rows;
    const level = new Uint8Array(n), start = new Float32Array(n), turn = new Int32Array(n).fill(-1);
    for (let i = 0; i < n; i++) {
      level[i] = Math.round((grey[i * 4] / 255) * (LEVELS - 1));
      start[i] = hash(i % cols, (i / cols) | 0);
    }
    const { pixels, stride } = this;
    this.paint = (distance, top, bottom) => {
      const at = distance / TURN;
      for (let y = top, i = top * cols; y < bottom; y++) {
        for (let x = 0; x < cols; x++, i++) {
          const now = Math.floor(at + start[i]);
          if (now === turn[i]) continue;
          turn[i] = now;
          if (!tiles[level[i]]) continue;          // black stays black
          const luck = hash(now, i), far = luck < SPARK ? 3 : 1;
          const shift = (hash(i + 7, now) * 2 - 1) * GRAIN * far * (LEVELS - 1);
          const set = tiles[Math.max(2, Math.min(LEVELS - 1, Math.round(level[i] + shift)))];
          const tile = set[(hash(i, now) * set.length) | 0];
          for (let r = 0, k = 0, o = y * cell.h * stride + x * cell.w; r < cell.h; r++, o += stride)
            for (let c = 0; c < cell.w; c++) pixels[o + c] = tile[k++];
        }
      }
    };
  }

  /* ---- a scene: it brings its own characters and colours */
  async loadScene() {
    if (this.scene) return;
    this.scene = await sceneFile(this.getAttribute("piece"));
  }

  startScene() {
    const { meta, default: create } = this.scene;
    const { cols, rows, cell, pixels, stride } = this;
    const draw = create({ cols, rows });
    const near = inkFor(cell);
    const SHADE = { "█": 1, "▓": 0.8, "▒": 0.55, "░": 0.35, " ": 0 };
    const looks = new Map();      // character + colour → ready-made cells
    const lookFor = (c, k) => {
      if (looks.has(c + k)) return looks.get(c + k);
      const v = SHADE[c] ?? 0.7, hex = meta.palette[k];
      const blank = !v || !hex, [r, g, b] = rgb(hex || "#000000");
      // the colour behind, then a character on top in a lighter shade of it
      const lift = (n, m) => n + (255 - n) * m * 0.22;
      const set = blank ? [new Uint32Array(cell.w * cell.h)]
        : near(v).map(({ mask }, j) => Uint32Array.from(mask, (m) => pixel(lift(r, m), lift(g, m), lift(b, m), v * (0.66 + j * 0.06))));
      looks.set(c + k, set);
      return set;
    };
    const was = new Array(cols * rows);
    let step = -1;
    this.paint = (distance) => {
      const at = Math.floor(distance / SCENE_STEP);
      if (at === step) return false;
      step = at;
      const { text, color } = draw((at * SCENE_STEP) / SCENE_SPEED);
      const T = text.split("\n"), C = color.split("\n");
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x, set = lookFor(T[y][x], C[y][x]);
          // a cell that the scene leaves alone still shimmers every fifth step
          if (was[i] === set && (set.length < 2 || hash(at, i) > 0.2)) continue;
          was[i] = set;
          const tile = set[(hash(i, at) * set.length) | 0];
          for (let r = 0, k = 0, o = y * cell.h * stride + x * cell.w; r < cell.h; r++, o += stride)
            for (let c = 0; c < cell.w; c++) pixels[o + c] = tile[k++];
        }
      }
      return true;
    };
  }
}

if (!customElements.get("scroll-art")) customElements.define("scroll-art", ScrollArt);

/* every picture's file ahead of time, when the page says it has room for it */
const fetchAll = () => {
  for (const el of document.querySelectorAll("scroll-art")) {
    const [photo, piece] = ["photo", "piece"].map((a) => el.getAttribute(a));
    (photo ? photoFile(photo, true) : sceneFile(piece)).catch(() => {});
  }
};
if (window.__fetchAll) fetchAll(); else addEventListener("fetch-all", fetchAll, { once: true });
