import { motion } from "framer-motion";
import { FaAward, FaCertificate, FaMedal } from "react-icons/fa6";

const certificates = [
  {
    icon: FaAward,
    title: "ISO 9001:2015",
    body: "Quality Management System",
    issuer: "Certified Since 2012",
  },
  {
    icon: FaCertificate,
    title: "CE Marking",
    body: "European Conformity",
    issuer: "Certified Since 2012",
  },
  {
    icon: FaMedal,
    title: "BIS Certification",
    body: "Bureau of Indian Standards",
    issuer: "Certified Since 2012",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="bg-ink py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="eyebrow">Verified Standards</span>
          <h2 className="section-title">Certifications & Standards</h2>
        </motion.div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
          {certificates.map((certificate, index) => {
            const Icon = certificate.icon;
            return (
              <motion.article
                key={certificate.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="industrial-card p-8 text-center"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center border border-ember/50 bg-ember/10 text-5xl text-ember">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="mt-7 font-heading text-3xl font-bold uppercase tracking-normal text-white">
                  {certificate.title}
                </h3>
                <p className="mt-2 text-slate-300">{certificate.body}</p>
                <p className="mt-5 text-sm font-bold uppercase tracking-[0.14em] text-ember">
                  {certificate.issuer}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
