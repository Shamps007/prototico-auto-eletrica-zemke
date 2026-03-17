import { useEffect, useState, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "motion/react";
import { Users, Award, Wrench, Star } from "lucide-react";

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const spring = useSpring(0, {
    stiffness: 50,
    damping: 20,
    duration: 2000,
  });
  
  const display = useTransform(spring, (current) => Math.floor(current));

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export function Stats() {
  const stats = [
    { label: "Anos de Experiência", value: 30, suffix: "+", icon: <Award className="w-8 h-8" /> },
    { label: "Clientes Satisfeitos", value: 1300, suffix: "+", icon: <Users className="w-8 h-8" /> },
    { label: "Serviços Realizados", value: 5000, suffix: "+", icon: <Wrench className="w-8 h-8" /> },
    { label: "Avaliação Média", value: 5, suffix: " Estrelas", icon: <Star className="w-8 h-8" /> },
  ];

  return (
    <section className="py-24 px-6 bg-black text-white border-y-4 border-zemke-yellow relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-zemke-red/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-zemke-yellow/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="neo-brutal-static bg-zinc-900 border-zinc-800 p-8 flex flex-col items-center justify-center text-center group hover:border-zemke-yellow transition-colors"
            >
              <div className="mb-6 p-4 bg-black rounded-full text-zemke-yellow group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <h4 className="text-5xl md:text-6xl font-black mb-2 flex items-center justify-center">
                <AnimatedNumber value={stat.value} />
                <span className="text-zemke-red ml-1">{stat.suffix}</span>
              </h4>
              <p className="text-zinc-400 font-bold uppercase tracking-widest text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
