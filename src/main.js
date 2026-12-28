import * as THREE from 'three';

/* Akiba Brawlers Solid v1.1.1
   Prototipo picchiaduro con modelli 3D reali (Three.js / WebGL):
   stage Akihabara costruito in scena e lottatori low-poly animati
   proceduralmente. Nessuna sprite, nessun video di sfondo. */

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

const CHARACTERS = [
  {
    id: 'sciascillo', name: 'sciascillo', face: '🕶️',
    desc: 'Blazer blu aperto, t-shirt bianca, jeans e guanti senza dita. Veloce e preciso.',
    specialName: 'Restauro del retrogame', projectile: 'cart',
    stats: 'VEL ★★★★ · POT ★★★ · DIF ★★★',
    colors: { main: 0x2456c8, shirt: 0xf2f2ee, pants: 0x27355e, skin: 0xe8a878, hair: 0x2a1c14, accent: 0xff2a2a, shoes: 0x17181f, glove: 0x1c2c50 },
    style: { hair: 'short', glasses: true, beard: false, earring: false, outfit: 'blazer', build: 1.0, boots: false },
    speed: 3.55, punchDmg: 6, kickDmg: 9, specialDmg: 12,
  },
  {
    id: 'bass', name: 'Bass', face: '🎸',
    desc: 'Capelli lunghi, maglia verde col logo, fasce bianche sugli avambracci. Colpi pesanti.',
    specialName: 'Testa di Emil', projectile: 'emil',
    stats: 'VEL ★★★ · POT ★★★★ · DIF ★★★',
    colors: { main: 0x24473a, shirt: 0x2c5546, pants: 0x33333c, skin: 0xe2a06e, hair: 0x332016, accent: 0xa35cff, shoes: 0x191919, glove: 0xe8e2d4 },
    style: { hair: 'long', glasses: false, beard: false, earring: true, outfit: 'tee-logo', build: 1.06, boots: false },
    speed: 3.25, punchDmg: 7, kickDmg: 10, specialDmg: 14,
  },
  {
    id: 'zechs', name: 'Zechs', face: '☄️',
    desc: 'Calvo, barba, occhiali, maglia nera stampata e guanti rossi. La cometa rossa non perdona.',
    specialName: 'La cometa rossa', projectile: 'zaku',
    stats: 'VEL ★★★ · POT ★★★★ · DIF ★★★★',
    colors: { main: 0x151a24, shirt: 0x151a24, pants: 0x2c3038, skin: 0xeab086, hair: 0x3a2415, accent: 0xff4030, shoes: 0x4a3421, glove: 0xb81c24 },
    style: { hair: 'bald', glasses: true, beard: true, earring: true, outfit: 'tee-print', build: 1.12, boots: true },
    speed: 3.15, punchDmg: 7, kickDmg: 10, specialDmg: 13,
  },
  {
    id: 'momo', name: 'Momo Gunplagirl', face: '🧡',
    desc: 'Treccia arancione, grembiule verde, tatuaggi sulle braccia. Il carro Renault FT fa il resto.',
    specialName: 'Renault FT', projectile: 'tank',
    stats: 'VEL ★★★ · POT ★★★★ · DIF ★★★',
    colors: { main: 0x3d6b35, shirt: 0x4a7d3f, pants: 0x55663a, skin: 0xf0b48c, hair: 0xd95f1e, accent: 0xff8ac2, shoes: 0x5c3a22, glove: 0xf0b48c },
    style: { hair: 'braid', glasses: false, beard: false, earring: false, outfit: 'apron', build: 0.94, boots: true },
    speed: 3.35, punchDmg: 6, kickDmg: 9, specialDmg: 11,
  },
  {
    id: 'enigmimmo', name: "L'Enigmimmo", face: '🎭',
    desc: 'Tuta e maschera nere, occhi e ghigno bianchi. La lettera minatoria confonde i comandi.',
    specialName: 'Lettera Minatoria', projectile: 'letter',
    stats: 'VEL ★★★★ · POT ★★ · DIF ★★★',
    colors: { main: 0x101018, shirt: 0x101018, pants: 0x14141f, skin: 0x101018, hair: 0x101018, accent: 0xffffff, shoes: 0x0c0c12, glove: 0x101018 },
    style: { hair: 'mask', glasses: false, beard: false, earring: false, outfit: 'bodysuit', build: 1.05, boots: false },
    speed: 3.6, punchDmg: 6, kickDmg: 8, specialDmg: 4,
  },
];

/* ---------- renderer / scena ---------- */
const canvas = $('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2a2348);
scene.fog = new THREE.Fog(0x352a52, 20, 52);

const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
camera.position.set(0, 3.2, 11.5);

scene.add(new THREE.HemisphereLight(0x9fc8ff, 0x2a1c2e, 1.15));
const moon = new THREE.DirectionalLight(0xdfeaff, 2.0);
moon.position.set(6, 12, 7);
moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048);
moon.shadow.camera.left = -14; moon.shadow.camera.right = 14;
moon.shadow.camera.top = 12; moon.shadow.camera.bottom = -4;
scene.add(moon);
const neonPink = new THREE.PointLight(0xff2e88, 55, 22); neonPink.position.set(-7, 4.5, -2); scene.add(neonPink);
const neonCyan = new THREE.PointLight(0x18c8ff, 50, 22); neonCyan.position.set(7, 4.5, -2); scene.add(neonCyan);
const warm = new THREE.PointLight(0xffb35c, 28, 18); warm.position.set(0, 3.5, 3.5); scene.add(warm);

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect < 1 ? 62 : 46;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

/* ---------- texture da canvas ---------- */
function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function signTexture(text, bg, fg, vertical = false) {
  return canvasTexture(vertical ? 128 : 512, vertical ? 512 : 128, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = fg; g.shadowBlur = 18;
    if (vertical) {
      g.font = '900 62px Arial';
      [...text].forEach((ch, i) => g.fillText(ch, w / 2, 62 + i * 74));
    } else {
      g.font = '900 58px Arial';
      g.fillText(text, w / 2, h / 2 + 2);
    }
  });
}
function buildingTexture(base, lit) {
  return canvasTexture(256, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let y = 18; y < h - 24; y += 42) {
      for (let x = 16; x < w - 24; x += 42) {
        const on = Math.random() > 0.42;
        g.fillStyle = on ? lit : 'rgba(10,16,34,.92)';
        g.globalAlpha = on ? 0.55 + Math.random() * 0.45 : 1;
        g.fillRect(x, y, 26, 28);
      }
    }
    g.globalAlpha = 1;
  });
}
const streetTexture = canvasTexture(1024, 512, (g, w, h) => {
  g.fillStyle = '#232733'; g.fillRect(0, 0, w, h);
  // marciapiedi
  g.fillStyle = '#4a4f5e'; g.fillRect(0, 0, w, 86); g.fillRect(0, h - 86, w, 86);
  g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 3;
  for (let x = 0; x <= w; x += 64) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 86); g.stroke();
    g.beginPath(); g.moveTo(x, h - 86); g.lineTo(x, h); g.stroke();
  }
  // strisce pedonali centrali
  g.fillStyle = 'rgba(245,248,255,.88)';
  for (let i = 0; i < 7; i++) g.fillRect(w / 2 - 150 + i * 46, 118, 28, h - 236);
  // linea centrale tratteggiata
  g.fillStyle = '#ffd83d';
  for (let x = 8; x < w; x += 72) { if (Math.abs(x - w / 2) > 190) g.fillRect(x, h / 2 - 5, 42, 10); }
  // riflessi neon sull'asfalto
  const grad = g.createLinearGradient(0, 86, 0, h - 86);
  grad.addColorStop(0, 'rgba(255,46,136,.20)');
  grad.addColorStop(0.5, 'rgba(24,200,255,.05)');
  grad.addColorStop(1, 'rgba(255,180,60,.14)');
  g.fillStyle = grad; g.fillRect(0, 86, w, h - 172);
});
streetTexture.wrapS = THREE.RepeatWrapping;

/* ---------- materiali / primitive ---------- */
const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.05, ...opts });
function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
function capsule(r, len, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 5, 12), material);
  m.position.set(x, y, z); m.castShadow = true;
  return m;
}
function sphere(r, material, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), material);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true;
  return m;
}

/* ---------- stage Akihabara 3D ---------- */
const stage = new THREE.Group();
scene.add(stage);
let train, train2;
const maids = [];
const blinkingSigns = [];

/* Asset stage ricreati da zero ispirandosi al livello Akihabara originale:
   palazzo d'angolo rosso, due CRT giganti, cartelloni anime originali,
   negozi, gacha, bici, scatole, bancarella, pali e fili. */
