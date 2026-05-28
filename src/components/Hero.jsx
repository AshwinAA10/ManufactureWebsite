import { motion } from "framer-motion";
import { FaArrowRight, FaIndustry } from "react-icons/fa6";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-28"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(https://picsum.photos/seed/steelcore-hero/1920/1200?grayscale)",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-ink/78" aria-hidden="true" />
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-navy to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="section-shell relative z-10 pb-20"
      >
        <motion.div variants={item} className="eyebrow">
          <FaIndustry />
          Precision Manufacturing India
        </motion.div>
        <motion.h1
          variants={item}
          className="max-w-5xl font-heading text-6xl font-extrabold uppercase leading-[0.88] tracking-normal text-white sm:text-7xl md:text-8xl xl:text-9xl"
        >
          Steelcore Industries
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-6 max-w-3xl font-heading text-3xl font-bold uppercase leading-tight text-slate-100 sm:text-4xl"
        >
          Precision Components Engineered for Industrial Excellence
        </motion.p>
        <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          We manufacture high-tolerance CNC components, fabricated assemblies, and
          engineered parts for India's leading industrial sectors.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex h-14 items-center justify-center gap-3 bg-ember px-8 text-sm font-extrabold uppercase tracking-[0.13em] text-white shadow-ember transition hover:bg-orange-600"
          >
            Get a Quote
            <FaArrowRight aria-hidden="true" />
          </a>
          <a
            href="#services"
            className="inline-flex h-14 items-center justify-center border border-white/55 px-8 text-sm font-extrabold uppercase tracking-[0.13em] text-white transition hover:border-ember hover:bg-ember/10 hover:text-ember"
          >
            Our Services
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
