# Integration Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use spark:subagent-driven-development (recommended) or spark:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menambahkan menu navbar `Integration` dan section baru yang merangkum workflow Rudis → SPARK dengan styling mengikuti design system landing page existing.

**Architecture:** Perubahan dipecah menjadi tiga lapisan: data konten integration di `data/site-content.ts`, section presentasional baru di `components/sections/integration-section.tsx`, dan wiring navigasi/urutan section di `app/page.tsx`. Implementasi tidak meng-embed HTML sumber; isinya diangkat menjadi data terstruktur dan dirender ulang memakai pola visual existing.

**Tech Stack:** Next.js App Router, React, TypeScript, existing landing page design system, ESLint

## Global Constraints

- Navbar baru harus bernama `Integration`
- Link navbar harus mengarah ke anchor section pada halaman yang sama
- Styling harus memakai standar design system existing
- Konten harus berasal dari isi `rudis-spark-workflow.html`
- HTML sumber tidak boleh di-embed mentah
- Struktur landing page existing tidak boleh dirombak di luar kebutuhan section baru

---

### Task 1: Tambahkan data integration dan nav link baru

**Files:**
- Modify: `data/site-content.ts`

**Interfaces:**
- Consumes: struktur type dan export konten yang sudah ada di `data/site-content.ts`
- Produces:
  - `navLinks` dengan item `Integration`
  - typed content untuk heading integration, lane Rudis, lane SPARK, handoff, commands, dan note

- [ ] **Step 1: Tulis failing import check untuk data integration**

```tsx
import { integrationContent } from "@/data/site-content";

export default function Home() {
  return <pre>{integrationContent.heading.title}</pre>;
}
```

Run: `npm run build`
Expected: FAIL dengan error export `integrationContent` belum ada dari `@/data/site-content`

- [ ] **Step 2: Tambahkan type baru untuk konten integration**

```ts
export type IntegrationStepItem = {
  title: string;
  description: string;
};

export type IntegrationHandoffItem = {
  label: string;
  value: string;
  accent: "rudis" | "spark";
};

export type IntegrationContent = {
  heading: {
    eyebrow: string;
    title: string;
    description: string;
  };
  rail: {
    leftLabel: string;
    rightLabel: string;
    points: Array<{
      label: string;
      accent: "rudis" | "spark" | "neutral";
    }>;
  };
  lanes: {
    rudis: {
      title: string;
      tag: string;
      steps: IntegrationStepItem[];
    };
    spark: {
      title: string;
      tag: string;
      steps: IntegrationStepItem[];
    };
  };
  handoff: IntegrationHandoffItem[];
  commands: string[];
  note: string;
};
```

- [ ] **Step 3: Tambahkan nav link `Integration` dan export konten final**

