# Gaya editing referensi Kok Bisa? (10 video)

Diukur 28 Des 2026 dari file lokal, bukan dari cerita atau temanya.
Metode: beda frame 4 fps di 160x90, cut dihitung saat beda rata-rata
melewati 28 dari 255, cut berdekatan di bawah 0,75 detik digabung.
Angka cut adalah pendekatan, transisi lembut bisa tidak terhitung.

## Angka per video

| Video | Durasi | Cut/menit | Shot median | Shot rata-rata | Shot di bawah 2 dtk | Shot di atas 8 dtk | Frame diam |
|---|---|---|---|---|---|---|---|
| Obesitas | 12:12 | 20,4 | 2,5 dtk | 2,9 dtk | 33% | 1% | 6,8% |
| Kanker | 11:07 | 18,4 | 2,5 dtk | 3,2 dtk | 36% | 6% | 8,4% |
| Otoriter | 11:33 | 17,1 | 2,5 dtk | 3,5 dtk | 33% | 8% | 4,3% |
| Palestina | 11:41 | 15,2 | 3,5 dtk | 3,9 dtk | 29% | 6% | 14,5% |
| El Nino | 8:56 | 14,7 | 3,25 dtk | 4,1 dtk | 26% | 8% | 5,6% |
| Ikan | 12:24 | 13,9 | 3,5 dtk | 4,3 dtk | 25% | 9% | 5,1% |
| Islam | 10:54 | 13,8 | 3,75 dtk | 4,3 dtk | 17% | 9% | 4,6% |
| Planet | 13:06 | 13,8 | 3,25 dtk | 4,3 dtk | 28% | 14% | 7,3% |
| Kaya | 15:58 | 12,1 | 3,75 dtk | 4,9 dtk | 24% | 15% | 9,8% |
| Tanam Paksa | 12:48 | 10,3 | 5,0 dtk | 5,8 dtk | 9% | 17% | 22,3% |

Median semua video: sekitar 14 cut per menit, shot median 3,25 detik.
Video sains tubuh paling cepat, video sejarah paling lambat.

## Pola editingnya

1. **Cut mengikuti kalimat, bukan paragraf.** Satu ide visual hidup
   2,5 sampai 4 detik lalu diganti, walau narasinya masih satu napas.
   Sepertiga shot bahkan di bawah 2 detik: sisipan close-up, reaksi,
   detail objek. Shot panjang di atas 8 detik jarang, hanya untuk
   adegan yang memang bergerak sendiri atau kartu bab.

2. **Hampir tidak ada frame diam.** Frame yang benar-benar diam cuma
   4 sampai 9 persen di video sains. Di dalam shot selalu ada yang
   bergerak: kamera geser atau zoom pelan, karakter jalan, latar
   parallax, partikel, air, api. Shot boleh panjang asal kameranya
   jalan. Tanam Paksa pengecualian, 22 persen diam, dan itu video
   paling lambat ritmenya.

3. **Hook dulu, logo belakangan.** Menit pertama adalah adegan penuh
   yang bergerak cepat dengan beberapa lompatan tempat, baru kartu
   logo merah muncul sekitar detik 40 sampai 60, lalu kartu bab
   pertama. Tidak ada intro kosong di depan.

4. **Kartu bab adalah jeda napas, bukan layar mati.** Teks besar
   tanpa kotak di atas dunia yang tetap hidup, ditahan sekitar
   3 sampai 4 detik, sering didahului zoom masuk atau objek besar
   yang lewat di depan kamera sebagai transisi.

5. **Transisi kebanyakan cut keras.** Yang melembutkan bukan efek,
   tapi gerakan: objek foreground lewat menutup frame, zoom tembus
   ke close-up, pan mengikuti subjek sampai keluar frame lalu cut.
   Wipe dan fade jarang, khusus ganti bab atau lompat waktu.

6. **Skala shot berganti ekstrem.** Wide kerumunan, lalu close-up
   wajah atau tangan memenuhi frame, lalu detail kecil dengan label.
   Jarang dua shot berurutan memakai jarak kamera yang sama. Ini yang
   membuat cut terasa hidup walau latarnya sama.

