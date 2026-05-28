import { motion } from "framer-motion";
import {
  FaCarSide,
  FaPlane,
  FaTractor,
  FaBolt,
  FaIndustry,
  FaHelmetSafety,
} from "react-icons/fa6";

const industries = [
  {
    icon: FaCarSide,
    title: "Automotive",
    description: "Precision parts for OEMs, tooling, and mobility systems.",
  },
  {
    icon: FaIndustry,
    title: "Textile Machinery",
    description: "Durable components for high-duty production equipment.",
  },
  {
    icon: FaPlane,
    title: "Aerospace",
    description: "Tight-tolerance metal parts for demanding assemblies.",
  },
  {
    icon: FaHelmetSafety,
    title: "Construction Equipment",
    description: "Fabricated parts for rugged earthmoving applications.",
  },
  {
    icon: FaTractor,
    title: "Agriculture",
    description: "Reliable spares and assemblies for field machinery.",
  },
  {
    icon: FaBolt,
    title: "Energy & Power",
    description: "Machined and fabricated components for power systems.",
  },
];

function Industries() {
  return (
    <section id="industries" className="bg-ink py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="eyebrow">Market Expertise</span>
          <h2 className="section-title">Industries We Serve</h2>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.article
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className="group border border-white/10 bg-navy p-7 text-center transition duration-300 hover:-translate-y-1 hover:border-ember/50 hover:bg-ember/10"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center bg-white/5 text-4xl text-ember transition group-hover:bg-ember group-hover:text-white">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-heading text-3xl font-bold uppercase tracking-normal text-white">
                  {industry.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">{industry.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Industries;