```ts
export const navLinks: NavLink[] = [
  { href: "#how", label: "How it works" },
  { href: "#workflow", label: "Workflow" },
  { href: "#integration", label: "Integration" },
  { href: "#skills", label: "Skills" },
  { href: "#install", label: "Install" },
  { href: "#docs", label: "Docs" },
];

export const integrationContent: IntegrationContent = {
  heading: {
    eyebrow: "INTEGRATION",
    title: "Rudis masuk sebagai intake, SPARK melanjutkan eksekusi",
    description:
      "Rudis menyusun intent fitur dan arahan tugas. SPARK mengambil alih setelah analisis untuk mengubah task itu menjadi rencana implementasi, verifikasi, dan gerbang review yang rinci.",
  },
  rail: {
    leftLabel: "◂ Rudis menyusun niat",
    rightLabel: "SPARK mengeksekusi ▸",
    points: [
      { label: "tasks", accent: "rudis" },
      { label: "analyze", accent: "rudis" },
      { label: "handoff", accent: "neutral" },
      { label: "install", accent: "spark" },
      { label: "continue", accent: "spark" },
      { label: "approve", accent: "spark" },
    ],
  },
  lanes: {
    rudis: {
      title: "Rudis",
      tag: "// intent layer",
      steps: [
        {
          title: "Buat arahan tugas",
          description:
            "Jalankan `/rudis.tasks` setelah spec dan plan siap. Output ditulis ke `specs/<feature>/tasks.md`.",
        },
        {
          title: "Periksa konsistensi",
          description:
            "Jalankan `/rudis.analyze` untuk mencari celah antara `spec.md`, `plan.md`, dan `tasks.md`.",
        },
      ],
    },
    spark: {
      title: "SPARK",
      tag: "// execution layer",
      steps: [
        {
          title: "Aktifkan integrasi Rudis",
          description:
            "Jalankan `spark integration install rudis` sekali dari root proyek.",
        },
        {
          title: "Lanjutkan dengan SPARK",
          description:
            "Katakan pada agent: `Continue my Rudis tasks with SPARK.`",
        },
        {
          title: "Setujui rencana SPARK",
          description:
            "SPARK mengubah intent tugas menjadi rencana rinci: tes, pembacaan dan pengeditan file, verifikasi, serta gerbang review.",
        },
      ],
    },
  },
  handoff: [
    {
      label: "Rudis output",
      value: "`tasks.md` — apa yang dibangun, urutan user story, penanda paralel, checkpoint.",
      accent: "rudis",
    },
    {
      label: "SPARK output",
      value: "`docs/spark/plans/...` — cara implementasi: TDD, review, verifikasi.",
      accent: "spark",
    },
  ],
  commands: [
    "spark integration install rudis",
    "Continue my Rudis tasks with SPARK.",
    "Continue my Rudis tasks for specs/001-invoice with SPARK.",
  ],
  note:
    "SPARK tidak langsung mengeksekusi task Rudis. Ia membacanya sebagai intake tugas eksternal, lalu menyusun rencana implementasinya sendiri sebelum eksekusi.",
};
```

- [ ] **Step 4: Run build untuk memastikan export data valid**

Run: `npm run build`
Expected: PASS atau, jika section `Integration` belum dirender, minimal tidak ada error type/export dari `data/site-content.ts`

- [ ] **Step 5: Commit perubahan data content**

```bash
git add data/site-content.ts
git commit -m "feat: add integration content data"
```

### Task 2: Buat section `Integration` dengan design system existing

**Files:**
- Create: `components/sections/integration-section.tsx`

**Interfaces:**
- Consumes:
  - `integrationContent` dari `@/data/site-content`
  - pattern class dan visual language existing dari halaman sekarang
- Produces:
  - `IntegrationSection(): JSX.Element`
  - anchor `id="integration"` untuk navbar

- [ ] **Step 1: Tulis failing page import untuk section baru**

```tsx
import { IntegrationSection } from "@/components/sections/integration-section";

export default function Home() {
  return <IntegrationSection />;
}
```

Run: `npm run build`
Expected: FAIL dengan module not found untuk `@/components/sections/integration-section`

- [ ] **Step 2: Buat skeleton section dengan heading dan anchor**

```tsx
import { integrationContent } from "@/data/site-content";

export function IntegrationSection() {
  return (
    <section id="integration" className="spark-section">
      <div className="spark-wrap">
        <div className="spark-eyebrow">{integrationContent.heading.eyebrow}</div>
        <h2 className="spark-section-title">{integrationContent.heading.title}</h2>
        <p className="spark-section-lede">{integrationContent.heading.description}</p>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Implementasikan seluruh blok section dengan kelas existing**

```tsx
import { integrationContent } from "@/data/site-content";

export function IntegrationSection() {
  return (
    <section id="integration" className="spark-section">
      <div className="spark-wrap">
        <div className="spark-eyebrow">{integrationContent.heading.eyebrow}</div>
        <h2 className="spark-section-title">{integrationContent.heading.title}</h2>
        <p className="spark-section-lede">{integrationContent.heading.description}</p>

        <div className="spark-panel">
          <div className="spark-integration-rail">{/* rail overview */}</div>
        </div>

        <div className="spark-integration-lanes">
          {/* lane Rudis */}
          {/* lane SPARK */}
        </div>

        <div className="spark-integration-handoff">
          {/* handoff summary */}
        </div>

        <div className="spark-panel spark-terminal">
          {/* quick-use commands */}
        </div>

        <div className="spark-note">{integrationContent.note}</div>
      </div>
    </section>
  );
}
```

Lengkapi implementasi final dengan:
- rail points dari `integrationContent.rail.points`
- dua lane dari `integrationContent.lanes.rudis.steps` dan `integrationContent.lanes.spark.steps`
- handoff dari `integrationContent.handoff`
- quick-use commands dari `integrationContent.commands`

- [ ] **Step 4: Run build untuk memverifikasi section dapat dikompilasi**

Run: `npm run build`
Expected: PASS tanpa error import atau type untuk `IntegrationSection`

- [ ] **Step 5: Commit section baru**

```bash
git add components/sections/integration-section.tsx
git commit -m "feat: add integration section"
```

### Task 3: Sambungkan navbar dan urutan section halaman

**Files:**
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes:
  - `IntegrationSection` dari `@/components/sections/integration-section`
  - `navLinks` yang sudah memuat `#integration`