const crtScreens = [];
function billboardTexture(hueA, hueB, label) {
  return canvasTexture(512, 320, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, hueA); grad.addColorStop(1, hueB);
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    // personaggi anime astratti originali: sagome, capelli, occhi
    const girl = (cx, hair, dress) => {
      g.fillStyle = hair;
      g.beginPath(); g.ellipse(cx, 128, 74, 96, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffd9b8';
      g.beginPath(); g.ellipse(cx, 138, 52, 62, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = hair;
      g.beginPath(); g.ellipse(cx, 92, 58, 40, 0, Math.PI, Math.PI * 2); g.fill();
      g.fillStyle = '#22223a';
      g.beginPath(); g.ellipse(cx - 20, 140, 7, 13, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(cx + 20, 140, 7, 13, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#b84a5e'; g.lineWidth = 5;
      g.beginPath(); g.arc(cx, 168, 14, 0.25, Math.PI - 0.25); g.stroke();
      g.fillStyle = dress;
      g.beginPath(); g.moveTo(cx - 58, h); g.lineTo(cx - 30, 212); g.lineTo(cx + 30, 212); g.lineTo(cx + 58, h); g.closePath(); g.fill();
      g.fillStyle = '#ffffff'; g.fillRect(cx - 26, 212, 52, 16);
    };
    girl(140, '#2e4a8f', '#e84a6e');
    girl(368, '#8f4a1e', '#3a7bd5');
    g.fillStyle = 'rgba(255,255,255,.94)';
    g.font = '900 44px Arial'; g.textAlign = 'center';
    g.shadowColor = '#000'; g.shadowBlur = 10;
    g.fillText(label, w / 2, 52);
    g.shadowBlur = 0;
    for (let i = 0; i < 26; i++) {
      g.fillStyle = `rgba(255,255,255,${0.35 + Math.random() * 0.6})`;
      g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 2.4, 0, Math.PI * 2); g.fill();
    }
  });
}
function shopWindowTexture(warmth) {
  return canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = warmth; g.fillRect(0, 0, w, h);
    for (let shelf = 0; shelf < 4; shelf++) {
      const y = 42 + shelf * 54;
      g.fillStyle = 'rgba(60,36,18,.85)'; g.fillRect(14, y + 34, w - 28, 7);
      for (let i = 0; i < 7; i++) {
        g.fillStyle = ['#e84a6e', '#3a7bd5', '#51c878', '#e8b13c', '#9b5de5', '#f2f2ee'][Math.floor(Math.random() * 6)];
        g.fillRect(20 + i * 32, y + Math.random() * 8, 24, 34 - Math.random() * 8);
      }
    }
    g.fillStyle = 'rgba(255,255,255,.16)';
    g.beginPath(); g.moveTo(0, h); g.lineTo(110, 0); g.lineTo(180, 0); g.lineTo(70, h); g.closePath(); g.fill();
  });
}
function makeCRT(w = 1.9, h = 1.45) {
  const g = new THREE.Group();
  g.add(box(w, h, 0.55, mat(0x23262e, { roughness: 0.5 }), 0, 0, 0));
  const screenMat = new THREE.MeshBasicMaterial({ color: 0xbfe3ea });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.34, h - 0.34), screenMat);
  screen.position.z = 0.29;
  g.add(screen);
  // riflesso curvo dello schermo
  const shine = new THREE.Mesh(
    new THREE.PlaneGeometry(w - 0.5, 0.3),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28 })
  );
  shine.position.set(-0.12, 0.32, 0.3); shine.rotation.z = -0.12;
  g.add(shine);
  crtScreens.push(screenMat);
  return g;
}
function makeGacha(color) {
  const g = new THREE.Group();
  g.add(box(0.52, 0.62, 0.5, mat(0xe8e4da), 0, 0.55, 0));
  const globe = sphere(0.27, new THREE.MeshStandardMaterial({ color: 0xcfeaf2, transparent: true, opacity: 0.55, roughness: 0.15 }), 0, 1.08, 0);
  g.add(globe);
  for (let i = 0; i < 9; i++) {
    g.add(sphere(0.075, mat([0xe84a6e, 0x3a7bd5, 0xe8b13c, 0x51c878][i % 4]),
      (Math.random() - 0.5) * 0.3, 0.94 + Math.random() * 0.24, (Math.random() - 0.5) * 0.3));
  }
  g.add(box(0.4, 0.16, 0.04, mat(color, { emissive: color, emissiveIntensity: 0.35 }), 0, 0.72, 0.27));
  g.add(sphere(0.07, mat(0x333a48, { metalness: 0.6, roughness: 0.3 }), 0, 0.48, 0.27));
  g.add(box(0.3, 0.2, 0.04, mat(0x22262e), 0, 0.24, 0.27));
  return g;
}
function makeBicycle() {
  const g = new THREE.Group();
  const frame = mat(0xb83a4a, { metalness: 0.5, roughness: 0.35 });
  const tyre = mat(0x1a1c22);
  [-0.52, 0.52].forEach((x) => {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.035, 10, 32), tyre);
    wheel.position.set(x, 0.34, 0); wheel.castShadow = true; g.add(wheel);
    for (let i = 0; i < 3; i++) {
      const spoke = box(0.64, 0.018, 0.018, mat(0xb8c2d0, { metalness: 0.7 }), x, 0.34, 0);
      spoke.rotation.z = i * Math.PI / 3; g.add(spoke);
    }
  });
  const tube = (x1, y1, x2, y2) => {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, len, 8), frame);
    m.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0);
    m.rotation.z = Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2;
    g.add(m);
  };
  tube(-0.52, 0.34, -0.08, 0.82); tube(-0.08, 0.82, 0.42, 0.86);
  tube(0.42, 0.86, 0.52, 0.34); tube(-0.52, 0.34, 0.02, 0.36);
  tube(0.02, 0.36, 0.42, 0.86); tube(0.02, 0.36, -0.08, 0.82);
  g.add(box(0.3, 0.06, 0.16, mat(0x2a2018), -0.12, 0.88, 0)); // sella
  g.add(box(0.05, 0.05, 0.44, mat(0x333a48), 0.46, 0.95, 0)); // manubrio
  // cestino
  g.add(box(0.34, 0.26, 0.3, mat(0x8a6a42), 0.62, 0.72, 0));
  return g;
}
function buildHeroCorner() {
  const g = new THREE.Group();
  // palazzo d'angolo rosso centrale
  const red = mat(0x8f2f2a, { roughness: 0.8 });
  const main = box(6.4, 10.5, 2.6, red, 0, 5.25, 0);
  g.add(main);
  g.add(box(6.7, 0.35, 2.9, mat(0x5e1f1c), 0, 10.65, 0));
  // cartelloni anime in alto
  const bb1 = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.95),
    new THREE.MeshBasicMaterial({ map: billboardTexture('#3a5fbf', '#e84a8f', 'AKIBA IDOL') }));
  bb1.position.set(-1.55, 9.35, 1.34); g.add(bb1);
  const bb2 = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.95),
    new THREE.MeshBasicMaterial({ map: billboardTexture('#1e7f86', '#7fd4ff', 'RETRO GAME') }));
  bb2.position.set(1.7, 9.35, 1.34); g.add(bb2);
  const bb3 = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.6),
    new THREE.MeshBasicMaterial({ map: billboardTexture('#7a2e8f', '#e8734a', 'MAID LIVE') }));
  bb3.position.set(-1.85, 7.35, 1.34); g.add(bb3);
  // due CRT giganti impilati (icona del livello originale)
  const crt1 = makeCRT(2.15, 1.6); crt1.position.set(1.55, 7.9, 1.35); g.add(crt1);
  const crt2 = makeCRT(2.15, 1.6); crt2.position.set(1.55, 6.25, 1.35); g.add(crt2);
  // insegne negozio
  const sign1 = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.72),
    new THREE.MeshBasicMaterial({ map: signTexture('CLUB AKIBA', '#7a0d16', '#ffffff') }));
  sign1.position.set(-1.55, 4.55, 1.34); g.add(sign1);
  const sign2 = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 0.72),
    new THREE.MeshBasicMaterial({ map: signTexture('AKIBA', '#101c3e', '#38d6ff') }));
  sign2.position.set(1.7, 4.55, 1.34); g.add(sign2);
  blinkingSigns.push(sign2.material);
  // vetrine piano terra + tende
  [-1.55, 1.7].forEach((x, i) => {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 2.1),
      new THREE.MeshBasicMaterial({ map: shopWindowTexture(i ? '#f2d8a0' : '#ffd9c2') }));
    win.position.set(x, 2.15, 1.34); g.add(win);
    g.add(box(3.0, 0.14, 0.85, mat(i ? 0x2456a8 : 0xb81c24), x, 3.35, 1.62));
    g.add(box(0.95, 2.1, 0.08, mat(0x2a2e38), x + (i ? 1.55 : -1.55), 2.15, 1.34));
  });
  // schermi LED piccoli
  const led = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.15),
    new THREE.MeshBasicMaterial({ map: signTexture('GAME', '#04222e', '#51ff8a') }));
  led.position.set(-1.85, 5.85, 1.34); g.add(led);
  g.position.set(0, 0, -7.4);
  stage.add(g);

  // palazzi laterali con negozi: RADIO a sinistra, ELECTRONICS/GAME a destra
  const sideShop = (x, z, ry, sign, bg, fg, awning) => {
    const s = new THREE.Group();
    s.add(box(4.6, 7.6, 2.4, mat(0x4a3a44, { roughness: 0.85 }), 0, 3.8, 0));
    const tex = buildingTexture('#3c3040', '#ffd98a');
    const face = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.4),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }));
    face.position.set(0, 5.5, 1.22); s.add(face);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.8),
      new THREE.MeshBasicMaterial({ map: signTexture(sign, bg, fg) }));
    sg.position.set(0, 3.15, 1.24); s.add(sg);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 2.0),
      new THREE.MeshBasicMaterial({ map: shopWindowTexture('#f7e3b0') }));
    win.position.set(0, 1.65, 1.24); s.add(win);
    s.add(box(4.2, 0.14, 0.9, mat(awning), 0, 2.78, 1.55));
    s.position.set(x, 0, z); s.rotation.y = ry;
    stage.add(s);
  };
  sideShop(-8.6, -6.4, 0.32, 'RADIO', '#e8b13c', '#40260a', 0x1e7f5e);
  sideShop(8.6, -6.4, -0.32, 'ELECTRONICS', '#0d2c5e', '#bfe9ff', 0xb81c24);
  sideShop(-12.6, -5.2, 0.55, 'MAID CAFE', '#5e1038', '#ffb3d9', 0xe84a8f);
  sideShop(12.6, -5.2, -0.55, 'GAME', '#7a0d16', '#ffffff', 0x2456a8);

  // fila di gacha davanti al palazzo centrale
  const gachaColors = [0xe84a6e, 0x3a7bd5, 0xe8b13c, 0x51c878, 0x9b5de5, 0xe8734a];
  gachaColors.forEach((col, i) => {
    const m = makeGacha(col);
    m.position.set(-1.45 + i * 0.58, 0, -5.55);
    stage.add(m);
  });
  // scatole di cartone + bici + bancarella
  const cardboard = mat(0xb08a58, { roughness: 0.95 });
  [[4.6, 0.32, -4.9, 0.65], [5.3, 0.32, -5.0, 0.65], [4.95, 0.92, -4.95, 0.55], [5.75, 0.26, -4.7, 0.52]].forEach(([x, y, z, s]) => {
    const b = box(s, s * 0.92, s, cardboard, x, y, z);
    b.rotation.y = Math.random() * 0.5;
    stage.add(b);
  });
  const bike = makeBicycle();
  bike.position.set(6.7, 0, -4.55); bike.rotation.y = -0.25;
  stage.add(bike);
  const stall = new THREE.Group();
  stall.add(box(1.7, 1.05, 0.9, mat(0x7a5230), 0, 0.55, 0));
  stall.add(box(1.9, 0.1, 1.15, mat(0xe8734a), 0, 1.78, 0));
  [-0.8, 0.8].forEach((x) => stall.add(box(0.08, 1.8, 0.08, mat(0x4a3421), x, 0.9, 0.42)));
  const stallWin = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.72),
    new THREE.MeshBasicMaterial({ map: shopWindowTexture('#ffe0b0') }));
  stallWin.position.set(0, 0.72, 0.47); stall.add(stallWin);
  [-0.55, 0, 0.55].forEach((x) => {
    const lantern = sphere(0.13, new THREE.MeshBasicMaterial({ color: 0xffb35c }), x, 1.58, 0.5, 1, 1.25, 1);
    lantern.castShadow = false; stall.add(lantern);
  });
  stall.position.set(-6.9, 0, -4.7); stall.rotation.y = 0.3;
  stage.add(stall);

  // pali della luce + fili catenaria
  const poleMat = mat(0x3c3630);
  const poleTops = [];
  [-9.5, -3.2, 3.4, 9.8].forEach((x) => {
    stage.add(box(0.16, 6.4, 0.16, poleMat, x, 3.2, -5.9));
    stage.add(box(1.5, 0.12, 0.12, poleMat, x, 6.05, -5.9));
    stage.add(box(1.1, 0.1, 0.1, poleMat, x, 5.55, -5.9));
    poleTops.push(new THREE.Vector3(x, 6.1, -5.9));
  });
  const wireMat = new THREE.LineBasicMaterial({ color: 0x14161e, transparent: true, opacity: 0.85 });
  for (let i = 0; i < poleTops.length - 1; i++) {
    [-0.6, 0, 0.6].forEach((off) => {
      const a = poleTops[i].clone(); a.x += off;
      const b = poleTops[i + 1].clone(); b.x += off;
      const pts = [];
      for (let t = 0; t <= 20; t++) {
        const p = a.clone().lerp(b, t / 20);
        p.y -= Math.sin((t / 20) * Math.PI) * 0.55;
        pts.push(p);
      }
      stage.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat));
    });
  }
}

