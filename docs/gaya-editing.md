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
