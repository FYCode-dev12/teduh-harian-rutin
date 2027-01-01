# THR (Teduh Harian Rutin): PRD, SKPL, dan Diagram

Draf v1 · 1 Januari 2027

## A. PRD (Product Requirements Document)

### 1. Ringkasan

THR adalah aplikasi jadwal baca Alkitab harian yang dibaca bareng dalam grup. Bentuknya PWA, dengan pengingat sekali sehari dan tautan ke aplikasi Alkitab.

- **Tagline:** “THR biasanya setahun sekali. Yang ini cair tiap hari.”
- **Bahasa marketing:** “THR receh tiap hari, seperikop aja.”
- **Judul Play Store:** THR: Jadwal Baca Alkitab Harian
- **Subtitle (wajib):** Teduh Harian Rutin, Seperikop Sehari. Kata “THR” identik dengan uang, jadi fungsinya harus langsung terbaca.

### 2. Masalah

Orang ingin rutin baca Alkitab, tetapi gampang lupa, merasa targetnya terlalu besar, dan berhenti setelah bolong karena merasa gagal. Membaca sendirian juga membuat semangat cepat turun.

### 3. Target pengguna

- Tahap awal: pembuat aplikasi sendiri.
- Berikutnya: teman-teman dalam grup kecil yang diundang lewat tautan.

### 4. Janji dan prinsip produk

Satu perikop, satu hari, pelan-pelan.

- Bukan lomba cepat tamat, tidak ada peringkat, tidak ada streak.
- Kalau kemarin bolong, hari ini mulai lagi. Tidak ada utang bacaan.
- Tidak menjanjikan berkat finansial. “THR” adalah plesetan nama, bukan ajaran kemakmuran.
- Nada bicara santai, hangat, anak muda, tetap hormat pada Firman.
- Tidak memakai kata utang, denda, atau hangus untuk menghukum pengguna.

### 5. Bahasa di aplikasi

| Bagian | Teks |
| --- | --- |
| Bacaan hari ini | Amplop hari ini |
| Tombol mulai baca | Cairkan |
| Ringkasan setelah baca | Slip THR |
| Notifikasi pagi | “THR hari ini sudah cair. Bacaanmu: Markus 1:29-39.” |
| Setelah kemarin kelewat | “Kemarin kelewat? THR hari ini tetap cair, nggak hangus.” |

### 6. Fitur per versi

| Versi | Fitur | Selesai kalau |
| --- | --- | --- |
| V1 | Login Google, satu rencana baca, amplop hari ini, tombol Cairkan, tandai sudah dibaca, slip THR, pengingat harian | Dipakai sendiri 2 minggu dan notifikasi masuk tiap hari |
| V2 | Undangan grup, status sudah baca, catatan satu kalimat, colek teman | Satu grup kecil bisa memakai tanpa dibantu |
| V3 | Pokok doa, rekap mingguan, rencana custom, jadwal offline, rilis Play Store | Ditentukan setelah masukan V2 |

### 7. Ukuran keberhasilan (usulan)

- Minimal 70% pengguna mengaktifkan notifikasi.
- Minimal 50% anggota membaca 4 hari atau lebih dalam seminggu.
- Minimal 40% pengguna masih aktif di minggu ke-4.
- Pengguna yang bolong kembali membaca dalam 7 hari.

### 8. Di luar cakupan

Menampilkan teks Alkitab di dalam aplikasi, renungan buatan aplikasi, fitur berbayar, donasi, dan chat bebas.

### 9. Risiko

| Risiko | Penanganan |
| --- | --- |
| Nama “THR” dikira soal uang | Subtitle selalu tampil dan ikon memperlihatkan halaman Alkitab |
| Notifikasi tidak jalan di iPhone | Pandu pengguna menambahkan PWA ke layar utama (iOS 16.4 ke atas) |
| Nama atau handle sudah dipakai | Cek handle, domain, dan repo sebelum diumumkan |
| Status baca membuat anggota minder | Tonjolkan yang sudah baca, tanpa tanda merah untuk yang belum |

### 10. Arah visual

Ikon berupa amplop terbuka berisi halaman Alkitab, atau amplop dengan salib kecil. Tanpa uang, koin emas, atau simbol kekayaan.

## B. SKPL (Spesifikasi Kebutuhan Perangkat Lunak)

### 1. Pendahuluan

Bagian ini menjelaskan kebutuhan perangkat lunak THR sebagai acuan perancangan, pembuatan, dan pengujian. Lingkupnya mencakup fitur V1 dan V2, sedangkan V3 menyusul.

| Istilah | Arti |
| --- | --- |
| Amplop | Bacaan satu perikop untuk satu tanggal |
| Slip THR | Ringkasan setelah bacaan ditandai selesai |
| Rencana baca | Urutan perikop yang dibaca per hari |
| Grup | Kumpulan pengguna yang mengikuti rencana yang sama |
| PWA | Aplikasi web yang bisa dipasang di layar utama |

