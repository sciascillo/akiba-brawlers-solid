# Akiba Brawlers Solid

> [!WARNING]
> **DEPRECATO / DEPRECATED — progetto chiuso il 28 dicembre 2026.**
> Questo esperimento 3D è stato accantonato e non verrà più aggiornato.
> La repository è archiviata in sola lettura.
> This 3D experiment is discontinued and archived read-only.

<p align="center">
  <img src="assets/logo-solid.png" alt="Akiba Brawlers Solid" width="520">
</p>

# Akiba Brawlers Solid

Prototipo picchiaduro con **modelli 3D reali** nel browser, costruito con
[Three.js](https://threejs.org/) (WebGL). Niente sprite e niente video di
sfondo: lo stage e i lottatori sono geometria 3D vera, animata
proceduralmente.

▶ **Gioca ora:** https://sciascillo.github.io/akiba-brawlers-solid/

## Cosa c'è nella v1.2.1 — Akihabara vera OpenStreetMap vestita

- **Stage unico: Akihabara vera** — scheletro 3D OpenStreetMap fornito da
  Francesco (impronte e altezze reali dei palazzi, strade e ferrovia,
  ritagliato a 175 m dal centro) vestito con facciate shader (finestre
  illuminate, vetrine al piano terra, bordi neon), decal dettagliati
  (cartelloni anime, CRT impilati, CLUB AKIBA, MAID CAFE, GAME), insegne
  neon verticali, ponte con treni Yamanote animati e cielo al tramonto.
  Dati città © OpenStreetMap contributors, licenza ODbL.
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
