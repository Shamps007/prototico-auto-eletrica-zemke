import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, CheckCircle2, BatteryFull } from "lucide-react";

export function BatteryFinder() {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [result, setResult] = useState<null | { name: string; specs: string; price: string }>(null);

  const handleSearch = () => {
    if (brand && model) {
      setResult({
        name: "Moura 60Ah - M60GD",
        specs: "12V | CCA: 460A | Garantia: 18 meses",
        price: "Sob Consulta",
      });
    }
  };

  return (
    <section id="batteries" className="py-24 px-6 bg-zemke-yellow border-y-4 border-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-black mb-6">
            Encontre sua <span className="text-zemke-red drop-shadow-[2px_2px_0px_#000]">Bateria</span>
          </h2>
          <p className="text-xl font-bold text-black/80 max-w-2xl mx-auto">
            Selecione o fabricante e o modelo do seu veículo para descobrir a bateria ideal.
          </p>
        </div>

        <div className="neo-brutal-static bg-white p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex flex-col gap-2">
              <label className="font-black uppercase tracking-wider text-sm">Marca do Veículo</label>
              <select 
                className="neo-brutal-static bg-zinc-100 p-4 font-bold text-lg focus:outline-none focus:ring-4 focus:ring-zemke-red/50"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              >
                <option value="">Selecione...</option>
                <option value="vw">Volkswagen</option>
                <option value="fiat">Fiat</option>
                <option value="gm">Chevrolet</option>
                <option value="ford">Ford</option>
                <option value="toyota">Toyota</option>
              </select>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-black uppercase tracking-wider text-sm">Modelo</label>
              <select 
                className="neo-brutal-static bg-zinc-100 p-4 font-bold text-lg focus:outline-none focus:ring-4 focus:ring-zemke-red/50"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                disabled={!brand}
              >
                <option value="">Selecione...</option>
                {brand === 'vw' && <><option value="gol">Gol</option><option value="polo">Polo</option></>}
                {brand === 'fiat' && <><option value="palio">Palio</option><option value="argo">Argo</option></>}
                {brand === 'gm' && <><option value="onix">Onix</option><option value="tracker">Tracker</option></>}
                {brand === 'ford' && <><option value="ka">Ka</option><option value="ecosport">EcoSport</option></>}
                {brand === 'toyota' && <><option value="corolla">Corolla</option><option value="hilux">Hilux</option></>}
              </select>
            </div>
          </div>

          <button 
            onClick={handleSearch}
            disabled={!brand || !model}
            className="neo-brutal w-full bg-black text-white p-6 font-black uppercase tracking-widest text-xl flex items-center justify-center gap-4 hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Search className="w-6 h-6 text-zemke-yellow" />
            Buscar Bateria
          </button>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 32 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="overflow-hidden"
              >
                <div className="neo-brutal-static bg-zinc-100 p-6 border-l-8 border-l-zemke-red flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="bg-black p-4 rounded-full">
                      <BatteryFull className="w-8 h-8 text-zemke-yellow" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black uppercase tracking-tight">{result.name}</h4>
                      <p className="font-bold text-zinc-600">{result.specs}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center md:items-end gap-2">
                    <span className="text-sm font-black uppercase text-zinc-500">Valor</span>
                    <span className="text-3xl font-black text-zemke-red">{result.price}</span>
                    <button className="relative overflow-hidden neo-brutal bg-black text-white px-6 py-3 flex items-center gap-2 text-sm font-bold uppercase transition-colors mt-2 group">
                      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]"></span>
                      <CheckCircle2 className="w-4 h-4 text-zemke-yellow" /> Solicitar Cotação
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