function buildStage() {
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 20),
    new THREE.MeshStandardMaterial({ map: streetTexture, roughness: 0.42, metalness: 0.12 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  stage.add(ground);

  // cielo al tramonto come nel livello originale: viola -> arancio
  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 42),
    new THREE.MeshBasicMaterial({ map: canvasTexture(64, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1c2450');
      grad.addColorStop(0.45, '#4a3068');
      grad.addColorStop(0.72, '#a34a6e');
      grad.addColorStop(0.92, '#e88a52');
      grad.addColorStop(1, '#f2b06e');
      g.fillStyle = grad; g.fillRect(0, 0, w, h);
    }), fog: false })
  );
  sky.position.set(0, 13, -34);
  stage.add(sky);
  buildHeroCorner();

  // stelle + luna
  const starGeo = new THREE.BufferGeometry();
  const pts = [];
  for (let i = 0; i < 500; i++) pts.push((Math.random() - 0.5) * 90, 9 + Math.random() * 24, -26 - Math.random() * 12);
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  stage.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcfe6ff, size: 0.09 })));
  const moonMesh = sphere(1.15, new THREE.MeshBasicMaterial({ color: 0xf4f7ff }), 13.5, 11.5, -24);
  moonMesh.castShadow = false;
  stage.add(moonMesh);

  // palazzi sul retro
  const palettes = [
    ['#1b2340', '#ffd98a'], ['#2a1e3e', '#9fe8ff'], ['#16283a', '#ffb3d9'],
    ['#33231f', '#ffe9a8'], ['#1e2e26', '#b8ffd8'], ['#261a38', '#ffc4a3'],
  ];
  const signs = [
    ['AKIBA', '#160a2e', '#ff2e88'], ['GAME', '#041c2e', '#18c8ff'],
    ['RAMEN', '#2e0a04', '#ffb35c'], ['MAID CAFE', '#2e0420', '#ff7ac2'],
    ['RETRO', '#0a2e14', '#51ff8a'], ['SOLID', '#04122e', '#38d6ff'],
    ['アニメ', '#1c0430', '#c89bff'], ['電気街', '#2e2404', '#ffd83d'],
  ];
  let sx = -19;
  let si = 0;
  while (sx < 19) {
    const bw = 3.4 + Math.random() * 2.4;
    const bh = 6.5 + Math.random() * 7.5;
    const [base, lit] = palettes[si % palettes.length];
    const tex = buildingTexture(base, lit);
    const b = new THREE.Mesh(
      new THREE.BoxGeometry(bw, bh, 3),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 })
    );
    b.position.set(sx + bw / 2, bh / 2, -8.6 - Math.random() * 1.6);
    b.receiveShadow = true;
    stage.add(b);
    // insegna neon
    const [text, bg, fg] = signs[si % signs.length];
    const vertical = si % 3 === 1;
    const signMat = new THREE.MeshBasicMaterial({ map: signTexture(text, bg, fg, vertical) });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(vertical ? 0.85 : Math.min(bw - 0.4, 3.6), vertical ? 3.4 : 0.9), signMat);
    sign.position.set(sx + bw / 2, vertical ? 3.6 : Math.min(bh - 0.8, 5.6), b.position.z + 1.56);
    stage.add(sign);
    if (si % 4 === 2) blinkingSigns.push(signMat);
    // tetto: antenna / serbatoio
    if (si % 2 === 0) stage.add(box(0.08, 1.6, 0.08, mat(0x39415a), sx + bw / 2, bh + 0.8, b.position.z));
    sx += bw + 0.35;
    si++;
  }

  // ponte ferroviario + treno Yamanote
  const steel = mat(0x3c465e, { metalness: 0.45, roughness: 0.45 });
  const deck = box(48, 0.35, 2.5, steel, 0, 5.05, -4.6);
  stage.add(deck);
  stage.add(box(48, 0.5, 0.14, steel, 0, 5.55, -3.42));
  stage.add(box(48, 0.5, 0.14, steel, 0, 5.55, -5.78));
  for (const x of [-15, -9, -3, 3, 9, 15]) { // niente pilone centrale davanti a gacha e lottatori
    stage.add(box(0.55, 5.05, 0.55, steel, x, 2.52, -3.75));
    stage.add(box(0.55, 5.05, 0.55, steel, x, 2.52, -5.45));
    stage.add(box(0.4, 0.4, 2.2, steel, x, 4.75, -4.6));
  }
  const makeTrain = (z, dir) => {
    const t = new THREE.Group();
    const bodyMat = mat(0xd7dde6, { metalness: 0.35, roughness: 0.35 });
    const green = mat(0x5aa832, { emissive: 0x1d4d0d, emissiveIntensity: 0.5 });
    const winMat = new THREE.MeshBasicMaterial({ color: 0xffe9a8 });
    for (let car = 0; car < 4; car++) {
      const cx = car * 4.35;
      t.add(box(4.1, 1.55, 1.7, bodyMat, cx, 0, 0));
      t.add(box(4.12, 0.34, 1.74, green, cx, -0.28, 0));
      for (let i = 0; i < 5; i++) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.5), winMat);
        win.position.set(cx - 1.55 + i * 0.78, 0.28, dir > 0 ? 0.87 : -0.87);
        if (dir < 0) win.rotation.y = Math.PI;
        t.add(win);
      }
    }
    t.position.set(dir > 0 ? -30 : 30, 6.05, z);
    stage.add(t);
    return t;
  };
  train = makeTrain(-4.05, 1);
  train2 = makeTrain(-5.2, -1);

  // distributori luminosi, lampioni, coni
  [-8.6, 8.6].forEach((x, i) => {
    const vm = box(0.95, 1.9, 0.65, mat(i ? 0x1848b8 : 0xc81828, { emissive: i ? 0x0a2a66 : 0x660a12, emissiveIntensity: 0.8 }), x, 0.95, -2.9);
    stage.add(vm);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 1.25), new THREE.MeshBasicMaterial({ color: 0xbdf1ff }));
    glass.position.set(x, 1.08, -2.56);
    stage.add(glass);
  });
  for (const x of [-12, -6.5, 6.5, 12]) { // niente lampione centrale davanti ai lottatori
    stage.add(box(0.09, 3.4, 0.09, steel, x, 1.7, 3.15));
    const lamp = sphere(0.17, new THREE.MeshBasicMaterial({ color: 0xffd9a0 }), x, 3.48, 3.15);
    lamp.castShadow = false;
    stage.add(lamp);
  }
  [-5.4, 5.9].forEach((x) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.62, 18), mat(0xff6a1a));
    cone.position.set(x, 0.31, 2.45); cone.castShadow = true;
    stage.add(cone);
    stage.add(box(0.55, 0.06, 0.55, mat(0xe85a10), x, 0.03, 2.45));
  });

  // maid NPC sul marciapiede
  const maidSpots = [[-7.1, -2.8], [-5.6, -3.0], [-4.1, -2.8], [4.1, -2.8], [5.6, -3.0], [7.1, -2.8]]; // 3 per lato, come nel livello originale
  maidSpots.forEach(([x, z], i) => {
    const m = buildMaid(i);
    m.position.set(x, 0, z);
    m.rotation.y = x < 0 ? 0.5 : -0.5;
    stage.add(m);
    maids.push({ group: m, arm: m.userData.arm, phase: i * 1.7 });
  });
}

function buildMaid(i) {
  const g = new THREE.Group();
  const dressColors = [0x1a1a2e, 0x5c1030, 0x10304e, 0x2e1450];
  const dress = mat(dressColors[i % dressColors.length]);
  const white = mat(0xf6f2ea);
  const skin = mat(0xf0b48c);
  const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.72, 20), dress);
  skirt.position.y = 0.52; skirt.castShadow = true; g.add(skirt);
  g.add(capsule(0.21, 0.34, dress, 0, 1.08, 0));
  const apron = box(0.34, 0.5, 0.05, white, 0, 0.88, 0.2); g.add(apron);
  g.add(sphere(0.24, skin, 0, 1.58, 0));
  const hairColors = [0x2a1a20, 0xd95f8f, 0x3a5fbf, 0xe8b13c, 0x7a3a8f, 0x2e7f86];
  g.add(sphere(0.26, mat(hairColors[i % hairColors.length]), 0, 1.66, -0.05, 1, 0.92, 1)); // capelli colorati
  [-0.3, 0.3].forEach((x) => g.add(capsule(0.08, 0.3, mat(hairColors[i % hairColors.length]), x, 1.34, -0.04))); // codini
  const bow = sphere(0.09, mat(0xe84a6e), 0, 1.86, 0.1, 1.6, 0.7, 0.7); g.add(bow);
  g.add(sphere(0.235, skin, 0, 1.57, 0.045)); // viso
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 8, 20, Math.PI), white);
  band.position.set(0, 1.74, 0.02); g.add(band);
  const armL = new THREE.Group(); armL.position.set(-0.27, 1.28, 0);
  armL.add(capsule(0.07, 0.34, skin, 0, -0.24, 0)); armL.rotation.z = 0.35; g.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.27, 1.28, 0);
  armR.add(capsule(0.07, 0.34, skin, 0, -0.24, 0)); armR.rotation.z = -2.5; g.add(armR);
  g.add(capsule(0.08, 0.3, white, -0.13, 0.22, 0));
  g.add(capsule(0.08, 0.3, white, 0.13, 0.22, 0));
  if (i % 3 === 0) {
    // cartello promozionale tenuto in mano
    const board = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.44),
      new THREE.MeshBasicMaterial({ map: signTexture('MAID CAFE', '#5e1038', '#ffb3d9'), side: THREE.DoubleSide }));
    board.position.set(-0.45, 1.05, 0.28); board.rotation.y = 0.35;
    g.add(board);
  }
  g.userData.arm = armR;
  return g;
}

