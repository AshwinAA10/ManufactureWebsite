import { FaWhatsapp } from "react-icons/fa6";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noreferrer"
      className="pulse-ring group fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-4xl text-white shadow-2xl shadow-black/35 transition hover:scale-105 hover:bg-green-600"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="absolute bottom-full right-0 mb-3 min-w-max translate-y-1 rounded bg-ink px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100">
        Chat with us
      </span>
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}

export default WhatsAppButton;
