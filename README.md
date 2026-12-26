# penjelasannoir-engine

Engine animasi explainer 2D. Satu proyek Remotion, tiga modul satu gaya flat-vector:

- `src/karakter/` karakter chibi rig: 12 preset, semua sendi diputar lewat props `rig`, ekspresi wajah, kedip, mulut buat lip-sync.
- `src/item/` 29 item dan properti, registry `ITEMS`, pakai `<Item id="uang" width={300} />`.
- `src/latar/` 8 latar flat plus dunia lukisan: layer blur jauh dan dekat, bentuk organik, butiran, vignette.

`src/Demo.tsx` contoh ketiganya dalam satu frame: dunia lukisan taman, karakter melambai, item uang muncul.

## Jalan

```bash
npm install
npm run studio
npm run render
```

Katalog scene contoh ada di `scripts/naskah-scenes.json`.
