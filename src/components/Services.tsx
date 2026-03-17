import { motion } from "motion/react";
import { Battery, Wrench, Zap, Activity, Car, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Troca de Bateria",
    description: "Marcas premium com garantia estendida e instalação gratuita na loja.",
    icon: <Battery className="w-12 h-12 text-zemke-yellow" />,
    className: "md:col-span-2 bg-black text-white",
    iconBg: "bg-zinc-900",
  },
  {
    title: "Reparo de Alternador",
    description: "Diagnóstico computadorizado e peças originais.",
    icon: <Activity className="w-12 h-12 text-black" />,
    className: "md:col-span-1 bg-zemke-yellow text-black",
    iconBg: "bg-white/50",
  },
  {
    title: "Elétrica Geral",
    description: "Revisão completa de chicotes, fusíveis e iluminação.",
    icon: <Zap className="w-12 h-12 text-white" />,
    className: "md:col-span-1 bg-zemke-red text-white",
    iconBg: "bg-black/20",
  },
  {
    title: "Diagnóstico Avançado",
    description: "Scanners de última geração para injeção eletrônica e ABS.",
    icon: <Car className="w-12 h-12 text-black" />,
    className: "md:col-span-2 bg-white text-black",
    iconBg: "bg-zinc-100",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-zinc-100">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
            Nossos <span className="text-zemke-red">Serviços</span>
          </h2>
          <p className="text-xl font-medium text-zinc-600 max-w-2xl">
            Tecnologia de ponta e equipe especializada para resolver qualquer problema elétrico do seu veículo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 0.98, rotateX: 5, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={cn(
                "neo-brutal-static p-8 flex flex-col justify-between relative overflow-hidden group cursor-pointer",
                service.className
              )}
            >
              <div
                className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110",
                  service.iconBg
                )}
              >
                {service.icon}
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">
                  {service.title}
                </h3>
                <p className="font-medium opacity-90 text-lg leading-snug">
                  {service.description}
                </p>
              </div>

              {/* Decorative background element */}
              <div className="absolute -bottom-10 -right-10 opacity-10 transform rotate-12 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-125">
                {service.icon}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
