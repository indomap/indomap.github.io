import * as THREE from 'three';
import {settle} from './origin.js';
import {pad} from './models/helicopter.js';
const clamp=THREE.MathUtils.clamp;
const hash = i => { let x = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
const v2 = (a, i) => new THREE.Vector2(a[i * 2], a[i * 2 + 1]);
export function triangulate(rings) {
  const outer = rings[0], n = outer.length / 2;
  if (rings.length === 1 && n === 3) return { flat: outer, idx: [0, 1, 2] };
  if (rings.length === 1 && n === 4) return { flat: outer, idx: [0, 1, 2, 0, 2, 3] };
  const contour = [], holes = [];
  for (let i = 0; i < n; i++) contour.push(v2(outer, i));
  for (let k = 1; k < rings.length; k++) { const h = []; for (let i = 0; i < rings[k].length / 2; i++) h.push(v2(rings[k], i)); holes.push(h); }
  const tris = THREE.ShapeUtils.triangulateShape(contour, holes);
  const all = [...contour, ...holes.flat()], flat = new Float32Array(all.length * 2);
  all.forEach((v, i) => { flat[i * 2] = v.x; flat[i * 2 + 1] = v.y; });
  return { flat, idx: tris.flat() };
}
// ------------------------------------------------------------------ gedung (satu mesh)
// kotak pembatas berorientasi minimum (dari arah tiap sisi)
function obb(r) {
  const n = r.length / 2;
  let best = null;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n; let dx = r[j * 2] - r[i * 2], dy = r[j * 2 + 1] - r[i * 2 + 1]; const L = Math.hypot(dx, dy);
    if (L < 0.5) continue; dx /= L; dy /= L;
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (let k = 0; k < n; k++) {
      const x = r[k * 2], y = r[k * 2 + 1], a = x * dx + y * dy, b = -x * dy + y * dx;
      if (a < a0) a0 = a; if (a > a1) a1 = a; if (b < b0) b0 = b; if (b > b1) b1 = b;
    }
    const ar = (a1 - a0) * (b1 - b0);
    if (!best || ar < best.ar) best = { ar, dx, dy, a0, a1, b0, b1 };
  }
  if (!best) return null;
  const { dx, dy, a0, a1, b0, b1 } = best, ca = (a0 + a1) / 2, cb = (b0 + b1) / 2;
  let o = { cx: ca * dx - cb * dy, cy: ca * dy + cb * dx, ux: dx, uy: dy, a: (a1 - a0) / 2, b: (b1 - b0) / 2, ar: best.ar };
  if (o.b > o.a) o = { ...o, ux: -dy, uy: dx, a: o.b, b: o.a }; // sumbu u = sisi panjang
  return o;
}
function ringArea(r) { let s = 0; const n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; s += r[i * 2] * r[j * 2 + 1] - r[j * 2] * r[i * 2 + 1]; } return s / 2; }
export function inPoly(r, x, y) {
  let c = false; const n = r.length / 2;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = r[i * 2], yi = r[i * 2 + 1], xj = r[j * 2], yj = r[j * 2 + 1];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
  }
  return c;
}

// Kode bahan atap diteruskan ke shader melalui atribut gaya.
function roofMat(kind, area, a) {
  const small = kind === 0 && area < 90;
  if (kind === 3 || a < (small ? .38 : .08)) return 7;
  if (a < (small ? .72 : .2)) return 8;
  return a < .72 ? 5 : a < .92 ? 6 : 7;
}

