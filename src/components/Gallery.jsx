import { motion } from "framer-motion";

const projects = [
  { name: "CNC Shaft Batch", category: "CNC Parts", image: "https://picsum.photos/seed/shaft-batch/800/600?grayscale" },
  { name: "Laser-Cut Brackets", category: "Sheet Metal", image: "https://picsum.photos/seed/laser-brackets/800/600?grayscale" },
  { name: "Pump Housing Assembly", category: "Assembly", image: "https://picsum.photos/seed/pump-housing/800/600?grayscale" },
  { name: "Machine Frame", category: "Fabrication", image: "https://picsum.photos/seed/machine-frame/800/600?grayscale" },
  { name: "Aerospace Fixture", category: "CNC Parts", image: "https://picsum.photos/seed/aero-fixture/800/600?grayscale" },
  { name: "Control Panel Enclosure", category: "Sheet Metal", image: "https://picsum.photos/seed/panel-enclosure/800/600?grayscale" },
  { name: "Gearbox Sub-Assembly", category: "Assembly", image: "https://picsum.photos/seed/gearbox-assembly/800/600?grayscale" },
  { name: "Welded Base Plate", category: "Fabrication", image: "https://picsum.photos/seed/base-plate/800/600?grayscale" },
  { name: "Precision Valve Body", category: "CNC Parts", image: "https://picsum.photos/seed/valve-body/800/600?grayscale" },
];

function Gallery() {
  return (
    <section id="gallery" className="bg-ink py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="eyebrow">Project Gallery</span>
            <h2 className="section-title">Our Work</h2>
          </div>
          <p className="max-w-2xl leading-8 text-slate-300">
            Representative production categories across machined parts, sheet
            metal, industrial assemblies, and fabricated structures.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: index * 0.04 }}
              className="group relative aspect-[4/3] overflow-hidden border border-white/10 bg-panel"
            >
              <div className="absolute inset-0 bg-blueprint opacity-30 [background-size:28px_28px]" />
              <img
                src={project.image}
                alt={project.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.opacity = "0";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-80 transition group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-ember">
                  {project.category}
                </p>
                <h3 className="mt-2 font-heading text-3xl font-bold uppercase tracking-normal text-white">
                  {project.name}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
