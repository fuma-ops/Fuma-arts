// "Moulinette": everything that turns an uploaded artwork into a sellable product, in the browser.
// normalize (2:3 / 3:2) -> upscale x4 (AI via WebGPU, or fast) -> web previews, 100% detail, size guide,
// framed + carry + pompom mockups, feed JPGs -> customer ZIP (5 ratios, 300 DPI JPGs + READ-ME).
import { zipSync } from 'fflate';
import MOCKUPS from './mockups.json';

type Img = HTMLImageElement | HTMLCanvasElement | ImageBitmap;
export type Orientation = 'portrait' | 'landscape';
export type FitMode = 'pad' | 'crop' | 'stretch';

export const canvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  return c;
};
const ctx2d = (c: HTMLCanvasElement) => c.getContext('2d', { willReadFrequently: true })!;

export function loadImage(src: string | Blob): Promise<HTMLImageElement> {
  return new Promise((ok, ko) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => ok(im);
    im.onerror = () => ko(new Error('Image illisible'));
    im.src = typeof src === 'string' ? src : URL.createObjectURL(src);
  });
}

export const toBlob = (c: HTMLCanvasElement, type = 'image/webp', q = 0.85) =>
  new Promise<Blob>((ok, ko) => c.toBlob(b => (b ? ok(b) : ko(new Error('Encodage impossible'))), type, q));

/** High-quality resize (halving steps avoid aliasing on big reductions). */
export function resize(src: Img, w: number, h: number) {
  let cur: Img = src;
  let cw = src.width;
  let ch = src.height;
  while (cw / 2 > w && ch / 2 > h) {
    const t = canvas(cw / 2, ch / 2);
    const x = ctx2d(t);
    x.imageSmoothingQuality = 'high';
    x.drawImage(cur, 0, 0, t.width, t.height);
    cur = t;
    cw = t.width;
    ch = t.height;
  }
  const out = canvas(w, h);
  const x = ctx2d(out);
  x.imageSmoothingQuality = 'high';
  x.drawImage(cur, 0, 0, w, h);
  return out;
}

const ratioOf = (o: Orientation) => (o === 'portrait' ? 2 / 3 : 3 / 2);

/** Bring any artwork to exact 2:3 (or 3:2): crop the center, pad with its own edge color, or stretch. */
export function normalize(img: Img, mode: FitMode, o: Orientation | number) {
  const r = typeof o === 'number' ? o : ratioOf(o);
  const W = img.width;
  const H = img.height;
  if (mode === 'stretch' || Math.abs(W / H - r) < 0.003) {
    const h = Math.round(W / r);
    const c = canvas(W, h);
    ctx2d(c).drawImage(img, 0, 0, W, h);
    return c;
  }
  if (mode === 'crop') {
    if (W / H > r) {
      const w = Math.round(H * r);
      const c = canvas(w, H);
      ctx2d(c).drawImage(img, (W - w) / 2, 0, w, H, 0, 0, w, H);
      return c;
    }
    const h = Math.round(W / r);
    const c = canvas(W, h);
    ctx2d(c).drawImage(img, 0, (H - h) / 2, W, h, 0, 0, W, h);
    return c;
  }
  // pad: extend with the median color of the edges that get padded, then feather the seam
  const src = canvas(W, H);
  const sx = ctx2d(src);
  sx.drawImage(img, 0, 0);
  const wide = W / H > r; // too wide -> add top/bottom
  const cw = wide ? W : Math.round(H * r);
  const ch = wide ? Math.round(W / r) : H;
  const c = canvas(cw, ch);
  const x = ctx2d(c);
  const edge = (a: number, b: number, cc: number, d: number) => {
    const px = sx.getImageData(a, b, cc, d).data;
    const ch3 = [[], [], []] as number[][];
    for (let i = 0; i < px.length; i += 4) for (let k = 0; k < 3; k++) ch3[k].push(px[i + k]);
    return ch3.map(v => v.sort((p, q) => p - q)[v.length >> 1]);
  };
  const band = 12;
  const [c1, c2] = wide ? [edge(0, 0, W, band), edge(0, H - band, W, band)] : [edge(0, 0, band, H), edge(W - band, 0, band, H)];
  const ox = wide ? 0 : Math.round((cw - W) / 2);
  const oy = wide ? Math.round((ch - H) / 2) : 0;
  x.fillStyle = `rgb(${c1.join(',')})`;
  if (wide) x.fillRect(0, 0, cw, oy + 1);
  else x.fillRect(0, 0, ox + 1, ch);
  x.fillStyle = `rgb(${c2.join(',')})`;
  if (wide) x.fillRect(0, oy + H - 1, cw, ch - oy - H + 1);
  else x.fillRect(ox + W - 1, 0, cw - ox - W + 1, ch);
  x.drawImage(src, ox, oy);
  const f = Math.max(8, Math.round((wide ? H : W) / 60));
  for (let i = 0; i < f; i++) {
    x.globalAlpha = 1 - i / f;
    if (wide) {
      x.fillStyle = `rgb(${c1.join(',')})`;
      x.fillRect(0, oy + i, cw, 1);
      x.fillStyle = `rgb(${c2.join(',')})`;
      x.fillRect(0, oy + H - 1 - i, cw, 1);
    } else {
      x.fillStyle = `rgb(${c1.join(',')})`;
      x.fillRect(ox + i, 0, 1, ch);
      x.fillStyle = `rgb(${c2.join(',')})`;
      x.fillRect(ox + W - 1 - i, 0, 1, ch);
    }
  }
  x.globalAlpha = 1;
  return c;
}

