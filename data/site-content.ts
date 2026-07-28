export type NavLink = {
  href: string;
  label: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  command: string;
  primaryCta: {
    href: string;
    label: string;
  };
  secondaryCta: {
    href: string;
    label: string;
  };
};

export type InfoCardItem = {
  title: string;
  description: string;
  accent: "spark" | "circuit";
};

export type WorkflowItem = {
  step: string;
  skill: string;
  title: string;
  description: string;
};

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

export type SkillCategory = {
  title: string;
  description: string;
  skills: string[];
};

export type InstallationItem = {
  id: string;
  name: string;
  commands: string[];
  note?: string;
};

export type PhilosophyItem = {
  title: string;
  description: string;
};

export type DocLinkItem = {
  title: string;
  href: string;
  description: string;
};

export const repoUrl = "https://github.com/adityaaria/SPARK";

export const navLinks: NavLink[] = [
  { href: "#cara-kerja", label: "How it works" },
  { href: "#workflow", label: "Workflow" },
  { href: "#integration", label: "Integration" },
  { href: "#skills", label: "Skills" },
  { href: "#instalasi", label: "Install" },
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
      value:
        "`tasks.md` — apa yang dibangun, urutan user story, penanda paralel, checkpoint.",
      accent: "rudis",
    },
    {
      label: "SPARK output",
      value:
        "`docs/spark/plans/...` — cara implementasi: TDD, review, verifikasi.",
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

export const heroContent: HeroContent = {
  eyebrow: "METHODOLOGY FOR CODING AGENTS",
  title: "Scan · Prompt · AI · Routing · Knowledge",
  description:
    "SPARK adalah metodologi pengembangan software lengkap untuk coding agent — dibangun di atas kumpulan skill yang composable, lengkap dengan instruksi awal yang memastikan agent benar-benar memakainya.",
  command: "npx @adityaaria/spark install",
  primaryCta: {
    href: "#instalasi",
    label: "Pasang SPARK",
  },
  secondaryCta: {
    href: repoUrl,
    label: "Lihat di GitHub",
  },
};

export const howItWorksCards: InfoCardItem[] = [
  {
    title: "Gali spesifikasi",
    description:
      "Ide kasar diperhalus lewat percakapan, dipresentasikan bertahap, lalu dikunci hanya setelah desainnya benar-benar disetujui.",
    accent: "spark",
  },
  {
    title: "Susun rencana",
    description:
      "Rencana implementasi ditulis sejelas instruksi untuk junior engineer, dengan tekanan pada TDD merah/hijau, YAGNI, dan DRY.",
    accent: "circuit",
  },
  {
    title: "Eksekusi mandiri",
    description:
      "Task dipecah kecil, dikerjakan oleh subagent atau eksekusi bertahap, ditinjau, diverifikasi, lalu lanjut ke langkah berikutnya.",
    accent: "spark",
  },
];

export const workflowSteps: WorkflowItem[] = [
  {
    step: "01",
    skill: "brainstorming",
    title: "Aktif sebelum menulis kode",
    description:
      "Menyaring ide lewat pertanyaan, presentasi desain per bagian, lalu menyimpan dokumen desain yang bisa disetujui eksplisit.",
  },
  {
    step: "02",
    skill: "using-git-worktrees",
    title: "Buat workspace terisolasi",
    description:
      "Setelah desain disetujui, agent membuat workspace branch baru, memastikan baseline bersih, dan menghindari kerja langsung di konteks yang berisiko.",
  },
  {
    step: "03",
    skill: "writing-plans",
    title: "Pecah kerja jadi langkah kecil",
    description:
      "Plan dipecah menjadi tugas 2–5 menit yang menyebut file path, urutan kerja, dan langkah verifikasi secara eksplisit.",
  },
  {
    step: "04",
    skill: "subagent-driven-development / executing-plans",
    title: "Eksekusi dengan checkpoint",
    description:
      "Task dikirim ke subagent per langkah dengan review dua tahap, atau dieksekusi inline bertahap dengan checkpoint yang dapat diaudit.",
  },
  {
    step: "05",
    skill: "test-driven-development",
    title: "Jalankan RED → GREEN → REFACTOR",
    description:
      "Tidak ada production code tanpa failing test lebih dulu. Perilaku dibuktikan sebelum implementasi dinyatakan sah.",
  },
  {
    step: "06",
    skill: "requesting-code-review",
    title: "Tahan progres saat isu kritis muncul",
    description:
      "Review difokuskan pada tingkat keparahan. Temuan kritis menghentikan progres sampai akar masalahnya diperbaiki.",
  },
  {
    step: "07",
    skill: "finishing-a-development-branch",
    title: "Tutup branch dengan verifikasi penuh",
    description:
      "Test diverifikasi ulang, lalu agent memilih merge, PR, simpan, atau buang branch sambil membersihkan worktree dengan aman.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Testing",
    description: "Menjaga perubahan tetap dapat dibuktikan secara sistematis.",
    skills: ["test-driven-development"],
  },
  {
    title: "Debugging",
    description: "Mengganti tebakan dengan investigasi yang bisa dipertanggungjawabkan.",
    skills: ["systematic-debugging", "verification-before-completion"],
  },
  {
    title: "Collaboration",
    description: "Mengarahkan bagaimana agent merencanakan, berkolaborasi, dan menutup pekerjaan.",
    skills: [
      "brainstorming",
      "writing-plans",
      "executing-plans",
      "dispatching-parallel-agents",
      "requesting-code-review",
      "receiving-code-review",
      "using-git-worktrees",
      "finishing-a-development-branch",
      "subagent-driven-development",
    ],
  },
  {
    title: "Meta",
    description: "Skill yang menjaga SPARK sendiri tetap konsisten dan dapat dipakai lintas harness.",
    skills: ["writing-skills", "using-spark"],
  },
];

export const installationItems: InstallationItem[] = [
  {
    id: "claude-code",
    name: "Claude Code",
    commands: [
      "/plugin install spark@claude-plugins-official",
      "/plugin marketplace add adityaaria/SPARK-marketplace",
      "/plugin install spark@spark-marketplace",
    ],
    note: "Pilih Official Marketplace atau personal marketplace sesuai kebutuhan tim.",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    commands: ["agy plugin install https://github.com/adityaaria/SPARK"],
  },
  {
    id: "codex-app",
    name: "Codex App",
    commands: ["Via Plugins sidebar UI, cari SPARK di kategori Coding"],
  },
  {
    id: "codex-cli",
    name: "Codex CLI",
    commands: ['/plugins lalu cari "spark", pilih Install Plugin'],
  },
  {
    id: "cursor",
    name: "Cursor",
    commands: ["/add-plugin spark"],
  },
  {
    id: "factory-droid",
    name: "Factory Droid",
    commands: [
      "droid plugin marketplace add https://github.com/adityaaria/SPARK",
      "droid plugin install spark@spark",
    ],
  },
  {
    id: "gemini-cli",
    name: "Gemini CLI",
    commands: [
      "gemini extensions install https://github.com/adityaaria/SPARK",
      "gemini extensions update spark",
    ],
    note: "Perintah kedua dipakai untuk update jika plugin sudah terpasang.",
  },
  {
    id: "copilot-cli",
    name: "GitHub Copilot CLI",
    commands: [
      "copilot plugin marketplace add adityaaria/SPARK-marketplace",
      "copilot plugin install spark@spark-marketplace",
    ],
  },
  {
    id: "kimi-code",
    name: "Kimi Code",
    commands: [
      "/plugins → Marketplace > SPARK",
      "/plugins install https://github.com/adityaaria/SPARK",
    ],
  },
  {
    id: "opencode",
    name: "OpenCode",
    commands: [
      "https://raw.githubusercontent.com/adityaaria/SPARK/refs/heads/main/.opencode/INSTALL.md",
    ],
    note: "Instalasi OpenCode wajib dipasang terpisah walau harness lain di mesin yang sama sudah memakai SPARK.",
  },
  {
    id: "pi",
    name: "Pi",
    commands: ["pi install git:github.com/adityaaria/SPARK", "pi -e /path/to/spark"],
    note: "Perintah kedua dipakai untuk local development.",
  },
];

export const philosophyItems: PhilosophyItem[] = [
  {
    title: "Test-Driven Development",
    description:
      "Perubahan dianggap valid hanya jika perilaku yang diinginkan lebih dulu gagal lalu lulus secara terukur.",
  },
  {
    title: "Systematic over ad-hoc",
    description:
      "SPARK memaksa alur kerja terstruktur agar agent tidak meloncat ke implementasi tanpa pembuktian.",
  },
  {
    title: "Complexity reduction",
    description:
      "Plan, task, dan skill didesain untuk memecah masalah besar menjadi unit kecil yang mudah diaudit.",
  },
  {
    title: "Evidence over claims",
    description:
      "Verifikasi, review, dan hasil build lebih penting daripada keyakinan verbal bahwa sesuatu 'sudah benar'.",
  },
];

export const docsLinks: DocLinkItem[] = [
  {
    title: "README.md",
    href: "https://github.com/adityaaria/SPARK/blob/main/README.md",
    description: "Pintu masuk utama untuk konsep, instalasi, dan alur penggunaan SPARK.",
  },
  {
    title: "/docs",
    href: "https://github.com/adityaaria/SPARK/tree/main/docs",
    description: "Dokumentasi pendukung untuk prinsip, workflows, dan referensi tambahan.",
  },
  {
    title: "/skills",
    href: "https://github.com/adityaaria/SPARK/tree/main/skills",
    description: "Daftar skill yang menjadi fondasi perilaku agent di dalam SPARK.",
  },
  {
    title: "RELEASE-NOTES.md",
    href: "https://github.com/adityaaria/SPARK/blob/main/RELEASE-NOTES.md",
    description: "Riwayat perubahan dan perkembangan fitur di setiap rilis.",
  },
  {
    title: "Pengumuman rilis",
    href: "https://blog.fsck.com/2025/10/09/spark/",
    description: "Tulisan pengumuman yang memberi konteks mengapa SPARK dibangun.",
  },
  {
    title: "writing-skills SKILL.md",
    href: "https://github.com/adityaaria/SPARK/blob/main/skills/writing-skills/SKILL.md",
    description: "Referensi langsung untuk kontribusi atau perubahan pada skill yang sudah ada.",
  },
  {
    title: "LICENSE (MIT)",
    href: "https://github.com/adityaaria/SPARK/blob/main/LICENSE",
    description: "Lisensi proyek untuk penggunaan ulang, modifikasi, dan distribusi.",
  },
  {
    title: "AGENTS.md / CLAUDE.md / GEMINI.md",
    href: "https://github.com/adityaaria/SPARK/tree/main",
    description: "Instruksi entrypoint per harness yang membantu agent masuk ke workflow dengan benar.",
  },
  {
    title: "spark-evals",
    href: "https://github.com/prime-radiant-inc/spark-evals/",
    description: "Harness evaluasi dan drill untuk mengetes kualitas skill dan plugin SPARK.",
  },
];

export const contributingPoints = [
  "Kontribusi skill baru umumnya tidak diterima langsung, tetapi perubahan pada skill existing tetap terbuka selama kompatibel di semua harness.",
  "Alur yang dianjurkan: fork repo, buat branch `dev`, lanjutkan dengan branch kerja baru, ikuti skill `writing-skills`, lalu kirim PR memakai template yang tersedia.",
  "Pengujian skill dijalankan dengan drill eval harness dari `spark-evals`, biasanya di-clone ke folder `evals/`.",
  "Infrastruktur test plugin berada di `tests/`, dan biasanya dijalankan lewat `run-*.sh` atau `npm test` sesuai harness yang sedang dipakai.",
  "Update SPARK bergantung pada coding agent yang dipakai, tetapi dalam banyak kasus proses pembaruannya sudah otomatis atau semi-otomatis.",
];

export const footerLinks = [
  { label: "Issues", href: "https://github.com/adityaaria/SPARK/issues" },
  { label: "Code of Conduct", href: "https://github.com/adityaaria/SPARK/blob/main/CODE_OF_CONDUCT.md" },
  { label: "GitHub", href: repoUrl },
];