- Produces:
  - navbar menampilkan `Integration`
  - section `Integration` tampil setelah `Workflow` dan sebelum `Skills`

- [ ] **Step 1: Tulis failing integration wiring check**

```tsx
import { IntegrationSection } from "@/components/sections/integration-section";
```

Run: `npm run build`
Expected: FAIL jika import atau penempatan section belum terhubung benar di `app/page.tsx`

- [ ] **Step 2: Tambahkan link navbar baru dengan mapping data**

```tsx
import { navLinks, repoUrl } from "@/data/site-content";

<div className="spark-navlinks">
  {navLinks.map((link) => (
    <a key={link.href} href={link.href}>
      {link.label}
    </a>
  ))}
</div>
```

Jika file saat ini masih hardcoded, ganti blok link hardcoded dengan mapping `navLinks` di atas supaya `Integration` ikut muncul dari source data yang sama.

- [ ] **Step 3: Sisipkan `IntegrationSection` pada urutan halaman yang benar**

```tsx
import { IntegrationSection } from "@/components/sections/integration-section";

<main id="top">
  {/* hero */}
  {/* how */}
  {/* workflow */}
  <IntegrationSection />
  {/* skills */}
  {/* install */}
  {/* docs */}
</main>
```

- [ ] **Step 4: Run build untuk verifikasi navigation dan page composition**

Run: `npm run build`
Expected: PASS dan `out/index.html` terbentuk

- [ ] **Step 5: Commit wiring halaman**

```bash
git add app/page.tsx
git commit -m "feat: wire integration navigation section"
```

### Task 4: Rapikan responsivitas dan verifikasi akhir

**Files:**
- Modify: `app/globals.css`
- Modify: `components/sections/integration-section.tsx`

**Interfaces:**
- Consumes: section integration yang sudah terhubung di halaman
- Produces:
  - layout lane/handoff/terminal yang responsif
  - command text tetap terbaca di mobile
  - consistency dengan design system existing

- [ ] **Step 1: Tulis failing responsive polish expectation**

```text
Verify manually after render:
- navbar memiliki item Integration
- anchor #integration berfungsi
- lane berubah dari dua kolom ke satu kolom di mobile
- command block tidak overflow tanpa kontrol
- note dan handoff tetap terbaca di layar kecil
```

Run: `npm run build`
Expected: PASS build, namun polish responsif bisa saja belum lengkap

- [ ] **Step 2: Tambahkan class/style scoped untuk layout integration**

```css
.spark-integration-lanes {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.spark-integration-handoff {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

@media (max-width: 768px) {
  .spark-integration-lanes,
  .spark-integration-handoff {
    grid-template-columns: 1fr;
  }
}
```

Lengkapi dengan class nyata yang dipakai `IntegrationSection`, tetap mengikuti naming dan visual pattern existing.

- [ ] **Step 3: Jalankan verifikasi akhir lengkap**

Run: `npm run lint`
Expected: PASS tanpa lint error

Run: `npm run build`
Expected: PASS tanpa build error

- [ ] **Step 4: Cek diff akhir**

Run: `git status --short`
Expected: hanya file implementasi integration yang berubah

- [ ] **Step 5: Commit polish akhir**

```bash
git add app/globals.css components/sections/integration-section.tsx app/page.tsx data/site-content.ts
git commit -m "feat: polish integration section layout"
```