// ---------------- upscale x4 ----------------
const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/';
const MODEL = '/media/models/realesrgan-x4plus.onnx';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let session: any = null;
let gpuOk: boolean | null = null;
/** True only when a real WebGPU adapter is available (fast AI upscale). */
export async function checkWebGPU() {
  if (gpuOk !== null) return gpuOk;
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const gpu = (navigator as any).gpu;
    gpuOk = !!(gpu && (await gpu.requestAdapter()));
  } catch {
    gpuOk = false;
  }
  return gpuOk;
}
export const hasWebGPU = () => gpuOk === true;

/** AI upscale (Real-ESRGAN x4plus, same model as the original pipeline), tiled. */
export async function upscaleAI(src: HTMLCanvasElement, onProgress: (p: number, msg: string) => void) {
  onProgress(0, 'Chargement du modèle IA (67 Mo, une seule fois)…');
  await checkWebGPU();
  const ort = await import(/* @vite-ignore */ `${ORT}${hasWebGPU() ? 'ort.webgpu.min.mjs' : 'ort.min.mjs'}`);
  ort.env.wasm.wasmPaths = ORT;
  if (!session) session = await ort.InferenceSession.create(MODEL, { executionProviders: hasWebGPU() ? ['webgpu', 'wasm'] : ['wasm'] });
  const W = src.width;
  const H = src.height;
  const S = 4;
  const T = 192;
  const P = 16;
  const out = canvas(W * S, H * S);
  const ox = ctx2d(out);
  const sx = ctx2d(src);
  const tiles = Math.ceil(W / T) * Math.ceil(H / T);
  let n = 0;
  const t0 = Date.now();
  for (let y = 0; y < H; y += T) {
    for (let x = 0; x < W; x += T) {
      const x0 = Math.max(0, x - P);
      const y0 = Math.max(0, y - P);
      const x1 = Math.min(W, x + T + P);
      const y1 = Math.min(H, y + T + P);
      const w = x1 - x0;
      const h = y1 - y0;
      const px = sx.getImageData(x0, y0, w, h).data;
      const input = new Float32Array(3 * w * h);
      for (let i = 0, j = 0; i < px.length; i += 4, j++) {
        input[j] = px[i] / 255;
        input[j + w * h] = px[i + 1] / 255;
        input[j + 2 * w * h] = px[i + 2] / 255;
      }
      const res = await session.run({ input: new ort.Tensor('float32', input, [1, 3, h, w]) });
      const o = res.output.data as Float32Array;
      const OW = w * S;
      const OH = h * S;
      const tw = (Math.min(x + T, W) - x) * S;
      const th = (Math.min(y + T, H) - y) * S;
      const offx = (x - x0) * S;
      const offy = (y - y0) * S;
      const img = ox.createImageData(tw, th);
      const d = img.data;
      for (let yy = 0; yy < th; yy++) {
        for (let xx = 0; xx < tw; xx++) {
          const si = (yy + offy) * OW + xx + offx;
          const di = (yy * tw + xx) * 4;
          d[di] = Math.max(0, Math.min(255, o[si] * 255 + 0.5));
          d[di + 1] = Math.max(0, Math.min(255, o[si + OW * OH] * 255 + 0.5));
          d[di + 2] = Math.max(0, Math.min(255, o[si + 2 * OW * OH] * 255 + 0.5));
          d[di + 3] = 255;
        }
      }
      ox.putImageData(img, x * S, y * S);
      n++;
      const el = (Date.now() - t0) / 1000;
      onProgress(n / tiles, `Upscale IA : ${n}/${tiles} tuiles · reste ~${Math.round((el / n) * (tiles - n))} s`);
    }
  }
  return out;
}

/** Fast fallback: high-quality x4 resize + light sharpening (no AI). */
export function upscaleFast(src: HTMLCanvasElement) {
  const out = canvas(src.width * 4, src.height * 4);
  const x = ctx2d(out);
  x.imageSmoothingQuality = 'high';
  x.filter = 'contrast(1.02)';
  x.drawImage(src, 0, 0, out.width, out.height);
  return out;
}

// ---------------- mockups ----------------
type Quad = number[][];
function homography(src: Quad, dst: Quad) {
  // solve dst = H * src (8 unknowns)
  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    [b[c], b[p]] = [b[p], b[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k];
      b[r] -= f * b[c];
    }
  }
  const h = b.map((v, i) => v / A[i][i]);
  return [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1];
}

