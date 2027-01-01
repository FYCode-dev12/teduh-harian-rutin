# THR: Diagram Perancangan

Jan 1, 2027 · @Joel

Lanjutan bagian C–G dari PRD dan SKPL THR (Teduh Harian Rutin) draf v1. Label V2 menandai fitur yang belum masuk rilis pertama.

## C. Diagram Use Case

Anggota memakai semua fitur harian. Admin grup mewarisi kemampuan Anggota, ditambah pengelolaan grup. Layanan Google dan Web Push menjadi aktor pendukung.

![Diagram: Anggota membaca, admin mengelola grup (use case · anggota, admin, layanan luar)](images/chart-6f52fbf29f15e346.png)

*The text below describes the image above and may be incomplete or inexact.*

+ Kotak berwarna = V1, garis putus = V2
+ Masuk dengan Google
+ Atur profil dan pengingat
+ Lihat amplop hari ini
+ Cairkan (buka perikop)
+ Tandai dibaca dan lihat slip THR
+ Terima pengingat harian
+ Gabung grup lewat tautan
+ Lihat status baca grup
+ Tulis catatan satu kalimat
+ Colek anggota
+ Buat grup dan bagikan tautan
+ Keluarkan anggota, ganti rencana
+ Anggota
+ Admin grup
+ Google
+ App Alkitab
+ Web Push
+ Admin grup → Anggota
+ Anggota — Masuk dengan Google; Atur profil dan pengingat; Lihat amplop hari ini; Cairkan (buka perikop); Tandai dibaca dan lihat slip THR; Terima pengingat harian; Gabung grup lewat tautan; Lihat status baca grup; Tulis catatan satu kalimat; Colek anggota
+ Admin grup — Buat grup dan bagikan tautan; Keluarkan anggota, ganti rencana
+ Masuk dengan Google — Google
+ Cairkan (buka perikop) — App Alkitab
+ Terima pengingat harian — Web Push

| Use case | Kebutuhan | Versi |
| --- | --- | --- |
| Masuk dengan Google | F-01 | V1 |
| Atur profil dan pengingat | F-02, F-08 | V1 |
| Lihat amplop hari ini | F-03 | V1 |
| Cairkan (buka perikop) | F-04 | V1 |
| Tandai dibaca dan lihat slip THR | F-05, F-06 | V1 |
| Terima pengingat harian | F-07 | V1 |
| Gabung grup lewat tautan | F-10 | V2 |
| Lihat status baca, tulis catatan, colek | F-11, F-12, F-13 | V2 |
| Buat grup, bagikan tautan, kelola anggota dan rencana | F-09, F-14 | V2 |

## D. Diagram Activity: Mulai Memakai

Login dan gabung grup dilakukan sebelum pemasangan ke layar utama, supaya undangan sudah tersimpan di server. Di iPhone, pengguna mungkin perlu masuk lagi setelah membuka aplikasi dari ikon.

![Diagram: Dari membuka aplikasi sampai pengingat aktif (activity · mulai memakai)](images/chart-837638394b2d8bc4.png)

*The text below describes the image above and may be incomplete or inexact.*

+ Buka aplikasi atau tautan undangan (highlighted)
+ Sudah masuk?
+ Masuk dengan Google
+ Isi nama panggilan dan zona waktu · Pilih jam pengingat (usulan 06.00)
+ Ada undangan?
+ Gabung grup (V2)
+ Buat grup pribadi
+ iPhone, belum dipasang?
+ Pandu tambah ke layar utama, lalu buka dari ikon
+ Izinkan notifikasi?
+ Lanjut tanpa pengingat, aktifkan di Pengaturan
+ Simpan langganan push · Pengingat aktif
+ Layar Hari Ini (highlighted)
+ tidak
+ Buka aplikasi atau tautan undangan → Sudah masuk?
+ Sudah masuk? → Masuk dengan Google: belum
+ Sudah masuk? → Isi nama panggilan dan zona waktu: sudah
+ Isi nama panggilan dan zona waktu → Ada undangan?
+ Ada undangan? → Gabung grup (V2): ya
+ Ada undangan? → Buat grup pribadi: tidak
+ Buat grup pribadi → iPhone, belum dipasang?
+ iPhone, belum dipasang? → Pandu tambah ke layar utama, lalu buka dari ikon: ya
+ Pandu tambah ke layar utama, lalu buka dari ikon → tidak
+ iPhone, belum dipasang? → Izinkan notifikasi?
+ Izinkan notifikasi? → Lanjut tanpa pengingat, aktifkan di Pengaturan: tidak
+ Izinkan notifikasi? → Simpan langganan push · Pengingat aktif: ya
+ Simpan langganan push · Pengingat aktif → Layar Hari Ini
+ Lanjut tanpa pengingat, aktifkan di Pengaturan → Layar Hari Ini

