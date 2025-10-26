import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import hero from '../assets/hero.jpg'

const AnimatedText = ({ text }) => {
  const words = text.split(" ");
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 * i },
    }),
  };
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 18, stiffness: 120 },
    },
    hidden: { opacity: 0, y: 25 },
  };

  return (
    <motion.h1
      className="font-semibold text-5xl md:text-6xl lg:text-7xl tracking-tight text-slate-900 mb-6 leading-tight"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, i) => (
        <motion.span
          variants={child}
          key={i}
          className="inline-block mr-2"
        >
          {word === "Ambitious" ? (
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent font-extrabold">
              {word}
            </span>
          ) : (
            word
          )}
        </motion.span>
      ))}
    </motion.h1>
  );
};

const InteractiveVisualPlaceholder = () => {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 80, damping: 20 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } =
      containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left - width / 2);
    mouseY.set(e.clientY - top - height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const rotateX = useTransform(smoothMouseY, [-200, 200], [-5, 5]);
  const rotateY = useTransform(smoothMouseX, [-200, 200], [5, -5]);

  return (
   <motion.div
  ref={containerRef}
  onMouseMove={handleMouseMove}
  onMouseLeave={handleMouseLeave}
  className="relative w-full aspect-[4/3] max-w-md mx-auto"
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
  style={{ perspective: "1000px" }}
>
  <motion.div
    className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-violet-100 to-pink-100 rounded-3xl shadow-2xl border border-white/60 flex items-center justify-center overflow-hidden"
    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
    animate={{ y: [0, -10, 0] }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
      repeatType: "mirror",
    }}
  >
    <motion.div
      style={{ transform: "translateZ(25px)" }}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="w-full h-full"
    >
      <img
        src= {hero}
        alt="Creative Visual"
        className="w-full h-full object-cover rounded-3xl"
      />
    </motion.div>

    <div className="absolute inset-2 rounded-2xl shadow-[inset_0_0_25px_rgba(255,255,255,0.5)] pointer-events-none" />

    <div
      style={{ transform: "translateZ(40px)" }}
      className="absolute bottom-5 left-0 right-0 text-center"
    >
      <p className="text-slate-600 font-medium drop-shadow-md">
      </p>
    </div>
  </motion.div>
</motion.div>

  );
};

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-white overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-fuchsia-100 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-center">
        <div className="text-center md:text-left">
          <AnimatedText text="Design & Development for Ambitious Brands." />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
            className="mt-6 text-lg md:text-xl text-slate-600 max-w-xl mx-auto md:mx-0 leading-relaxed"
          >
            We create exceptional digital experiences that merge beautiful
            design with modern technology — building brands that inspire,
            engage, and perform.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-5"
          >
            <a href="#contact">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 12px 35px rgba(99,102,241,0.45)",
                }}
                whileTap={{ scale: 0.96 }}
                className="group flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:opacity-95 transition-all duration-300 w-full sm:w-auto"
              >
                Let’s Build Together
                <ArrowRight
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  size={20}
                />
              </motion.button>
            </a>

            <a href="#portfolio">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  y: -2,
                  boxShadow: "0px 8px 25px rgba(0,0,0,0.12)",
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/70 backdrop-blur-md text-slate-800 border border-slate-200 px-8 py-4 rounded-xl font-semibold text-lg shadow-md hover:bg-white hover:shadow-lg transition-all duration-300 w-full sm:w-auto"
              >
                View My Work
              </motion.button>
            </a>
          </motion.div>
        </div>

        <div>
          <InteractiveVisualPlaceholder />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <a
          href="#services"
          className="text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={28} />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