/** Put the artwork into the green opening of a mockup template (perspective + mat light + soft inner shadow). */
export async function mockup(name: 'single' | 'carry' | 'pompom', art: Img, rotate = false) {
  const m = (MOCKUPS as Record<string, { w: number; h: number; quad: Quad; gain: number[] }>)[name];
  const tpl = await loadImage(`/img/mockups/${name}.webp`);
  const out = canvas(m.w, m.h);
  const x = ctx2d(out);
  x.drawImage(tpl, 0, 0);
  const q = m.quad;
  const dist = (a: number[], b2: number[]) => Math.hypot(a[0] - b2[0], a[1] - b2[1]);
  const qw = (dist(q[0], q[1]) + dist(q[3], q[2])) / 2;
  const qh = (dist(q[0], q[3]) + dist(q[1], q[2])) / 2;
  // art (rotated if needed), cover-fit to the opening ratio, at ~opening size
  let a: Img = art;
  if (rotate) {
    const r = canvas(art.height, art.width);
    const rx = ctx2d(r);
    rx.translate(0, r.height);
    rx.rotate(-Math.PI / 2);
    rx.drawImage(art, 0, 0);
    a = r;
  }
  const tr = qw / qh;
  let cx = 0;
  let cy = 0;
  let cw = a.width;
  let ch = a.height;
  if (cw / ch > tr) {
    cw = Math.round(ch * tr);
    cx = Math.round((a.width - cw) / 2);
  } else {
    ch = Math.round(cw / tr);
    cy = Math.round((a.height - ch) / 2);
  }
  const AW = Math.round(qw * 1.2);
  const AH = Math.round(qh * 1.2);
  const ac = canvas(AW, AH);
  const acx = ctx2d(ac);
  acx.imageSmoothingQuality = 'high';
  acx.drawImage(resize(a, Math.round(a.width * (AW / cw)) || 1, Math.round(a.height * (AH / ch)) || 1), -cx * (AW / cw), -cy * (AH / ch));
  const ad = acx.getImageData(0, 0, AW, AH).data;
  // inverse map: template pixel -> art pixel
  const grow = 1 + 4 / Math.min(qw, qh);
  const cxq = q.reduce((s, p) => s + p[0], 0) / 4;
  const cyq = q.reduce((s, p) => s + p[1], 0) / 4;
  const qg = q.map(p => [cxq + (p[0] - cxq) * grow, cyq + (p[1] - cyq) * grow]);
  const Hm = homography(qg, [
    [0, 0],
    [AW, 0],
    [AW, AH],
    [0, AH],
  ]);
  const minX = Math.max(0, Math.floor(Math.min(...qg.map(p => p[0]))) - 2);
  const maxX = Math.min(m.w, Math.ceil(Math.max(...qg.map(p => p[0]))) + 2);
  const minY = Math.max(0, Math.floor(Math.min(...qg.map(p => p[1]))) - 2);
  const maxY = Math.min(m.h, Math.ceil(Math.max(...qg.map(p => p[1]))) + 2);
  const img = x.getImageData(minX, minY, maxX - minX, maxY - minY);
  const d = img.data;
  const bw = maxX - minX;
  const edgeSoft = Math.max(2, qw / 120);
  for (let yy = 0; yy < maxY - minY; yy++) {
    for (let xx = 0; xx < bw; xx++) {
      const i = (yy * bw + xx) * 4;
      const r = d[i];
      const g = d[i + 1];
      const b2 = d[i + 2];
      const green = g > 150 && r < 150 && b2 < 150 && g - Math.max(r, b2) > 60;
      if (!green) {
        if (g > Math.max(r, b2) + 25 && g > 120) d[i + 1] = Math.max(r, b2); // despill fringe
        continue;
      }
      const X = xx + minX;
      const Y = yy + minY;
      const z = Hm[6] * X + Hm[7] * Y + 1;
      const u = (Hm[0] * X + Hm[1] * Y + Hm[2]) / z;
      const v = (Hm[3] * X + Hm[4] * Y + Hm[5]) / z;
      const ui = Math.max(0, Math.min(AW - 1, u | 0));
      const vi = Math.max(0, Math.min(AH - 1, v | 0));
      const si = (vi * AW + ui) * 4;
      const e = Math.min(u, AW - u, v, AH - v) / (edgeSoft * (AW / qw));
      const shade = 0.8 + 0.2 * Math.max(0, Math.min(1, (e - 0.3) * 1.4));
      d[i] = Math.min(255, ad[si] * m.gain[0] * shade);
      d[i + 1] = Math.min(255, ad[si + 1] * m.gain[1] * shade);
      d[i + 2] = Math.min(255, ad[si + 2] * m.gain[2] * shade);
    }
  }
  x.putImageData(img, minX, minY);
  return out;
}

// ---------------- extras: 100% detail + size guide ----------------
const BG = '#FFF7FB';
const INK = '#201A24';
const PINK = '#ED1C80';
const MUTED = '#6E646E';
async function fontsReady() {
  await Promise.all(['700 42px "Playfair Display"', '400 20px Poppins', '600 22px Poppins', '700 26px Poppins'].map(f => document.fonts.load(f)));
}
const centered = (x: CanvasRenderingContext2D, cx: number, y: number, t: string, font: string, color: string) => {
  x.font = font;
  x.fillStyle = color;
  x.textAlign = 'center';
  x.textBaseline = 'top';
  x.fillText(t, cx, y);
  x.textAlign = 'left';
};

export async function detailImage(master: HTMLCanvasElement) {
  await fontsReady();
  const W = master.width;
  const H = master.height;
  const cw = 860;
  const cx = Math.round((W - cw) / 2);
  const cy = Math.round(H * 0.38 - cw / 2);
  const c = canvas(1400, 1000);
  const x = ctx2d(c);
  x.fillStyle = BG;
  x.fillRect(0, 0, 1400, 1000);
  const k = Math.min(380 / W, 570 / H);
  const tw = W * k;
  const th = H * k;
  const tx = 50;
  const ty = (1000 - th) / 2 + 30;
  x.drawImage(resize(master, Math.round(tw), Math.round(th)), tx, ty);
  x.strokeStyle = PINK;
  x.lineWidth = 4;
  x.strokeRect(tx + cx * k, ty + cy * k, cw * k, cw * k);
  x.drawImage(master, cx, cy, cw, cw, 490, 90, cw, cw);
  x.lineWidth = 3;
  x.strokeRect(490, 90, cw, cw);
  x.font = '700 42px "Playfair Display"';
  x.fillStyle = INK;
  x.textBaseline = 'top';
  x.fillText('100% zoom — real pixels', 50, 30);
  x.font = '400 20px Poppins';
  x.fillStyle = MUTED;
  x.fillText(`Area inside the pink box, shown at actual size from the ${W}×${H} px file you download.`, 490, 960);
  return c;
}

