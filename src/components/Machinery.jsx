import { motion } from "framer-motion";
import { FaBolt, FaCertificate } from "react-icons/fa6";

const machines = [
  {
    name: "CNC Turning Center",
    specs: ["Max Diameter: 300mm", "Chuck Size: 10 inch", "Tolerance: ±0.01mm"],
    image: "https://picsum.photos/seed/cnc-turning/800/600?grayscale",
  },
  {
    name: "Vertical Machining Center (VMC)",
    specs: ["Table Size: 1000x500mm", "Spindle Speed: 8000 RPM"],
    image: "https://picsum.photos/seed/vertical-machining/800/600?grayscale",
  },
  {
    name: "Fiber Laser Cutter",
    specs: ["Cutting Area: 3000x1500mm", "Power: 3kW", "Thickness: up to 20mm"],
    image: "https://picsum.photos/seed/fiber-laser/800/600?grayscale",
  },
  {
    name: "CNC Press Brake",
    specs: ["Bending Length: 3200mm", "Capacity: 160 Ton"],
    image: "https://picsum.photos/seed/press-brake/800/600?grayscale",
  },
];

function Machinery() {
  return (
    <section id="machinery" className="bg-navy py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="eyebrow">Production Floor</span>
            <h2 className="section-title">Our Machinery</h2>
          </div>
          <p className="max-w-2xl leading-8 text-slate-300">
            Built around repeatable process control, tight tolerances, and
            reliable capacity for both prototype and production runs.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {machines.map((machine, index) => (
            <motion.article
              key={machine.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className="industrial-card group overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-steel bg-blueprint [background-size:28px_28px]">
                <img
                  src={machine.image}
                  alt={machine.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.opacity = "0";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 bg-ember px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-white">
                  <FaCertificate />
                  Industrial Grade
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-3xl font-bold uppercase tracking-normal text-white">
                  {machine.name}
                </h3>
                <ul className="mt-5 space-y-3">
                  {machine.specs.map((spec) => (
                    <li key={spec} className="flex gap-3 text-sm leading-6 text-slate-300">
                      <FaBolt className="mt-1 shrink-0 text-ember" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Machinery;