## E. Diagram Activity: Baca Harian

Satu siklus per hari. Bacaan yang terlewat tidak menumpuk: besok muncul amplop baru sesuai tanggalnya.

![Diagram: Dari notifikasi ke membaca cukup dua ketukan (activity · baca harian)](images/chart-61386c6bd54dcd86.png)

+ Jam pengingat tiba (highlighted)
+ Kemarin kelewat?
+ Pakai teks: tetap cair, nggak hangus
+ Sistem kirim satu notifikasi
+ Ketuk notifikasi (ketukan 1)
+ Lihat amplop hari ini
+ Atau buka aplikasi langsung
+ Tekan Cairkan (ketukan 2)
+ Baca di aplikasi Alkitab, kembali
+ Tandai dibaca?
+ Tidak ada utang bacaan, besok amplop baru
+ Simpan catatan baca
+ Tampilkan slip THR · V2: catatan satu kalimat, opsional
+ Selesai sampai besok (highlighted)
+ tidak
+ Jam pengingat tiba → Kemarin kelewat?
+ Kemarin kelewat? → Pakai teks: tetap cair, nggak hangus: ya
+ Pakai teks: tetap cair, nggak hangus → tidak
+ Kemarin kelewat? → Sistem kirim satu notifikasi
+ Sistem kirim satu notifikasi → Ketuk notifikasi (ketukan 1)
+ Ketuk notifikasi (ketukan 1) → Lihat amplop hari ini
+ Atau buka aplikasi langsung → Lihat amplop hari ini
+ Lihat amplop hari ini → Tekan Cairkan (ketukan 2)
+ Tekan Cairkan (ketukan 2) → Baca di aplikasi Alkitab, kembali
+ Baca di aplikasi Alkitab, kembali → Tandai dibaca?
+ Tandai dibaca? → Tidak ada utang bacaan, besok amplop baru: tidak
+ Tandai dibaca? → Simpan catatan baca: ya
+ Simpan catatan baca → Tampilkan slip THR
+ Tampilkan slip THR → Selesai sampai besok
+ Tidak ada utang bacaan, besok amplop baru → Selesai sampai besok

## F. Diagram Class

Pemakai tunggal dimodelkan sebagai grup pribadi beranggota satu orang, sehingga V1 dan V2 memakai struktur yang sama. Catatan baca menyimpan salinan referensi ayat agar riwayat tidak berubah saat rencana diganti.

![Diagram: Catatan baca menghubungkan pengguna dan grup (class · 8 kelas)](images/chart-125744cd8127ae61.png)

*The text below describes the image above and may be incomplete or inexact.*

+ Pengguna
  + id: UUID
  + namaPanggilan: String
  + zonaWaktu: String
  + jamPengingat: Time
  + pengingatAktif: Boolean
  + aturPengingat()
  + hapusAkun()
+ Keanggotaan · peran: admin / anggota · aktif: Boolean · bergabungPada: DateTime
+ Grup
  + id: UUID
  + nama: String
  + pribadi: Boolean
  + tanggalMulai: Date
  + kodeUndangan: String
  + buatTautan()
  + gantiRencana()
  + keluarkan(anggota)
