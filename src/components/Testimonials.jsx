import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaStar } from "react-icons/fa6";

const testimonials = [
  {
    quote: "Exceptional precision and zero rejections in 3 years of partnership.",
    name: "Rajesh Kumar",
    company: "Automotive OEM",
  },
  {
    quote: "Fast turnaround and consistent quality. Highly recommended.",
    name: "Suresh Patel",
    company: "Textile Machinery Co.",
  },
  {
    quote: "Their CNC team understood our complex requirements perfectly.",
    name: "Anil Sharma",
    company: "Engineering Works",
  },
  {
    quote: "Best vendor for tight-tolerance aerospace components.",
    name: "Priya Nair",
    company: "Aerospace Components Ltd.",
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((current) => (current + 1) % testimonials.length);
  const previous = () =>
    setIndex((current) => (current - 1 + testimonials.length) % testimonials.length);

  const visible = [0, 1, 2].map((offset) => testimonials[(index + offset) % testimonials.length]);

  return (
    <section id="testimonials" className="bg-navy py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="eyebrow">Client Confidence</span>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={previous}
              className="flex h-12 w-12 items-center justify-center border border-white/15 bg-white/5 text-white transition hover:border-ember hover:text-ember"
              aria-label="Previous testimonial"
            >
              <FaArrowLeft />
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-12 w-12 items-center justify-center border border-white/15 bg-white/5 text-white transition hover:border-ember hover:text-ember"
              aria-label="Next testimonial"
            >
              <FaArrowRight />
            </button>
          </div>
        </motion.div>

        <div className="mt-14 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.35 }}
              className="grid gap-5 lg:grid-cols-3"
            >
              {visible.map((testimonial, cardIndex) => (
                <article
                  key={`${testimonial.name}-${index}`}
                  className={`industrial-card min-h-[280px] p-7 ${cardIndex > 0 ? "hidden lg:block" : ""}`}
                >
                  <div className="flex gap-1 text-ember" aria-label="5 star rating">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <FaStar key={starIndex} />
                    ))}
                  </div>
                  <p className="mt-7 text-xl font-semibold leading-8 text-white">
                    "{testimonial.quote}"
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center bg-ember font-heading text-2xl font-extrabold text-white">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{testimonial.name}</h3>
                      <p className="text-sm text-slate-400">{testimonial.company}</p>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
