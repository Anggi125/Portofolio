import { motion } from "framer-motion";
import { BsArrowDownRight, BsGithub } from "react-icons/bs";

const Hero = () => (
  <section id="home" className="relative flex min-h-screen w-full max-w-7xl scroll-mt-24 items-center px-2 pb-16 pt-32 sm:px-6 lg:pt-28">
    <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="order-2 text-center lg:order-1 lg:text-left">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-4 py-2 text-xs font-medium tracking-wide text-emerald-200 sm:text-sm">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" /></span>
          Java Developer · RPA · Python · AHM
        </div>
        <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">Anggi Nouval<br /><span className="gradient-text">Tanjung</span></h1>
        <p className="mt-6 text-lg font-medium text-slate-300 sm:text-xl">Building useful software and automations.</p>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base lg:mx-0">
          Saya bekerja di Astra Honda Motor sebagai Java Developer, dengan fokus pada pengembangan aplikasi, automasi proses menggunakan RPA, dan solusi berbasis Python. Saya juga senang membangun aplikasi web yang cepat, mudah digunakan, dan dapat diandalkan.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          <a href="#project" className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-3 font-medium text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/35">Lihat proyek <BsArrowDownRight className="transition group-hover:translate-x-1 group-hover:translate-y-1" /></a>
          <a href="#contact" className="rounded-xl border border-white/15 px-5 py-3 font-medium text-slate-200 transition hover:border-white/35 hover:bg-white/[0.05]">Hubungi saya</a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4 text-slate-400 lg:justify-start">
          <span className="mr-1 text-xs uppercase tracking-[0.2em] text-slate-500">Temukan saya</span>
          <a aria-label="GitHub" href="https://github.com/Anggi125" target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 p-2.5 transition hover:border-violet-400/50 hover:text-white"><BsGithub /></a>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="order-1 mx-auto w-full max-w-[350px] lg:order-2 lg:max-w-[420px]">
        <div className="portrait-frame relative mx-auto aspect-square w-[min(78vw,350px)] rounded-[2rem] p-[1px] sm:w-[min(70vw,390px)] lg:w-full">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-violet-500/15 blur-3xl" />
          <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/15 bg-slate-900">
            <img src="https://i.imgur.com/gAl6ttU.jpg" alt="Anggi Nouval Tanjung" className="h-full w-full object-cover object-center transition duration-700 hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080812] via-[#080812]/50 to-transparent p-6 pt-20">
              <p className="text-xs uppercase tracking-[0.2em] text-violet-200">Based in Indonesia</p>
              <p className="mt-2 text-lg font-semibold text-white">Software · Automation · Web</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