+ LanggananPush · endpoint: String · p256dh: String · auth: String
+ CatatanBaca
  + tanggal: Date
  + referensi: String
  + catatan: String (V2)
  + dibacaPada: DateTime
  + buatSlip()
+ RencanaBaca · id: UUID · nama: String · amplopUntuk(tanggal)
+ Amplop
  + hariKe: Integer
  + kitab: String
  + pasalAwal: Integer
  + ayatAwal: Integer
  + pasalAkhir: Integer
  + ayatAkhir: Integer
  + tautanAlkitab()
+ Colek (V2) · tanggal: Date · dari: Pengguna · ke: Pengguna · grup: Grup
+ Pengguna — Keanggotaan: 1 · \*
+ Keanggotaan — Grup: \* · 1
+ Pengguna — LanggananPush: 1 · \*
+ Pengguna — CatatanBaca: 1 · \*
+ Grup — CatatanBaca: 1 · \*
+ Grup — RencanaBaca: \* · 1
+ RencanaBaca — Amplop: 1 · \*
+ Pengguna — Colek (V2): 1 · \*

## G. Diagram Entitas (ERD)

Nama tabel memakai bahasa Inggris untuk kode. Aplikasi hanya menyimpan referensi ayat, bukan teks terjemahan.

![Diagram: Sembilan tabel, tanpa teks terjemahan Alkitab (ERD · 9 tabel)](images/chart-ffa7f231646b784c.png)

+ profiles
  + id PK, FK auth.users
  + nickname
  + timezone
  + reminder\_time
  + reminder\_enabled
  + created\_at
+ memberships
  + group\_id PK, FK
  + user\_id PK, FK
  + role
  + is\_active
  + joined\_at
+ groups
  + id PK
  + name
  + plan\_id FK
  + start\_date
  + invite\_code UQ
  + is\_personal
  + created\_by FK
+ push\_subscriptions
  + id PK
  + user\_id FK
  + endpoint UQ
  + p256dh
  + auth
+ reading\_logs
  + id PK
  + user\_id FK
  + group\_id FK
  + reading\_date
  + reference
  + note (V2)
  + read\_at
+ reading\_plans · id PK · name
+ reminder\_deliveries · user\_id PK, FK · reminder\_date PK · sent\_at
+ nudges (V2)
  + id PK
  + group\_id FK
  + from\_user FK
  + to\_user FK
  + nudge\_date
+ plan\_entries
  + id PK
  + plan\_id FK
  + day\_number
  + book
  + chapter\_start
  + verse\_start
  + chapter\_end
  + verse\_end
+ profiles — memberships: 1 · N
+ memberships — groups: N · 1
+ groups — reading\_plans: N · 1
+ reading\_plans — plan\_entries: 1 · N
+ profiles — push\_subscriptions: 1 · N
+ profiles — reading\_logs: N
+ profiles — nudges (V2): N
+ profiles — reminder\_deliveries: N
+ groups — reading\_logs: N
+ groups — nudges (V2): N

| Aturan data | Penerapan |
| --- | --- |
| Satu catatan baca per pengguna, grup, dan tanggal | unique (user\_id, group\_id, reading\_date) |
| Satu grup aktif per pengguna | unique (user\_id) untuk baris is\_active |
| Satu pengingat per hari | primary key (user\_id, reminder\_date) |
| Colek sekali sehari per orang | unique (from\_user, to\_user, nudge\_date) |
| Data grup hanya untuk anggotanya | Row Level Security di Supabase |

## Keputusan yang perlu dicek

| Hal | Yang dipakai di diagram |
| --- | --- |
| Aturan bisnis 4 menyebut satu catatan per tanggal, bagian G menyebut per pengguna, grup, dan tanggal | Mengikuti bagian G |
| Arti “sekali sehari per orang” pada colek | Per pasangan pengirim dan penerima |
| Cara menentukan amplop | Hari ke-n sejak tanggal mulai grup |
| Rencana baca sudah habis | Belum diputuskan |
| Hapus akun (NF-04) belum punya nomor F dan versi | Diusulkan masuk V1 |