/* ---------- modello lottatore 3D ---------- */
/* Modelli ricreati da zero ispirandosi alle sprite di Akiba Brawlers:
   stessi tratti distintivi (abiti, capelli, accessori), geometria 3D originale. */
function teePrintTexture(kind) {
  return canvasTexture(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    if (kind === 'logo') {
      g.strokeStyle = 'rgba(220,240,225,.92)'; g.lineWidth = 9;
      g.beginPath(); g.arc(128, 118, 72, 0, Math.PI * 2); g.stroke();
      g.fillStyle = 'rgba(220,240,225,.92)';
      g.font = '900 54px Arial'; g.textAlign = 'center';
      g.fillText('B', 128, 138);
      g.font = '700 25px Arial'; g.fillText('AKIBA', 128, 218);
    } else {
      // stampa colorata stile maglia Zechs: robot astratto originale
      g.fillStyle = '#c8402e'; g.fillRect(58, 42, 140, 96);
      g.fillStyle = '#e8b13c'; g.fillRect(78, 62, 100, 56);
      g.fillStyle = '#26324e'; g.fillRect(96, 78, 64, 26);
      g.fillStyle = '#ff5ce1'; g.beginPath(); g.arc(128, 91, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#dfe8f2'; g.font = '900 34px Arial'; g.textAlign = 'center';
      g.fillText('ZECHS', 128, 186);
      g.fillStyle = '#7fd4ff'; g.font = '700 22px Arial';
      g.fillText('COMETA ROSSA', 128, 220);
    }
  });
}
function tattooTexture() {
  return canvasTexture(128, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = 'rgba(38,44,72,.88)'; g.lineWidth = 5;
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.arc(64, 42 + i * 48, 24 - (i % 2) * 7, i, i + 4.2);
      g.stroke();
    }
    g.fillStyle = 'rgba(184,44,74,.85)';
    g.beginPath(); g.arc(64, 118, 13, 0, Math.PI * 2); g.fill();
  });
}

function buildFighterModel(cfg, mirror = false) {
  const c = { ...cfg.colors };
  if (mirror) { c.main = 0x14141c; c.shirt = 0x1c1c26; c.accent = 0xff2a2a; }
  const glossy = cfg.style.outfit === 'bodysuit';
  const mats = {
    main: mat(c.main, glossy ? { roughness: 0.32, metalness: 0.18 } : {}),
    shirt: mat(c.shirt), pants: mat(c.pants),
    skin: mat(c.skin, glossy ? { roughness: 0.3, metalness: 0.15 } : {}),
    hair: mat(c.hair), shoes: mat(c.shoes),
    glove: mat(c.glove ?? c.skin),
    dark: mat(0x11131c), white: mat(0xffffff),
    accent: mat(c.accent, { emissive: c.accent, emissiveIntensity: 0.55 }),
  };
  const root = new THREE.Group();
  const body = new THREE.Group();
  const B = cfg.style.build || 1;
  body.scale.set(B, 1, B);
  root.add(body);

  // ---- torso per outfit ----
  const torso = capsule(0.34, 0.52, mats.main, 0, 1.28, 0);
  torso.scale.set(1.14, 1, 0.78);
  body.add(torso);
  if (cfg.style.outfit === 'blazer') {
    // t-shirt bianca + falde del blazer aperto + risvolti
    body.add(box(0.36, 0.62, 0.1, mats.shirt, 0, 1.3, 0.24));
    [-1, 1].forEach((side) => {
      const flap = box(0.2, 0.72, 0.06, mats.main, side * 0.27, 1.22, 0.25);
      flap.rotation.z = side * 0.1; body.add(flap);
      const lapel = box(0.13, 0.34, 0.05, mat(0x1a3f8f), side * 0.2, 1.52, 0.29);
      lapel.rotation.z = side * -0.42; body.add(lapel);
      body.add(box(0.16, 0.05, 0.04, mats.white, side * 0.3, 1.06, 0.29)); // taschino
    });
    body.add(box(0.64, 0.13, 0.42, mats.dark, 0, 0.94, 0));
    body.add(box(0.17, 0.1, 0.04, mat(0xc8d2e0, { metalness: 0.8, roughness: 0.3 }), 0, 0.94, 0.23));
  } else if (cfg.style.outfit === 'tee-logo' || cfg.style.outfit === 'tee-print') {
    const print = new THREE.Mesh(
      new THREE.PlaneGeometry(0.46, 0.46),
      new THREE.MeshBasicMaterial({ map: teePrintTexture(cfg.style.outfit === 'tee-logo' ? 'logo' : 'print'), transparent: true })
    );
    print.position.set(0, 1.32, 0.285);
    body.add(print);
    body.add(box(0.62, 0.12, 0.4, mats.dark, 0, 0.94, 0));
  } else if (cfg.style.outfit === 'apron') {
    // top verde scoperto sulle spalle + grembiule con tasca e ciondolo rosa
    body.add(sphere(0.3, mats.skin, 0, 1.52, 0.05, 1.15, 0.62, 0.8));
    const apron = box(0.5, 0.78, 0.07, mats.main, 0, 1.12, 0.26);
    apron.rotation.x = 0.06; body.add(apron);
    body.add(box(0.3, 0.2, 0.04, mat(0x2e5228), 0, 0.92, 0.31)); // tasca
    const charm = sphere(0.055, mats.accent, 0.14, 0.98, 0.34, 0.8, 1.35, 0.6);
    body.add(charm);
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.5, 22, 1, true), mats.main);
    skirt.position.y = 0.86; skirt.castShadow = true; body.add(skirt);
    [-1, 1].forEach((side) => body.add(box(0.07, 0.3, 0.04, mats.main, side * 0.17, 1.52, 0.24)));
  } else if (cfg.style.outfit === 'bodysuit') {
    // muscoli definiti sotto la tuta lucida
    [-1, 1].forEach((side) => body.add(sphere(0.19, mats.main, side * 0.18, 1.42, 0.2, 1, 0.85, 0.62)));
    body.add(box(0.05, 0.5, 0.03, mat(0x2c2c3e), 0, 1.18, 0.28));
    body.add(box(0.62, 0.11, 0.4, mats.dark, 0, 0.94, 0));
  }

  // ---- testa ----
  const head = new THREE.Group();
  head.position.set(0, 1.86, 0);
  body.add(head);
  const masked = cfg.style.hair === 'mask';
  head.add(sphere(0.3, mats.skin, 0, 0, 0, 0.94, 1.08, 0.96));
  if (!masked) {
    head.add(sphere(0.07, mats.skin, 0, -0.05, 0.29));
    head.add(sphere(0.075, mats.skin, -0.29, 0, 0));
    head.add(sphere(0.075, mats.skin, 0.29, 0, 0));
    [-0.11, 0.11].forEach((x) => {
      head.add(sphere(0.045, mats.white, x, 0.05, 0.265));
      head.add(sphere(0.024, mats.accent, x, 0.05, 0.3));
      const brow = box(0.14, 0.035, 0.03, mats.hair, x, 0.16, 0.28);
      brow.rotation.z = x < 0 ? -0.25 : 0.25;
      head.add(brow);
    });
    const grin = cfg.id !== 'zechs';
    head.add(box(grin ? 0.2 : 0.13, 0.035, 0.03, grin ? mats.white : mats.dark, 0, -0.19, 0.275));
    if (cfg.id === 'sciascillo' || cfg.id === 'bass') {
      // barba corta / stubble
      head.add(sphere(0.26, mat(0x4a3428), 0, -0.24, 0.08, 0.9, 0.62, 0.82));
      head.add(sphere(0.2, mats.skin, 0, -0.13, 0.16, 0.95, 0.72, 0.8));
      head.add(box(0.19, 0.035, 0.03, mats.white, 0, -0.19, 0.29));
    }
  } else {
    // maschera Enigmimmo: occhi e ghigno bianchi luminosi
    [-0.11, 0.11].forEach((x) => {
      const eye = sphere(0.055, new THREE.MeshBasicMaterial({ color: 0xffffff }), x, 0.07, 0.27, 1.25, 0.62, 0.5);
      eye.rotation.z = x < 0 ? 0.35 : -0.35;
      head.add(eye);
    });
    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.13, 0.028, 8, 24, Math.PI * 0.85),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    smile.position.set(0, -0.1, 0.27);
    smile.rotation.z = Math.PI * 1.07;
    head.add(smile);
  }

  // ---- capelli per personaggio ----
  const facePlate = () => {
    head.add(sphere(0.29, mats.skin, 0, -0.02, 0.055, 0.92, 1.02, 0.92));
    [-0.11, 0.11].forEach((x) => {
      head.add(sphere(0.045, mats.white, x, 0.05, 0.285));
      head.add(sphere(0.024, mats.accent, x, 0.05, 0.32));
    });
    head.add(box(0.19, 0.035, 0.03, mats.white, 0, -0.19, 0.29));
  };
  if (cfg.style.hair === 'short') {
    head.add(sphere(0.315, mats.hair, 0, 0.14, -0.05, 0.98, 0.8, 0.98));
    const quiff = sphere(0.2, mats.hair, 0.05, 0.3, 0.1, 1.25, 0.55, 0.95);
    quiff.rotation.z = -0.18; head.add(quiff);
    [-0.27, 0.27].forEach((x) => head.add(capsule(0.07, 0.14, mats.hair, x, 0.02, -0.02)));
    facePlate();
  } else if (cfg.style.hair === 'long') {
    head.add(sphere(0.335, mats.hair, 0, 0.1, -0.1, 1.04, 1.06, 1));
    facePlate();
    [-0.31, 0.31].forEach((x) => {
      head.add(capsule(0.115, 0.46, mats.hair, x, -0.34, -0.05));
      head.add(capsule(0.09, 0.3, mats.hair, x * 0.92, -0.52, 0.08));
    });
    head.add(capsule(0.22, 0.44, mats.hair, 0, -0.36, -0.24));
    const sweep = sphere(0.2, mats.hair, -0.1, 0.28, 0.12, 1.3, 0.5, 0.9);
    sweep.rotation.z = 0.3; head.add(sweep);
  } else if (cfg.style.hair === 'braid') {
    head.add(sphere(0.325, mats.hair, 0, 0.12, -0.07, 1, 0.95, 1));
    facePlate();
    // frangia + ciocche laterali
    head.add(sphere(0.24, mats.hair, 0, 0.24, 0.14, 1.15, 0.55, 0.8));
    [-0.29, 0.29].forEach((x) => head.add(capsule(0.085, 0.3, mats.hair, x, -0.2, 0.02)));
    // treccia lunga sulla schiena: sfere alternate
    for (let i = 0; i < 7; i++) {
      const seg = sphere(0.11 - i * 0.008, mats.hair, (i % 2 ? 0.055 : -0.055), -0.18 - i * 0.17, -0.3 - Math.sin(i * 0.7) * 0.04);
      head.add(seg);
    }
    head.add(sphere(0.06, mats.accent, 0, -1.36, -0.32)); // elastico rosa
  }
  if (cfg.style.beard) {
    head.add(sphere(0.27, mats.hair, 0, -0.24, 0.1, 0.92, 0.8, 0.85));
    head.add(sphere(0.16, mats.skin, 0, -0.1, 0.2, 1, 0.8, 0.8));
    head.add(box(0.3, 0.07, 0.06, mats.hair, 0, -0.16, 0.27));
    head.add(sphere(0.13, mats.hair, 0, -0.42, 0.14, 0.85, 1.15, 0.8)); // pizzetto
  }
  if (cfg.style.glasses) {
    [-0.13, 0.13].forEach((x) => {
      const lens = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.02, 8, 24), mats.dark);
      lens.position.set(x, 0.05, 0.305);
      head.add(lens);
      const glass = new THREE.Mesh(
        new THREE.CircleGeometry(0.095, 24),
        new THREE.MeshBasicMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.22 })
      );
      glass.position.set(x, 0.05, 0.3);
      head.add(glass);
    });
    head.add(box(0.08, 0.03, 0.03, mats.dark, 0, 0.08, 0.305));
    head.add(box(0.03, 0.03, 0.3, mats.dark, -0.25, 0.08, 0.15));
    head.add(box(0.03, 0.03, 0.3, mats.dark, 0.25, 0.08, 0.15));
  }
  if (cfg.style.earring) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 8, 20), mat(0xc8d2e0, { metalness: 0.8, roughness: 0.25 }));
    ring.position.set(0.31, -0.1, 0);
    ring.rotation.y = Math.PI / 2;
    head.add(ring);
  }

  // ---- braccia: maniche, tatuaggi/fasce, guanti ----
  const makeArm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(0.44 * side, 1.52, 0);
    const sleeveMat = cfg.style.outfit === 'apron' ? mats.skin : mats.main;
    shoulder.add(sphere(0.185, sleeveMat, 0, 0.02, 0));
    shoulder.add(capsule(0.125, 0.28, cfg.style.outfit === 'blazer' ? mats.main : mats.skin, 0, -0.26, 0));
    if (cfg.style.outfit === 'tee-logo' || cfg.style.outfit === 'tee-print') {
      shoulder.add(capsule(0.145, 0.12, mats.main, 0, -0.13, 0)); // manica corta
    }
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.52, 0);
    let forearmMat = mats.skin;
    if (cfg.id === 'bass') forearmMat = mats.glove; // fasce bianche
    if (cfg.id === 'momo') {
      forearmMat = new THREE.MeshStandardMaterial({ map: tattooTexture(), roughness: 0.7 });
      mats['tattoo' + side] = forearmMat;
    }
    if (masked) forearmMat = mats.main;
    elbow.add(capsule(0.1, 0.26, forearmMat, 0, -0.22, 0));
    if (cfg.id === 'bass') {
      [-0.12, -0.24, -0.36].forEach((y) => {
        const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.022, 8, 18), mat(0xcfc6b2));
        wrap.position.y = y; wrap.rotation.x = Math.PI / 2; elbow.add(wrap);
      });
    }
    const fist = sphere(0.135, mats.glove, 0, -0.47, 0.02);
    elbow.add(fist);
    if (cfg.id === 'sciascillo' || cfg.id === 'zechs') {
      // guanto senza dita: nocche scoperte
      elbow.add(sphere(0.09, mats.skin, 0, -0.53, 0.07, 1.1, 0.7, 0.9));
    }
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.035, 8, 18), mats.accent);
    cuff.position.set(0, -0.37, 0); cuff.rotation.x = Math.PI / 2;
    elbow.add(cuff);
    shoulder.add(elbow);
    body.add(shoulder);
    return { shoulder, elbow, fist };
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);

  // ---- gambe: jeans / baggy / cargo / leggings / tuta, scarpe o stivali ----
  const makeLeg = (side) => {
    const hip = new THREE.Group();
    hip.position.set(0.2 * side, 0.98, 0);
    const baggy = cfg.id === 'bass' || cfg.id === 'zechs';
    hip.add(capsule(baggy ? 0.17 : 0.145, 0.3, mats.pants, 0, -0.26, 0));
    if (cfg.id === 'zechs') hip.add(box(0.16, 0.2, 0.08, mat(0x22262f), side * 0.14, -0.3, 0.1)); // tasca cargo
    const knee = new THREE.Group();
    knee.position.set(0, -0.52, 0);
    knee.add(capsule(baggy ? 0.14 : 0.115, 0.28, mats.pants, 0, -0.22, 0));
    if (cfg.style.boots) {
      knee.add(capsule(0.13, 0.16, mats.shoes, 0, -0.34, 0)); // gambale
      knee.add(box(0.21, 0.15, 0.42, mats.shoes, 0, -0.45, 0.09));
      knee.add(box(0.22, 0.06, 0.43, mats.dark, 0, -0.52, 0.09));
    } else {
      knee.add(box(0.2, 0.13, 0.38, mats.shoes, 0, -0.44, 0.08));
      knee.add(box(0.21, 0.05, 0.39, mats.white, 0, -0.5, 0.08));
      if (cfg.id === 'bass') knee.add(box(0.21, 0.04, 0.1, mats.white, 0, -0.4, 0.24));
    }
    hip.add(knee);
    body.add(hip);
    return { hip, knee };
  };
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  const blob = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 28),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false })
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.02;
  root.add(blob);

  return { root, body, head, armL, armR, legL, legR, mats: Object.values(mats), accentMat: mats.accent, blob, baseScale: B };
}


