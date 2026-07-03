import React, { useState, useEffect, useCallback } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { Github, ArrowRight } from "lucide-react";

const Hero = () => {
  const titles = [
    "IT Student",
    "Full-Stack Web Developer",
    "Junior 2D Animator",
    "Video Editor",
    "AI NLP Integration"
  ];

  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 3000); // Change text every 3 seconds

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const particlesInit = useCallback(async (engine) => {
    // Inisialisasi instance tsParticles, Anda bisa menambahkan bentuk atau preset kustom di sini.
    // Fungsi ini hanya dipanggil sekali oleh komponen Particles.
    await loadSlim(engine);
  }, []);

  const particlesOptions = {
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "repulse",
        },
        resize: true,
      },
      modes: {
        repulse: {
          distance: 100,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: "#ffffff",
      },
      links: {
        color: "#ffffff",
        distance: 150,
        enable: true,
        opacity: 0.1,
        width: 1,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: {
          default: "bounce",
        },
        random: false,
        speed: 0.5,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 80,
      },
      opacity: {
        value: 0.2,
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 2 },
      },
    },
    detectRetina: true,
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden"
    >
      {/* Particles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        className="absolute inset-0 -z-20"
      />

      {/* Background Image */}
      <div className="absolute inset-0 -z-40">
        <img
          src="/hero-bg.png"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-25"
        />
      </div>

      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-30"></div>

      {/* Subtle Linear-style top glow */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] -z-10 pointer-events-none mix-blend-screen"></div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 w-full flex flex-col items-center justify-center relative z-10 mt-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center cursor-default flex flex-col items-center"
        >
          {/* Subtle Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 mb-8 mt-4 md:mt-0">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-slate-300 tracking-wider">
              AVAILABLE FOR WORK
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold mb-6 leading-[1.1] tracking-tighter">
            <span className="text-slate-100 block mb-2">Muhammad Imam</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-primary-500 to-accent-500">
              Sudais.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-light tracking-wide leading-relaxed relative flex flex-wrap justify-center items-center">
            <span className="relative w-[280px] h-[30px] inline-flex items-center justify-center mx-2 text-slate-200 font-medium overflow-visible">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={titleIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute whitespace-nowrap"
                >
                  {titles[titleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center w-full sm:w-auto">
            <a
              href="#portfolio"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-primary-500 hover:bg-primary-400 text-dark-900 font-bold rounded-full transition-all text-sm shadow-[0_0_20px_rgba(244,211,94,0.2)] hover:shadow-[0_0_30px_rgba(244,211,94,0.4)] hover:-translate-y-0.5"
            >
              View My Work
              <ArrowRight size={18} />
            </a>
            <a
              href="https://github.com/imammsu"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-white/[0.02] hover:bg-white/[0.08] text-slate-200 rounded-full transition-all border border-white/10 hover:border-white/20 text-sm font-semibold hover:-translate-y-0.5"
            >
              <Github size={18} />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