7. **Teks muncul sebagai peristiwa, bukan caption.** Angka dan
   istilah masuk dengan pop atau zoom, ditahan sebentar, lalu hilang
   sebelum shot berikutnya. Tidak ada subtitle bakar. Label kecil
   di pojok untuk nama tempat, tahun, dan sumber data.

8. **Satu warna dominan per shot, ganti total antar bab.** Cut terasa
   tegas karena paletnya ikut berganti, bukan cuma objeknya.

9. **Pengulangan visual sebagai jangkar.** Adegan atau komposisi yang
   sama kembali beberapa kali sepanjang video dengan perubahan kecil,
   jadi penonton merasa maju tanpa harus belajar gambar baru terus.

10. **Outro menahan, bukan memotong.** Pertanyaan penutup besar di
    atas adegan hidup, lalu kredit tim, tempo melambat dari ritme
    badan video.

## Aturan buat engine kita

- Target 12 sampai 16 cut per menit. Shot median 3 sampai 4 detik,
  sepertiga shot sisipan di bawah 2 detik, shot di atas 8 detik
  hanya kartu bab atau adegan bergerak.
- Pecah narasi per klausa, bukan cuma per kalimat. Kalimat panjang
  dapat dua shot dengan jarak kamera berbeda di latar yang sama.
- Kamera tidak pernah diam total: zoom atau geser pelan di semua
  shot, foreground lewat sebagai transisi antar shot sebidang.
- Ganti skala tiap shot: wide, close, detail, medium bergantian,
  jangan dua jarak sama berurutan.
- Angka dan label masuk pop, keluar sebelum cut, tidak menempel
  sepanjang shot.
- Hook adegan penuh dulu, kartu judul setelahnya.

---

# Analisis animasi lengkap (28 Des 2026)

Bagian ini hanya membahas animasinya. Potongan live action, foto, dan
footage nyata tidak dihitung dan tidak dibahas. Semua angka frame di
bawah memakai basis 30 fps.

## FPS

Semua 10 video berjalan **30 fps** di 1920x1080, bukan 24 dan bukan 60.
Tidak ada frame dobel yang disengaja gaya anime 12 fps. Gerakan
karakter, kamera, dan partikel diperbarui tiap frame, jadi animasinya
terasa mulus penuh. Konsekuensi buat engine: render 30 fps, jangan
turun ke 24, karena ritme cut dan easing referensi dikunci di 30.

## Background

- Background bukan satu gambar rata. Selalu berlapis: langit atau
  dinding jauh, siluet tengah, lantai atau permukaan dekat, lalu
  vignette dan cahaya di atasnya.
- Satu warna dominan per adegan, biasanya desaturasi, supaya karakter
  dan teks yang jenuh langsung jadi fokus. Ganti bab berarti ganti
  keluarga warna secara total.
- Detail background sengaja dikurangi di area subjek. Pohon, gedung,
  dan perabot digambar sebagai bentuk besar sederhana, bukan tekstur
  ramai. Ruang kosong aktif di sekitar subjek adalah bagian desain.
- Background ikut bercerita lewat keadaan, bukan dekorasi: gelap,
  rusak, kosong, atau penuh menunjukkan perubahan tanpa narasi.
- Lantai selalu jelas garisnya. Karakter tidak pernah melayang karena
  permukaan pijak dan bayangan kontak selalu digambar.

## Pencahayaan

- Sumber cahaya selalu bisa ditunjuk: matahari, lampu, api, layar,
  atau cahaya dari permukaan air. Arah terang dan bayangan konsisten
  dengan sumber itu di dalam satu adegan.
- Cahaya dipakai sebagai alat fokus. Area subjek lebih terang,
  pinggir frame digelapkan vignette, background di belakang subjek
  sering diturunkan kontrasnya.
- Glow hanya di sumber cahaya dan elemen energi, tidak di semua
  objek. Api, lampu, dan pantulan air punya halo lembut.
