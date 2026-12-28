<p align="center">
  <img src="assets/logo-solid.png" alt="Akiba Brawlers Solid" width="520">
</p>

# Akiba Brawlers Solid

Prototipo picchiaduro con **modelli 3D reali** nel browser, costruito con
[Three.js](https://threejs.org/) (WebGL). Niente sprite e niente video di
sfondo: lo stage e i lottatori sono geometria 3D vera, animata
proceduralmente.

▶ **Gioca ora:** https://sciascillo.github.io/akiba-brawlers-solid/

## Cosa c'è nella v1.1.1 — asset ricreati da zero

- **Stage unico: Akihabara 3D ricreata dal livello originale** — cielo al
  tramonto viola/arancio, palazzo d'angolo rosso con cartelloni anime
  originali, **due CRT giganti impilati** che cambiano canale, insegne
  CLUB AKIBA / AKIBA / GAME / MAID CAFE / RADIO / ELECTRONICS, vetrine con
  tende, fila di distributori gacha, scatole di cartone, bicicletta,
  bancarella con lanterne, pali della luce con fili, ponte ferroviario con
  treni Yamanote animati, 6 maid NPC (3 per lato, capelli colorati,
  cartelli MAID CAFE) che salutano sul marciapiede.
- **5 lottatori 3D ricreati dalle sprite** — sciascillo (blazer blu aperto,
  t-shirt bianca, guanti senza dita), Bass (capelli lunghi, maglia verde col
  logo, fasce bianche), Zechs (calvo, barba, maglia stampata, guanti rossi,
  stivali), Momo Gunplagirl (treccia arancione, grembiule verde,
  tatuaggi), L'Enigmimmo (tuta e maschera nere, occhi/ghigno bianchi) —
  con idle/respiro, camminata, salto, parata, pugno, calcio, reazione ai
  colpi e caduta K.O. animati a codice.
- **Speciali 3D** — sciascillo: *Restauro del retrogame* (cartuccia),
  Bass: *Testa di Emil*, Zechs: *La cometa rossa* (testa Zaku),
  Momo: *Renault FT* (carro in miniatura lento), Enigmimmo:
  *Lettera Minatoria* (busta che confonde i comandi per 3 secondi).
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
  qui si sperimenta il 3D vero: asset ricreati da zero ispirandosi al livello Akihabara e a tutte le sprite del gioco originale, senza copiarle.