/* proiettili speciali 3D */
function buildProjectile(kind, accent) {
  const g = new THREE.Group();
  if (kind === 'cart') {
    g.add(box(0.42, 0.52, 0.12, mat(0x3a3f4a)));
    g.add(box(0.32, 0.34, 0.03, mat(0xffcf2e, { emissive: 0x8a5c00, emissiveIntensity: 0.7 }), 0, 0.04, 0.07));
    g.add(box(0.32, 0.08, 0.03, mat(0xc40018, { emissive: 0x66000c, emissiveIntensity: 0.7 }), 0, -0.18, 0.07));
  } else if (kind === 'emil') {
    g.add(sphere(0.36, mat(0xf2eee2), 0, 0, 0, 1, 1.12, 0.92));
    [-0.13, 0.13].forEach((x) => g.add(sphere(0.07, mat(0x111111), x, 0.08, 0.3, 1, 1.5, 0.5)));
    g.add(sphere(0.09, mat(0x111111), 0, -0.16, 0.3, 1.4, 0.55, 0.5));
    const glow = new THREE.PointLight(0xa35cff, 9, 4); g.add(glow);
  } else if (kind === 'tank') {
    // Renault FT in miniatura: scafo, cingoli, torretta, cannone
    const olive = mat(0x5a6638, { roughness: 0.55, metalness: 0.25 });
    g.add(box(0.95, 0.34, 0.52, olive, 0, 0.05, 0));
    [-0.29, 0.29].forEach((z) => {
      g.add(box(1.05, 0.3, 0.14, mat(0x2c2c26), 0, -0.18, z));
      [-0.36, -0.12, 0.12, 0.36].forEach((x) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 14), mat(0x454a38));
        wheel.rotation.x = Math.PI / 2; wheel.position.set(x, -0.18, z); g.add(wheel);
      });
    });
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.3, 10), olive);
    turret.position.set(-0.05, 0.36, 0); turret.castShadow = true; g.add(turret);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.62, 10), mat(0x33382a, { metalness: 0.5 }));
    barrel.rotation.z = Math.PI / 2; barrel.position.set(0.42, 0.38, 0); g.add(barrel);
    g.add(sphere(0.09, mat(0xe8b13c, { emissive: 0x8a5c00, emissiveIntensity: 0.8 }), 0.76, 0.38, 0));
    const glow = new THREE.PointLight(0xe8b13c, 7, 3.5); g.add(glow);
  } else if (kind === 'letter') {
    // lettera minatoria: busta bianca, sigillo rosso, francobollo
    g.add(box(0.62, 0.42, 0.05, mat(0xf4efe2), 0, 0, 0));
    const flap = box(0.62, 0.24, 0.02, mat(0xe2dac6), 0, 0.1, 0.035);
    flap.rotation.x = 0.18; g.add(flap);
    g.add(sphere(0.085, mat(0xb81c24, { emissive: 0x66000c, emissiveIntensity: 0.7 }), 0, -0.02, 0.05, 1, 1, 0.55));
    g.add(box(0.13, 0.16, 0.02, mat(0x3a5fbf), 0.2, 0.11, 0.04));
    g.add(box(0.3, 0.035, 0.02, mat(0x333a48), -0.08, -0.13, 0.04));
    const glow = new THREE.PointLight(0xffffff, 6, 3.5); g.add(glow);
  } else { // zaku / cometa rossa
    g.add(sphere(0.38, mat(0xb81c24, { metalness: 0.3, roughness: 0.4 }), 0, 0, 0, 1, 0.94, 0.96));
    g.add(box(0.1, 0.34, 0.08, mat(0xd8dde6, { metalness: 0.5 }), 0, 0.44, 0.1)); // cresta
    g.add(sphere(0.09, new THREE.MeshBasicMaterial({ color: 0xff5ce1 }), 0, 0.05, 0.35));
    g.add(box(0.34, 0.16, 0.14, mat(0x7a1018), 0, -0.24, 0.24));
    const glow = new THREE.PointLight(0xff4030, 11, 4.5); g.add(glow);
  }
  const trail = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 0.9, 14),
    new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.4 })
  );
  trail.rotation.z = Math.PI / 2;
  trail.position.x = -0.7;
  g.add(trail);
  g.userData.trail = trail;
  return g;
}

