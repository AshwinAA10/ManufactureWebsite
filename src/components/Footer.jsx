import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";

const quickLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Machinery", "#machinery"],
  ["Contact", "#contact"],
];

const serviceLinks = [
  ["CNC Machining", "#services"],
  ["Fabrication", "#services"],
  ["Laser Cutting", "#services"],
  ["Assembly", "#services"],
];

function Footer() {
  return (
    <footer className="bg-ink">
      <div className="section-shell grid gap-10 border-t border-white/10 py-14 md:grid-cols-2 xl:grid-cols-[1.25fr_0.8fr_0.8fr_1.1fr]">
        <div>
          <a href="#home" className="flex items-center gap-3" aria-label="Steelcore Industries home">
            <span className="flex h-11 w-11 items-center justify-center border-2 border-ember font-heading text-2xl font-extrabold text-ember">
              SC
            </span>
            <span>
              <span className="block font-heading text-3xl font-extrabold uppercase leading-none text-white">
                Steelcore
              </span>
              <span className="block text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
                Industries
              </span>
            </span>
          </a>
          <p className="mt-5 max-w-sm leading-7 text-slate-400">
            Precision Components Engineered for Industrial Excellence.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com" },
              { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com" },
              { icon: FaYoutube, label: "YouTube", href: "https://www.youtube.com" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center border border-white/10 bg-white/5 text-slate-200 transition hover:border-ember hover:text-ember"
                  aria-label={item.label}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-2xl font-bold uppercase text-white">Quick Links</h3>
          <ul className="mt-5 space-y-3">
            {quickLinks.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="text-slate-400 transition hover:text-ember">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-2xl font-bold uppercase text-white">Services</h3>
          <ul className="mt-5 space-y-3">
            {serviceLinks.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="text-slate-400 transition hover:text-ember">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-2xl font-bold uppercase text-white">Contact Info</h3>
          <div className="mt-5 space-y-3 text-slate-400">
            <p>Plot 42, Industrial Estate, Pune, Maharashtra 411026</p>
            <p>+91 98765 43210</p>
            <p>info@steelcoreindustries.com</p>
            <p>Mon-Sat: 9AM-6PM</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="section-shell flex flex-col justify-between gap-3 text-sm text-slate-500 sm:flex-row">
          <p>© 2024 Steelcore Industries. All rights reserved.</p>
          <p>Made in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
