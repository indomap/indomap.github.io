import * as THREE from 'three';
const clamp=THREE.MathUtils.clamp;
const SKY = [
  [0, '#060a1c', '#141a3a'], [4.6, '#070b20', '#1a2046'], [5.4, '#2a2f5e', '#c9826a'], [6.2, '#6f9bd0', '#f6c08a'],
  [7.5, '#6aaee6', '#d4ecfa'], [15.5, '#5fa5e0', '#d7edfa'], [17.3, '#5476b0', '#f5b27a'], [18.1, '#3a3d73', '#e0785a'],
  [18.9, '#141a3e', '#3b3360'], [20, '#060a1c', '#141a3a'], [24, '#060a1c', '#141a3a'],
];
const ca = new THREE.Color(), cb = new THREE.Color();
function skyAt(h) {
  let k = 0; while (k < SKY.length - 2 && SKY[k + 1][0] <= h) k++;
  const [h0, a0, b0] = SKY[k], [h1, a1, b1] = SKY[k + 1], t = THREE.MathUtils.smoothstep(h,h0,h1);
  return [ca.set(a0).lerp(cb.set(a1), t).getHexString(), new THREE.Color(b0).lerp(new THREE.Color(b1), t)];
}
export const nightAt = h => 1-THREE.MathUtils.smoothstep(h,5,6.4)+THREE.MathUtils.smoothstep(h,17.6,19);

export function skyColors(G,painted,day,night,cloud,haze){
  const [top, bot] = skyAt(painted);
  G.uZenith.value.set('#' + top); G.uHorizon.value.copy(bot);
  G.uZenith.value.lerp(new THREE.Color('#7d8b99'),cloud*.6*day);
  G.uHorizon.value.lerp(new THREE.Color('#a6b0ba'),cloud*.5*day);
  // Brown-grey dust by day, the orange glow of the city at night.
  G.uZenith.value.lerp(new THREE.Color('#9c9a92').multiplyScalar(.12+.88*day),haze*.85);
  G.uHorizon.value.lerp(new THREE.Color('#b8ac98').lerp(new THREE.Color('#604634'),night),haze*.9);
  G.uHaze.value = haze;
}

export function sunlight(G,sun,hemi,target,distance,sunny,moon,day,cloud,haze){
  // By night the moon gives the light, or the glow of the sky where there is none.
  const el = sunny.y, sunUp = el > -.05, moonlit = !sunUp && moon.y > .1;
  const from = sunUp ? sunny : moon, flat = Math.hypot(from.x,from.z);
  // Straight above, all walls would be in the shade.
  const lean = Math.max(0,1-flat/.35)*.2*(from.z<0?-1:1);
  const dir = sunUp || moonlit ? new THREE.Vector3(from.x, Math.max(sunUp?.12:.4, from.y), from.z+lean) : new THREE.Vector3(-.4, .8, .5);
  sun.position.copy(target).addScaledVector(dir.normalize(), distance);
  sun.target.position.copy(target);
  const warm = clamp(1 - el * 1.45, 0, 1);
  sun.color.setRGB(1, .965 - warm * .22, .89 - warm * .40);
  const dawn=THREE.MathUtils.smoothstep(el,-.05,.08);
  sun.intensity = sunUp ? .22+.58*dawn + 4.1 * clamp(el * 2.4, 0, 1) : moonlit ? .22+.1*moon.lit : .22;
  G.uMoonDir.value.copy(moon); G.uMoonSun.value.copy(sunny);
  if (!sunUp) sun.color.setRGB(.6, .7, 1);
  // Studio light by day: warm key, soft neutral fill. Nights stay blue.
  hemi.intensity = .12 + .98 * day;
  hemi.color.setRGB(.46 + .36 * day, .64 + .25 * day, 1);
  hemi.groundColor.setRGB(.22 + .36 * day, .29 + .20 * day, .48 - .10 * day);
  G.uSunDir.value.copy(dir);
  G.uSunCol.value.copy(sun.color);
  G.uSunAmt.value = sunUp ? clamp(el * 4, 0, 1) * (1-.9*cloud) * (1-.65*haze) : 0;
  sun.intensity *= 1-.65*cloud;
  hemi.intensity *= 1-.2*cloud;
  sun.intensity *= 1-.45*haze;
  sun.color.lerp(new THREE.Color(1,.74,.46),.4*haze*day);
}