/* ---------- audio sintetizzato ---------- */
let audioCtx = null, muted = false, musicTimer = null, musicStep = 0;
function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* niente audio */ }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}
function beep(freq, dur, type = 'square', vol = 0.08, slide = 0) {
  if (!audioCtx || muted) return;
  const t = audioCtx.currentTime;
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(audioCtx.destination);
  o.start(t); o.stop(t + dur);
}
const sfx = {
  punch: () => beep(160, 0.12, 'square', 0.11, -90),
  kick: () => beep(110, 0.16, 'square', 0.13, -60),
  block: () => beep(320, 0.08, 'triangle', 0.08),
  special: () => beep(520, 0.32, 'sawtooth', 0.07, 620),
  jump: () => beep(280, 0.14, 'sine', 0.05, 240),
  ko: () => { beep(392, 0.22, 'square', 0.1); setTimeout(() => beep(262, 0.4, 'square', 0.1), 180); },
  select: () => beep(660, 0.1, 'square', 0.07, 220),
};
function startMusic() {
  if (musicTimer || !audioCtx) return;
  const bassLine = [110, 110, 131, 110, 98, 98, 147, 131];
  const arp = [440, 554, 659, 554, 587, 659, 880, 659];
  musicTimer = setInterval(() => {
    if (muted || document.hidden) return;
    beep(bassLine[musicStep % 8], 0.16, 'triangle', 0.045);
    if (musicStep % 2 === 0) beep(arp[(musicStep / 2) % 8], 0.12, 'square', 0.018);
    musicStep++;
  }, 210);
}

/* ---------- particelle d'impatto ---------- */
const particles = [];
function spawnSparks(x, y, color, n = 16) {
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.07, 0.07),
      new THREE.MeshBasicMaterial({ color, transparent: true })
    );
    m.position.set(x, y, 0.3);
    scene.add(m);
    particles.push({
      mesh: m, life: 0.42,
      vx: (Math.random() - 0.5) * 5.2, vy: Math.random() * 3.6, vz: (Math.random() - 0.5) * 2.4,
    });
  }
}
function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    p.vy -= 9 * dt;
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.y += p.vy * dt;
    p.mesh.position.z += p.vz * dt;
    p.mesh.rotation.x += dt * 9; p.mesh.rotation.y += dt * 7;
    p.mesh.material.opacity = clamp(p.life / 0.42, 0, 1);
    if (p.life <= 0) { scene.remove(p.mesh); particles.splice(i, 1); }
  }
}

/* ---------- lottatore (logica + posa) ---------- */
const BOUND = 7.3;
class Fighter {
  constructor(cfg, x, facing, isCPU, mirror = false) {
    this.cfg = cfg; this.isCPU = isCPU; this.mirror = mirror;
    this.model = buildFighterModel(cfg, mirror);
    scene.add(this.model.root);
    this.reset(x, facing);
    this.wins = 0;
    this.walkPhase = Math.random() * 6;
    this.aiT = 0; this.aiMove = 0; this.aiBlockT = 0;
  }
  reset(x, facing) {
    this.x = x; this.y = 0; this.vy = 0; this.facing = facing;
    this.hp = 100; this.energy = 35;
    this.attack = null; this.cooldown = 0; this.hitT = 0; this.blocking = false;
    this.crouch = false; this.moving = 0; this.dead = false; this.deadT = 0; this.confusedT = 0;
    this.flashT = 0;
  }
  dispose() { scene.remove(this.model.root); }
  get busy() { return !!this.attack || this.hitT > 0 || this.dead; }
  startAttack(type) {
    if (this.busy || this.cooldown > 0) return false;
    const data = {
      punch: { dur: 0.34, hitAt: 0.15, range: 1.45, dmg: this.cfg.punchDmg, cd: 0.12 },
      kick: { dur: 0.5, hitAt: 0.26, range: 1.75, dmg: this.cfg.kickDmg, cd: 0.22 },
      special: { dur: 0.55, hitAt: 0.3, range: 0, dmg: this.cfg.specialDmg, cd: 0.3 },
    }[type];
    if (type === 'special') {
      if (this.energy < 35 || this.y > 0) return false;
      this.energy -= 35;
    }
    this.attack = { type, t: 0, hitDone: false, ...data };
    return true;
  }
  takeHit(dmg, fromX, label) {
    if (this.dead) return 'dead';
    const blocked = this.blocking && this.y === 0;
    const real = blocked ? 1 : dmg;
    this.hp = Math.max(0, this.hp - real);
    this.energy = clamp(this.energy + (blocked ? 4 : 9), 0, 100);
    this.flashT = blocked ? 0.08 : 0.16;
    const dir = Math.sign(this.x - fromX) || 1;
    this.x = clamp(this.x + dir * (blocked ? 0.22 : 0.42), -BOUND, BOUND);
    if (!blocked) {
      const armored = this.attack && this.attack.type === 'special' && !this.attack.hitDone;
      if (!armored) {
        this.hitT = 0.34;
        this.attack = null;
      }
      if (this.hp <= 0) { this.dead = true; this.deadT = 0; }
    }
    spawnSparks(this.x - dir * 0.3, 1.45 + this.y, blocked ? 0x38d6ff : 0xffd83d, blocked ? 10 : 18);
    if (label) showHitLabel(blocked ? 'PARATA!' : label);
    return blocked ? 'blocked' : 'hit';
  }
  update(dt, input, opponent, canAct) {
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.hitT = Math.max(0, this.hitT - dt);
    this.flashT = Math.max(0, this.flashT - dt);
    this.confusedT = Math.max(0, (this.confusedT || 0) - dt);
    if (this.dead) this.deadT += dt;
    this.energy = clamp(this.energy + dt * 2.2, 0, 100);

    if (!this.dead && opponent) {
      const d = opponent.x - this.x;
      if (Math.abs(d) > 0.05 && this.y === 0 && !this.attack) this.facing = Math.sign(d);
    }

    if (this.confusedT > 0 && input) {
      input = { ...input, left: input.right, right: input.left, punch: input.kick, kick: input.punch };
    }
    this.moving = 0;
    this.blocking = false;
    this.crouch = false;
    if (canAct && !this.busy) {
      if (input.block && this.y === 0) { this.blocking = true; this.crouch = true; }
      else {
        if (input.left) this.moving = -1;
        if (input.right) this.moving = 1;
        if (this.moving) {
          // camminare indietro = parata pronta
          if (this.moving !== this.facing && this.y === 0) this.blocking = true;
          this.x = clamp(this.x + this.moving * this.cfg.speed * dt, -BOUND, BOUND);
          this.walkPhase += dt * 10;
        }
        if (input.jump && this.y === 0) { this.vy = 8.4; sfx.jump(); }
        if (input.punch) this.startAttack('punch');
        else if (input.kick) this.startAttack('kick');
        else if (input.special && this.startAttack('special')) { sfx.special(); showHitLabel(this.cfg.specialName.toUpperCase() + '!'); }
      }
    }

    // gravità
    if (this.y > 0 || this.vy > 0) {
      this.y += this.vy * dt;
      this.vy -= 23 * dt;
      if (this.y <= 0) { this.y = 0; this.vy = 0; }
    }

    // attacco in corso: risoluzione del colpo
    if (this.attack) {
      const a = this.attack;
      a.t += dt;
      if (!a.hitDone && a.t >= a.hitAt) {
        a.hitDone = true;
        if (a.type === 'special') {
          spawnProjectile(this);
        } else if (opponent && !opponent.dead) {
          const dist = Math.abs(opponent.x - this.x);
          const inFront = Math.sign(opponent.x - this.x) === this.facing || dist < 0.5;
          const heightOk = opponent.y < 1.25;
          if (inFront && dist <= a.range && heightOk) {
            const res = opponent.takeHit(a.dmg, this.x, a.type === 'punch' ? 'PUGNO!' : 'CALCIO!');
            this.energy = clamp(this.energy + 8, 0, 100);
            if (res === 'blocked') sfx.block(); else if (a.type === 'punch') sfx.punch(); else sfx.kick();
            shake = Math.max(shake, res === 'blocked' ? 0.05 : 0.13);
          }
        }
      }
      if (a.t >= a.dur) { this.attack = null; this.cooldown = a.cd; }
    }
    this.pose(dt);
  }
  pose(dt) {
    const m = this.model;
    const t = performance.now() / 1000;
    m.root.position.set(this.x, this.y, 0);
    m.root.rotation.y = this.facing * 1.12;
    m.blob.position.y = 0.02 - this.y;
    m.blob.scale.setScalar(clamp(1 - this.y * 0.16, 0.45, 1));
    m.blob.material.opacity = clamp(0.34 - this.y * 0.07, 0.1, 0.34);

    // flash da colpo
    const flash = this.flashT > 0;
    m.mats.forEach((mm) => {
      if (mm.emissive) {
        if (flash) { mm.emissive.setHex(0xff2222); mm.emissiveIntensity = 0.38; }
        else if (mm === m.accentMat) { mm.emissive.setHex(this.cfg.colors.accent); mm.emissiveIntensity = 0.55; }
        else { mm.emissiveIntensity = 0; }
      }
    });

    // posa base / idle
    const bob = Math.sin(t * 3.2 + this.walkPhase) * 0.035;
    m.body.position.y = bob;
    m.body.rotation.set(0, 0, 0);
    m.body.scale.y = 1;
    m.head.rotation.set(0, 0, 0);
    const guard = (arm, side) => {
      arm.shoulder.rotation.set(-0.85, 0, side * 0.38);
      arm.elbow.rotation.set(-1.65, 0, 0);
    };
    guard(m.armL, -1); guard(m.armR, 1);
    m.armL.shoulder.rotation.x = -0.7 + Math.sin(t * 3.2) * 0.07;
    m.armR.shoulder.rotation.x = -0.95 - Math.sin(t * 3.2) * 0.07;
    m.legL.hip.rotation.set(0.22, 0, 0.1); m.legL.knee.rotation.x = 0.3;
    m.legR.hip.rotation.set(-0.28, 0, -0.1); m.legR.knee.rotation.x = 0.42;

    if (this.moving && this.y === 0) {
      const s = Math.sin(this.walkPhase);
      m.legL.hip.rotation.x = s * 0.75; m.legL.knee.rotation.x = Math.max(0, -s) * 0.9 + 0.12;
      m.legR.hip.rotation.x = -s * 0.75; m.legR.knee.rotation.x = Math.max(0, s) * 0.9 + 0.12;
      m.body.position.y = Math.abs(Math.cos(this.walkPhase)) * 0.07;
      m.body.rotation.x = 0.1;
    }
    if (this.y > 0) {
      m.legL.hip.rotation.x = -0.85; m.legL.knee.rotation.x = 1.25;
      m.legR.hip.rotation.x = 0.35; m.legR.knee.rotation.x = 0.55;
      m.armL.shoulder.rotation.set(-2.4, 0, -0.7);
      m.armR.shoulder.rotation.set(-0.5, 0, 0.9);
      m.body.rotation.x = -0.08;
    }
    if (this.crouch) {
      m.body.position.y = -0.34;
      m.body.scale.y = 0.82;
      m.legL.hip.rotation.x = -1.5; m.legL.knee.rotation.x = 1.9;
      m.legR.hip.rotation.x = -0.7; m.legR.knee.rotation.x = 1.7;
    }
    if (this.blocking) {
      m.armL.shoulder.rotation.set(-1.25, 0, -0.12); m.armL.elbow.rotation.x = -2.15;
      m.armR.shoulder.rotation.set(-1.25, 0, 0.12); m.armR.elbow.rotation.x = -2.15;
      m.body.rotation.x = 0.14;
    }
    if (this.attack) {
      const a = this.attack;
      const p = clamp(a.t / a.dur, 0, 1);
      const strike = Math.sin(Math.min(p * 1.25, 1) * Math.PI);
      if (a.type === 'punch') {
        m.armR.shoulder.rotation.set(-1.55 * strike - 0.2, 0, 0.05);
        m.armR.elbow.rotation.x = -0.12 * strike - 0.25;
        m.body.rotation.y = -0.42 * strike;
        m.body.position.z = 0.16 * strike;
      } else if (a.type === 'kick') {
        m.legR.hip.rotation.x = -1.5 * strike;
        m.legR.knee.rotation.x = 0.08;
        m.body.rotation.x = -0.3 * strike;
        m.body.rotation.y = 0.35 * strike;
        m.armL.shoulder.rotation.set(0.5 * strike, 0, -0.9);
        m.armR.shoulder.rotation.set(-1.3 * strike, 0, 0.7);
        m.body.position.y += 0.1 * strike;
      } else if (a.type === 'special') {
        m.armL.shoulder.rotation.set(-1.5 * strike, 0, -0.18);
        m.armR.shoulder.rotation.set(-1.5 * strike, 0, 0.18);
        m.armL.elbow.rotation.x = -0.15; m.armR.elbow.rotation.x = -0.15;
        m.body.rotation.x = 0.22 * strike;
        m.head.rotation.x = -0.18 * strike;
      }
    }
    if (this.hitT > 0 && !this.dead) {
      const k = this.hitT / 0.34;
      m.body.rotation.x = -0.38 * k;
      m.head.rotation.x = -0.4 * k;
      m.armL.shoulder.rotation.set(0.6 * k, 0, -1.0);
      m.armR.shoulder.rotation.set(0.6 * k, 0, 1.0);
      m.body.position.z = -0.14 * k;
    }
    if (this.dead) {
      const k = clamp(this.deadT * 2.4, 0, 1);
      const ease = 1 - Math.pow(1 - k, 3);
      m.body.rotation.x = -1.42 * ease;
      m.body.position.y = -0.55 * ease + Math.sin(Math.min(this.deadT * 3, Math.PI)) * 0.08;
      m.body.position.z = -0.75 * ease;
      m.armL.shoulder.rotation.set(0.4, 0, -1.5);
      m.armR.shoulder.rotation.set(0.4, 0, 1.5);
      m.legL.hip.rotation.x = 0.15; m.legR.hip.rotation.x = -0.1;
      m.head.rotation.x = 0.3;
    }
    if (this.confusedT > 0 && !this.dead) {
      m.head.rotation.z = Math.sin(t * 9) * 0.22;
      m.body.rotation.z = Math.sin(t * 7) * 0.06;
    }
    // vincitore: braccia in alto
    if (game.phase === 'matchEnd' && !this.dead && this === game.roundWinner) {
      m.armL.shoulder.rotation.set(-2.9, 0, -0.45);
      m.armR.shoulder.rotation.set(-2.9, 0, 0.45);
      m.armL.elbow.rotation.x = -0.25; m.armR.elbow.rotation.x = -0.25;
      m.body.position.y = Math.abs(Math.sin(t * 5)) * 0.14;
    }
  }
}

