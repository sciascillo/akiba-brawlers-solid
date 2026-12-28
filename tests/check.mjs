import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert';

const root = new URL('..', import.meta.url).pathname;
const html = readFileSync(root + 'index.html', 'utf8');
const js = readFileSync(root + 'src/main.js', 'utf8');

assert.ok(existsSync(root + 'assets/logo-solid.png'), 'logo presente');
assert.ok(existsSync(root + 'assets/favicon.png'), 'favicon presente');
assert.ok(html.includes('Akiba Brawlers Solid'), 'titolo');
assert.ok(html.includes('three@0.160.0'), 'Three.js via CDN');
assert.ok(html.includes('assets/logo-solid.png'), 'logo in pagina');

for (const name of ['sciascillo', 'Bass', 'Zechs']) assert.ok(js.includes(name), 'lottatore ' + name);
for (const s of ['Restauro del retrogame', 'Testa di Emil', 'La cometa rossa']) assert.ok(js.includes(s), 'speciale ' + s);
for (const s of ['buildStage', 'buildFighterModel', 'buildMaid', 'Yamanote', 'cpuInput', 'spawnProjectile']) {
  assert.ok(js.includes(s), 'funzione ' + s);
}
assert.ok(!js.includes('.mp4'), 'nessun video di sfondo');
assert.ok(!html.includes('sciascillo.github.io/akiba-brawlers/'), 'nessun rimando alla homepage principale nel gioco');

// bilanciamento base: danni speciali in linea con il principale (12-16)
for (const m of js.matchAll(/specialDmg: (\d+)/g)) {
  const d = Number(m[1]);
  assert.ok(d >= 10 && d <= 16, 'danno speciale bilanciato: ' + d);
}
console.log('check ok: logo, Three.js, 3 lottatori, speciali, stage 3D, niente video');
