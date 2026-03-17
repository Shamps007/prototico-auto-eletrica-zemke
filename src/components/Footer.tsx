import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-zinc-950 text-zinc-400 py-24 px-6 relative overflow-hidden border-t-8 border-zemke-red">
      {/* Background Beams Effect (Simplified) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-gradient-to-b from-zemke-red/0 via-zemke-red to-zemke-red/0 w-[1px] h-full"
            style={{ left: `${20 * i + 10}%` }}
            animate={{
              y: ["-100%", "200%"],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-6 flex items-center gap-2">
            <span className="text-zemke-red">Zemke</span> & Cia
          </h3>
          <p className="font-medium leading-relaxed mb-8">
            A maior referência em auto elétrica e baterias de Ituporanga e região. Qualidade, confiança e energia para o seu veículo.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center rounded-full hover:bg-zemke-red hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center rounded-full hover:bg-zemke-red hover:text-white transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-black uppercase tracking-widest mb-6">Contato</h4>
          <ul className="space-y-4 font-medium">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-zemke-yellow shrink-0 mt-0.5" />
              <span>(47) 3533-1234<br/>(47) 99999-9999</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-zemke-yellow shrink-0" />
              <span>contato@zemkeecia.com.br</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black uppercase tracking-widest mb-6">Endereço</h4>
          <ul className="space-y-4 font-medium">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-zemke-red shrink-0 mt-0.5" />
              <span>Rua Leonel Thiesen, 200<br/>Centro, Ituporanga - SC<br/>CEP 88400-000</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black uppercase tracking-widest mb-6">Horário</h4>
          <ul className="space-y-4 font-medium">
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-zemke-yellow shrink-0 mt-0.5" />
              <span>Seg - Sex: 08:00 - 18:00<br/>Sáb: 08:00 - 12:00<br/>Dom: Fechado</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-zinc-800 text-center font-medium text-sm">
        <p>&copy; {new Date().getFullYear()} Zemke & Cia. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
