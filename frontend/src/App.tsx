import { API_URL } from "./config/api";
import { useState, useEffect, useCallback } from "react";
import { useAuth } from "./context/AuthContext";
import { LoginDropdown } from "./components/LoginDropdown";
import { AdminDashboard } from "./components/AdminDashboard";
import { ContactForm } from "./components/ContactForm";
import { ProjectCard } from "./components/ProjectCard";
import { SectionHeading } from "./components/SectionHeading";
import { SkillCard } from "./components/SkillCard";
import { ThemeToggle } from "./components/ThemeToggle";
import type { Project, Skill } from "./types";

const DASHBOARD_STORAGE_KEY = "portfolio-show-dashboard";
const THEME_STORAGE_KEY = "portfolio-theme";

function getInitialTheme(): "light" | "dark" {
  if (typeof window === "undefined") {
    return "light";
  }
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  return saved === "dark" || saved === "light" ? saved : "light";
}

const skills: Skill[] = [
  {
    title: "Python",
    category: "Programming",
    description: "Mengembangkan logika program, automasi, dan berbagai kebutuhan aplikasi.",
  },
  {
    title: "Rust",
    category: "Programming",
    description: "Mempelajari pemrograman sistem dengan fokus pada performa dan keamanan.",
  },
  {
    title: "TypeScript & JavaScript",
    category: "Programming",
    description: "Membangun logika dan fungsionalitas aplikasi web.",
  },
  {
    title: "Lua",
    category: "Game Development",
    description: "Mengembangkan sistem, mekanik, dan gameplay menggunakan Roblox Luau.",
  },
  {
    title: "HTML & CSS",
    category: "Frontend",
    description: "Menyusun struktur dan membangun tampilan web yang responsif.",
  },
  {
    title: "React.js",
    category: "Frontend",
    description: "Membangun antarmuka web menggunakan arsitektur berbasis komponen.",
  },
];

