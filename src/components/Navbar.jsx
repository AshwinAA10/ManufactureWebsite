import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Machinery", href: "#machinery" },
  { label: "Work", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = navItems.map((item) => item.href.slice(1));
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop - 120 <= window.scrollY) {
          current = id;
        }
      }

      if (current) {
        setActive(current);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/10 bg-navy/92 py-3 shadow-2xl shadow-black/25 backdrop-blur"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="section-shell flex items-center justify-between">
        <a
          href="#home"
          className="group flex items-center gap-3"
          aria-label="Steelcore Industries home"
          onClick={closeMenu}
        >
          <span className="flex h-11 w-11 items-center justify-center border-2 border-ember bg-ink font-heading text-2xl font-extrabold text-ember">
            SC
          </span>
          <span className="leading-none">
            <span className="block font-heading text-2xl font-extrabold uppercase tracking-normal text-white">
              Steelcore
            </span>
            <span className="block text-xs font-bold uppercase tracking-[0.22em] text-slate-400 group-hover:text-ember">
              Industries
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => {
            const itemId = item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm font-bold uppercase tracking-[0.13em] transition-colors ${
                  active === itemId ? "text-ember" : "text-slate-200 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center bg-ember px-6 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-ember transition hover:bg-orange-600"
          >
            Get Quote
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-white/5 text-white lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-5 mt-4 border border-white/10 bg-ink/96 p-4 shadow-industrial backdrop-blur lg:hidden"
          >
            <div className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="px-3 py-3 text-sm font-bold uppercase tracking-[0.14em] text-slate-200 hover:bg-white/5 hover:text-ember"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-2 inline-flex h-12 items-center justify-center bg-ember px-5 text-sm font-extrabold uppercase tracking-[0.12em] text-white"
              >
                Get Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