function cropRatio(m: HTMLCanvasElement, r: number) {
  const W = m.width;
  const H = m.height;
  if (W / H > r) {
    const w = Math.round(H * r);
    return { sx: (W - w) / 2, sy: 0, sw: w, sh: H };
  }
  const h = Math.round(W / r);
  return { sx: 0, sy: (H - h) / 2, sw: W, sh: h };
}

export async function sizesImage(m: HTMLCanvasElement) {
  await fontsReady();
  const land = m.width > m.height;
  const c23 = cropRatio(m, land ? 3 / 2 : 2 / 3);
  const ciso = cropRatio(m, land ? Math.SQRT2 : 1 / Math.SQRT2);
  let sizes: [string, string, number, number, typeof c23][] = [
    ['A4', '21×30 cm', 8.27, 11.69, ciso],
    ['8×12 in', '20×30 cm', 8, 12, c23],
    ['12×18 in', '30×45 cm', 12, 18, c23],
    ['16×24 in', '40×60 cm', 16, 24, c23],
    ['20×30 in', '50×75 cm', 20, 30, c23],
  ];
  if (land) sizes = sizes.slice(0, 4).map(([n, mt, wi, hi, s]) => [n, mt, hi, wi, s]);
  const c = canvas(1400, 1050);
  const x = ctx2d(c);
  x.fillStyle = BG;
  x.fillRect(0, 0, 1400, 1050);
  centered(x, 700, 36, 'How big can you print it?', '700 50px "Playfair Display"', INK);
  centered(x, 700, 108, 'Every size below is drawn to scale. Quality is calculated from the real file pixels.', '400 22px Poppins', MUTED);
  const P = 17;
  const gap = 26;
  const base = 770;
  const total = sizes.reduce((s, z) => s + Math.round(z[2] * P), 0) + gap * (sizes.length - 1);
  let X = (1400 - total) / 2;
  let best: string | null = null;
  for (const [name, metric, wi, hi, src] of sizes) {
    const fw = Math.round(wi * P);
    const fh = Math.round(hi * P);
    const dpi = Math.min(src.sw / wi, src.sh / hi);
    const [g, col] = dpi >= 290 ? ['Best', '#168C50'] : dpi >= 220 ? ['Excellent', '#14788C'] : ['Good', '#C87814'];
    if (g === 'Best') best = `${name} / ${metric}`;
    x.fillStyle = '#E1D7DE';
    x.fillRect(X + 4, base - fh + 8, fw, fh);
    x.fillStyle = '#C4A076';
    x.fillRect(X, base - fh, fw, fh);
    x.drawImage(m, src.sx, src.sy, src.sw, src.sh, X + 4, base - fh + 4, fw - 8, fh - 8);
    const cxs = X + fw / 2;
    centered(x, cxs, base + 18, name, '600 22px Poppins', INK);
    centered(x, cxs, base + 48, metric, '400 18px Poppins', MUTED);
    x.font = '600 17px Poppins';
    const bw = x.measureText(g).width + 24;
    x.fillStyle = col;
    x.beginPath();
    x.roundRect(cxs - bw / 2, base + 78, bw, 30, 15);
    x.fill();
    centered(x, cxs, base + 84, g, '600 17px Poppins', '#fff');
    centered(x, cxs, base + 116, `${Math.round(dpi)} DPI`, '400 16px Poppins', MUTED);
    X += fw + gap;
  }
  centered(x, 700, 960, best ? `Sharpest (300 DPI) up to ${best}` : 'See sizes above', '700 26px Poppins', PINK);
  centered(x, 700, 1000, 'Best = crisp even up close · Excellent = sharp on the wall · Good = fine from normal viewing distance', '400 17px Poppins', MUTED);
  return c;
}

// ---------------- customer ZIP ----------------
const RATIOS: [string, number, string][] = [
  ['2x3', 2 / 3, '4x6, 8x12, 12x18, 16x24, 20x30 in'],
  ['3x4', 3 / 4, '6x8, 9x12, 12x16, 18x24 in'],
  ['4x5', 4 / 5, '8x10, 12x15, 16x20 in'],
  ['11x14', 11 / 14, '11x14 in'],
  ['ISO-A', 1 / Math.SQRT2, 'A5, A4, A3, A2'],
];
const README = (title: string, files: string) => `WALL ARTS BY FUMA — ${title}
Thank you for your purchase!

FILES (one per frame ratio, high-resolution JPG, sRGB):
${files}

HOW TO CHOOSE: measure your frame, then use the file whose ratio matches.
Sharpest results: up to 12x18 in / A3. Larger sizes are fine for normal wall viewing distance.
Print at home on matte photo paper, at a local print shop, or with any online printing service.
Colors can vary slightly between screens, printers and papers.

LICENSE: personal, non-commercial use only. Please do not share or resell these files.
Help: fumaops@gmail.com
`;

/** Set 300 DPI in the JFIF header written by the browser's JPEG encoder. */
function dpi300(buf: Uint8Array) {
  if (buf[6] === 0x4a && buf[7] === 0x46 && buf[8] === 0x49 && buf[9] === 0x46) {
    buf[13] = 1;
    buf[14] = 1;
    buf[15] = 44;
    buf[16] = 1;
    buf[17] = 44;
  }
  return buf;
}