### 2. Deskripsi umum

- **Perspektif produk:** PWA yang berdiri sendiri, terhubung ke layanan login Google, layanan push notification, dan aplikasi Alkitab lewat tautan.
- **Kelas pengguna:** Anggota (membaca dan berbagi catatan) dan Admin grup (anggota yang membuat dan mengatur grup).
- **Lingkungan:** browser modern di Android, iOS 16.4 ke atas, dan desktop.
- **Usulan teknologi:** hosting di Vercel, serta Supabase untuk autentikasi, database, dan penjadwalan notifikasi.
- **Asumsi:** koneksi internet tersedia, satu pengguna punya satu grup aktif, dan pemakai tunggal dianggap grup beranggota satu orang.

### 3. Kebutuhan fungsional

| ID | Kebutuhan | Versi |
| --- | --- | --- |
| F-01 | Sistem menyediakan login dengan akun Google | V1 |
| F-02 | Pengguna dapat mengatur nama panggilan, zona waktu, dan jam pengingat | V1 |
| F-03 | Sistem menampilkan satu amplop sesuai tanggal dan rencana grup | V1 |
| F-04 | Tombol Cairkan membuka perikop di aplikasi atau situs Alkitab | V1 |
| F-05 | Pengguna dapat menandai bacaan hari ini sudah dibaca | V1 |
| F-06 | Sistem menampilkan slip THR setelah bacaan ditandai | V1 |
| F-07 | Sistem mengirim satu notifikasi per hari pada jam pilihan pengguna | V1 |
| F-08 | Pengguna dapat mengubah atau mematikan pengingat | V1 |
| F-09 | Admin dapat membuat grup, memilih rencana, dan membagikan tautan undangan | V2 |
| F-10 | Pengguna dapat bergabung ke grup lewat tautan undangan | V2 |
| F-11 | Anggota dapat melihat siapa yang sudah membaca hari ini | V2 |
| F-12 | Pengguna dapat menulis catatan satu kalimat pada slip THR | V2 |
| F-13 | Anggota dapat mencolek anggota lain, maksimal sekali sehari per orang | V2 |
| F-14 | Admin dapat mengeluarkan anggota dan mengganti rencana | V2 |

### 4. Kebutuhan non-fungsional

| ID | Aspek | Kebutuhan |
| --- | --- | --- |
| NF-01 | Kinerja | Halaman hari ini tampil dalam 3 detik di jaringan 4G |
| NF-02 | Keandalan | Notifikasi terkirim paling lambat 5 menit dari jam pilihan, sejauh layanan push dan perangkat mengizinkan |
| NF-03 | Keamanan | Seluruh akses lewat HTTPS; data grup hanya bisa dibaca anggotanya |
| NF-04 | Privasi | Hanya menyimpan data yang diperlukan; pengguna dapat menghapus akun |
| NF-05 | Kemudahan | Dari notifikasi ke membaca cukup dua ketukan |
| NF-06 | Portabilitas | Bisa dipasang sebagai PWA di Android dan iOS |

### 5. Antarmuka

- **Layar:** Masuk, Hari Ini, Slip THR, Grup, Pengaturan.
- **Eksternal:** Google OAuth, Web Push, dan tautan ke aplikasi Alkitab (format tautan perikop perlu diuji di Android dan iPhone).

### 6. Aturan bisnis

1. Satu tanggal berisi satu perikop untuk satu grup.
2. Bacaan mengikuti tanggal. Perikop yang terlewat tidak menumpuk dan tidak dihitung sebagai utang.
3. Pengguna boleh membuka bacaan lama dengan sukarela.
4. Satu pengguna hanya punya satu catatan baca per tanggal.
5. Tidak ada peringkat, saldo, atau streak.
6. Aplikasi hanya menyimpan referensi ayat, bukan teks terjemahan.

### 7. Hal yang belum diputuskan

- Rencana baca pertama (contoh di brief dari Markus) dan siapa yang menyusun pembagian perikopnya.
- Jam pengingat bawaan (usulan: 06.00 waktu setempat).
- Apakah satu pengguna nanti boleh ikut lebih dari satu grup.
- Handle (@teduhharianrutin, @thr.teduh, @thrteduh), domain, dan nama repo (teduh-harian-rutin, thr-alkitab).

## C. Diagram Use Case

Aktor utama adalah Anggota. Admin grup mewarisi semua kemampuan Anggota, ditambah pengelolaan grup.

## D. Diagram Activity: Mulai Memakai

Alur dari membuka aplikasi sampai pengingat aktif.

## E. Diagram Activity: Baca Harian

Siklus yang berulang tiap hari, dari notifikasi sampai slip THR.

## F. Diagram Class

Struktur objek utama beserta atribut, operasi, dan hubungannya.

## G. Diagram Entitas (ERD)

Rancangan tabel database. Catatan baca unik per pengguna, grup, dan tanggal.
