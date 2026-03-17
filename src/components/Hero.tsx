import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Zap, ArrowRight } from "lucide-react";

export function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const texts = [
    "Energia para seu veículo",
    "Especialista em Baterias",
    "Excelência em Auto Elétrica",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-900 pt-20">
      {/* Retro Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      
      {/* Meteors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <span
            key={i}
            className={cn(
              "absolute h-0.5 w-0.5 rounded-[9999px] bg-zemke-yellow shadow-[0_0_0_1px_#ffffff10] rotate-[215deg]",
              "before:content-[''] before:absolute before:top-1/2 before:transform before:-translate-y-[50%] before:w-[50px] before:h-[1px] before:bg-gradient-to-r before:from-[#FFD700] before:to-transparent"
            )}
            style={{
              top: Math.floor(Math.random() * 100) + "%",
              left: Math.floor(Math.random() * 100) + "%",
              animationDelay: Math.random() * 1 + 0.2 + "s",
              animationDuration: Math.floor(Math.random() * 8 + 2) + "s",
              animationName: "meteor",
              animationIterationCount: "infinite",
              animationTimingFunction: "linear",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 border-2 border-zemke-yellow bg-black text-zemke-yellow font-bold uppercase tracking-widest text-xs mb-8 shadow-[4px_4px_0px_0px_#FFD700]"
        >
          <Zap className="w-4 h-4" />
          Ituporanga, SC
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-8">
          <span className="block text-zemke-red drop-shadow-[4px_4px_0px_#000]">Zemke & Cia</span>
          <div className="min-h-[2.4em] md:min-h-[1.2em] overflow-hidden mt-4 relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={textIndex}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="text-4xl md:text-6xl text-white drop-shadow-[4px_4px_0px_#000]"
              >
                {texts[textIndex]}
              </motion.div>
            </AnimatePresence>
          </div>
        </h1>

        <p className="text-zinc-400 text-lg md:text-2xl max-w-2xl mx-auto mb-12 font-medium">
          A maior referência em auto elétrica e baterias da região. Potência e confiabilidade para o seu veículo não parar.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="neo-brutal bg-zemke-yellow text-black px-8 py-4 font-black uppercase tracking-wider text-lg flex items-center gap-3 w-full sm:w-auto justify-center group">
            Agendar Serviço
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="neo-brutal bg-white text-black px-8 py-4 font-black uppercase tracking-wider text-lg w-full sm:w-auto justify-center">
            Ver Baterias
          </button>
        </div>
      </div>

      <style>{`
        @keyframes meteor {
          0% { transform: rotate(215deg) translateX(0); opacity: 1; }
          70% { opacity: 1; }
          100% { transform: rotate(215deg) translateX(-500px); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