export async function makeZip(master: HTMLCanvasElement, slug: string, title: string, onProgress?: (m: string) => void) {
  const land = master.width > master.height;
  const files: Record<string, Uint8Array> = {};
  const lines: string[] = [];
  for (const [name0, r0, sizes] of RATIOS) {
    const name = land && name0.includes('x') ? name0.split('x').reverse().join('x') : name0;
    const r = land ? 1 / r0 : r0;
    const c = cropRatio(master, r);
    const cv = canvas(c.sw, c.sh);
    ctx2d(cv).drawImage(master, c.sx, c.sy, c.sw, c.sh, 0, 0, c.sw, c.sh);
    onProgress?.(`ZIP : ${name}…`);
    const jpgBlob = await toBlob(cv, 'image/jpeg', 0.95);
    const fn = `${slug}_${name}_${cv.width}x${cv.height}px.jpg`;
    files[fn] = dpi300(new Uint8Array(await jpgBlob.arrayBuffer()));
    lines.push(`- ${fn}  ->  ${sizes}`);
    cv.width = cv.height = 1;
  }
  files['READ-ME.txt'] = new TextEncoder().encode(README(title, lines.join('\n')));
  return new Blob([zipSync(files, { level: 0 }) as Uint8Array<ArrayBuffer>], { type: "application/zip" });
}

// ---------------- set card (framed prints on cream) ----------------
export async function setCard(imageUrls: string[]) {
  const imgs = await Promise.all(imageUrls.map(u => loadImage(u)));
  const layout: Record<number, [number[], number]> = { 2: [[2], 420], 3: [[1, 2], 400], 4: [[2, 2], 400], 5: [[2, 3], 300], 6: [[3, 3], 290] };
  const [rows, fw] = layout[Math.min(6, Math.max(2, imgs.length))] || [[2, 2], 400];
  const c = canvas(1000, 1500);
  const x = ctx2d(c);
  x.fillStyle = '#FAF5EE';
  x.fillRect(0, 0, 1000, 1500);
  const fr = Math.max(3, Math.floor(fw / 45));
  const mat = Math.max(5, Math.floor(fw / 16));
  const iw = fw - 2 * (fr + mat);
  const th = Math.round(iw * 1.5) + 2 * (fr + mat);
  const gap = 30;
  let y = (1500 - (rows.length * th + (rows.length - 1) * gap)) / 2;
  let i = 0;
  for (const n of rows) {
    let X = (1000 - (n * fw + (n - 1) * gap)) / 2;
    for (const im of imgs.slice(i, i + n)) {
      x.fillStyle = '#DED4C8';
      x.fillRect(X + 6, y + 8, fw, th);
      x.fillStyle = '#C4A076';
      x.fillRect(X, y, fw, th);
      x.fillStyle = '#fff';
      x.fillRect(X + fr, y + fr, fw - 2 * fr, th - 2 * fr);
      const r = im.width / im.height;
      const ih = Math.round(iw * 1.5);
      // cover-fit into the 2:3 window
      let sw = im.width;
      let sh = im.height;
      if (r > 2 / 3) sw = Math.round(sh * (2 / 3));
      else sh = Math.round(sw * 1.5);
      x.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, X + fr + mat, y + fr + mat, iw, ih);
      X += fw + gap;
    }
    i += n;
    y += th + gap;
  }
  return c;
}

/** Feed/OG copy of a public image: JPG, max 1200x1800. */
export function feedJpg(c: HTMLCanvasElement) {
  const k = Math.min(1, 1200 / c.width, 1800 / c.height);
  return toBlob(k < 1 ? resize(c, Math.round(c.width * k), Math.round(c.height * k)) : c, 'image/jpeg', 0.85);
}

// ---------------- mockup library: any green-screen mockup with N openings ----------------
const isGreen = (r: number, g: number, b: number) => g > 150 && r < 150 && b < 150 && g - Math.max(r, b) > 60;

