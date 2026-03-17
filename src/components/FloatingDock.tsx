import { motion } from "motion/react";
import { MessageCircle, MapPin, Phone } from "lucide-react";

export function FloatingDock() {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden flex items-center gap-4 bg-black p-3 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-zinc-800"
    >
      <a
        href="https://wa.me/5547999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <a
        href="tel:+554735331234"
        className="bg-zinc-900 text-white p-4 rounded-full hover:bg-zemke-yellow hover:text-black transition-colors flex items-center justify-center"
      >
        <Phone className="w-6 h-6" />
      </a>
      <a
        href="https://maps.google.com/?q=Rua+Leonel+Thiesen,+200,+Ituporanga,+SC"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-zinc-900 text-white p-4 rounded-full hover:bg-zemke-red transition-colors flex items-center justify-center"
      >
        <MapPin className="w-6 h-6" />
      </a>
    </motion.div>
  );
}