- Perubahan waktu ditunjukkan lewat warna cahaya, bukan cuma ikon:
  senja oranye, malam biru gelap, dalam ruangan hijau atau kuning
  lampu. Transisi waktu sering berupa perubahan cahaya di adegan
  yang sama.
- Siluet dipakai saat cahaya dari belakang: karakter dan kerumunan
  jadi hitam pekat di depan sumber terang, detail wajah hilang
  dengan sengaja untuk skala dan drama.

## Character

- Proporsi chibi: kepala besar sekitar sepertiga tinggi badan, badan
  pendek, tangan dan kaki sederhana tanpa jari detail kecuali
  close-up.
- Tanpa outline hitam. Bentuk dibaca dari perbedaan warna antar
  bidang. Rambut, baju, dan kulit adalah bidang warna datar dengan
  satu lapis bayangan lembut.
- Wajah sangat hemat: dua titik mata, mulut garis kecil. Emosi
  dipindah ke alis, simbol di atas kepala, bahasa tubuh, dan balon
  kata pendek. Karena wajahnya hemat, perubahan kecil terbaca besar.
- Kostum adalah identitas. Profesi dan peran dibaca dari pakaian dan
  alat, bukan dari wajah, jadi karakter bisa diganti orangnya tanpa
  mengganti rig.
- Konsep abstrak dipersonifikasi jadi karakter: organ, negara,
  perusahaan, dan ide diberi mata, tangan, dan ekspresi, lalu
  dimainkan seperti aktor. Ini pola paling sering dipakai untuk
  menjelaskan sistem.
- Idle tidak pernah diam total: napas naik turun kecil, kedip,
  goyangan rambut atau pakaian, tangan bergerak saat bicara. Tapi
  amplitudonya kecil, tidak mengganggu narasi.
- Gerak jalan sederhana dengan bob badan dan ayunan tangan, kaki
  tidak selalu detail. Yang dijaga adalah kontak dengan lantai dan
  arah hadap, bukan realisme langkah.

## Angle kamera

- Angle dasar sejajar mata karakter, komposisi subjek di sepertiga
  frame, ruang kosong di arah hadap atau arah gerak.
- Variasi yang dipakai berulang: wide kerumunan atau lanskap,
  medium dua karakter berhadapan, close-up wajah memenuhi frame,
  detail tangan atau objek, top-down peta dan diagram, dan
  over-shoulder saat karakter melihat sesuatu.
- Dua shot berurutan hampir tidak pernah memakai jarak dan angle
  yang sama. Pergantian skala ini yang membuat cut terasa bergerak
  walau latarnya tidak ganti.
- Close-up ekstrem dipakai untuk emosi dan detail bukti. Wide
  ekstrem dipakai untuk skala: karakter kecil di dunia besar.
- Kamera miring atau dutch angle jarang, hanya untuk kacau atau
  bahaya. Frame umumnya tegak dan stabil.

## Gerakan dan easing

Durasi gerak yang teramati di 30 fps:

| Gerakan | Durasi | Easing |
|---|---|---|
| Teks dan angka masuk pop | 6 sampai 10 frame, 0,2 sampai 0,33 dtk | Overshoot atau spring, lewat sedikit lalu balik |
| Balon kata muncul | 5 sampai 8 frame | Overshoot kecil dari titik ekor balon |
| Objek atau karakter masuk frame | 12 sampai 20 frame, 0,4 sampai 0,67 dtk | Ease-out, cepat di awal lalu melambat |
| Kamera pan atau zoom pindah fokus | 20 sampai 45 frame, 0,67 sampai 1,5 dtk | Ease-in-out |
| Zoom pelan sepanjang shot | Sepanjang shot, skala naik sekitar 3 sampai 8 persen | Linear sangat pelan atau ease-in-out panjang |
| Karakter jalan menyeberang | 30 sampai 90 frame tergantung jarak | Kecepatan hampir konstan, berhenti ease-out |
| Objek jatuh atau terpental | Jatuh makin cepat, pantul mengecil | Ease-in saat jatuh, overshoot saat mendarat |
| Kartu bab teks masuk | 10 sampai 15 frame | Ease-out dengan sedikit overshoot |
| Logo masuk | Sekitar 15 frame | Overshoot, lalu tahan diam |
| Transisi zoom tembus logo atau objek | 8 sampai 12 frame | Ease-in, makin cepat sampai menutup frame |

