// Roads, footprints, crowns and rails as one picture for the ground shader.
// Runs in a worker, see aside.js, so it uses nothing from outside.
// Per cell: R = road with 2.4 m of shoulder, G = footprint, B = crown, A = rail.
export function surfaceBytes(X0,Y0,CS,W,H,roads,widths,rails,trees,buildings) {
  const N=W*H,ch=[0,1,2,3].map(()=>new Float32Array(N));
  const clamp=(v,a,b)=>v<a?a:v>b?b:v;
  const each=({all,ends},f)=>{for(let i=0;i<ends.length;i++)f(all.subarray(i?ends[i-1]:0,ends[i]),i);};
  const stampDisc = (g, x, y, r) => {
    const i0 = Math.max(0, Math.floor((x - r - X0) / CS)), i1 = Math.min(W - 1, Math.floor((x + r - X0) / CS)), j0 = Math.max(0, Math.floor((y - r - Y0) / CS)), j1 = Math.min(H - 1, Math.floor((y + r - Y0) / CS));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const cx = X0 + (i + .5) * CS, cy = Y0 + (j + .5) * CS, d = Math.hypot(cx - x, cy - y);
      const v = clamp((r + CS * .5 - d) / CS, 0, 1); if (v > g[j * W + i]) g[j * W + i] = v;
    }
  };
  const stampLine = (g, a, hw) => {
    for (let i = 0; i < a.length / 2 - 1; i++) {
      const ax = a[i * 2], ay = a[i * 2 + 1], bx = a[i * 2 + 2], by = a[i * 2 + 3], L = Math.hypot(bx - ax, by - ay), n = Math.ceil(L / 3);
      for (let k = 0; k <= n; k++) stampDisc(g, ax + (bx - ax) * k / n, ay + (by - ay) * k / n, hw);
    }
  };
  const inside = (r, x, y) => { let c = false; for (let i = 0, j = r.length / 2 - 1; i < r.length / 2; j = i++) { const xi = r[i * 2], yi = r[i * 2 + 1], xj = r[j * 2], yj = r[j * 2 + 1]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  each(roads,(a,i)=>stampLine(ch[0],a,widths[i]/2+2.4));
  each(rails,a=>stampLine(ch[3],a,5));
  for(let i=0;i<trees.length;i+=3)stampDisc(ch[2],trees[i],trees[i+1],3.2*trees[i+2]);
  each(buildings,r=>{
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
    let hit = false;
    for (let j = Math.floor((y0 - Y0) / CS); j <= Math.floor((y1 - Y0) / CS); j++) for (let i = Math.floor((x0 - X0) / CS); i <= Math.floor((x1 - X0) / CS); i++) {
      if (i < 0 || j < 0 || i >= W || j >= H) continue;
      if (inside(r, X0 + (i + .5) * CS, Y0 + (j + .5) * CS)) { ch[1][j * W + i] = 1; hit = true; }
    }
    if (!hit) { const i = Math.floor(((x0 + x1) / 2 - X0) / CS), j = Math.floor(((y0 + y1) / 2 - Y0) / CS); if (i >= 0 && j >= 0 && i < W && j < H) ch[1][j * W + i] = Math.max(ch[1][j * W + i], .6); }
  });
  // buram kotak 3×3 (dua kali untuk gedung = kepadatan lingkungan)
  const t = new Float32Array(N);
  const blur = g => {
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0; for (let d = -1; d <= 1; d++) s += g[j * W + clamp(i + d, 0, W - 1)]; t[j * W + i] = s / 3; }
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0; for (let d = -1; d <= 1; d++) s += t[clamp(j + d, 0, H - 1) * W + i]; g[j * W + i] = s / 3; }
  };
  blur(ch[0]); blur(ch[1]); blur(ch[1]); blur(ch[2]); blur(ch[3]);
  const data = new Uint8Array(N * 4);
  for (let k = 0; k < N; k++) for (let c = 0; c < 4; c++) data[k * 4 + c] = Math.min(255, ch[c][k] * 255);
  return [data];
}
