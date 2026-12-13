import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BiLogoDocker,
  BiLogoJavascript,
  BiLogoNodejs,
  BiLogoPostgresql,
  BiLogoTailwindCss,
  BiLogoTypescript,
} from "react-icons/bi";
import { SiApachemaven, SiC, SiInfluxdb, SiMysql, SiNextdotjs, SiOracle, SiPython, SiSpringboot, SiUipath } from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { AiFillHtml5 } from "react-icons/ai";
import { FaCss3Alt } from "react-icons/fa";
import { MdApi } from "react-icons/md";

const techIcons = [
  { name: "Java", Icon: FaJava, color: "text-orange-300", group: "Backend" },
  { name: "Spring Boot", Icon: SiSpringboot, color: "text-green-400", group: "Backend" },
  { name: "Python", Icon: SiPython, color: "text-sky-400", group: "Automation" },
  { name: "UiPath", Icon: SiUipath, color: "text-orange-400", group: "Automation" },
  { name: "Oracle", Icon: SiOracle, color: "text-red-400", group: "Database" },
  { name: "InfluxDB", Icon: SiInfluxdb, color: "text-blue-400", group: "Database" },
  { name: "MySQL", Icon: SiMysql, color: "text-blue-300", group: "Database" },
  { name: "PostgreSQL", Icon: BiLogoPostgresql, color: "text-sky-300", group: "Database" },
  { name: "Next.js", Icon: SiNextdotjs, color: "text-white", group: "Frontend" },
  { name: "TypeScript", Icon: BiLogoTypescript, color: "text-blue-400", group: "Frontend" },
  { name: "JavaScript", Icon: BiLogoJavascript, color: "text-yellow-300", group: "Frontend" },
  { name: "Node.js", Icon: BiLogoNodejs, color: "text-green-400", group: "Backend" },
  { name: "Tailwind CSS", Icon: BiLogoTailwindCss, color: "text-cyan-300", group: "Frontend" },
  { name: "Docker", Icon: BiLogoDocker, color: "text-blue-400", group: "Tools" },
  { name: "Maven", Icon: SiApachemaven, color: "text-indigo-300", group: "Tools" },
  { name: "REST API", Icon: MdApi, color: "text-violet-300", group: "Backend" },
  { name: "HTML5", Icon: AiFillHtml5, color: "text-orange-400", group: "Frontend" },
  { name: "CSS3", Icon: FaCss3Alt, color: "text-blue-400", group: "Frontend" },
  { name: "C", Icon: SiC, color: "text-cyan-300", group: "Languages" },
];

const groups = ["All", "Backend", "Automation", "Database", "Frontend", "Tools", "Languages"];

const Tech = () => {
  const [activeGroup, setActiveGroup] = useState("All");
  const visibleTech = useMemo(() => activeGroup === "All" ? techIcons : techIcons.filter((item) => item.group === activeGroup), [activeGroup]);

  return (
    <section id="tech" className="section-wrap scroll-mt-28 py-24 sm:py-32">
      <div className="section-heading">
        <span className="eyebrow">Tools I work with</span>
        <h2 className="section-title">My <span className="gradient-text">toolkit</span></h2>
        <p className="section-copy">Teknologi untuk membangun aplikasi, mengolah data, dan mengotomatisasi pekerjaan.</p>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter teknologi">
        {groups.map((group) => (
          <button key={group} type="button" onClick={() => setActiveGroup(group)} aria-pressed={activeGroup === group} className={`rounded-full border px-4 py-2 text-sm transition ${activeGroup === group ? "border-violet-400/50 bg-violet-400/15 text-violet-100" : "border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/25 hover:text-white"}`}>
            {group}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {visibleTech.map(({ name, Icon, color }, index) => (
          <motion.div key={name} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: index * 0.025 }} whileHover={{ y: -5 }} className="group flex min-h-28 items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors hover:border-violet-300/25 hover:bg-violet-300/[0.06] sm:p-5">
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-3xl ${color} transition-transform group-hover:scale-110`}><Icon /></span>
            <span className="text-sm font-medium text-slate-300 transition-colors group-hover:text-white sm:text-base">{name}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Tech;