Aturan easingnya konsisten:

- **Ease-out** untuk semua yang masuk dan berhenti: teks, UI, objek,
  kamera mendarat. Terasa responsif karena gerak besar terjadi di
  awal.
- **Ease-in-out** untuk kamera yang berpindah dan gerakan mengalir:
  pan, tilt, dolly, karakter berbalik arah.
- **Overshoot atau spring** hanya untuk elemen kecil dan lucu: teks
  pop, balon kata, ikon, reaksi. Tidak dipakai di kamera dan tidak
  di gerakan serius, supaya tidak terasa kartun berlebihan.
- Gerakan besar tidak pernah linear dari diam ke diam. Linear hanya
  untuk zoom sangat pelan, parallax latar, dan partikel.

Transformasi yang dipakai hanya empat: posisi X dan Y, skala,
rotasi kecil, dan opacity. Rotasi besar hanya untuk objek jatuh,
roda, atau jarum. Opacity dipakai untuk fade elemen dan hantu
perbandingan masa lalu, bukan untuk transisi utama.

## Foreground, midground, background dan parallax

Tiga lapis selalu ada di adegan dunia:

- **Foreground** paling dekat kamera: siluet blur, daun, batu, ikan,
  atau objek besar yang lewat. Bergerak paling cepat saat kamera
  geser, sering sengaja blur dan gelap. Fungsinya kedalaman dan
  transisi, objek foreground yang menutup frame adalah pengganti
  wipe.
- **Midground** tempat subjek utama, karakter, dan teks fokus.
  Bergerak mengikuti kamera secara normal, paling tajam dan paling
  terang.
- **Background** langit, dinding, lanskap jauh. Bergerak paling
  lambat, kontras paling rendah, warna paling pudar.

Rasio kecepatan kasar saat pan: foreground sekitar 1,5 sampai 2 kali
midground, background sekitar 0,3 sampai 0,5 kali midground. Partikel
seperti debu, gelembung, dan salju ada di foreground dan midground
dengan kecepatan beda, jadi ruang terasa dalam walau gambarnya datar.

## Pergerakan kamera

- **Pan** mengikuti subjek atau memindahkan fokus antar dua titik di
  adegan yang sama. Ini gerakan kamera paling sering.
- **Tilt** atas bawah untuk menunjukkan skala vertikal: gedung,
  pohon, kedalaman, tumpukan.
- **Dolly zoom dan zoom biasa** untuk masuk ke detail atau membuka
  konteks. Zoom masuk sering jadi transisi ke close-up tanpa cut.
  Zoom keluar dipakai untuk kejutan skala, subjek ternyata kecil.
- **Camera shake** halus dan singkat hanya saat ledakan, gempa,
  tabrakan, atau panik. Tidak ada shake idle gaya handheld.
- Kamera hampir tidak pernah diam total di shot dunia. Minimal zoom
  pelan 3 sampai 8 persen sepanjang shot atau geser sangat pelan.
  Shot diagram dan peta boleh diam, tapi elemen di dalamnya bergerak.

## Transisi

- **Cut keras** adalah default, sekitar mayoritas pergantian shot.
  Cut diletakkan di batas klausa narasi, bukan di tengah kata.
- **Foreground wipe**: objek besar lewat menutup frame, adegan
  berganti di belakangnya. Durasi lewatnya sekitar 10 sampai 20
  frame.
- **Zoom tembus**: kamera masuk ke logo, mata, pintu, atau objek
  sampai memenuhi frame dalam 8 sampai 12 frame, lalu adegan baru.
- **Match cut bentuk**: objek atau komposisi mirip di dua adegan
  berbeda, cut di posisi layar yang sama.
