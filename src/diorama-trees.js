import {within} from './within.js';
import {ll,roadWidths as RW} from './jakpus.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {createBotany} from './materials/botany.js';
import {treeMaterial} from './shaders.js';

export function treeLibrary(renderer){
  const botany = createBotany(renderer);
  const material = treeMaterial(botany.leafAtlas);
  const geometries=[];
  const variants = [0,1,7,6,4,5,11,2,8,9,10,12,13,14,15,3].map(id => {
    const made=[];
    // From all branches to a few cards of leaves, see trees.js. The finer ones
    // are only made once a tree is that close.
    const detail = step => {
      const {wood,leaf} = botany.tree(id,...[[0],[0,true],[1],[2]][step]);
      for (let j=0; j<wood.attributes.uv.count; j++) wood.attributes.uv.setXY(j,-1,0);
      const geometry=leaf ? mergeGeometries([wood,leaf]) : wood;
      geometries.push(geometry);
      return geometry;
    };
    return Object.defineProperties({},Object.fromEntries([0,1,2,3].map(step=>[step,{get:()=>made[step]??=detail(step)}])));
  });
  return {variants,material,dispose(){
    material.dispose();botany.leafAtlas.dispose();
    for(const geometry of geometries)geometry.dispose();
  }};
}

const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));

export function treePositions(D,onDeck,phone,rnd){
  // grid okupansi 4 m: gedung, jalan, rel, dan air ditandai agar pohon tidak tumbuh di atasnya
  let X0 = 1e9, Y0 = 1e9, X1 = -1e9, Y1 = -1e9;
  const B = D.boundary;
  for (let i = 0; i < B.length; i += 2) { X0 = Math.min(X0, B[i]); X1 = Math.max(X1, B[i]); Y0 = Math.min(Y0, B[i + 1]); Y1 = Math.max(Y1, B[i + 1]); }
  const CS = 4, GW = Math.ceil((X1 - X0) / CS) + 1, GH = Math.ceil((Y1 - Y0) / CS) + 1;
  const occ = new Uint8Array(GW * GH);
  const cell = (x, y) => ((y - Y0) / CS | 0) * GW + ((x - X0) / CS | 0);
  const fillBox = (x0, y0, x1, y1) => {
    const i0 = clamp((x0 - X0) / CS | 0, 0, GW - 1), i1 = clamp((x1 - X0) / CS | 0, 0, GW - 1), j0 = clamp((y0 - Y0) / CS | 0, 0, GH - 1), j1 = clamp((y1 - Y0) / CS | 0, 0, GH - 1);
    for (let j = j0; j <= j1; j++) occ.fill(1, j * GW + i0, j * GW + i1 + 1);
  };
  for (const b of D.buildings) {
    const r = b.rings[0]; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
    fillBox(x0, y0, x1, y1);
  }
  const stampLine = (a, hw) => {
    for (let i = 0; i < a.length / 2 - 1; i++) {
      const ax = a[i * 2], ay = a[i * 2 + 1], bx = a[i * 2 + 2], by = a[i * 2 + 3], L = Math.hypot(bx - ax, by - ay), n = Math.ceil(L / 3);
      for (let k = 0; k <= n; k++) { const x = ax + (bx - ax) * k / n, y = ay + (by - ay) * k / n; fillBox(x - hw, y - hw, x + hw, y + hw); }
    }
  };
  for (const r of D.roads) stampLine(r.pts, RW[r.cls] / 2);
  for (const r of D.rails) stampLine(r.pts, 4);
  for (const w of D.waterLines) stampLine(w.pts, 8);
  // plaza, kolam, dan pelataran Monas tetap kosong
  const fillPoly = rings => {
    const r = rings[0], hit = within(r); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
    for (let y = y0; y < y1; y += CS) for (let x = x0; x < x1; x += CS) if (hit(x, y)) fillBox(x, y, x, y);
  };
  for (const g of D.greens) if (g.cls === 5 || g.cls === 1) fillPoly(g.rings);
  for (const w of D.waterPolys) fillPoly(w);
  { const [mx, my] = ll(106.82715, -6.17539); fillBox(mx - 75, my - 75, mx + 75, my + 75); }
  const free = (x, y) => x > X0 && x < X1 && y > Y0 && y < Y1 && !occ[cell(x, y)];
  const take = (x, y) => { occ[cell(x, y)] = 1; };

  const land = within(B);
  // Computers show every tree, power saving on phones only a part of them.
  const pts = [], share = phone ? 1 : .6;
  const add = (x, y, k) => { if (free(x, y) && land(x, y) && !onDeck(x,y) &&
      Math.hypot(x + 1341, y + 1522) > 44 &&
      // Keep the ceremonial lawn south of Istana Merdeka clear.
      !(Math.abs(x+1208)<33 && Math.abs(y-1143)<31) &&
      !(Math.max(Math.abs(x + 885), Math.abs(y - 640)) < 215 &&
        (Math.min(Math.abs(x + 885), Math.abs(y - 640)) < 29 || Math.hypot(x + 885, y - 640) < 155))) { take(x, y); pts.push([x, y, k]); } };
  // 1. pohon dari peta
  for (let i = 0; i < D.trees.length / 2; i++) add(D.trees[i * 2], D.trees[i * 2 + 1], 1.1);
  // 2. taman, hutan kota, makam: kanopi rapat
  for (const g of D.greens) {
    if (![0, 2, 3, 4].includes(g.cls)) continue;
    const r = g.rings[0], hit = within(r);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
    const n = Math.min(3000, (x1 - x0) * (y1 - y0) / (g.cls === 4 ? 75 : 150) * share);
    for (let k = 0; k < n; k++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (hit(x, y)) add(x, y, 1.15); }
  }
  // 3. pohon peneduh di tepi jalan
  for (const r of D.roads) {
    if (r.cls > 5) continue;
    const a = r.pts, off = RW[r.cls] / 2 + 2.2, step = r.cls <= 2 ? 10 : 13;
    let carry = rnd() * step;
    for (let i = 0; i < a.length / 2 - 1; i++) {
      const ax = a[i * 2], ay = a[i * 2 + 1], bx = a[i * 2 + 2], by = a[i * 2 + 3], L = Math.hypot(bx - ax, by - ay);
      if (!L) continue;
      const dx = (bx - ax) / L, dy = (by - ay) / L;
      for (let t = carry; t < L; t += step) {
        const x = ax + dx * t, y = ay + dy * t;
        if (rnd() < .8) add(x - dy * off, y + dx * off, .95);
        if (rnd() < .8) add(x + dy * off, y - dx * off, .95);
      }
      carry = ((carry - L) % step + step) % step;
    }
  }
  // 4. pekarangan kampung: pohon acak di lahan kosong
  for (let k = 0; k < 90000 * share; k++) add(X0 + rnd() * (X1 - X0), Y0 + rnd() * (Y1 - Y0), .8);

  return {X0,Y0,X1,Y1,pts};
}
