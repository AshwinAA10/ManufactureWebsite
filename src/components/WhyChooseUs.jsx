import { motion } from "framer-motion";
import { FaCircleCheck } from "react-icons/fa6";

const features = [
  {
    title: "ISO 9001:2015 Certified",
    description: "Quality systems built for traceable and repeatable output.",
  },
  {
    title: "±0.01mm Precision",
    description: "High-tolerance machining for complex critical components.",
  },
  {
    title: "On-Time Delivery",
    description: "Production planning aligned with committed dispatch dates.",
  },
  {
    title: "Experienced Engineers",
    description: "Manufacturing expertise from planning to inspection.",
  },
  {
    title: "Advanced Machinery",
    description: "Modern CNC, laser, fabrication, and inspection capability.",
  },
  {
    title: "End-to-End Support",
    description: "Design review, production, finishing, assembly, and delivery.",
  },
];

function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-navy py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">Built For Reliability</span>
          <h2 className="section-title">Why Choose Steelcore</h2>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.24 }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="industrial-card p-7"
            >
              <FaCircleCheck className="text-3xl text-ember" aria-hidden="true" />
              <h3 className="mt-5 font-heading text-3xl font-bold uppercase tracking-normal text-white">
                {feature.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-300">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
