import { motion, useScroll } from "framer-motion";
import CertificateGallery from "./components/CertificateGallery";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Project from "./components/Project";
import Tech from "./components/Tech";

function App() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative min-h-screen overflow-x-clip text-white">
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300" />
      <div className="site-background" aria-hidden="true" />
      <Navbar />
      <main className="relative z-10 mx-auto flex w-full flex-col items-center px-5 sm:px-8 lg:px-12">
        <Hero />
        <Tech />
        <Project />
        <CertificateGallery />
        <Contact />
      </main>
    </div>
  );
}

export default App;
