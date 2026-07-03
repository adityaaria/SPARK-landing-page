# SPARK Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use spark:subagent-driven-development (recommended) or spark:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun landing page SPARK berbasis Next.js 14+ App Router dengan static export GitHub Pages, visual blueprint ignition schematic, dan seluruh konten Bahasa Indonesia.

**Architecture:** Aplikasi dibangun sebagai single-page App Router dengan data konten terstruktur, komponen presentasional reusable, serta satu hero SVG inline untuk motif circuit animation. Konfigurasi build menargetkan static export dengan `basePath` dan `assetPrefix` `/SPARK-landing-page`, lalu hasil `out/` dideploy via GitHub Actions Pages workflow.

**Tech Stack:** Next.js 14+, React, TypeScript, Tailwind CSS, next/font, GitHub Actions

## Global Constraints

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

---

### Task 1: Bersihkan artefak legacy dan scaffold project Next.js di root

**Files:**
- Delete: `SPARK-landing-page/spark-landing.html`
- Delete: `SPARK-landing-page/.git`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`
- Create: `next.config.mjs`
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `postcss.config.js`
- Create: `tailwind.config.ts`
- Create: `.gitignore`
- Create: `next-env.d.ts`
- Create: `public/` (only if needed by scaffold)

**Interfaces:**
- Consumes: repo root kosong selain dokumen spec/plan
- Produces: baseline project Next.js yang bisa di-install dan dibuild

- [ ] **Step 1: Hapus artefak legacy yang tidak sesuai struktur target**

```bash
rm -rf SPARK-landing-page
```

- [ ] **Step 2: Scaffold project Next.js di root repo**

```bash
npx create-next-app@latest . --ts --tailwind --app --use-npm --eslint --no-src-dir --import-alias "@/*"
```

- [ ] **Step 3: Pastikan struktur scaffold sesuai requirement**

```bash
find app public -maxdepth 2 -type f | sort
```

Expected: file App Router standar (`app/layout.tsx`, `app/page.tsx`, `app/globals.css`) dan tidak ada folder `src/`

- [ ] **Step 4: Jalankan install untuk memastikan dependency lengkap**

```bash
npm install
```

Expected: install selesai tanpa error dependency resolution

- [ ] **Step 5: Commit baseline scaffold**

```bash
git add .
git commit -m "chore: scaffold Next.js landing page app"
```

### Task 2: Konfigurasi static export, theme token, dan font foundation

**Files:**
- Modify: `next.config.mjs`
- Modify: `tailwind.config.ts`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `package.json`

**Interfaces:**
- Consumes: scaffold Next.js dari Task 1
- Produces:
  - export config GitHub Pages
  - theme token Tailwind untuk warna dan font
  - root layout dengan font mono + sans

- [ ] **Step 1: Tambahkan failing check untuk export config**

```bash
npm run build
```

Expected: PASS baseline build atau keluarkan warning/default output yang belum sesuai Pages config; catat bahwa `basePath`, `assetPrefix`, dan theme token belum diterapkan

- [ ] **Step 2: Tulis konfigurasi `next.config.mjs` untuk GitHub Pages**

```ts
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/SPARK-landing-page",
  assetPrefix: "/SPARK-landing-page",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