/** Find the pure-green openings of a mockup (reading order: rows top→bottom, then left→right). */
export function detectOpenings(img: Img, coloredFrames = false) {
  const W = img.width;
  const H = img.height;
  const c = canvas(W, H);
  const x = ctx2d(c);
  x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, W, H).data;
  const mask = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) mask[i] = isGreen(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) ? 1 : 0;
  const label = new Int32Array(W * H);
  const regions: { n: number; tl: number[]; tr: number[]; br: number[]; bl: number[]; minY: number; minX: number; maxX: number; maxY: number }[] = [];
  const stack: number[] = [];
  for (let s = 0; s < W * H; s++) {
    if (!mask[s] || label[s]) continue;
    const id = regions.length + 1;
    const r = { n: 0, tl: [0, 0], tr: [0, 0], br: [0, 0], bl: [0, 0], minY: H, minX: W, maxX: 0, maxY: 0 };
    let smin = Infinity;
    let smax = -Infinity;
    let dmin = Infinity;
    let dmax = -Infinity;
    label[s] = id;
    stack.push(s);
    while (stack.length) {
      const i = stack.pop()!;
      const px = i % W;
      const py = (i / W) | 0;
      r.n++;
      if (py < r.minY) r.minY = py;
      if (px < r.minX) r.minX = px;
      if (px > r.maxX) r.maxX = px;
      if (py > r.maxY) r.maxY = py;
      const sum = px + py;
      const dif = px - py;
      if (sum < smin) (smin = sum), (r.tl = [px, py]);
      if (sum > smax) (smax = sum), (r.br = [px + 1, py + 1]);
      if (dif > dmax) (dmax = dif), (r.tr = [px + 1, py]);
      if (dif < dmin) (dmin = dif), (r.bl = [px, py + 1]);
      const nb = [i - 1, i + 1, i - W, i + W];
      for (const j of nb) {
        if (j < 0 || j >= W * H || label[j] || !mask[j]) continue;
        if ((j === i - 1 && px === 0) || (j === i + 1 && px === W - 1)) continue;
        label[j] = id;
        stack.push(j);
      }
    }
    regions.push(r);
  }
  const big = regions.filter(r => r.n > 0.004 * W * H);
  big.sort((a, b) => Math.round(a.minY / (0.08 * H)) - Math.round(b.minY / (0.08 * H)) || a.minX - b.minX);
  return big.map(r => {
    let quad = [r.tl, r.tr, r.br, r.bl];
    // partly hidden behind another frame: the visible green is not a full quad -> use its bounding box
    const area = Math.abs(quad.reduce((s2, p, i) => s2 + p[0] * quad[(i + 1) % 4][1] - quad[(i + 1) % 4][0] * p[1], 0)) / 2;
    const straight = Math.abs(r.tl[1] - r.tr[1]) < 0.04 * (r.maxY - r.minY) && Math.abs(r.tl[0] - r.bl[0]) < 0.04 * (r.maxX - r.minX);
    if (r.n / Math.max(1, area) < 0.97 || (straight && r.n / ((r.maxX - r.minX + 1) * (r.maxY - r.minY + 1)) < 0.9))
      quad = [[r.minX, r.minY], [r.maxX + 1, r.minY], [r.maxX + 1, r.maxY + 1], [r.minX, r.maxY + 1]];
    // light: median of the mat/frame just around the opening (keeps colours true; neutral for coloured frames)
    const xs = quad.map(p => p[0]);
    const ys = quad.map(p => p[1]);
    const x0 = Math.max(0, Math.min(...xs) - 10);
    const x1 = Math.min(W - 1, Math.max(...xs) + 10);
    const y0 = Math.max(0, Math.min(...ys) - 10);
    const y1 = Math.min(H - 1, Math.max(...ys) + 10);
    const vals: number[][] = [[], [], []];
    const sample = (px: number, py: number) => {
      const i = (py * W + px) * 4;
      if (isGreen(d[i], d[i + 1], d[i + 2])) return;
      for (let k = 0; k < 3; k++) vals[k].push(d[i + k]);
    };
    for (let px = x0; px <= x1; px += 2) {
      sample(px, y0);
      sample(px, y1);
    }
    for (let py = y0; py <= y1; py += 2) {
      sample(x0, py);
      sample(x1, py);
    }
    const med = vals.map(v => (v.length ? v.sort((a, b) => a - b)[v.length >> 1] : 245));
    let gain = med.map(v => Math.max(0.75, Math.min(1.08, v / 245)));
    const gm = gain.reduce((a, b) => a + b, 0) / 3;
    gain = coloredFrames ? [0, 0, 0].map(() => Math.max(0.92, Math.min(1, gm + 0.08))) : gain.map(g => gm + Math.max(-0.03, Math.min(0.03, g - gm)));
    return { quad, gain: gain.map(g => Math.round(g * 1000) / 1000) };
  });
}

/** Put one artwork per opening (null = leave empty). Rotates the art when the opening's orientation differs. */
/** Per-frame options: 'fit' = whole artwork visible, 'fill' = cover the opening (crops edges).
 *  margin = breathing border around the art (fit only); color = 'auto' (artwork's own edge tones) or a #hex colour for the background. */