export default function App() {
  const { user } = useAuth();
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState<boolean>(true);
  const [projectsError, setProjectsError] = useState<string>("");
  const [showDashboard, setShowDashboard] = useState<boolean>(() => {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(DASHBOARD_STORAGE_KEY) === "true";
});

useEffect(() => {
  window.localStorage.setItem(DASHBOARD_STORAGE_KEY, String(showDashboard));
}, [showDashboard]);

useEffect(() => {
  if (!user) {
    setShowDashboard(false);
  }
}, [user]);
  

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const fetchProjects = useCallback(async () => {
    setLoadingProjects(true);
    setProjectsError("");
    try {
      const res = await fetch(`${API_URL}/api/projects`);
      if (!res.ok) {
        throw new Error("Gagal memuat daftar proyek");
      }
      const data: Project[] = await res.json();
      setProjects(data);
    } catch (err) {
      setProjectsError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat memuat proyek"
      );
    } finally {
      setLoadingProjects(false);
    }
  }, []);

  useEffect(() => {
    void fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    if (!user) {
      setShowDashboard(false);
    }
  }, [user]);

  return (
    <main className="main" data-theme={theme}>
      <div className="background" aria-hidden="true">
        <div className="background-glow background-glow-one" />
        <div className="background-glow background-glow-two" />
        <div className="background-grid" />
      </div>

      <div className="portfolio">
        <header className="site-header">
          <a
            className="brand"
            href="#home"
            aria-label="Farel — Beranda"
            onClick={() => setShowDashboard(false)}
          >
            MF<span>.</span>
          </a>
          <nav className="navigation" aria-label="Navigasi utama">
            <a href="#about">Tentang</a>
            <a href="#skills">Keahlian</a>
            <a href="#projects">Project</a>
            <a href="#contact">Kontak</a>
          </nav>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <LoginDropdown
              isDashboardOpen={showDashboard}
              onOpenDashboard={() => setShowDashboard((prev: boolean) => !prev)}
            />
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </header>

        {user && showDashboard ? (
          <AdminDashboard
            projects={projects}
            onRefreshProjects={fetchProjects}
          />
        ) : (
          <>
          <section className="hero" id="home">
              <img
                src="/image/profil.jpeg"
                alt=""
                aria-hidden="true"
                className="hero-banner-img"
              />
              <div className="hero-banner-scrim" aria-hidden="true" />
              <div className="hero-copy">
                <span className="availability"><span /> Siswa Rekayasa Perangkat Lunak</span>
                <p className="hero-kicker">GAME & WEB DEVELOPER</p>
                <h1>Halo, Saya<br /><em>Muhammad Farel.</em></h1>
                <p className="hero-description">
                  Saya adalah siswa RPL yang tertarik membangun pengalaman digital
                  melalui pengembangan game, frontend, dan backend web.
                </p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#projects">Lihat project <span>↗</span></a>
                  <a className="text-link" href="#contact">Hubungi saya</a>
                </div>
              </div>
              <aside className="hero-aside">
                <p>Berawal dari rasa ingin tahu, berkembang melalui proses mencoba, membangun, dan terus belajar.</p>
                <span className="aside-line" />
                <span className="aside-location">SMK PUSDIKHUBAD · RPL</span>
              </aside>
            </section>

            <section className="content-section about-section" id="about">
              <SectionHeading title="Tentang saya" description="Sedikit cerita tentang latar belakang dan hal yang saya tekuni." />
              <div className="about-copy">
                <p className="about-lead">
                  Saya adalah pelajar multidisiplin yang memiliki rasa ingin tahu tinggi dan senang mengeksplorasi berbagai bidang, <span>khususnya teknologi dan pengembangan perangkat lunak.</span>
                </p>
                <p>
                  Nama saya Muhammad Farel Adhitya, siswa SMK Pusdikhubad jurusan Rekayasa
                  Perangkat Lunak. Saya memiliki pengalaman lebih dari 6 tahun dalam
                  pengembangan game Roblox dan 1 tahun dalam pengembangan web.
                  Saya senang mengeksplorasi berbagai bidang, terutama pemrograman, teknologi,
                  seni, desain, dan pengembangan konsep.
                </p>
                <p>
                  Saya terbiasa menggunakan Python, Rust, PHP,
                  TypeScript, JavaScript, CSS, HTML, dan Lua, serta terus mengembangkan
                  kemampuan di bidang frontend dan backend web. Saya juga selalu tertarik
                  mempelajari teknologi dan keterampilan baru untuk memperluas wawasan serta
                  menciptakan sesuatu yang bermanfaat.
                </p>
                <div className="profile-facts">
                  <div><span>Nama</span><strong>Muhammad Farel Adhitya</strong></div>
                  <div><span>Sekolah</span><strong>SMK Pusdikhubad</strong></div>
                  <div><span>Kompetensi</span><strong>Rekayasa Perangkat Lunak</strong></div>
                  <div><span>Pengalaman</span><strong>6+ tahun game · 1 tahun web</strong></div>
                </div>
              </div>
            </section>

            <section className="content-section" id="skills">
              <SectionHeading title="Keahlian" description="Teknologi dan bidang yang sedang saya gunakan dan pelajari." />
              <div className="skill-grid">
                {skills.map((skill) => <SkillCard key={skill.title} skill={skill} />)}
              </div>
            </section>

            <section className="content-section" id="projects">
              <SectionHeading title="Project pilihan" description="Beberapa project yang bisa kamu tampilkan di sini." />
              {loadingProjects && <p>Memuat project...</p>}
              {!loadingProjects && projectsError && <p>{projectsError}</p>}
              {!loadingProjects && !projectsError && projects.length === 0 && (
                <p>Belum ada project yang tersimpan.</p>
              )}
              {!loadingProjects && !projectsError && projects.length > 0 && (
                <div className="project-grid">
                  {projects.map((project, index) => (
                    <ProjectCard
                      key={project.id ?? `${project.title}-${index}`}
                      project={project}
                    />
                  ))}
                </div>
              )}
            </section>

            <section className="contact-section" id="contact">
              <div className="contact-intro">
                <h2>Punya ide untuk<br />dibangun bersama?</h2>
                <p>Silakan kirim pesan untuk berdiskusi atau berkolaborasi.</p>
              </div>
              <ContactForm />
            </section>
          </>
        )}

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Muhammad Farel Adhitya</span>
          <span>Dibuat dengan React & TypeScript.</span>
          <a href="#home">Kembali ke atas ↑</a>
        </footer>
      </div>
    </main>
  );
}