- [ ] **Step 3: Tulis token warna dan font di `tailwind.config.ts`**

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blueprint: {
          bg: "#0a1220",
          text: "#eaf0f6",
          muted: "#8b9bb8",
          spark: "#ff9142",
          sparkSoft: "#ffc978",
          circuit: "#6fe3d6",
        },
      },
      fontFamily: {
        mono: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        panel: "0 0 0 1px rgba(111, 227, 214, 0.14), 0 24px 60px rgba(4, 10, 20, 0.55)",
      },
      backgroundImage: {
        "blueprint-grid":
          "linear-gradient(rgba(111,227,214,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(111,227,214,0.08) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 4: Pasang font dan foundation style global**

```tsx
import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const sans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SPARK",
  description: "Landing page metodologi pengembangan software untuk coding agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${sans.variable} ${mono.variable} bg-blueprint-bg font-sans text-blueprint-text antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  background-color: #0a1220;
  background-image: linear-gradient(rgba(111, 227, 214, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(111, 227, 214, 0.08) 1px, transparent 1px);
  background-size: 32px 32px;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 5: Run build untuk verifikasi foundation tetap valid**

Run: `npm run build`
Expected: PASS dan menghasilkan folder `out/`

- [ ] **Step 6: Commit konfigurasi foundation**

```bash
git add next.config.mjs tailwind.config.ts app/layout.tsx app/globals.css package.json
git commit -m "feat: configure static export and theme foundation"
```

### Task 3: Tambahkan data model konten dan primitive UI reusable

**Files:**
- Create: `data/site-content.ts`
- Create: `components/ui/section-heading.tsx`
- Create: `components/ui/section-frame.tsx`
- Create: `components/ui/info-card.tsx`
- Create: `components/ui/doc-link-card.tsx`
- Create: `components/ui/workflow-step.tsx`
- Create: `components/ui/install-accordion.tsx`
- Create: `components/ui/copy-command.tsx`

**Interfaces:**
- Consumes: theme token dan font foundation dari Task 2
- Produces:
  - typed content exports
  - reusable UI primitives untuk seluruh section

- [ ] **Step 1: Tulis failing import check untuk data dan komponen**

```tsx
import { navLinks } from "@/data/site-content";
import { SectionHeading } from "@/components/ui/section-heading";

export default function Home() {
  return <div>{navLinks.length}</div>;
}
```

Run: `npm run build`
Expected: FAIL dengan module not found untuk path data dan komponen yang belum ada

- [ ] **Step 2: Buat `data/site-content.ts` dengan struktur typed**

```ts
export const navLinks = [
  { href: "#cara-kerja", label: "How it works" },
  { href: "#workflow", label: "Workflow" },
  { href: "#skills", label: "Skills" },
  { href: "#instalasi", label: "Install" },
  { href: "#docs", label: "Docs" },
] as const;

export const workflowSteps = [
  {
    step: "01",
    skill: "brainstorming",
    title: "Saring ide sebelum menulis kode",
    description:
      "Aktif sebelum implementasi untuk menggali kebutuhan, mengajukan pertanyaan, dan memvalidasi desain per bagian.",
  },
] as const;
```

Tambahkan seluruh data final untuk:
- hero
- how it works cards
- workflow 7 tahap
- skill mapping 4 kategori
- installation accordion seluruh harness
- philosophy 4 prinsip
- docs links
- footer links

- [ ] **Step 3: Implementasikan primitive UI reusable**

```tsx
import { PropsWithChildren } from "react";

type SectionFrameProps = PropsWithChildren<{
  className?: string;
  id?: string;
}>;

export function SectionFrame({ children, className = "", id }: SectionFrameProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-panel backdrop-blur ${className}`}
    >
      <span className="absolute left-4 top-4 h-5 w-5 border-l-2 border-t-2 border-blueprint-spark" />
      <span className="absolute right-4 top-4 h-5 w-5 border-r-2 border-t-2 border-blueprint-spark" />
      <span className="absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-blueprint-spark" />
      <span className="absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-blueprint-spark" />
      {children}
    </section>
  );
}
```

Implementasikan komponen lain dengan prop minimal berikut:
- `SectionHeading({ eyebrow, title, description })`
- `InfoCard({ title, description, accent, children })`
- `WorkflowStep({ step, skill, title, description })`
- `DocLinkCard({ title, href, description })`
- `InstallAccordion({ items })`
- `CopyCommand({ command })`

- [ ] **Step 4: Jalankan build untuk memverifikasi tipe dan impor**

Run: `npm run build`
Expected: PASS tanpa error import/module/type

- [ ] **Step 5: Commit data model dan primitive UI**

```bash
git add data/site-content.ts components/ui
git commit -m "feat: add landing page content model and UI primitives"
```

### Task 4: Bangun hero circuit dan komposisi halaman utama

**Files:**
- Create: `components/sections/site-header.tsx`
- Create: `components/sections/hero-section.tsx`
- Create: `components/sections/how-it-works-section.tsx`
- Create: `components/sections/workflow-section.tsx`
- Create: `components/sections/skill-mapping-section.tsx`
- Create: `components/sections/installation-section.tsx`
- Create: `components/sections/contributing-section.tsx`
- Create: `components/sections/philosophy-section.tsx`
- Create: `components/sections/docs-section.tsx`
- Create: `components/sections/site-footer.tsx`
- Create: `components/sections/circuit-hero.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes:
  - `navLinks`, `workflowSteps`, `installationItems`, `docsLinks` dari `data/site-content.ts`
  - primitive UI dari `components/ui/*`
- Produces:
  - semua section final landing page
  - satu halaman utuh yang responsive

- [ ] **Step 1: Tulis failing page composition**

```tsx
import { HeroSection } from "@/components/sections/hero-section";

export default function Home() {
  return <HeroSection />;
}
```

Run: `npm run build`
Expected: FAIL dengan module not found untuk section yang belum ada

- [ ] **Step 2: Implementasikan `CircuitHero` sebagai SVG inline**

```tsx
export function CircuitHero() {
  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id="trace" x1="0%" x2="100%" y1="0%" y2="0%">
          <stop offset="0%" stopColor="#6fe3d6" />
          <stop offset="100%" stopColor="#ff9142" />
        </linearGradient>
      </defs>
      <path
        d="M60 80 H180 V130 H300 V200 H430 V140 H560"
        fill="none"
        stroke="url(#trace)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="10 12"
      />
      <circle cx="60" cy="80" r="10" fill="#ff9142" />
      <circle cx="180" cy="130" r="10" fill="#6fe3d6" />
      <circle cx="300" cy="200" r="10" fill="#ffc978" />
      <circle cx="430" cy="140" r="10" fill="#6fe3d6" />
      <circle cx="560" cy="140" r="10" fill="#ff9142" />
    </svg>
  );
}
```

Lengkapi dengan label node, glow moving element, dan reduced-motion class fallback.

- [ ] **Step 3: Implementasikan seluruh section dan komposisi `app/page.tsx`**

```tsx
export default function Home() {
  return (
    <main className="relative isolate mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-4 sm:px-6 lg:px-8">
      <SiteHeader />
      <HeroSection />
      <HowItWorksSection />
      <WorkflowSection />
      <SkillMappingSection />
      <InstallationSection />
      <ContributingSection />
      <PhilosophySection />
      <DocsSection />
      <SiteFooter />
    </main>
  );
}
```

Pastikan:
- seluruh copy UI Bahasa Indonesia
- command install hero bisa dicopy
- nav mengarah ke anchor section
- installation menggunakan accordion
- docs berbentuk grid link cards
- footer memuat link Issues, Code of Conduct, GitHub

- [ ] **Step 4: Run build untuk verifikasi integrasi halaman**

Run: `npm run build`
Expected: PASS dan `out/index.html` terbentuk

- [ ] **Step 5: Commit komposisi halaman utama**

```bash
git add app/page.tsx components/sections
git commit -m "feat: build SPARK landing page sections"
```

### Task 5: Tambahkan interaksi, aksesibilitas, dan polish responsif

**Files:**
- Modify: `components/ui/install-accordion.tsx`
- Modify: `components/ui/copy-command.tsx`
- Modify: `components/sections/circuit-hero.tsx`
- Modify: `app/globals.css`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: section layout final dari Task 4
- Produces:
  - accordion keyboard-friendly
  - copy command feedback
  - reduced-motion compliance
  - responsive polish

- [ ] **Step 1: Tulis failing interaction expectation secara manual**

```text
Verify manually in browser:
- accordion item bisa dibuka/tutup
- tombol copy mengubah label sementara setelah sukses
- focus ring terlihat pada tombol, link, dan trigger accordion
- animasi hero berhenti saat prefers-reduced-motion aktif
```

Run: `npm run build`
Expected: PASS build, namun interaction polish mungkin belum lengkap

- [ ] **Step 2: Implementasikan accordion dan copy command yang accessible**

```tsx
"use client";

import { useState } from "react";

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="rounded-full border border-white/15 px-3 py-1 text-xs font-mono text-blueprint-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint-circuit"
    >
      {copied ? "Tersalin" : "Copy"}
    </button>
  );
}
```

Gunakan struktur button + `aria-expanded` untuk accordion, dan tambahkan fallback error handler clipboard yang tetap aman.

- [ ] **Step 3: Tambahkan polish responsif dan reduced-motion**

```css
@media (prefers-reduced-motion: reduce) {
  .motion-trace,
  .motion-glow {
    animation: none !important;
  }
}
```

Tambahkan class responsif untuk:
- stacking hero di mobile
- grid cards 1 kolom mobile, 2-4 kolom desktop sesuai section
- overflow handling command/code block

- [ ] **Step 4: Verifikasi build dan inspeksi output export**

Run: `npm run build`
Expected: PASS

Run: `find out -maxdepth 2 -type f | sort | head -40`
Expected: menampilkan `out/index.html` dan asset export Next.js di bawah `out/SPARK-landing-page` atau path setara hasil build statis

- [ ] **Step 5: Commit polish aksesibilitas**

```bash
git add components/ui/install-accordion.tsx components/ui/copy-command.tsx components/sections/circuit-hero.tsx app/globals.css app/page.tsx
git commit -m "feat: improve landing page accessibility and responsive behavior"
```

### Task 6: Tambahkan workflow GitHub Pages dan verifikasi akhir

**Files:**
- Create: `.github/workflows/deploy.yml`
- Modify: `README.md` (only if scaffold generated it and short deployment note helps)

**Interfaces:**
- Consumes: project yang sudah bisa dibuild static dari Task 5
- Produces:
  - workflow deploy GitHub Pages otomatis dari branch `main`
  - verifikasi akhir build project

- [ ] **Step 1: Tulis workflow GitHub Pages**

```yaml
name: Deploy Next.js site to Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - uses: actions/configure-pages@v5
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: Jalankan verifikasi akhir**

Run: `npm run build`
Expected: PASS tanpa error

Run: `git status --short`
Expected: hanya file yang memang menjadi hasil implementasi task

- [ ] **Step 3: Commit workflow deploy**

```bash
git add .github/workflows/deploy.yml README.md
git commit -m "ci: add GitHub Pages deployment workflow"
```

- [ ] **Step 4: Siapkan handoff hasil**

```text
Laporkan:
- file yang dibuat/diubah
- hasil `npm run build`
- catatan bahwa folder legacy sudah dihapus
- langkah user berikutnya: push ke main untuk trigger GitHub Pages
```
