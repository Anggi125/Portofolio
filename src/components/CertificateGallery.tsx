import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BiX } from "react-icons/bi";

interface CertificateData {
  image: string;
  title: string;
  isPortrait?: boolean;
}

const certificates: CertificateData[] = [
  { image: "https://i.imgur.com/UALN3Rj.jpg", title: "C Language Logic and Algorithm Instructor", isPortrait: true },
  { image: "https://i.imgur.com/jXgX9Ii.jpg", title: "Data Structure Instructor", isPortrait: true },
  { image: "https://i.imgur.com/IEMpGxW.jpg", title: "GitHub Instructor", isPortrait: true },
  { image: "https://i.imgur.com/1oUuDFK.jpg", title: "GitHub Training", isPortrait: true },
  { image: "https://i.imgur.com/WA8ri2d.jpg", title: "Java Training", isPortrait: true },
  { image: "https://i.imgur.com/WA8ri2d.jpg", title: "Java Spring Boot Training", isPortrait: true },
  { image: "https://i.imgur.com/IXjfhyn.jpg", title: "C Training", isPortrait: true },
  { image: "https://i.imgur.com/8JMjQ5K.jpg", title: "Database Training", isPortrait: true },
  { image: "https://i.imgur.com/dxBcxAZ.jpg", title: "Web Programming Training", isPortrait: true },
];

const CertificateGallery = () => {
  const [selected, setSelected] = useState<CertificateData | null>(null);

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  return (
    <section id="certificates" className="section-wrap scroll-mt-28 py-24 sm:py-32">
      <div className="section-heading">
        <span className="eyebrow">Learning along the way</span>
        <h2 className="section-title">Certificates & <span className="gradient-text">training</span></h2>
        <p className="section-copy">Klik kartu untuk melihat sertifikat dengan ukuran lebih besar.</p>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((certificate, index) => (
          <motion.button key={`${certificate.title}-${index}`} type="button" onClick={() => setSelected(certificate)} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.35, delay: index * 0.035 }} whileHover={{ y: -4 }} className="group overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] text-left transition hover:border-violet-300/30 hover:shadow-xl hover:shadow-violet-950/25">
            <span className="relative block aspect-[16/10] overflow-hidden bg-slate-900/80">
              <img src={certificate.image} alt={certificate.title} loading="lazy" className={`absolute left-1/2 top-1/2 max-w-none transition duration-500 group-hover:scale-[1.04] ${certificate.isPortrait ? "h-[145%] -translate-x-1/2 -translate-y-1/2 rotate-[-90deg]" : "h-full w-full -translate-x-1/2 -translate-y-1/2 object-cover"}`} />
              <span className="absolute inset-0 bg-gradient-to-t from-[#090914]/80 via-transparent to-transparent" />
              <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">Perbesar ↗</span>
            </span>
            <span className="block p-4 text-sm font-medium text-slate-200">{certificate.title}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
            <motion.div role="dialog" aria-modal="true" aria-label={selected.title} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#11111d] p-3 shadow-2xl sm:p-5">
              <button type="button" onClick={() => setSelected(null)} aria-label="Tutup sertifikat" className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/70 text-2xl text-white backdrop-blur transition hover:bg-white/15"><BiX /></button>
              <img src={selected.image} alt={selected.title} className={`mx-auto max-h-[75vh] w-full rounded-xl bg-slate-950 ${selected.isPortrait ? "rotate-[-90deg] object-contain" : "object-contain"}`} />
              <p className="pt-4 text-center text-sm font-medium text-slate-200">{selected.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificateGallery;
