import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BiMenu, BiX } from "react-icons/bi";
import { BsGithub } from "react-icons/bs";

const links = [
  { label: "Home", href: "#home" },
  { label: "Stack", href: "#tech" },
  { label: "Projects", href: "#project" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5] },
    );
    links.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#090914]/80 px-4 py-3 text-white shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-6">
        <a href="#home" onClick={closeMenu} className="group flex items-center gap-3" aria-label="Anggi Nouval Tanjung, home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-sm font-black text-white shadow-lg shadow-violet-500/20">AN</span>
          <span className="hidden text-sm font-semibold tracking-wide sm:block">ANGGI NOUVAL<span className="text-violet-300">.</span></span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ label, href }) => {
            const id = href.slice(1);
            return (
              <a key={href} href={href} className={`relative rounded-xl px-4 py-2 text-sm transition-colors ${activeSection === id ? "text-white" : "text-slate-400 hover:text-white"}`}>
                {activeSection === id && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-xl border border-white/10 bg-white/[0.07]" />}
                <span className="relative">{label}</span>
              </a>
            );
          })}
        </div>

        <a href="https://github.com/Anggi125" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-violet-400/50 hover:text-white md:flex">
          <BsGithub /> GitHub <span aria-hidden="true">↗</span>
        </a>

        <button type="button" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-2xl text-white md:hidden" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Tutup menu" : "Buka menu"} aria-expanded={isOpen}>
          {isOpen ? <BiX /> : <BiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#090914]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden">
            {links.map(({ label, href }) => (
              <a key={href} href={href} onClick={closeMenu} className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white">{label}</a>
            ))}
            <a href="https://github.com/Anggi125" target="_blank" rel="noreferrer" onClick={closeMenu} className="mt-2 flex items-center gap-2 rounded-xl border-t border-white/10 px-4 py-4 text-sm text-violet-200"><BsGithub /> GitHub ↗</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