export function buildingGeometry(B,mode) {
  const coarse=mode===2;
  // penampung yang bisa tumbuh
  let capacity = Math.max(128, B.length * (coarse ? 18 : 60));
  let pos = new Float32Array(capacity * 3), nrm = new Int8Array(capacity * 3), centers = new Int16Array(capacity * 2), info = new Uint8Array(capacity * 4), uu = new Float32Array(capacity), idx = new Uint32Array(capacity * 2);
  const grow = () => {
    capacity *= 2;
    const g = (A, k) => { const N = new A.constructor(capacity * k); N.set(A); return N; };
    pos = g(pos, 3); nrm = g(nrm, 3); centers = g(centers, 2); info = g(info, 4); uu = g(uu, 1);
  };
  let v = 0, t = 0;
  const I = (...a) => { if (t + a.length > idx.length) { const N = new Uint32Array(idx.length * 2); N.set(idx); idx = N; } for (const x of a) idx[t++] = x; };
  let cur = { style: 0, H: 0, sd: 0 }, u = 0;
  // titik peta (x = timur, y = utara) -> dunia (x, y, -y)
  const put = (x, y, z, nx, ny, nz) => {
    if (v >= capacity) grow();
    pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = -z;
    nrm[v * 3] = nx * 127; nrm[v * 3 + 1] = ny * 127; nrm[v * 3 + 2] = -nz * 127;
    centers[v*2]=cur.x; centers[v*2+1]=cur.z;
    info[v * 4 + 1] = cur.style; info[v * 4 + 2] = Math.min(255, Math.round(cur.H / 1.5)); info[v * 4 + 3] = cur.sd; uu[v] = u;
    return v++;
  };
  const quad = (a, b, c, d) => I(a, b, c, a, c, d);
  // dinding dari ring, y0..y1; nrmSign -1 untuk sisi dalam parapet
  const walls = (r, y0, y1, sgn = 1) => {
    const n = r.length / 2;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, ax = r[i * 2], ay = r[i * 2 + 1], bx = r[j * 2], by = r[j * 2 + 1];
      const L = Math.hypot(bx - ax, by - ay) || 1, nx = (by - ay) / L * sgn, ny = -(bx - ax) / L * sgn;
      const a0 = put(ax, y0, ay, nx, 0, ny); u += L; const b0 = put(bx, y0, by, nx, 0, ny);
      const b1 = put(bx, y1, by, nx, 0, ny); u -= L; const a1 = put(ax, y1, ay, nx, 0, ny); u += L;
      if (sgn > 0) quad(a0, b0, b1, a1); else quad(a0, a1, b1, b0);
    }
  };
  const flatCap = (rings, y) => {
    const { flat, idx: tri } = triangulate(rings), base = v;
    for (let i = 0; i < flat.length / 2; i++) put(flat[i * 2], y, flat[i * 2 + 1], 0, 1, 0);
    for (let k = 0; k < tri.length; k += 3) {
      const a = tri[k], b = tri[k + 1], c = tri[k + 2];
      const cr = (flat[b * 2] - flat[a * 2]) * (flat[c * 2 + 1] - flat[a * 2 + 1]) - (flat[b * 2 + 1] - flat[a * 2 + 1]) * (flat[c * 2] - flat[a * 2]);
      if (cr >= 0) I(base + a, base + b, base + c); else I(base + a, base + c, base + b);
    }
  };
  // ring sisi dalam (inset d meter) untuk parapet
  const inset = (r, d) => {
    const n = r.length / 2, out = new Array(n * 2);
    for (let i = 0; i < n; i++) {
      const p = (i + n - 1) % n, q = (i + 1) % n;
      const e1x = r[i * 2] - r[p * 2], e1y = r[i * 2 + 1] - r[p * 2 + 1], l1 = Math.hypot(e1x, e1y) || 1;
      const e2x = r[q * 2] - r[i * 2], e2y = r[q * 2 + 1] - r[i * 2 + 1], l2 = Math.hypot(e2x, e2y) || 1;
      const n1x = e1y / l1, n1y = -e1x / l1, n2x = e2y / l2, n2y = -e2x / l2;
      let mx = n1x + n2x, my = n1y + n2y; const k = 1 + n1x * n2x + n1y * n2y;
      if (k < 0.3) { mx = n2x; my = n2y; } else { mx /= k; my /= k; }
      out[i * 2] = r[i * 2] - mx * d; out[i * 2 + 1] = r[i * 2 + 1] - my * d;
    }
    return out;
  };
  // atap datar + parapet
  const flatRoof = (rings, h, ph) => {
    if (ph > 0) {
      const top = h + ph;
      for (const r of rings) {
        const ir = inset(r, 0.35);
        walls(ir, h, top, -1);
        const n = r.length / 2;
        const sv = v;
        for (let i = 0; i < n; i++) { put(r[i * 2], top, r[i * 2 + 1], 0, 1, 0); put(ir[i * 2], top, ir[i * 2 + 1], 0, 1, 0); }
        for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(sv + i * 2, sv + i * 2 + 1, sv + j * 2 + 1, sv + j * 2); }
      }
    }
    flatCap(rings, h);
  };
  const N3 = (ax, ay, az, bx, by, bz, cx, cy, cz) => {
    const ux = bx - ax, uy = by - ay, uz = bz - az, wx = cx - ax, wy = cy - ay, wz = cz - az;
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1;
    if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
    return [nx / l, ny / l, nz / l];
  };
  // segi banyak miring (semua titik dalam koordinat peta [x, y, z=utara])
  const face = (pts) => {
    const [nx, ny, nz] = N3(...pts[0], ...pts[1], ...pts[2]);
    // u = jarak sepanjang lisplang (sisi pertama), untuk baris genteng / rusuk seng
    let ex = pts[1][0] - pts[0][0], ez = pts[1][2] - pts[0][2]; const el = Math.hypot(ex, ez) || 1; ex /= el; ez /= el;
    const s = v; for (const p of pts) { u = (p[0] - pts[0][0]) * ex + (p[2] - pts[0][2]) * ez; put(p[0], p[1], p[2], nx, ny, nz); }
    // pastikan menghadap ke atas di ruang dunia (z dibalik)
    const ax = pts[1][0] - pts[0][0], az = -(pts[1][2] - pts[0][2]), bx = pts[2][0] - pts[0][0], bz = -(pts[2][2] - pts[0][2]);
    const up = (az * bx - ax * bz) > 0;
    for (let k = 1; k + 1 < pts.length; k++) up ? I(s, s + k, s + k + 1) : I(s, s + k + 1, s + k);
  };
  const vface = (pts) => { // segitiga tegak (ujung pelana), normal dari geometri
    const [p0, p1, p2] = pts;
    let nx = (p1[2] - p0[2]), nz = -(p1[0] - p0[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    const s = v; put(p0[0], p0[1], p0[2], nx, 0, nz); put(p1[0], p1[1], p1[2], nx, 0, nz); put(p2[0], p2[1], p2[2], nx, 0, nz);
    I(s, s + 1, s + 2, s, s + 2, s + 1); // dua sisi
  };
  // atap perisai / pelana di atas OBB
  const pitched = (o, h, gable) => {
    const ov = 0.45, A = o.a + ov, Bb = o.b + ov, rise = clamp(o.b * 0.62, 1.1, 4.2);
    const P = (a, b, y) => [o.cx + o.ux * a - o.uy * b, y, o.cy + o.uy * a + o.ux * b];
    const ys = h - 0.15, yr = h + rise;
    if (gable) {
      const E = o.a + 0.25;
      face([P(-E, -Bb, ys), P(E, -Bb, ys), P(E, 0, yr), P(-E, 0, yr)]);
      face([P(E, Bb, ys), P(-E, Bb, ys), P(-E, 0, yr), P(E, 0, yr)]);
      cur.style = 4;
      vface([P(o.a, -o.b, h), P(o.a, o.b, h), P(o.a, 0, h + rise * o.b / Bb)]);
      vface([P(-o.a, o.b, h), P(-o.a, -o.b, h), P(-o.a, 0, h + rise * o.b / Bb)]);
    } else {
      const R = Math.max(0, A - Bb);
      face([P(-A, -Bb, ys), P(A, -Bb, ys), P(R, 0, yr), P(-R, 0, yr)]);
      face([P(A, Bb, ys), P(-A, Bb, ys), P(-R, 0, yr), P(R, 0, yr)]);
      face([P(A, -Bb, ys), P(A, Bb, ys), P(R, 0, yr)]);
      face([P(-A, Bb, ys), P(-A, -Bb, ys), P(-R, 0, yr)]);
    }
  };
  const box = (x, y, a, b, ux, uy, y0, y1, cap) => {
    const r = [];
    for (const [s, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) r.push(x + ux * a * s - uy * b * q, y + uy * a * s + ux * b * q);
    walls(r, y0, y1); if (cap) flatCap([r], y1);
    return r;
  };
  B.forEach(b => {
    const bi=b.id;
    if(coarse && b.h<14 && bi%4 && Math.abs(ringArea(b.rings[0]))<480)return;
    const r1 = hash(bi), r2 = hash(bi + 7777), r3 = hash(bi + 31337), r4 = hash(bi + 4242), r5 = hash(bi + 999);
    const h = b.h, outer = b.rings[0], n = outer.length / 2;
    // gaya fasad: 0 jendela kotak, 1 pita jendela, 2 curtain wall, 3 rangka beton, 4 polos
    const style = b.kind === 0 ? 0 : b.kind === 2 ? (r3 < .6 ? 2 : r3 < .8 ? 1 : 3) : b.kind === 1 ? (h < 12 ? (r3 < .5 ? 0 : 1) : r3 < .55 ? 1 : r3 < .8 ? 3 : 2) : b.kind === 4 ? 3 : 0;
    cur = { style, H: h, sd: (r3 * 9973 * 255) & 255 };
    u = 0;
    const A = Math.abs(ringArea(outer));
    const o = n <= 80 ? obb(outer) : null, rect = o ? A / (4 * o.a * o.b) : 0;
    cur.x = Math.round(o?.cx ?? outer[0]);
    cur.z = -Math.round(o?.cy ?? outer[1]);
    if(coarse||bi===pad.building){
      // Leave the helipad clear of procedural rooftop equipment.
      walls(outer,0,h);
      flatCap(b.rings,h);
      return;
    }
    const simple = o && b.rings.length === 1 && rect > 0.72;
    // atap miring: rumah, bangunan rendah, tempat ibadah kecil
    const lowish = b.kind === 0 || (b.kind === 1 && h < 10 && A < 900 && r4 < .55) || (b.kind === 3 && A < 1500);
    if (simple && lowish && o.b >= 1.6 && o.b < 14 && r5 > (b.kind === 0 ? .12 : 0)) {
      walls(outer, 0, h);
      const rm = roofMat(b.kind, A, hash(bi + 555));
      cur.style = rm;
      pitched(o, h, b.kind !== 3 && r4 > .62);
      return;
    }
    // podium + menara untuk gedung tinggi yang denahnya kotak
    if (simple && b.kind === 2 && A > 900 && h > 45 && o.b > 14) {
      const fl = 4, pod = clamp(Math.round(h * 0.22 / fl) * fl, 12, 24);
      cur.style = 1; cur.H = pod + 1.1;
      walls(outer, 0, pod + 1.1);
      flatRoof(b.rings, pod, 1.1);
      // menara: sebagian OBB, digeser ke satu sisi
      const sa = 0.5 + 0.3 * r5, sb = 0.6 + 0.3 * r1, ta = o.a * sa, tb = o.b * sb;
      const off = (o.a - ta) * (r2 * 2 - 1) * 0.8;
      cur.style = style; cur.H = h + 1.2;
      const tr = box(o.cx + o.ux * off, o.cy + o.uy * off, ta, tb, o.ux, o.uy, pod, h + 1.2, null);
      flatRoof([tr], h, 1.2);
      cur.style = 4; cur.H = 0;
      box(o.cx + o.ux * off, o.cy + o.uy * off, ta * 0.45, tb * 0.5, o.ux, o.uy, h, h + 3.5 + 2 * r3, true);
      return;
    }
    // atap datar dengan parapet
    const ph = h >= 6 || b.kind !== 0 ? (h > 40 ? 1.3 : 1.0) : 0.6;
    cur.H = h + ph;
    for (const r of b.rings) walls(r, 0, h + ph);
    if (b.kind === 4 || mode===3) { flatCap(b.rings, h + ph); return; }
    // atap beton datar: abu tua dengan sedikit variasi
    flatRoof(b.rings, h, ph);
    // kotak mesin / tangga di atap
    if (o && h >= 9 && A > 220) {
      cur.style = 4; cur.H = 0;
      const k = A > 2500 ? 3 : A > 800 ? 2 : 1;
      for (let i = 0; i < k; i++) {
        const fa = hash(bi * 7 + i * 3 + 1) * 2 - 1, fb = hash(bi * 11 + i * 5 + 2) * 2 - 1;
        const x = o.cx + o.ux * fa * o.a * 0.55 - o.uy * fb * o.b * 0.55, y = o.cy + o.uy * fa * o.a * 0.55 + o.ux * fb * o.b * 0.55;
        const ba = clamp(o.a * (0.12 + 0.12 * hash(bi + i * 17)), 1.5, 9), bb = clamp(o.b * (0.14 + 0.14 * hash(bi + i * 29)), 1.5, 7);
        if (!inPoly(outer, x, y) || !inPoly(outer, x + o.ux * ba, y + o.uy * ba) || !inPoly(outer, x - o.ux * ba, y - o.uy * ba)) continue;
        box(x, y, ba, bb, o.ux, o.uy, h, h + 2.2 + 2 * hash(bi + i * 13), true);
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos.slice(0, v * 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm.slice(0, v * 3), 3, true));
  g.setAttribute('aCenter', new THREE.BufferAttribute(centers.slice(0,v*2),2));
  g.setAttribute('aInfo', new THREE.BufferAttribute(info.slice(0, v * 4), 4));
  g.setAttribute('aU', new THREE.BufferAttribute(uu.slice(0, v), 1));
  g.setIndex(new THREE.BufferAttribute(v<65535 ? new Uint16Array(idx.subarray(0,t)) : idx.slice(0,t), 1));
  g.computeBoundingSphere();
  return g;
}
// Atap perisai dan balok berbagi satu mesh. Shader meratakan atap bangunan tinggi.
export function roofProfile(roof){
  return roof==='gabled'?1:roof==='pyramidal'?2:roof==='flat'?3:0;
}

export function blockGeometry(capacity=0) {
  const p = [];
  const a = [-.5,1,-.5], b = [-.5,1,.5], c = [.5,1,.5], d = [.5,1,-.5];
  const l = [-.26,1.34,0], r = [.26,1.34,0];
  for (const [s,t] of [[a,b],[b,c],[c,d],[d,a]]) {
    const u = [s[0],0,s[2]], v = [t[0],0,t[2]];
    p.push(...s,...u,...v,...s,...v,...t);
  }
  p.push(...a,...b,...l, ...b,...c,...r, ...b,...r,...l, ...c,...d,...r, ...d,...a,...l, ...d,...l,...r);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geo.setAttribute('aProfile',capacity
    ?new THREE.InstancedBufferAttribute(new Uint8Array(capacity),1)
    :new THREE.BufferAttribute(new Uint8Array(p.length/3),1));
  geo.computeVertexNormals();
  return geo;
}

const ROOFS=new Map([[1,[.8,.8,.78]],[2,[.5,.52,.55]],[3,[.2,.21,.23]],[4,[.075,.08,.095]],
  [5,[.24,.13,.08]],[-1,[.42,.16,.08]],[-2,[.47,.4,.29]],[-3,[.11,.23,.4]]]);
export const PLAIN=[-1,-1,-1];
export const roofOf=angle=>ROOFS.get(Math.round(angle/2000/Math.PI));

// geometri datar dari poligon (koordinat timur/utara) pada ketinggian y
export function flatGeometry(polys, y) {
  const pos = [], idx = [];
  for (const rings of polys) {
    const { flat, idx: t } = triangulate(rings), base = pos.length / 3;
    for (let i = 0; i < flat.length / 2; i++) pos.push(flat[i * 2], y, -flat[i * 2 + 1]);
    for (let k = 0; k < t.length; k += 3) {
      const a = t[k], b = t[k + 1], c = t[k + 2];
      const cr = (flat[b * 2] - flat[a * 2]) * (flat[c * 2 + 1] - flat[a * 2 + 1]) - (flat[b * 2 + 1] - flat[a * 2 + 1]) * (flat[c * 2] - flat[a * 2]);
      cr >= 0 ? idx.push(base + a, base + b, base + c) : idx.push(base + a, base + c, base + b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.userData.home = settle(pos);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3));
  g.setIndex(idx);
  return g;
}