export interface FrameOpt {
  mode: 'fit' | 'fill';
  margin: boolean;
  color: string;
}
export const DEFAULT_FRAME: FrameOpt = { mode: 'fit', margin: true, color: 'auto' };
/** Does this art need any background added in this opening? */
export const needsBackground = (art: { width: number; height: number }, quad: number[][], o: FrameOpt) => {
  const d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const qw = (d(quad[0], quad[1]) + d(quad[3], quad[2])) / 2;
  const qh = (d(quad[0], quad[3]) + d(quad[1], quad[2])) / 2;
  const rot = qw > qh * 1.1 !== art.width > art.height * 1.1;
  const ar = rot ? art.height / art.width : art.width / art.height;
  return o.mode === 'fit' && (o.margin || Math.abs(ar - qw / qh) / (qw / qh) > 0.01);
};
export async function compose(
  tpl: { url: string; w: number; h: number; openings: { quad: number[][]; gain: number[] }[] },
  arts: (Img | null)[],
  fits: FrameOpt[] = [],
) {
  const base = await loadImage(tpl.url);
  const out = canvas(tpl.w, tpl.h);
  const x = ctx2d(out);
  x.drawImage(base, 0, 0, tpl.w, tpl.h);
  // green components: a frame partly hidden behind another must only paint ITS visible green,
  // never the green opening of the frame standing in front of it
  const W0 = tpl.w;
  const H0 = tpl.h;
  const gd = x.getImageData(0, 0, W0, H0).data;
  const lab = new Int32Array(W0 * H0);
  let nlab = 0;
  const stack: number[] = [];
  for (let s0 = 0; s0 < W0 * H0; s0++) {
    if (lab[s0] || !isGreen(gd[s0 * 4], gd[s0 * 4 + 1], gd[s0 * 4 + 2])) continue;
    nlab++;
    lab[s0] = nlab;
    stack.push(s0);
    while (stack.length) {
      const i = stack.pop()!;
      const px = i % W0;
      for (const j of [px > 0 ? i - 1 : -1, px < W0 - 1 ? i + 1 : -1, i - W0, i + W0]) {
        if (j < 0 || j >= W0 * H0 || lab[j] || !isGreen(gd[j * 4], gd[j * 4 + 1], gd[j * 4 + 2])) continue;
        lab[j] = nlab;
        stack.push(j);
      }
    }
  }
  const inQuad = (q: number[][], px: number, py: number) => {
    let sign = 0;
    for (let i = 0; i < 4; i++) {
      const [ax, ay] = q[i];
      const [bx, by] = q[(i + 1) % 4];
      const c = (bx - ax) * (py - ay) - (by - ay) * (px - ax);
      if (c !== 0) {
        if (sign && Math.sign(c) !== sign) return false;
        sign = Math.sign(c);
      }
    }
    return true;
  };
  const owner = tpl.openings.map(o => {
    const cnt = new Map<number, number>();
    const xs = o.quad.map(p => p[0]);
    const ys = o.quad.map(p => p[1]);
    for (let py = Math.max(0, Math.floor(Math.min(...ys))); py < Math.min(H0, Math.ceil(Math.max(...ys))); py += 2)
      for (let px = Math.max(0, Math.floor(Math.min(...xs))); px < Math.min(W0, Math.ceil(Math.max(...xs))); px += 2) {
        const l = lab[py * W0 + px];
        if (l && inQuad(o.quad, px, py)) cnt.set(l, (cnt.get(l) || 0) + 1);
      }
    return [...cnt.entries()].sort((p, q) => q[1] - p[1])[0]?.[0] || 0;
  });
  for (let k = 0; k < tpl.openings.length; k++) {
    const art = arts[k];
    if (!art) continue;
    const { quad: q, gain } = tpl.openings[k];
    const dist = (a: number[], b2: number[]) => Math.hypot(a[0] - b2[0], a[1] - b2[1]);
    const qw = (dist(q[0], q[1]) + dist(q[3], q[2])) / 2;
    const qh = (dist(q[0], q[3]) + dist(q[1], q[2])) / 2;
    let a: Img = art;
    if (qw > qh * 1.1 !== art.width > art.height * 1.1) {
      // portrait art in a landscape opening (or the reverse): turn it, like the approved "carry" mockups
      const r = canvas(art.height, art.width);
      const rx = ctx2d(r);
      rx.translate(0, r.height);
      rx.rotate(-Math.PI / 2);
      rx.drawImage(art, 0, 0);
      a = r;
    }
    const tr = qw / qh;
    const o = fits[k] || DEFAULT_FRAME;
    if (o.mode === 'fit') {
      const off = Math.abs(a.width / a.height - tr) / tr > 0.01;
      if (o.color === 'auto') {
        if (off) a = normalize(a, 'pad', tr);
        if (o.margin) a = withMargin(a, 0.035);
      } else {
        if (o.margin) a = withMargin(a, 0.035, o.color);
        if (off || o.margin) a = padSolid(a, tr, o.color);
      }
    }
    let cx = 0;
    let cy = 0;
    let cw = a.width;
    let ch = a.height;
    if (cw / ch > tr) {
      cw = Math.round(ch * tr);
      cx = Math.round((a.width - cw) / 2);
    } else {
      ch = Math.round(cw / tr);
      cy = Math.round((a.height - ch) / 2);
    }
    const AW = Math.max(8, Math.round(qw * 1.2));
    const AH = Math.max(8, Math.round(qh * 1.2));
    const ac = canvas(AW, AH);
    const acx = ctx2d(ac);
    const sc = AW / cw;
    acx.drawImage(resize(a, Math.max(1, Math.round(a.width * sc)), Math.max(1, Math.round(a.height * sc))), -cx * sc, -cy * sc);
    const ad = acx.getImageData(0, 0, AW, AH).data;
    const grow = 1 + 4 / Math.min(qw, qh);
    const cxq = q.reduce((s, p) => s + p[0], 0) / 4;
    const cyq = q.reduce((s, p) => s + p[1], 0) / 4;
    const qg = q.map(p => [cxq + (p[0] - cxq) * grow, cyq + (p[1] - cyq) * grow]);
    const Hm = homography(qg, [
      [0, 0],
      [AW, 0],
      [AW, AH],
      [0, AH],
    ]);
    const minX = Math.max(0, Math.floor(Math.min(...qg.map(p => p[0]))) - 3);
    const maxX = Math.min(tpl.w, Math.ceil(Math.max(...qg.map(p => p[0]))) + 3);
    const minY = Math.max(0, Math.floor(Math.min(...qg.map(p => p[1]))) - 3);
    const maxY = Math.min(tpl.h, Math.ceil(Math.max(...qg.map(p => p[1]))) + 3);
    const img = x.getImageData(minX, minY, maxX - minX, maxY - minY);
    const d = img.data;
    const bw = maxX - minX;
    const edgeSoft = Math.max(2, qw / 120);
    for (let yy = 0; yy < maxY - minY; yy++) {
      for (let xx = 0; xx < bw; xx++) {
        const i = (yy * bw + xx) * 4;
        const r = d[i];
        const g = d[i + 1];
        const b2 = d[i + 2];
        if (owner[k] && lab[(yy + minY) * W0 + xx + minX] !== owner[k]) {
          if (!isGreen(r, g, b2) && g > Math.max(r, b2) + 25 && g > 120) d[i + 1] = Math.max(r, b2);
          continue;
        }
        if (!isGreen(r, g, b2)) {
          if (g > Math.max(r, b2) + 25 && g > 120) d[i + 1] = Math.max(r, b2);
          continue;
        }
        const X = xx + minX;
        const Y = yy + minY;
        const z = Hm[6] * X + Hm[7] * Y + 1;
        const u = (Hm[0] * X + Hm[1] * Y + Hm[2]) / z;
        const v = (Hm[3] * X + Hm[4] * Y + Hm[5]) / z;
        if (u < -2 || v < -2 || u > AW + 2 || v > AH + 2) continue; // green of another opening
        const ui = Math.max(0, Math.min(AW - 1, u | 0));
        const vi = Math.max(0, Math.min(AH - 1, v | 0));
        const si = (vi * AW + ui) * 4;
        const e = Math.min(u, AW - u, v, AH - v) / (edgeSoft * (AW / qw));
        const shade = 0.8 + 0.2 * Math.max(0, Math.min(1, (e - 0.3) * 1.4));
        d[i] = Math.min(255, ad[si] * gain[0] * shade);
        d[i + 1] = Math.min(255, ad[si + 1] * gain[1] * shade);
        d[i + 2] = Math.min(255, ad[si + 2] * gain[2] * shade);
      }
    }
    x.putImageData(img, minX, minY);
  }
  return out;
}