/* ---------- proiettili ---------- */
const projectiles = [];
function spawnProjectile(owner) {
  const mesh = buildProjectile(owner.cfg.projectile, owner.cfg.colors.accent);
  const kind = owner.cfg.projectile;
  mesh.position.set(owner.x + owner.facing * 0.85, kind === 'tank' ? 0.48 : 1.35, 0.15);
  mesh.rotation.y = owner.facing > 0 ? 0.5 : Math.PI - 0.5;
  if (owner.facing < 0) mesh.userData.trail.position.x = 0.7;
  scene.add(mesh);
  projectiles.push({ mesh, owner, kind, vx: owner.facing * (kind === 'tank' ? 4.6 : kind === 'letter' ? 6.4 : 7.6), dmg: owner.cfg.specialDmg, life: 3.2 });
}
function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.life -= dt;
    p.mesh.position.x += p.vx * dt;
    if (p.kind === 'tank') {
      p.mesh.position.y = 0.48 + Math.abs(Math.sin(performance.now() / 70)) * 0.02;
      p.mesh.rotation.y = p.vx > 0 ? 0 : Math.PI;
    } else if (p.kind === 'letter') {
      p.mesh.rotation.z = Math.sin(performance.now() / 130) * 0.45;
      p.mesh.rotation.y = Math.sin(performance.now() / 170) * 0.7;
      p.mesh.position.y = 1.35 + Math.sin(performance.now() / 110) * 0.16;
    } else {
      p.mesh.rotation.z -= Math.sign(p.vx) * dt * 6;
      p.mesh.position.y = 1.35 + Math.sin(performance.now() / 90) * 0.05;
    }
    const target = p.owner === game.p1 ? game.p2 : game.p1;
    let done = p.life <= 0 || Math.abs(p.mesh.position.x) > 11;
    if (!done && target && !target.dead && game.phase === 'fight') {
      if (Math.abs(target.x - p.mesh.position.x) < 0.58 && target.y < 1.05) {
        const res = target.takeHit(p.dmg, p.owner.x, p.kind === 'letter' ? 'CONFUSO! Comandi invertiti!' : p.owner.cfg.specialName.toUpperCase() + '!');
        if (p.kind === 'letter' && res === 'hit') target.confusedT = 3;
        if (res === 'blocked') sfx.block(); else sfx.kick();
        shake = Math.max(shake, 0.16);
        done = true;
      }
    }
    if (done) { scene.remove(p.mesh); projectiles.splice(i, 1); }
  }
}

/* ---------- input ---------- */
const keys = {};
const pressed = {};
window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) e.preventDefault();
  if (!keys[e.code]) pressed[e.code] = true;
  keys[e.code] = true;
  ensureAudio();
  if (e.code === 'KeyM') muted = !muted;
  if ((e.code === 'Enter' || e.code === 'Space') && game.screen === 'title') showSelect();
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });
const touchInput = { left: false, right: false, jump: false, block: false, punch: false, kick: false, special: false };
document.querySelectorAll('#touch button').forEach((btn) => {
  const k = btn.dataset.key;
  const on = (e) => { e.preventDefault(); ensureAudio(); touchInput[k] = true; };
  const off = (e) => { e.preventDefault(); touchInput[k] = false; };
  btn.addEventListener('pointerdown', on);
  btn.addEventListener('pointerup', off);
  btn.addEventListener('pointercancel', off);
  btn.addEventListener('pointerleave', off);
});
function playerInput() {
  const inp = {
    left: !!(keys.KeyA || keys.ArrowLeft || touchInput.left),
    right: !!(keys.KeyD || keys.ArrowRight || touchInput.right),
    jump: !!(pressed.KeyW || pressed.ArrowUp || touchInput.jump),
    block: !!(keys.KeyS || keys.ArrowDown || touchInput.block),
    punch: !!(pressed.KeyJ || pressed.KeyF || touchInput.punch),
    kick: !!(pressed.KeyK || pressed.KeyG || touchInput.kick),
    special: !!(pressed.KeyL || pressed.KeyH || touchInput.special),
  };
  // i pulsanti touch d'attacco valgono una volta per tocco
  touchInput.punch = touchInput.kick = touchInput.special = touchInput.jump = false;
  return inp;
}

/* CPU leggibile: decisioni a intervalli, non probabilità per frame */
function cpuInput(dt) {
  const cpu = game.p2, foe = game.p1;
  const inp = { left: false, right: false, jump: false, block: false, punch: false, kick: false, special: false };
  if (!cpu || !foe || cpu.dead) return inp;
  const dist = Math.abs(foe.x - cpu.x);
  const toward = Math.sign(foe.x - cpu.x) || 1;
  cpu.aiT -= dt;
  cpu.aiBlockT = Math.max(0, cpu.aiBlockT - dt);

  const incoming = projectiles.some((p) => p.owner === foe && Math.abs(p.mesh.position.x - cpu.x) < 2.6 && Math.sign(p.vx) === Math.sign(cpu.x - p.mesh.position.x));
  const foeAttacking = foe.attack && dist < 2.1;
  if ((incoming && Math.random() < 0.75) || (foeAttacking && Math.random() < 0.4)) cpu.aiBlockT = 0.42;
  if (cpu.aiBlockT > 0) { inp.block = true; return inp; }

  if (cpu.aiT <= 0) {
    cpu.aiT = 0.34 + Math.random() * 0.3;
    const r = Math.random();
    if (dist > 3.4) {
      cpu.aiMove = toward;
      if (cpu.energy >= 35 && r < 0.34) inp.special = true;
      else if (r > 0.92) inp.jump = true;
    } else if (dist > 1.55) {
      cpu.aiMove = r < 0.82 ? toward : 0;
      if (cpu.energy >= 35 && r > 0.9) inp.special = true;
    } else {
      cpu.aiMove = r < 0.18 ? -toward : 0;
      if (r < 0.5) inp.punch = true;
      else if (r < 0.78) inp.kick = true;
      else if (r < 0.86) inp.jump = true;
      else cpu.aiBlockT = 0.35;
    }
  }
  if (cpu.aiMove < 0) inp.left = true;
  if (cpu.aiMove > 0) inp.right = true;
  if (inp.jump && dist > 1.2) { inp.left = toward < 0; inp.right = toward > 0; }
  return inp;
}

