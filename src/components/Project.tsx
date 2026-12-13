import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BiX } from "react-icons/bi";

interface ProjectData {
  image: string;
  title: string;
  description: string;
  technologies: string[];
  link: string;
  type: "Professional" | "Web" | "API";
}

const projectData: ProjectData[] = [
  {
    image: "https://i.imgur.com/GSUJ7xq.png",
    title: "ASTRA HONDA MOTOR",
    description: "Pengembangan aplikasi internal dan automasi proses kerja di Astra Honda Motor.",
    technologies: ["Java", ".NET", "UiPath", "Python", "InfluxDB", "Oracle DB"],
    link: "#",
    type: "Professional",
  },
  {
    image: "https://i.imgur.com/l8LahrF.png",
    title: "ONE IDENTITY",
    description: "Solusi manajemen identitas dan akses untuk membantu tata kelola identitas digital organisasi.",
    technologies: ["Active Directory", "IGA"],
    link: "#",
    type: "Professional",
  },
  {
    image: "https://i.imgur.com/iWqkmYh.png",
    title: "Pub Tes Potensi Akademik",
    description: "Platform TPA berbasis web untuk mengukur kemampuan logika, numerik, dan verbal.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    link: "https://new.pubpasim.org/id",
    type: "Web",
  },
  {
    image: "https://i.imgur.com/vEoK9II.png",
    title: "Library API",
    description: "REST API berbasis Java dan Spring Boot dengan dokumentasi Swagger dan database MySQL.",
    technologies: ["Java", "Spring Boot", "REST API", "Swagger", "MySQL"],
    link: "https://github.com/Anggi125/LIBRARY",
    type: "API",
  },
  {
    image: "https://i.imgur.com/is5W4Lj.png",
    title: "Shopie Clone",
    description: "Aplikasi e-commerce sederhana dengan fitur penelusuran produk dan keranjang belanja.",
    technologies: ["Java", "Spring Boot", "Thymeleaf", "MySQL"],
    link: "https://github.com/Anggi125/Shopie_clone_java",
    type: "Web",
  },
  {
    image: "https://i.imgur.com/vPVoqYt.png",
    title: "Spotify Clone",
    description: "Antarmuka streaming musik ringan yang dibuat dengan HTML, CSS, dan JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://spotify-clone-delta-amber.vercel.app/",
    type: "Web",
  },
  {
    image: "https://i.imgur.com/jp9YoXI.png",
    title: "Pasim Tes Potensi Akademik",
    description: "Aplikasi TPA berbasis terminal untuk mengukur kemampuan logika dan verbal.",
    technologies: ["C", "Algorithms"],
    link: "https://github.com/Anggi125/TPA-PASIM",
    type: "Web",
  },
];

const filters = ["All", "Professional", "Web", "API"] as const;

const Project = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const filteredProjects = useMemo(() => activeFilter === "All" ? projectData : projectData.filter((project) => project.type === activeFilter), [activeFilter]);

  return (
    <section id="project" className="section-wrap scroll-mt-28 py-24 sm:py-32">
      <div className="section-heading">
        <span className="eyebrow">Selected work</span>
        <h2 className="section-title">Projects in <span className="gradient-text">focus</span></h2>
        <p className="section-copy">Beberapa pekerjaan dan proyek yang pernah saya bangun.</p>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter proyek">
        {filters.map((filter) => (
          <button key={filter} type="button" onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter} className={`rounded-full border px-4 py-2 text-sm transition ${activeFilter === filter ? "border-violet-400/50 bg-violet-400/15 text-violet-100" : "border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/25 hover:text-white"}`}>{filter === "All" ? "Semua" : filter}</button>
        ))}
      </div>

      <motion.div layout className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article key={project.title} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25, delay: index * 0.025 }} className="group overflow-hidden rounded-3xl border border-white/[0.09] bg-[#10101d]/80 transition hover:-translate-y-1 hover:border-violet-300/30 hover:shadow-xl hover:shadow-violet-950/30">
              <button type="button" onClick={() => setSelectedProject(project)} className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-900 text-left" aria-label={`Lihat detail ${project.title}`}>
                <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">{project.type}</span>
                <span className="absolute inset-0 bg-gradient-to-t from-[#090914]/80 via-transparent to-transparent opacity-70" />
              </button>
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white sm:text-xl">{project.title}</h3>
                  <span className="text-violet-300 transition group-hover:translate-x-1">↗</span>
                </div>
                <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-slate-400">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => <span key={tech} className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-xs text-slate-300">{tech}</span>)}
                  {project.technologies.length > 4 && <span className="px-1 py-1.5 text-xs text-slate-500">+{project.technologies.length - 4}</span>}
                </div>
                <div className="mt-6 flex items-center gap-4 border-t border-white/[0.08] pt-4">
                  <button type="button" onClick={() => setSelectedProject(project)} className="text-sm font-medium text-violet-200 transition hover:text-white">Lihat detail <span aria-hidden="true">→</span></button>
                  {project.link !== "#" && <a href={project.link} target="_blank" rel="noreferrer" className="text-sm text-slate-400 transition hover:text-white">Buka proyek ↗</a>}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-black/75 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
            <motion.div role="dialog" aria-modal="true" aria-label={selectedProject.title} initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#11111d] shadow-2xl shadow-black/50">
              <button type="button" onClick={() => setSelectedProject(null)} aria-label="Tutup detail" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/60 text-2xl text-white backdrop-blur transition hover:bg-white/15"><BiX /></button>
              <img src={selectedProject.image} alt={selectedProject.title} className="max-h-[45vh] w-full bg-slate-900 object-cover" />
              <div className="p-6 sm:p-8">
                <span className="eyebrow">{selectedProject.type}</span>
                <h3 className="mt-2 text-2xl font-semibold text-white">{selectedProject.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{selectedProject.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">{selectedProject.technologies.map((tech) => <span key={tech} className="rounded-lg border border-violet-300/15 bg-violet-300/[0.07] px-3 py-2 text-xs text-violet-100">{tech}</span>)}</div>
                {selectedProject.link !== "#" && <a href={selectedProject.link} target="_blank" rel="noreferrer" className="mt-7 inline-flex rounded-xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">Buka proyek ↗</a>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Project;
