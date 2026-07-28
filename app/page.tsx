import { CircuitHero } from "@/components/sections/circuit-hero";
import { IntegrationSection } from "@/components/sections/integration-section";
import { CopyCommand } from "@/components/ui/copy-command";
import { navLinks, repoUrl } from "@/data/site-content";

export default function Home() {
  return (
    <>
      <header className="spark-header">
        <nav className="spark-nav spark-wrap">
          <a href="#top" className="spark-logo">
            <span className="spark-logo-dot" />
            <span>SPARK</span>
          </a>

          <div className="spark-navlinks">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <a
            className="spark-navcta"
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub →
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="spark-hero">
          <div className="spark-wrap spark-hero-grid">
            <div>
              <div className="spark-eyebrow">METHODOLOGY FOR CODING AGENTS</div>
              <h1 className="spark-title">
                Scan · Prompt · <span className="spark-title-accent">AI</span> · Routing ·
                Knowledge
              </h1>
              <p className="spark-lede">
                SPARK adalah metodologi pengembangan software yang lengkap untuk coding
                agent Anda — dibangun di atas kumpulan skill yang composable, lengkap
                dengan instruksi awal yang memastikan agent Anda benar-benar memakainya.
              </p>

              <div className="spark-cta-row">
                <a className="spark-btn spark-btn-primary" href="#instalasi">
                  Pasang SPARK →
                </a>
                <a
                  className="spark-btn spark-btn-ghost"
                  href="https://github.com/adityaaria/SPARK"
                  target="_blank"
                  rel="noreferrer"
                >
                  Lihat di GitHub
                </a>
              </div>

              <div className="spark-install-line">
                <span>
                  <span className="spark-code-muted">$</span> npx{" "}
                  <span className="spark-command-accent">@adityaaria/spark</span> install
                </span>
                <CopyCommand
                  command="npx @adityaaria/spark install"
                  className="spark-copybtn"
                  label="COPY"
                  copiedLabel="COPIED"
                />
              </div>
            </div>

            <CircuitHero />
          </div>
        </section>

        <section id="cara-kerja" className="spark-section">
          <div className="spark-wrap">
            <div className="spark-eyebrow">CARA KERJA</div>
            <h2 className="spark-section-title">Dari ide mentah sampai kode yang teruji</h2>
            <p className="spark-section-lede">
              Semuanya dimulai sejak coding agent Anda dinyalakan. Begitu SPARK
              mendeteksi Anda sedang membangun sesuatu, agent tidak langsung menulis
              kode — ia mundur selangkah dan menanyakan apa yang sebenarnya ingin Anda
              capai.
            </p>

            <div className="spark-flow">
              <article className="spark-panel spark-flow-card">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <h3>01 — Gali spesifikasi</h3>
                <p>
                  Ide kasar diperhalus lewat percakapan, ditampilkan kembali dalam
                  potongan yang cukup pendek untuk benar-benar Anda baca dan setujui.
                </p>
              </article>
              <article className="spark-panel spark-flow-card">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <h3>02 — Susun rencana</h3>
                <p>
                  Setelah desain disetujui, agent menyusun rencana implementasi
                  sejelas instruksi untuk engineer junior — menekankan TDD
                  merah/hijau, YAGNI, dan DRY.
                </p>
              </article>
              <article className="spark-panel spark-flow-card">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <h3>03 — Eksekusi mandiri</h3>
                <p>
                  Begitu Anda bilang &quot;go&quot;, proses subagent-driven-development
                  berjalan — setiap tugas dikerjakan, diperiksa, ditinjau, lalu lanjut
                  — sering kali tanpa menyimpang dari rencana selama berjam-jam.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="workflow" className="spark-section">
          <div className="spark-wrap">
            <div className="spark-eyebrow">ALUR KERJA</div>
            <h2 className="spark-section-title">Tujuh tahap, satu jalur ignition</h2>
            <p className="spark-section-lede">
              Skill-skill ini aktif secara otomatis dan berurutan — agent memeriksa
              skill yang relevan sebelum mengerjakan tugas apa pun. Ini bukan saran,
              tapi alur wajib.
            </p>

            <div className="spark-steps">
              <article className="spark-step spark-step-active">
                <div className="spark-step-num">01</div>
                <div>
                  <h4>
                    <code>brainstorming</code>
                  </h4>
                  <p>
                    Aktif sebelum menulis kode. Menyaring ide kasar lewat pertanyaan,
                    mengeksplorasi alternatif, menyajikan desain per bagian untuk
                    divalidasi, lalu menyimpan dokumen desainnya.
                  </p>
                </div>
              </article>
              <article className="spark-step">
                <div className="spark-step-num">02</div>
                <div>
                  <h4>
                    <code>using-git-worktrees</code>
                  </h4>
                  <p>
                    Aktif setelah desain disetujui. Membuat ruang kerja terisolasi di
                    branch baru, menjalankan setup proyek, dan memastikan baseline
                    test-nya bersih.
                  </p>
                </div>
              </article>
              <article className="spark-step">
                <div className="spark-step-num">03</div>
                <div>
                  <h4>
                    <code>writing-plans</code>
                  </h4>
                  <p>
                    Aktif begitu desain disetujui. Memecah pekerjaan menjadi
                    tugas-tugas kecil (2–5 menit tiap tugas), lengkap dengan path
                    file, kode utuh, dan langkah verifikasi.
                  </p>
                </div>
              </article>
              <article className="spark-step">
                <div className="spark-step-num">04</div>
                <div>
                  <h4>
                    <code>subagent-driven-development</code> /{" "}
                    <code>executing-plans</code>
                  </h4>
                  <p>
                    Aktif saat rencana siap. Mengirim subagent baru untuk tiap tugas
                    dengan review dua tahap (kesesuaian spek, lalu kualitas kode),
                    atau eksekusi bertahap dengan checkpoint manusia.
                  </p>
                </div>
              </article>
              <article className="spark-step">
                <div className="spark-step-num">05</div>
                <div>
                  <h4>
                    <code>test-driven-development</code>
                  </h4>
                  <p>
                    Aktif saat implementasi. Menegakkan siklus RED-GREEN-REFACTOR:
                    tulis test yang gagal, lihat gagalnya, tulis kode minimal, lihat
                    lolosnya, lalu commit. Kode yang ditulis sebelum test-nya dihapus.
                  </p>
                </div>
              </article>
              <article className="spark-step">
                <div className="spark-step-num">06</div>
                <div>
                  <h4>
                    <code>requesting-code-review</code>
                  </h4>
                  <p>
                    Aktif di antara tugas. Meninjau hasil kerja terhadap rencana,
                    melaporkan masalah berdasarkan tingkat keparahan. Isu kritis
                    menghentikan progres.
                  </p>
                </div>
              </article>
              <article className="spark-step">
                <div className="spark-step-num">07</div>
                <div>
                  <h4>
                    <code>finishing-a-development-branch</code>
                  </h4>
                  <p>
                    Aktif saat semua tugas selesai. Memverifikasi test, menyajikan
                    opsi (merge / PR / simpan / buang), lalu membersihkan worktree.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <IntegrationSection />

        <section id="skills" className="spark-section">
          <div className="spark-wrap">
            <div className="spark-eyebrow">SKILL MAPPING</div>
            <h2 className="spark-section-title">Peta pustaka skill</h2>
            <p className="spark-section-lede">
              Setiap skill dipetakan ke satu fungsi dalam siklus pengembangan — dari
              pengujian dan debugging, sampai kolaborasi dan skill tentang skill itu
              sendiri.
            </p>

            <div className="spark-skillmap">
              <article className="spark-panel spark-cat">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <div className="spark-cat-head">
                  <span className="spark-tag">Testing</span>
                  <h3>Pengujian</h3>
                </div>
                <div className="spark-skill-row">
                  <span className="spark-node" />
                  <span className="spark-skill-name">test-driven-development</span>
                  <span className="spark-skill-desc">
                    — siklus RED-GREEN-REFACTOR, termasuk referensi anti-pola testing
                  </span>
                </div>
              </article>
              <article className="spark-panel spark-cat">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <div className="spark-cat-head">
                  <span className="spark-tag">Debugging</span>
                  <h3>Debugging</h3>
                </div>
                <div className="spark-skill-row">
                  <span className="spark-node" />
                  <span className="spark-skill-name">systematic-debugging</span>
                  <span className="spark-skill-desc">
                    — proses root-cause 4 fase (root-cause-tracing, defense-in-depth,
                    condition-based-waiting)
                  </span>
                </div>
                <div className="spark-skill-row">
                  <span className="spark-node" />
                  <span className="spark-skill-name">
                    verification-before-completion
                  </span>
                  <span className="spark-skill-desc">
                    — memastikan perbaikan benar-benar berhasil
                  </span>
                </div>
              </article>
              <article className="spark-panel spark-cat">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <div className="spark-cat-head">
                  <span className="spark-tag">Collaboration</span>
                  <h3>Kolaborasi</h3>
                </div>
                {[
                  ["brainstorming", "— penyempurnaan desain ala Socratic"],
                  ["writing-plans", "— rencana implementasi rinci"],
                  ["executing-plans", "— eksekusi bertahap dengan checkpoint"],
                  ["dispatching-parallel-agents", "— alur subagent paralel"],
                  ["requesting-code-review", "— checklist sebelum review"],
                  ["receiving-code-review", "— merespons masukan review"],
                  ["using-git-worktrees", "— branch pengembangan paralel"],
                  ["finishing-a-development-branch", "— alur keputusan merge/PR"],
                  ["subagent-driven-development", "— iterasi cepat dengan review dua tahap"],
                ].map(([name, desc]) => (
                  <div key={name} className="spark-skill-row">
                    <span className="spark-node" />
                    <span className="spark-skill-name">{name}</span>
                    <span className="spark-skill-desc">{desc}</span>
                  </div>
                ))}
              </article>
              <article className="spark-panel spark-cat">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <div className="spark-cat-head">
                  <span className="spark-tag">Meta</span>
                  <h3>Meta</h3>
                </div>
                <div className="spark-skill-row">
                  <span className="spark-node" />
                  <span className="spark-skill-name">writing-skills</span>
                  <span className="spark-skill-desc">
                    — membuat skill baru sesuai best practice, termasuk metodologi
                    pengujiannya
                  </span>
                </div>
                <div className="spark-skill-row">
                  <span className="spark-node" />
                  <span className="spark-skill-name">using-spark</span>
                  <span className="spark-skill-desc">— pengantar ke sistem skill SPARK</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="instalasi" className="spark-section">
          <div className="spark-wrap">
            <div className="spark-eyebrow">INSTALASI</div>
            <h2 className="spark-section-title">Satu perintah, banyak harness</h2>
            <p className="spark-section-lede">
              Instalasi berbeda tiap harness — kalau Anda memakai lebih dari satu,
              pasang SPARK secara terpisah untuk masing-masing. Atau pakai
              meta-installer di bawah untuk dituntun memilih harness Anda.
            </p>

            <div className="spark-code-block">
              <span className="spark-code-muted">$</span> npx @adityaaria/spark install{" "}
              <span className="spark-code-muted">
                # meta-installer, tanya harness Anda
              </span>
              <br />
              <span className="spark-code-muted">$</span> npx @adityaaria/spark install
              --harness cursor{" "}
              <span className="spark-code-muted"># paksa harness tertentu</span>
            </div>

            <div className="spark-harness-list">
              <details className="spark-harness" open>
                <summary>
                  <span className="spark-hname">Claude Code</span>
                  <span className="spark-htag">2 jalur resmi</span>
                </summary>
                <div className="spark-hbody">
                  <p className="spark-hnote">Official Marketplace</p>
                  <div className="spark-code-block spark-code-block-sm">
                    <span className="spark-code-muted">/</span>plugin install
                    spark@claude-plugins-official
                  </div>
                  <p className="spark-hnote">
                    SPARK Marketplace (plugin tambahan lain juga tersedia di sini)
                  </p>
                  <div className="spark-code-block spark-code-block-sm">
                    <span className="spark-code-muted">/</span>plugin marketplace add
                    adityaaria/SPARK-marketplace
                    <br />
                    <span className="spark-code-muted">/</span>plugin install
                    spark@spark-marketplace
                  </div>
                </div>
              </details>

              {[
                {
                  name: "Antigravity",
                  tag: "plugin dari repo",
                  body: (
                    <>
                      <div className="spark-code-block spark-code-block-sm">
                        agy plugin install https://github.com/adityaaria/SPARK
                      </div>
                      <p className="spark-hnote">
                        Session-start hook langsung aktif sejak pesan pertama.
                        Install ulang perintah yang sama untuk update.
                      </p>
                    </>
                  ),
                },
                {
                  name: "Codex App",
                  tag: "via UI",
                  body: (
                    <p className="spark-hnote">
                      Buka Plugins di sidebar → cari SPARK di bagian Coding → klik{" "}
                      <b>+</b> lalu ikuti prompt-nya.
                    </p>
                  ),
                },
                {
                  name: "Codex CLI",
                  tag: "marketplace resmi",
                  body: (
                    <div className="spark-code-block spark-code-block-sm">
                      /plugins
                      <br />
                      <span className="spark-code-muted">{"// cari:"}</span> spark
                      <br />
                      <span className="spark-code-muted">{"// pilih:"}</span> Install
                      Plugin
                    </div>
                  ),
                },
                {
                  name: "Cursor",
                  tag: "1 baris",
                  body: (
                    <>
                      <div className="spark-code-block spark-code-block-sm">
                        /add-plugin spark
                      </div>
                      <p className="spark-hnote">
                        Atau cari &quot;spark&quot; langsung di plugin marketplace
                        Cursor.
                      </p>
                    </>
                  ),
                },
                {
                  name: "Factory Droid",
                  tag: "marketplace + install",
                  body: (
                    <div className="spark-code-block spark-code-block-sm">
                      droid plugin marketplace add
                      https://github.com/adityaaria/SPARK
                      <br />
                      droid plugin install spark@spark
                    </div>
                  ),
                },
                {
                  name: "Gemini CLI",
                  tag: "extension",
                  body: (
                    <div className="spark-code-block spark-code-block-sm">
                      gemini extensions install https://github.com/adityaaria/SPARK
                      <br />
                      <span className="spark-code-muted"># update nanti:</span>
                      <br />
                      gemini extensions update spark
                    </div>
                  ),
                },
                {
                  name: "GitHub Copilot CLI",
                  tag: "marketplace + install",
                  body: (
                    <div className="spark-code-block spark-code-block-sm">
                      copilot plugin marketplace add
                      adityaaria/SPARK-marketplace
                      <br />
                      copilot plugin install spark@spark-marketplace
                    </div>
                  ),
                },
                {
                  name: "Kimi Code",
                  tag: "marketplace / repo langsung",
                  body: (
                    <>
                      <div className="spark-code-block spark-code-block-sm">
                        /plugins
                        <br />
                        <span className="spark-code-muted">
                          {"// Marketplace > SPARK > install, atau:"}
                        </span>
                        <br />
                        /plugins install https://github.com/adityaaria/SPARK
                      </div>
                      <p className="spark-hnote">
                        Dokumentasi detail:{" "}
                        <a
                          href="https://github.com/adityaaria/SPARK/blob/main/docs/README.kimi.md"
                          target="_blank"
                          rel="noreferrer"
                          className="spark-inline-link"
                        >
                          docs/README.kimi.md
                        </a>
                      </p>
                    </>
                  ),
                },
                {
                  name: "OpenCode",
                  tag: "instalasi terpisah",
                  body: (
                    <>
                      <p className="spark-hnote">
                        OpenCode punya mekanisme plugin sendiri — tetap perlu
                        dipasang terpisah meski harness lain sudah pakai SPARK.
                        Suruh OpenCode:
                      </p>
                      <div className="spark-code-block spark-code-block-sm">
                        Fetch and follow instructions from
                        <br />
                        https://raw.githubusercontent.com/adityaaria/SPARK/refs/heads/main/.opencode/INSTALL.md
                      </div>
                      <p className="spark-hnote">
                        Dokumentasi detail:{" "}
                        <a
                          href="https://github.com/adityaaria/SPARK/blob/main/docs/README.opencode.md"
                          target="_blank"
                          rel="noreferrer"
                          className="spark-inline-link"
                        >
                          docs/README.opencode.md
                        </a>
                      </p>
                    </>
                  ),
                },
                {
                  name: "Pi",
                  tag: "package + local dev",
                  body: (
                    <>
                      <div className="spark-code-block spark-code-block-sm">
                        pi install git:github.com/adityaaria/SPARK
                        <br />
                        <span className="spark-code-muted"># untuk local dev:</span>
                        <br />
                        pi -e /path/to/spark
                      </div>
                      <p className="spark-hnote">
                        Pi punya native skills, jadi tidak perlu compatibility Skill
                        tool. Subagent &amp; task-list tool sifatnya opsional.
                      </p>
                    </>
                  ),
                },
              ].map((item) => (
                <details key={item.name} className="spark-harness">
                  <summary>
                    <span className="spark-hname">{item.name}</span>
                    <span className="spark-htag">{item.tag}</span>
                  </summary>
                  <div className="spark-hbody">{item.body}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="spark-section">
          <div className="spark-wrap">
            <div className="spark-eyebrow">KONTRIBUSI &amp; UPDATE</div>
            <h2 className="spark-section-title">Ikut membangun SPARK</h2>
            <p className="spark-section-lede">
              Kontribusi skill baru umumnya tidak diterima langsung — tapi perubahan
              pada skill yang sudah ada sangat terbuka, selama tetap kompatibel di
              semua coding agent yang didukung.
            </p>

            <div className="spark-flow">
              <article className="spark-panel spark-flow-card">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <h3>Alur kontribusi</h3>
                <p>
                  Fork repo → pindah ke branch <code>dev</code> → buat branch kerja →
                  ikuti skill <code>writing-skills</code> → submit PR dengan template
                  yang tersedia.
                </p>
              </article>
              <article className="spark-panel spark-flow-card">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <h3>Pengujian skill</h3>
                <p>
                  Test perilaku skill memakai drill eval harness dari{" "}
                  <a
                    href="https://github.com/prime-radiant-inc/spark-evals/"
                    target="_blank"
                    rel="noreferrer"
                    className="spark-inline-link"
                  >
                    spark-evals
                  </a>{" "}
                  (di-clone ke <code>evals/</code>). Test infrastruktur plugin ada di{" "}
                  <code>tests/</code>, dijalankan lewat script <code>run-*.sh</code>{" "}
                  atau <code>npm test</code>.
                </p>
              </article>
              <article className="spark-panel spark-flow-card">
                <span className="spark-panel-bl" />
                <span className="spark-panel-br" />
                <h3>Tetap up to date</h3>
                <p>
                  Update SPARK sifatnya tergantung coding agent yang dipakai, tapi
                  seringkali berjalan otomatis begitu harness Anda mengecek
                  plugin/extension baru.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="spark-section">
          <div className="spark-wrap">
            <div className="spark-eyebrow">FILOSOFI</div>
            <h2 className="spark-section-title">Empat prinsip inti</h2>

            <div className="spark-phil-grid spark-panel">
              {[
                ["§1", "Test-Driven Development", "Tulis test lebih dulu, selalu."],
                [
                  "§2",
                  "Systematic over ad-hoc",
                  "Proses yang konsisten, bukan tebak-tebakan.",
                ],
                [
                  "§3",
                  "Complexity reduction",
                  "Kesederhanaan sebagai tujuan utama.",
                ],
                ["§4", "Evidence over claims", "Verifikasi dulu sebelum menyatakan berhasil."],
              ].map(([number, title, desc]) => (
                <div key={title} className="spark-phil-item">
                  <div className="spark-phil-n">{number}</div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="docs" className="spark-section">
          <div className="spark-wrap">
            <div className="spark-eyebrow">DOKUMENTASI</div>
            <h2 className="spark-section-title">Baca lebih lanjut</h2>
            <p className="spark-section-lede">
              Semua dokumen inti tersedia langsung di repo — mulai dari panduan
              instalasi per-harness sampai catatan rilis dan panduan menulis skill
              baru.
            </p>

            <div className="spark-docs-grid">
              {[
                [
                  "README.md",
                  "https://github.com/adityaaria/SPARK/blob/main/README.md",
                  "Ikhtisar proyek, quickstart, dan instalasi lengkap",
                ],
                [
                  "/docs",
                  "https://github.com/adityaaria/SPARK/tree/main/docs",
                  "Panduan detail per-harness (Kimi Code, OpenCode, dll)",
                ],
                [
                  "/skills",
                  "https://github.com/adityaaria/SPARK/tree/main/skills",
                  "Sumber SKILL.md untuk seluruh pustaka skill",
                ],
                [
                  "RELEASE-NOTES.md",
                  "https://github.com/adityaaria/SPARK/blob/main/RELEASE-NOTES.md",
                  "Riwayat perubahan tiap versi",
                ],
                [
                  "Pengumuman rilis",
                  "https://blog.fsck.com/2025/10/09/spark/",
                  "Tulisan awal oleh Aditya Aria tentang lahirnya SPARK",
                ],
                [
                  "writing-skills",
                  "https://github.com/adityaaria/SPARK/blob/main/skills/writing-skills/SKILL.md",
                  "Panduan lengkap membuat dan menguji skill baru",
                ],
                [
                  "LICENSE",
                  "https://github.com/adityaaria/SPARK/blob/main/LICENSE",
                  "MIT License",
                ],
                [
                  "AGENTS.md · CLAUDE.md · GEMINI.md",
                  "https://github.com/adityaaria/SPARK/blob/main/AGENTS.md",
                  "Instruksi khusus per-agent yang dipakai harness masing-masing",
                ],
                [
                  "spark-evals",
                  "https://github.com/prime-radiant-inc/spark-evals/",
                  "Drill eval harness untuk menguji perilaku tiap skill",
                ],
              ].map(([title, href, desc]) => (
                <a
                  key={title}
                  className="spark-doc-link"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <div className="spark-doc-link-title">{title}</div>
                    <div className="spark-doc-link-desc">{desc}</div>
                  </div>
                  <span className="spark-doc-link-arrow">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="spark-footer">
        <div className="spark-wrap">
          <div className="spark-foot-row">
            <a href="#top" className="spark-logo">
              <span className="spark-logo-dot" />
              <span>SPARK</span>
            </a>
            <div className="spark-foot-links">
              <a
                href="https://github.com/adityaaria/SPARK/issues"
                target="_blank"
                rel="noreferrer"
              >
                Issues
              </a>
              <a
                href="https://github.com/adityaaria/SPARK/blob/main/CODE_OF_CONDUCT.md"
                target="_blank"
                rel="noreferrer"
              >
                Code of Conduct
              </a>
              <a href="https://blog.fsck.com" target="_blank" rel="noreferrer">
                Aditya Aria
              </a>
              <a
                href="https://github.com/adityaaria/SPARK"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="spark-foot-note">
            SPARK dibangun oleh Aditya Aria dan para kontributor · MIT License · 38
            rilis (tags) di GitHub · Repo ini bukan hasil afiliasi Anthropic.
          </div>
        </div>
      </footer>
    </>
  );
}