/** Add a uniform border (fraction of the short side) filled with the image's own edge colour. */
function withMargin(img: Img, frac: number, color?: string) {
  const m = Math.round(Math.min(img.width, img.height) * frac);
  const src = canvas(img.width, img.height);
  const sx = ctx2d(src);
  sx.drawImage(img, 0, 0);
  const d = sx.getImageData(0, 0, img.width, img.height).data;
  const ch: number[][] = [[], [], []];
  const take = (px: number, py: number) => {
    const i = (py * img.width + px) * 4;
    for (let k = 0; k < 3; k++) ch[k].push(d[i + k]);
  };
  for (let px = 0; px < img.width; px += 3) (take(px, 1), take(px, img.height - 2));
  for (let py = 0; py < img.height; py += 3) (take(1, py), take(img.width - 2, py));
  const col = ch.map(v => v.sort((a, b) => a - b)[v.length >> 1]);
  const c = canvas(img.width + 2 * m, img.height + 2 * m);
  const x = ctx2d(c);
  x.fillStyle = color || `rgb(${col.join(',')})`;
  x.fillRect(0, 0, c.width, c.height);
  x.drawImage(src, m, m);
  return c;
}

/** Centre the art on a solid colour to reach the ratio r (width/height). */
function padSolid(img: Img, r: number, color: string) {
  const W = img.width;
  const H = img.height;
  const cw = W / H > r ? W : Math.round(H * r);
  const ch = W / H > r ? Math.round(W / r) : H;
  const c = canvas(cw, ch);
  const x = ctx2d(c);
  x.fillStyle = color;
  x.fillRect(0, 0, cw, ch);
  x.drawImage(img, (cw - W) / 2, (ch - H) / 2);
  return c;
}

const hex = (rgb: number[]) => '#' + rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');

/** Colours that go with an artwork: its edge tone, its dominant tones (k-means) and a soft tint of each. */
export function artPalette(img: Img) {
  const k = Math.min(1, 80 / Math.max(img.width, img.height));
  const c = canvas(Math.max(1, img.width * k), Math.max(1, img.height * k));
  const x = ctx2d(c);
  x.drawImage(img, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height).data;
  const px: number[][] = [];
  const edge: number[][] = [];
  for (let y = 0; y < c.height; y++)
    for (let xx = 0; xx < c.width; xx++) {
      const i = (y * c.width + xx) * 4;
      const v = [d[i], d[i + 1], d[i + 2]];
      px.push(v);
      if (y < 2 || xx < 2 || y >= c.height - 2 || xx >= c.width - 2) edge.push(v);
    }
  const med = (a: number[][]) => [0, 1, 2].map(ch => a.map(v => v[ch]).sort((p, q) => p - q)[a.length >> 1]);
  // k-means, 6 clusters, deterministic seeds spread over the pixels
  let cent = Array.from({ length: 6 }, (_, i) => px[Math.floor(((i + 0.5) / 6) * px.length)].slice());
  let assign = new Array(px.length).fill(0);
  for (let it = 0; it < 8; it++) {
    assign = px.map(v => {
      let best = 0;
      let bd = Infinity;
      cent.forEach((cc, j) => {
        const dd = (v[0] - cc[0]) ** 2 + (v[1] - cc[1]) ** 2 + (v[2] - cc[2]) ** 2;
        if (dd < bd) (bd = dd), (best = j);
      });
      return best;
    });
    cent = cent.map((cc, j) => {
      const m = px.filter((_, i) => assign[i] === j);
      return m.length ? [0, 1, 2].map(ch => m.reduce((s2, v) => s2 + v[ch], 0) / m.length) : cc;
    });
  }
  const counts = cent.map((_, j) => assign.filter(a => a === j).length);
  const dominant = cent.map((cc, j) => ({ cc, n: counts[j] })).filter(o => o.n > px.length * 0.03).sort((a, b) => b.n - a.n).map(o => o.cc);
  const soft = (cc: number[]) => cc.map(v => v + (255 - v) * 0.75); // pale tint, like a mat in that colour
  const list = [med(edge), ...dominant, ...dominant.slice(0, 3).map(soft), [255, 255, 255], [250, 245, 238]];
  const out: string[] = [];
  for (const cc of list) {
    const h = hex(cc);
    if (!out.some(o => { const a = parseInt(o.slice(1), 16), b = parseInt(h.slice(1), 16); return Math.abs((a >> 16) - (b >> 16)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs((a & 255) - (b & 255)) < 30; }))
      out.push(h);
  }
  return out.slice(0, 10);
}
