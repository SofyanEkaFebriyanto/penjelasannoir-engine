// Bangun episode dari naskah + VO.
// Pakai: node scripts/build.mjs episodes/ep2/naskah.md public/audio.wav
// Naskah: paragraf narasi setelah "## Breakdown", judul bab "### BAB 1: Judul".
// Hasil: src/episode.json (adegan, latar, karakter, item, shot, timing dari jeda VO).
import {readFileSync, writeFileSync, copyFileSync, existsSync} from 'node:fs';
import {basename} from 'node:path';

const [naskahPath, audioPath] = process.argv.slice(2);
if (!naskahPath) { console.error('pakai: node scripts/build.mjs <naskah.md> [audio.wav]'); process.exit(1); }
const FPS = 30;

const md = readFileSync(naskahPath, 'utf8');
const isi = md.split(/^## Breakdown\s*$/m)[1] ?? md;
const babList = [];
let bab = null;
for (const blok of isi.split(/\n\s*\n/)) {
  const teks = blok.trim();
  if (!teks) continue;
  const judul = teks.match(/^###\s*(.+)$/m);
  if (judul) { bab = {judul: judul[1].trim(), paragraf: []}; babList.push(bab); continue; }
  if (!bab) { bab = {judul: 'Pembuka', paragraf: []}; babList.push(bab); }
  bab.paragraf.push(teks.replace(/\s+/g, ' '));
}

// Timing: analisis jeda VO 16-bit, distribusi paragraf sebanding panjang teks.
let durasiDetik = null; let jeda = [];
if (audioPath && existsSync(audioPath)) {
  const buf = readFileSync(audioPath);
  const rate = buf.readUInt32LE(24); const ch = buf.readUInt16LE(22);
  const dataIdx = buf.indexOf('data'); const dataSize = buf.readUInt32LE(dataIdx + 4);
  const total = dataSize / 2 / ch; durasiDetik = total / rate;
  const win = Math.floor(rate * 0.05);
  let sunyi = 0;
  for (let i = 0; i < total; i += win) {
    let peak = 0;
    for (let j = 0; j < win && i + j < total; j += 16) {
      const v = Math.abs(buf.readInt16LE(dataIdx + 8 + (i + j) * 2 * ch));
      if (v > peak) peak = v;
    }
    if (peak < 500) { sunyi++; if (sunyi === 6) jeda.push(i / rate); }
    else sunyi = 0;
  }
  copyFileSync(audioPath, `public/${basename(audioPath)}`);
}
const semuaParagraf = babList.flatMap((b) => b.paragraf.map((p) => ({bab: b.judul, teks: p})));
const totalKata = semuaParagraf.reduce((a, p) => a + p.teks.split(' ').length, 0);
if (!durasiDetik) durasiDetik = totalKata / 2.5;

// Aturan tema: kata kunci naskah menentukan latar, karakter, item.
// Tema baru = tambah aturan di sini, modul visual tidak berubah.
const TEMA = [
  {latar: 'angkasa', karakter: 'astronot', kata: /bulan|angkasa|roket|astronot|galaksi|mars|kawah|orbit/},
  {latar: 'laut-hadal', karakter: 'penyelam', kata: /hadal|palung|trieste|challenger deep|sepuluh ribu|sebelas ribu|titik terdalam/},
  {latar: 'laut-senja', karakter: 'penyelam', kata: /senja|mesopelag|tengah malam|batis|abisal|ventilasi|hidrotermal|nodul|oksigen gelap|zona gelap/},
  {latar: 'laut-terang', karakter: 'penyelam', kata: /laut|samudra|menyelam|penyelam|ikan|paus|cumi|karang|zona matahari|permukaan laut|dasar laut|kedalaman|kapal selam/},
  {latar: 'pantai', karakter: 'nelayan', kata: /pantai|nelayan|ombak|pasir/},
  {latar: 'lab', karakter: 'ilmuwan', kata: /ilmuwan|peneliti|laboratorium|data|peta|pemetaan|persen|angka/},
];
const ITEM = [
  ['kapal-selam', /kapal selam|trieste|robot selam/],
  ['plastik', /plastik|kresek|kantong/],
  ['roket', /roket|meluncur|lepas landas/],
  ['bumi', /planet bumi|bumi kita|planet ini/],
  ['bulan', /\bbulan\b/],
  ['ikan', /ikan|paus|cumi|krill|makhluk/],
  ['ubur', /ubur/],
  ['ventilasi', /ventilasi|hidrotermal|chemosynthesis|kemosintesis/],
  ['everest', /everest/],
  ['nodul', /nodul|logam/],
  ['peta', /peta|pemetaan|dipetakan/],
  ['tali', /tali|ember|challenger(?! deep)/],
];
const SHOT = ['wide', 'medium', 'wide', 'close', 'medium'];

let kursor = 0; const adegan = []; let babTerakhir = null;
semuaParagraf.forEach((p, i) => {
  const kata = p.teks.split(' ').length;
  const detik = durasiDetik * kata / totalKata;
  const frames = Math.max(60, Math.round(detik * FPS));
  const rendah = p.teks.toLowerCase();
  const tema = TEMA.find((t) => t.kata.test(rendah)) ?? {latar: 'pantai', karakter: 'nelayan'};
  const item = ITEM.find(([, re]) => re.test(rendah))?.[0] ?? null;
  adegan.push({
    i, mulai: kursor, frames, bab: p.bab, kartuBab: p.bab !== babTerakhir,
    latar: tema.latar, karakter: tema.karakter, item,
    shot: SHOT[i % SHOT.length],
    mood: /kaget|luar biasa|mengejutkan|gila|wah/.test(rendah) ? 'kaget'
      : /sedih|sayang|hilang|rusak|sampah/.test(rendah) ? 'sedih' : 'senang',
    teks: p.teks,
  });
  babTerakhir = p.bab; kursor += frames;
});

const episode = {
  judul: md.match(/^#\s*(.+)$/m)?.[1] ?? 'Episode',
  fps: FPS, totalFrames: kursor,
  audio: audioPath ? basename(audioPath) : null,
  adegan,
};
writeFileSync('src/episode.json', JSON.stringify(episode, null, 1));
const hitung = (k) => adegan.reduce((a, s) => (a[s[k]] = (a[s[k]] ?? 0) + 1, a), {});
console.log(`adegan ${adegan.length}, ${(kursor / FPS / 60).toFixed(1)} menit, ${kursor} frame`);
console.log('latar', hitung('latar')); console.log('item', hitung('item'));