- **Fade ke hitam atau putih** hanya ganti bab besar atau lompat
  waktu jauh, durasi sekitar 10 sampai 15 frame tiap sisi.
- **Blur transition**: gambar blur sesaat saat pindah tempat atau
  waktu, sekitar 6 sampai 10 frame, meniru kedip atau fokus ulang.
- Tidak ada transisi efek bawaan editor seperti putar, kotak, atau
  glitch, kecuali topiknya memang teknologi dan dipakai sebagai isi.

## Efek

- **Motion blur** hanya di gerakan sangat cepat: objek lewat
  foreground, zoom tembus, karakter berlari. Gerakan normal tetap
  tajam.
- **Depth of field**: foreground dan background jauh di-blur,
  midground tajam. Blur dipakai juga untuk mengarahkan mata, bukan
  cuma realisme.
- **Glow** di sumber cahaya, api, layar, dan elemen energi.
- **Grain atau noise** sangat tipis di atas keseluruhan video,
  menempelkan semua lapis jadi satu gambar dan menyembunyikan
  bidang warna yang terlalu bersih. Tidak sampai terlihat kotor.
- **Vignette** hampir selalu ada, gelap lembut di sudut.
- **Partikel**: debu di cahaya, gelembung di air, percikan api,
  salju, daun. Jumlahnya sedikit, kecepatannya pelan, fungsinya
  membuat udara terlihat.
- **Speed line dan simbol emosi** dipakai hemat untuk kaget, marah,
  dan gerakan cepat, gaya komik ringan.

## Audio, beat, dan pacing

- Cut menempel ke narasi: pergantian visual terjadi di awal klausa
  atau kalimat baru, atau tepat saat kata kunci disebut. Visual
  tidak menunggu kalimat selesai kalau idenya sudah berganti.
- SFX pendek menandai peristiwa visual: pop saat teks atau ikon
  masuk, whoosh saat kamera pindah cepat atau objek lewat, bunyi
  kecil saat objek mendarat. SFX tidak menandai semua cut, hanya
  yang ada gerakannya.
- Musik latar tempo stabil dan pelan, cut besar dan kartu bab sering
  jatuh di awal frasa musik. Badan video tidak dipotong mengikuti
  tiap ketukan, ritmenya dari narasi.
- Jeda narasi dipakai untuk kartu bab, angka besar, dan momen
  emosi. Visual ditahan lebih lama di jeda, bukan diisi gerakan
  baru.
- Pacing rata-rata satu adegan bertahan 3 sampai 4 detik sebelum
  visual berubah, sepertiga sisipan di bawah 2 detik, shot di atas
  8 detik hanya kartu bab atau adegan yang bergerak sendiri.
  Angka lengkap per video ada di tabel di atas.

## Ringkasan aturan buat engine

1. Render 30 fps. Easing dikunci: masuk ease-out, kamera ease-in-out,
   teks dan balon overshoot kecil.
2. Tiga lapis selalu: foreground blur cepat, midground subjek tajam,
   background lambat pudar. Rasio parallax 1,5 sampai 2 banding 1
   banding 0,3 sampai 0,5.
3. Kamera tidak diam: zoom pelan 3 sampai 8 persen atau pan
   ease-in-out 20 sampai 45 frame. Shake hanya peristiwa.
4. Ganti skala dan angle tiap shot. Wide, medium, close, detail,
   top-down bergantian.
5. Transisi default cut di batas klausa. Foreground lewat dan zoom
   tembus 8 sampai 20 frame untuk pindah tempat. Fade hanya bab dan
   lompat waktu.
6. Cahaya punya sumber yang bisa ditunjuk, vignette selalu, glow
   hanya sumber cahaya, grain sangat tipis, partikel sedikit.
7. Karakter chibi tanpa outline, wajah hemat, kostum identitas,
   konsep abstrak dipersonifikasi, idle kecil, kaki selalu kontak
   lantai.
8. SFX pop dan whoosh hanya di peristiwa gerak, cut mengikuti
   klausa narasi, jeda untuk kartu bab dan angka.
