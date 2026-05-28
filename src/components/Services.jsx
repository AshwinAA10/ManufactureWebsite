import { motion } from "framer-motion";
import {
  FaGaugeHigh,
  FaLayerGroup,
  FaScissors,
  FaSprayCanSparkles,
  FaScrewdriverWrench,
  FaMagnifyingGlassChart,
} from "react-icons/fa6";

const services = [
  {
    icon: FaGaugeHigh,
    title: "CNC Machining",
    description: "High-tolerance turning and milling for complex parts",
  },
  {
    icon: FaLayerGroup,
    title: "Sheet Metal Fabrication",
    description: "Precision bending, cutting, and welding",
  },
  {
    icon: FaScissors,
    title: "Laser Cutting",
    description: "Clean, accurate cuts across all metal grades",
  },
  {
    icon: FaSprayCanSparkles,
    title: "Surface Treatment",
    description: "Anodizing, powder coating, and plating solutions",
  },
  {
    icon: FaScrewdriverWrench,
    title: "Assembly Services",
    description: "Sub-assembly and full product assembly",
  },
  {
    icon: FaMagnifyingGlassChart,
    title: "Quality Inspection",
    description: "CMM inspection and dimensional verification",
  },
];

const section = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const card = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

function Services() {
  return (
    <section id="services" className="bg-ink py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="eyebrow">What We Build</span>
          <h2 className="section-title">Our Services</h2>
          <p className="section-copy">
            End-to-end metal manufacturing capability for high-performance
            components, assemblies, and production-ready industrial parts.
          </p>
        </motion.div>

        <motion.div
          variants={section}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={card}
                className="industrial-card group p-7 transition duration-300 hover:-translate-y-2 hover:border-l-4 hover:border-l-ember hover:border-r-white/10 hover:border-t-white/10 hover:border-b-white/10"
              >
                <div className="flex h-14 w-14 items-center justify-center bg-ember/10 text-3xl text-ember">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="mt-7 font-heading text-3xl font-bold uppercase tracking-normal text-white">
                  {service.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">{service.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
