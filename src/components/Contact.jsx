import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaClock,
  FaEnvelope,
  FaLocationDot,
  FaMapLocationDot,
  FaPhone,
} from "react-icons/fa6";

const services = ["CNC Machining", "Fabrication", "Laser Cutting", "Assembly", "Other"];

const contactItems = [
  {
    icon: FaLocationDot,
    title: "Address",
    detail: "Plot 42, Industrial Estate, Pune, Maharashtra 411026",
  },
  { icon: FaPhone, title: "Phone", detail: "+91 98765 43210" },
  { icon: FaEnvelope, title: "Email", detail: "info@steelcoreindustries.com" },
  { icon: FaClock, title: "Business Hours", detail: "Mon-Sat: 9AM-6PM" },
];

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
    window.setTimeout(() => setSubmitted(false), 4200);
  };

  return (
    <section id="contact" className="bg-navy py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="eyebrow">Start Production</span>
          <h2 className="section-title">Contact / Inquiry Form</h2>
          <p className="section-copy">
            Share drawings, quantities, and tolerances. Our engineering team will
            respond with the next steps for quotation and production planning.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.aside
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="industrial-card p-7 sm:p-8"
          >
            <div className="space-y-6">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-ember/10 text-xl text-ember">
                      <Icon aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold uppercase tracking-[0.12em] text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 leading-7 text-slate-300">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex min-h-64 items-center justify-center border border-dashed border-white/20 bg-ink/45 p-6 text-center">
              <div>
                <FaMapLocationDot className="mx-auto text-5xl text-ember" />
                <p className="mt-4 font-heading text-3xl font-bold uppercase text-white">
                  Google Maps Embed
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Replace this placeholder with the client's verified factory map.
                </p>
              </div>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="industrial-card p-7 sm:p-8"
          >
            {submitted && (
              <div className="mb-6 border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-200">
                Thank you. Your inquiry has been received and our team will contact you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
                    Full Name *
                  </span>
                  <input
                    required
                    name="fullName"
                    className="h-12 border border-white/10 bg-ink px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-ember"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
                    Company Name
                  </span>
                  <input
                    name="company"
                    className="h-12 border border-white/10 bg-ink px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-ember"
                    placeholder="Company"
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
                    Email *
                  </span>
                  <input
                    required
                    type="email"
                    name="email"
                    className="h-12 border border-white/10 bg-ink px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-ember"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
                    Phone *
                  </span>
                  <input
                    required
                    type="tel"
                    name="phone"
                    className="h-12 border border-white/10 bg-ink px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-ember"
                    placeholder="+91"
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
                  Service Required
                </span>
                <select
                  name="service"
                  className="h-12 border border-white/10 bg-ink px-4 py-3 text-white outline-none transition focus:border-ember"
                  defaultValue="CNC Machining"
                >
                  {services.map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
                  Message / Requirement
                </span>
                <textarea
                  name="message"
                  rows="6"
                  className="resize-none border border-white/10 bg-ink px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-ember"
                  placeholder="Tell us about material, quantity, tolerances, timelines, and drawings."
                />
              </label>

              <button
                type="submit"
                className="h-14 bg-ember px-8 text-sm font-extrabold uppercase tracking-[0.13em] text-white shadow-ember transition hover:bg-orange-600"
              >
                Request a Quote
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
