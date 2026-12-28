<p align="center">
  <img src="assets/logo-solid.png" alt="Akiba Brawlers Solid" width="520">
</p>

# Akiba Brawlers Solid

Prototipo picchiaduro con **modelli 3D reali** nel browser, costruito con
[Three.js](https://threejs.org/) (WebGL). Niente sprite e niente video di
sfondo: lo stage e i lottatori sono geometria 3D vera, animata
proceduralmente.

▶ **Gioca ora:** https://sciascillo.github.io/akiba-brawlers-solid/

## Cosa c'è nella v1.0.0

- **Stage unico: Akihabara 3D** — palazzi con finestre illuminate, insegne
  neon (AKIBA, GAME, RAMEN, MAID CAFE, RETRO, SOLID, アニメ, 電気街),
  ponte ferroviario con treni Yamanote animati in entrambe le direzioni,
  maid NPC che salutano sul marciapiede, distributori luminosi, lampioni,
  strisce pedonali e riflessi neon sull'asfalto.
- **3 lottatori 3D stilizzati** — sciascillo (giacca blu, occhiali),
  Bass (capelli lunghi, maglia verde), Zechs (calvo, barba, occhiali) —
  con idle/respiro, camminata, salto, parata, pugno, calcio, reazione ai
  colpi e caduta K.O. animati a codice.
- **Speciali 3D** — sciascillo: *Restauro del retrogame* (cartuccia),
  Bass: *Testa di Emil*, Zechs: *La cometa rossa* (testa Zaku).
- **VS CPU** leggibile (decisioni a intervalli, parate, speciali a
  distanza), round al meglio dei 3, timer, barre vita/energia, annunci
  ROUND / FIGHT / K.O., scintille d'impatto e camera che segue il duello.
- Menu titolo con logo ufficiale, selezione personaggio, rivincita.
- Audio sintetizzato (colpi, speciali, musichetta) — `M` per silenziare.
- Comandi touch su telefono.

## Comandi

| Tasto | Azione |
|---|---|
| `A` / `D` o `←` / `→` | Muoviti (indietro = parata pronta) |
| `W` o `↑` | Salto |
| `S` o `↓` | Parata / accovacciato |
| `J` | Pugno |
| `K` | Calcio |
| `L` | Speciale (costa 35 energia) |
| `M` | Muto |

## Tecnica

- `index.html` + `src/main.js` + `src/style.css`, Three.js 0.160 da CDN
  (import map). Nessuna build.
- Logo ufficiale in `assets/logo-solid.png`.
- Progetto separato da Akiba Brawlers (2D) e Akiba Brawlers Alpha (Phaser):
  qui si sperimenta il 3D vero, un livello e tre lottatori alla volta.
