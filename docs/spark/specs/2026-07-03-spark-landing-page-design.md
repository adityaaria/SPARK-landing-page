# SPARK Landing Page Design

**Tanggal:** 2026-07-03
**Status:** Disetujui untuk ditulis sebagai spesifikasi
**Topik:** Landing page static export untuk project open-source SPARK

## Ringkasan

Landing page ini dibangun sebagai aplikasi Next.js 14+ berbasis App Router, TypeScript, dan Tailwind CSS, dengan target deployment GitHub Pages pada path `/SPARK-landing-page`. Halaman bersifat single-page dan seluruh kontennya menggunakan Bahasa Indonesia, dengan nama skill, command, dan nama proper tetap mengikuti istilah aslinya.

Pendekatan yang dipilih adalah komposisi komponen statis yang reusable, dengan visual utama bergaya "blueprint ignition schematic". Fokusnya adalah presisi visual, keterbacaan teknis, dan kompatibilitas static export tanpa ketergantungan animasi tambahan di luar React, Next.js, SVG, CSS, dan Tailwind.

## Tujuan

- Menginisialisasi project Next.js langsung di root repo.
- Menghapus total artefak HTML lama yang bukan bagian struktur Next.js final.
- Menghasilkan landing page statis yang siap dibuild ke `out/` dan dideploy otomatis ke GitHub Pages.
- Menampilkan positioning SPARK sebagai methodology untuk coding agents, bukan landing page SaaS generik.

## Batasan Global

- Framework: Next.js 14+ dengan App Router.
- Bahasa: TypeScript.
- Styling: Tailwind CSS.
- Struktur: tanpa `src/` directory.
- Export: static export dengan `output: 'export'`.
- Hosting target: `https://adityaaria.github.io/SPARK-landing-page/`.
- `basePath` dan `assetPrefix` harus bernilai `/SPARK-landing-page`.
- Semua copy UI dalam Bahasa Indonesia.
- Visual wajib menghormati `prefers-reduced-motion`.
- Semua komponen harus responsive hingga mobile.
- Warna dan font tidak di-hardcode berulang di komponen; harus disentralisasi sebagai theme token.

## Kondisi Awal Repository

Repository root belum berisi project Next.js yang valid. Artefak yang ditemukan adalah folder lama `SPARK-landing-page/` yang berisi:

- nested git metadata: `SPARK-landing-page/.git`
- file HTML lama: `SPARK-landing-page/spark-landing.html`

Artefak tersebut dianggap legacy dan harus dihapus total selama implementasi karena:

- tidak sesuai dengan struktur target Next.js di root repo
- berpotensi membingungkan path deployment
- nested `.git` di dalam repo utama adalah struktur yang tidak valid untuk hasil akhir

## Arsitektur Halaman

Landing page diimplementasikan sebagai satu route utama:

- `app/page.tsx` sebagai komposisi seluruh section

Section yang ditampilkan:

1. Nav
2. Hero
3. How it works
4. Basic Workflow
5. Skill Mapping
6. Installation
7. Contributing & Update
8. Philosophy
9. Docs
10. Footer

Setiap section dibangun dari data terstruktur agar layout dan copy tidak tersebar sebagai JSX mentah besar. Ini menjaga file tetap fokus dan memudahkan perubahan copy atau urutan konten.

## Sistem Komponen

Komponen reusable yang akan dibuat:

- `SectionFrame` atau padanan setara untuk panel dengan bracket corners
- `InfoCard` untuk kartu konten generik
- `WorkflowStep` untuk langkah bernomor di workflow
- `InstallAccordion` untuk item instalasi yang expand/collapse
- `DocLinkCard` untuk kartu tautan dokumentasi
- `CircuitHero` untuk elemen SVG hero yang menjadi signature visual
- `SectionHeading` untuk heading section yang konsisten

Tanggung jawab komponen:

- komponen presentasional fokus pada rendering
- data section didefinisikan terpusat di file constants/data
- logika interaktif dibatasi ke accordion dan perilaku UI ringan

## Sistem Visual

Tema visual mengacu pada "blueprint ignition schematic" dengan karakter berikut:

- background navy gelap `#0a1220`
- grid blueprint tipis sebagai layer global
- aksen ignition oranye tembaga `#ff9142` dan highlight `#ffc978`
- aksen trace/circuit cyan `#6fe3d6`
- teks utama off-white `#eaf0f6`
- teks sekunder abu kebiruan `#8b9bb8`

Panel utama menggunakan bracket corners berbentuk garis L di empat sudut. Efek ini diterapkan melalui utility class atau elemen dekoratif reusable, bukan markup ad hoc per section.

Tipografi:

- mono untuk heading, label, angka, dan command
- sans untuk body copy

Font dipasang melalui Next font integration agar konsisten pada static export.

## Hero dan Motion

Hero memuat:

- eyebrow: `METHODOLOGY FOR CODING AGENTS`
- heading utama: `Scan · Prompt · AI · Routing · Knowledge`
- deskripsi SPARK sesuai requirement
- CTA ke Install dan GitHub
- command install yang bisa dicopy
- diagram sirkuit animasi sebagai elemen visual utama

Diagram hero dibangun sebagai inline SVG agar:

- tidak bergantung pada asset eksternal
- mudah diwarnai dengan token tema
- aman untuk static export
- mudah dikendalikan untuk reduced motion

Animasi menampilkan node:

- `SCAN`
- `PROMPT`
- `AI`
- `ROUTING`
- `KNOWLEDGE`

Jalur antar-node divisualkan sebagai trace sirkuit dengan glow yang bergerak looping. Saat `prefers-reduced-motion` aktif:

