import { useState } from "react";
import { motion } from "framer-motion";
import { BiCheck, BiCopy, BiEnvelope, BiPhone } from "react-icons/bi";

const email = "anggitanjung832@gmail.com";
const phone = "0895-1575-2383";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="section-wrap scroll-mt-28 py-24 sm:py-32">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#10101d]/90 px-6 py-14 text-center shadow-2xl shadow-violet-950/20 sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-12 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <span className="eyebrow">Let’s build something useful</span>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">Punya ide atau<br /><span className="gradient-text">ingin berkolaborasi?</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">Saya terbuka untuk diskusi seputar software development, automasi, dan peluang kolaborasi.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-3 font-medium text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5"><BiEnvelope className="text-xl" /> Kirim email</a>
            <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/[0.05]" aria-live="polite">{copied ? <BiCheck className="text-xl text-emerald-300" /> : <BiCopy className="text-lg" />}{copied ? "Email tersalin" : "Salin email"}</button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2"><BiEnvelope className="text-violet-300" />{email}</span>
            <a href="tel:089515752383" className="inline-flex items-center gap-2 transition hover:text-white"><BiPhone className="text-violet-300" />{phone}</a>
          </div>
        </div>
      </motion.div>
      <p className="mt-8 text-center text-xs text-slate-600">© {new Date().getFullYear()} Anggi Nouval Tanjung</p>
    </section>
  );
};

export default Contact;