/* ---------- stato gioco / UI ---------- */
const game = {
  screen: 'title', phase: 'menu', phaseT: 0,
  p1: null, p2: null, round: 1, timer: 99, roundWinner: null,
  selected: CHARACTERS[0],
};
let shake = 0;
let demoA = null, demoB = null;

function announce(text, ms = 900) {
  const el = $('announce');
  el.textContent = text;
  el.classList.remove('hidden');
  el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  clearTimeout(announce._t);
  announce._t = setTimeout(() => el.classList.add('hidden'), ms);
}
let hitLabelT = null;
function showHitLabel(text) {
  const el = $('hit-label');
  el.textContent = text;
  el.classList.remove('hidden');
  clearTimeout(hitLabelT);
  hitLabelT = setTimeout(() => el.classList.add('hidden'), 850);
}
function setScreen(name) {
  game.screen = name;
  $('title-screen').classList.toggle('hidden', name !== 'title');
  $('select-screen').classList.toggle('hidden', name !== 'select');
  $('end-screen').classList.toggle('hidden', name !== 'end');
  const fighting = name === 'fight';
  $('hud').classList.toggle('hidden', !fighting);
  $('touch').classList.toggle('hidden', !fighting);
}
function clearFighters() {
  [game.p1, game.p2, demoA, demoB].forEach((f) => { if (f) f.dispose(); });
  game.p1 = game.p2 = demoA = demoB = null;
  projectiles.forEach((p) => scene.remove(p.mesh));
  projectiles.length = 0;
}
function makeDemo() {
  clearFighters();
  demoA = new Fighter(CHARACTERS[0], -2.3, 1, false);
  demoB = new Fighter(CHARACTERS[2], 2.3, -1, true);
  game.phase = 'menu';
}
function showSelect() {
  ensureAudio(); startMusic(); sfx.select();
  setScreen('select');
}
function startMatch(cfg) {
  ensureAudio(); startMusic(); sfx.select();
  game.selected = cfg;
  clearFighters();
  const others = CHARACTERS.filter((c) => c.id !== cfg.id);
  const cpuCfg = others[Math.floor(Math.random() * others.length)];
  game.p1 = new Fighter(cfg, -2.6, 1, false);
  game.p2 = new Fighter(cpuCfg, 2.6, -1, true);
  game.round = 1;
  $('name-p1').textContent = cfg.name;
  $('name-p2').textContent = cpuCfg.name + ' · CPU';
  setScreen('fight');
  startRound();
}
function startRound() {
  game.p1.reset(-2.6, 1);
  game.p2.reset(2.6, -1);
  game.timer = 99;
  game.roundWinner = null;
  game.phase = 'intro';
  game.phaseT = 0;
  announce('ROUND ' + game.round, 950);
  beep(523, 0.16, 'square', 0.08);
  updateHUD();
}
function endRound(winner, reason) {
  game.roundWinner = winner;
  if (winner) winner.wins++;
  game.phase = 'roundEnd';
  game.phaseT = 0;
  announce(reason, 1500);
  sfx.ko();
  shake = Math.max(shake, 0.2);
  updateHUD();
}
function updateHUD() {
  if (!game.p1 || !game.p2) return;
  $('hp-p1').style.width = game.p1.hp + '%';
  $('hp-p2').style.width = game.p2.hp + '%';
  $('en-p1').style.width = game.p1.energy + '%';
  $('en-p2').style.width = game.p2.energy + '%';
  $('timer').textContent = Math.max(0, Math.ceil(game.timer));
  $('wins-p1').textContent = '●'.repeat(game.p1.wins);
  $('wins-p2').textContent = '●'.repeat(game.p2.wins);
}

/* schede selezione */
const cardsEl = $('cards');
CHARACTERS.forEach((cfg) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'card';
  const hex = '#' + cfg.colors.main.toString(16).padStart(6, '0');
  b.style.setProperty('--c1', hex);
  b.innerHTML = `<div class="face">${cfg.face}</div><h2>${cfg.name}</h2><p>${cfg.desc}</p>` +
    `<p class="special">Speciale: ${cfg.specialName}</p><p class="stats">${cfg.stats}</p>`;
  b.addEventListener('click', () => startMatch(cfg));
  cardsEl.appendChild(b);
});
$('start-btn').addEventListener('click', showSelect);
$('back-btn').addEventListener('click', () => { setScreen('title'); });
$('rematch-btn').addEventListener('click', () => startMatch(game.selected));
$('change-btn').addEventListener('click', () => { makeDemo(); setScreen('select'); });

/* ---------- loop ---------- */
buildStage();
makeDemo();
setScreen('title');
$('loading').classList.add('hidden');
window.__solidReady = true;
window.__solid = { game, CHARACTERS, startMatch, version: '1.1.1' };

const clock = new THREE.Clock();
let elapsed = 0;
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;

  // treno Yamanote in entrambe le direzioni
  if (train) { train.position.x += dt * 9; if (train.position.x > 34) train.position.x = -48; }
  if (train2) { train2.position.x -= dt * 7.5; if (train2.position.x < -48) train2.position.x = 34; }
  // insegne che lampeggiano piano
  blinkingSigns.forEach((m, i) => { m.color.setScalar(0.72 + 0.28 * Math.sin(elapsed * 2.4 + i * 2)); });
  // i due CRT giganti cambiano canale piano, come nel livello originale
  crtScreens.forEach((m, i) => {
    const ch = Math.floor(elapsed / 2.6 + i * 1.7) % 4;
    m.color.setHex([0xbfe3ea, 0x9fd8c8, 0xf2d8e8, 0xc8d4f2][ch]);
  });
  neonPink.intensity = 50 + Math.sin(elapsed * 2.1) * 9;
  neonCyan.intensity = 46 + Math.cos(elapsed * 1.7) * 8;
  // maid che salutano
  maids.forEach(({ group, arm, phase }) => {
    group.position.y = Math.abs(Math.sin(elapsed * 2.6 + phase)) * 0.06;
    arm.rotation.z = -2.5 + Math.sin(elapsed * 6 + phase) * 0.45;
  });

  if (game.screen !== 'fight') {
    // menu: i due modelli in idle, camera che orbita piano
    if (demoA && demoB) {
      const idle = { left: false, right: false, jump: false, block: false, punch: false, kick: false, special: false };
      demoA.update(dt, idle, demoB, false);
      demoB.update(dt, idle, demoA, false);
    }
    const a = Math.sin(elapsed * 0.16) * 0.34;
    camera.position.set(Math.sin(a) * 12.6, 3.9 + Math.sin(elapsed * 0.4) * 0.25, Math.cos(a) * 12.6);
    camera.lookAt(0, 2.35, -0.8);
  } else if (game.p1 && game.p2) {
    game.phaseT += dt;
    if (game.phase === 'intro') {
      game.p1.update(dt, {}, game.p2, false);
      game.p2.update(dt, {}, game.p1, false);
      if (game.phaseT > 0.95 && game.phaseT - dt <= 0.95) announce('FIGHT!', 620);
      if (game.phaseT > 1.45) { game.phase = 'fight'; game.phaseT = 0; }
    } else if (game.phase === 'fight') {
      game.timer -= dt;
      const inp1 = playerInput();
      const inp2 = cpuInput(dt);
      game.p1.update(dt, inp1, game.p2, true);
      game.p2.update(dt, inp2, game.p1, true);
      // separazione minima
      const d = game.p2.x - game.p1.x;
      if (Math.abs(d) < 0.85 && game.p1.y < 0.6 && game.p2.y < 0.6) {
        const push = (0.85 - Math.abs(d)) / 2 * (Math.sign(d) || 1);
        game.p1.x = clamp(game.p1.x - push, -BOUND, BOUND);
        game.p2.x = clamp(game.p2.x + push, -BOUND, BOUND);
      }
      if (game.p1.hp <= 0 || game.p2.hp <= 0) {
        const winner = game.p1.hp > 0 ? game.p1 : (game.p2.hp > 0 ? game.p2 : null);
        endRound(winner, winner ? 'K.O.!' : 'PAREGGIO');
      } else if (game.timer <= 0) {
        const winner = game.p1.hp === game.p2.hp ? null : (game.p1.hp > game.p2.hp ? game.p1 : game.p2);
        endRound(winner, 'TEMPO!');
      }
    } else if (game.phase === 'roundEnd' || game.phase === 'matchEnd') {
      game.p1.update(dt, {}, game.p2, false);
      game.p2.update(dt, {}, game.p1, false);
      if (game.phase === 'roundEnd' && game.phaseT > 2.1) {
        if (game.p1.wins >= 2 || game.p2.wins >= 2) {
          game.phase = 'matchEnd';
          game.phaseT = 0;
          const w = game.p1.wins >= 2 ? game.p1 : game.p2;
          game.roundWinner = w;
          $('end-title').textContent = w.cfg.name + ' VINCE!';
          $('end-text').textContent = w === game.p1
            ? 'Akihabara è tua, Francesco. Per ora.'
            : 'La CPU si prende Akihabara. Rivincita?';
          setTimeout(() => { if (game.phase === 'matchEnd') setScreen('end'); }, 900);
        } else {
          game.round++;
          startRound();
        }
      }
    }
    updateProjectiles(dt);
    updateHUD();

    // camera da picchiaduro: segue il centro, leggera prospettiva 3D
    const mid = clamp((game.p1.x + game.p2.x) / 2, -3.4, 3.4);
    const dist = Math.abs(game.p2.x - game.p1.x);
    const targetZ = clamp(10.0 + dist * 0.42, 10.4, 14.0);
    shake = Math.max(0, shake - dt * 0.55);
    const shX = (Math.random() - 0.5) * shake;
    const shY = (Math.random() - 0.5) * shake;
    camera.position.x = lerp(camera.position.x, mid * 0.62 + shX, 0.08);
    camera.position.y = lerp(camera.position.y, 3.45 + shY, 0.08);
    camera.position.z = lerp(camera.position.z, targetZ, 0.06);
    camera.lookAt(mid * 0.78, 1.75, 0);
  }

  updateParticles(dt);
  for (const k in pressed) delete pressed[k];
  renderer.render(scene, camera);
}
animate();
