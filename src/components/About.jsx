import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Industrial Clients" },
  { value: 12, suffix: "", label: "Advanced Machines" },
];

function Counter({ value, suffix, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frame = 0;
    const duration = 1500;
    const start = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section id="about" ref={ref} className="bg-navy py-24 sm:py-28">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">About Steelcore</span>
          <h2 className="section-title">Who We Are</h2>
          <p className="section-copy">
            With over 15 years of precision manufacturing experience, Steelcore
            Industries delivers CNC machining, fabrication, and industrial
            components trusted by automotive, textile, and aerospace sectors
            across India.
          </p>
          <div className="mt-8 border-l-4 border-ember bg-white/[0.03] p-6 text-slate-300">
            <p className="leading-8">
              Every component moves through disciplined process planning,
              machining, fabrication, inspection, and delivery controls designed
              for repeatable industrial performance.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="industrial-card p-6 transition duration-300 hover:-translate-y-1 hover:border-ember/70"
            >
              <p className="font-heading text-5xl font-extrabold text-ember sm:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} active={inView} />
              </p>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.13em] text-slate-300">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default About;
