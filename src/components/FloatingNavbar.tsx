import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Battery, Wrench, Zap, Phone } from "lucide-react";

export function FloatingNavbar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { name: "Serviços", icon: <Wrench className="w-4 h-4" />, href: "#services" },
    { name: "Baterias", icon: <Battery className="w-4 h-4" />, href: "#batteries" },
    { name: "Contato", icon: <Phone className="w-4 h-4" />, href: "#contact" },
  ];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "flex max-w-fit fixed top-10 inset-x-0 mx-auto border-3 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] z-[5000] px-8 py-4 items-center justify-center space-x-8"
        )}
      >
        <div className="flex items-center gap-2 font-black text-xl tracking-tighter uppercase mr-4">
          <Zap className="w-6 h-6 text-zemke-red fill-zemke-red" />
          <span>Zemke & Cia</span>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className="relative flex items-center gap-2 text-black font-bold hover:text-zemke-red transition-colors"
            >
              <span className="block sm:hidden">{item.icon}</span>
              <span className="hidden sm:block text-sm uppercase tracking-wider">{item.name}</span>
            </a>
          ))}
        </div>
        
        <button className="hidden md:block neo-brutal bg-zemke-yellow px-6 py-2 font-bold uppercase tracking-wider text-sm">
          Orçamento
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
