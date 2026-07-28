# Integration Section Design

**Tanggal:** 2026-07-28
**Status:** Disetujui untuk ditulis sebagai spesifikasi
**Topik:** Penambahan menu navbar `Integration` dan section konten integrasi Rudis → SPARK

## Ringkasan

Landing page SPARK akan ditambah satu menu navbar baru bernama `Integration` yang mengarah ke section baru pada halaman yang sama. Section ini merangkum konten workflow Rudis → SPARK dari file referensi `rudis-spark-workflow.html`, tetapi tampil sepenuhnya dengan design system yang sudah ada di project saat ini.

Perubahan ini hanya menambah konten dan struktur navigasi. Visual system, tokens, pola layout, dan gaya komponen mengikuti standar landing page existing. Tidak ada embed HTML mentah, iframe, atau halaman terpisah.

## Tujuan

- Menambahkan item navbar `Integration`
- Menambahkan section `Integration` ke landing page utama
- Memasukkan isi workflow Rudis → SPARK ke section baru
- Menjaga konsistensi dengan design system existing

## Batasan Global

- Navbar baru harus bernama `Integration`
- Link navbar harus mengarah ke anchor section pada halaman yang sama
- Styling harus memakai standar design system existing
- Konten harus berasal dari isi `rudis-spark-workflow.html`
- HTML sumber tidak boleh di-embed mentah
- Struktur landing page existing tidak boleh dirombak di luar kebutuhan section baru

## Kondisi Existing

Landing page saat ini:

- memiliki navbar dengan item `How it works`, `Workflow`, `Skills`, `Install`, dan `Docs`
- menaruh section langsung di `app/page.tsx`
- sudah memiliki visual system blueprint/schematic sendiri
- memiliki sumber data konten terpusat sebagian di `data/site-content.ts`

File referensi `rudis-spark-workflow.html` memuat konten integrasi berikut:

- judul dan ringkasan Rudis → SPARK
- rail lima titik: tasks, analyze, handoff, install, continue, approve
- dua lane:
  - Rudis sebagai intent layer
  - SPARK sebagai execution layer
- handoff strip:
  - output Rudis: `tasks.md`
  - output SPARK: `docs/spark/plans/...`
- quick-use commands
- note penutup bahwa SPARK membaca task Rudis sebagai intake eksternal lalu menyusun rencananya sendiri

## Keputusan Desain

Section `Integration` akan:

- menggunakan section heading yang sama seperti section existing
- tampil sebagai bagian native dari landing page, bukan halaman terpisah
- berada setelah `Workflow` dan sebelum `Skills`

Urutan ini dipilih karena:

- `Workflow` menjelaskan alur internal SPARK
- `Integration` menjelaskan bagaimana SPARK menerima handoff dari sistem eksternal bernama Rudis
- `Skills` tetap muncul setelah itu sebagai peta library internal

## Struktur Konten Section

Section `Integration` akan memuat blok berikut:

1. heading section
   - eyebrow bertema integrasi
   - title yang menjelaskan Rudis → SPARK handoff
   - deskripsi singkat integrasi

2. rail overview
   - representasi berurutan dari fase Rudis ke SPARK
   - cukup sebagai visual summary, tidak perlu menyalin SVG sumber persis

3. dua lane konten
   - lane Rudis:
     - buat arahan tugas
     - periksa konsistensi
   - lane SPARK:
     - aktifkan integrasi Rudis
     - lanjutkan dengan SPARK
     - setujui rencana SPARK

4. handoff summary
   - output Rudis
   - output SPARK

5. quick-use commands
   - `spark integration install rudis`
   - `Continue my Rudis tasks with SPARK.`
   - `Continue my Rudis tasks for specs/001-invoice with SPARK.`

6. note penutup
   - SPARK tidak langsung mengeksekusi task Rudis
   - SPARK membaca task itu sebagai intake eksternal lalu membuat rencana implementasi sendiri

## Adaptasi ke Design System Existing

Section baru harus mengikuti standar existing, bukan styling file HTML sumber. Itu berarti:

- memakai token warna existing
- memakai typography existing
- memakai panel/layout styling existing
- memakai rhythm spacing existing
- anchor dan interaction mengikuti pola existing

Komponen baru boleh dibuat bila memang membantu pemisahan tanggung jawab, tetapi tidak boleh memperkenalkan sistem visual baru.

## Organisasi File

Perubahan diperkirakan menyentuh:

- `data/site-content.ts`
  - tambah item navbar
  - tambah data integration section

- `app/page.tsx`
  - sisipkan section `Integration` di urutan yang sudah dipilih

- file section baru jika dibutuhkan, misalnya:
  - `components/sections/integration-section.tsx`

Jika implementasi current page masih sangat inline, pengenalan satu komponen section baru tetap dibenarkan selama scoped dan tidak berubah menjadi refactor besar.

## Tanggung Jawab Data

Konten integration sebaiknya disimpan sebagai data terstruktur, bukan hardcoded besar di JSX. Tujuannya:

- menjaga konsistensi dengan pola existing
- memisahkan konten dan presentasi
- mempermudah update copy di masa depan

Data minimum yang dibutuhkan:

- nav link
- heading content
- lane items Rudis
- lane items SPARK
- handoff items
- quick-use commands
- closing note

## Aksesibilitas

Persyaratan aksesibilitas untuk perubahan ini:

- link navbar `Integration` harus dapat difokus via keyboard
- anchor section harus dapat dinavigasi dengan benar
- command text tetap terbaca dan tidak terpotong buruk di mobile
- struktur visual dua lane tetap linear dan terbaca di layar kecil

## Responsivitas

Section `Integration` harus:

- tampil dua kolom atau dua lane di desktop bila muat
- turun menjadi satu kolom berurutan di mobile
- mempertahankan keterbacaan command dan label teknis

## Di Luar Scope

- integrasi backend nyata dengan Rudis
- command execution logic
- import isi HTML mentah
- halaman integrasi terpisah
- sistem animasi baru khusus section ini

## Strategi Verifikasi

Verifikasi minimum setelah implementasi:

- `npm run build` harus lulus
- `npm run lint` harus lulus
- navbar menampilkan item `Integration`
- klik navbar `Integration` membawa pengguna ke section baru
- section baru tampil konsisten dengan design system existing

## Risiko dan Mitigasi

1. Risiko section terasa tempelan dari HTML eksternal
   - mitigasi: bangun ulang dengan komponen dan token existing

2. Risiko `app/page.tsx` makin padat
   - mitigasi: ekstrak section baru ke komponen terpisah bila implementasi inline mulai terlalu besar

3. Risiko konten integration terlalu literal dan bentrok dengan tone landing page
   - mitigasi: pertahankan isi teknis, tetapi rapikan narasi agar selaras dengan copy existing

## Keputusan Implementasi

Implementasi akan:

- menambah nav link `Integration`
- menambah section baru native ke landing page
- mengadopsi isi HTML sumber ke struktur data dan section React
- memakai design system existing

Implementasi tidak akan:

- menyalin CSS/HTML sumber secara mentah
- membuat page baru
- mengubah arsitektur landing page lebih luas dari yang diperlukan