- pergerakan glow dimatikan atau diganti state statis
- transisi non-esensial dipangkas
- layout dan informasi tetap utuh tanpa ketergantungan motion

## Struktur Konten

### Nav

- logo teks `SPARK`
- dot berkedip ringan
- anchor links ke section: How it works, Workflow, Skills, Install, Docs
- CTA ke repository GitHub

### How it works

Tiga kartu inti:

- Gali spesifikasi
- Susun rencana
- Eksekusi mandiri

Kartu menekankan bahwa SPARK bekerja sebagai workflow engineering terstruktur, bukan sekadar prompt snippets.

### Basic Workflow

Tujuh tahap ditampilkan sebagai urutan bernomor yang eksplisit. Karena ini urutan proses nyata, UI harus memberi penekanan arah dan progresi, bukan sekadar grid acak.

### Skill Mapping

Empat kategori:

- Testing
- Debugging
- Collaboration
- Meta

Representasi terbaik adalah grid kategori dengan daftar skill per kategori, dipertegas oleh badge, divider, atau circuit separators agar mudah dipindai.

### Installation

Installation dibuat sebagai accordion agar daftar harness panjang tetap ringkas di mobile. Setiap item memuat:

- nama harness
- command asli persis seperti requirement
- catatan tambahan jika ada

Copy command harus mudah disalin, idealnya dengan tombol copy kecil di sisi kanan.

### Contributing & Update

Section ini menegaskan batas kontribusi, alur branch, penggunaan `writing-skills`, penggunaan `spark-evals`, serta fakta bahwa update SPARK bergantung pada coding agent dan sering otomatis.

### Philosophy

Empat prinsip ditampilkan sebagai grid ringkas dengan emphasis tinggi:

- Test-Driven Development
- Systematic over ad-hoc
- Complexity reduction
- Evidence over claims

### Docs

Grid kartu tautan ke dokumen dan resource resmi yang disebut dalam requirement.

### Footer

Footer memuat:

- identitas SPARK
- link Issues, Code of Conduct, GitHub
- catatan atribusi Aditya Aria dan kontributor
- lisensi MIT

## Data dan Organisasi File

File akan dipecah agar tanggung jawab jelas:

- `app/` untuk route dan global styles
- `components/` untuk komponen section/presentational
- `components/ui/` atau struktur setara untuk primitive reusable
- `lib/` atau `data/` untuk konstanta konten, navigasi, workflow, skill mapping, docs links, dan install commands

Konten yang panjang seperti daftar installation harness dan docs links tidak dideklarasikan inline di `page.tsx`. Sebaliknya, ia ditempatkan di file data typed agar:

- lebih mudah diverifikasi
- meminimalkan noise pada file halaman utama
- memisahkan concern presentasi dan konten

## Konfigurasi Build dan Deploy

Project harus dikonfigurasi untuk GitHub Pages:

- `next.config.js` atau `next.config.mjs` memuat `output: 'export'`
- `basePath: '/SPARK-landing-page'`
- `assetPrefix: '/SPARK-landing-page'`
- dukungan image harus kompatibel dengan static export

Workflow GitHub Actions:

- trigger pada push ke `main`
- build project
- upload artifact dari folder `out/`
- deploy ke GitHub Pages

Workflow harus mengikuti mekanisme GitHub Pages modern, bukan workflow yang meng-commit hasil build ke branch lain.

## Aksesibilitas

Persyaratan aksesibilitas:

- kontras teks terhadap background cukup tinggi
- focus state keyboard terlihat jelas
- accordion dapat dioperasikan via keyboard
- link dan button memiliki label yang jelas
- reduced motion dihormati
- dekorasi visual tidak mengganggu pembacaan konten utama

## Strategi Testing dan Verifikasi

Verifikasi minimum implementasi:

- `npm run build` harus berhasil dan menghasilkan folder `out/`
- static export harus berjalan tanpa error path untuk GitHub Pages
- TypeScript tidak error
- tidak ada dependency runtime yang tidak perlu
- layout utama tetap terbaca pada mobile dan desktop

Karena proyek ini terutama berupa landing page, fokus verifikasi adalah:

- validitas build/export
- stabilitas struktur komponen
- akurasi konten requirement
- perilaku interaktif dasar accordion/copy command

## Risiko dan Mitigasi

1. Risiko nested repo lama mencemari struktur baru
   - mitigasi: hapus total folder legacy sebelum scaffolding final

2. Risiko asset path rusak saat deploy ke GitHub Pages
   - mitigasi: set `basePath` dan `assetPrefix` eksplisit sejak awal, lalu verifikasi hasil build

3. Risiko visual terlalu dekoratif dan kehilangan keterbacaan
   - mitigasi: pertahankan hierarchy teks kuat, gunakan dekorasi sebagai layer sekunder

4. Risiko animasi hero mengganggu performa atau aksesibilitas
   - mitigasi: gunakan SVG/CSS ringan dan reduced-motion fallback

## Di Luar Scope

- CMS atau source konten dinamis
- i18n multi-bahasa
- backend/API
- analitik
- library animasi eksternal
- dark/light theme toggle

## Keputusan Implementasi

Implementasi akan memakai:

- komponen statis reusable
- data-driven content sections
- inline SVG untuk hero circuit
- Tailwind theme tokens untuk warna dan font
- GitHub Actions untuk deploy GitHub Pages

Implementasi tidak akan memakai:

- library animasi tambahan
- struktur multipage
- penyimpanan konten eksternal
- pemertahanan file HTML lama
