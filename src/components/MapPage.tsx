import React, { useState } from "react";
import { Compass, ExternalLink, MapPin, Navigation, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function MapPage() {
  const [copied, setCopied] = useState(false);
  
  // Lat/Long approximation for Mesit, Kasbi, Uzbekistan or search query
  const googleMapsUrl = "https://maps.app.goo.gl/No5t5wDpCCrQaPVt9";
  const yandexMapsUrl = "https://yandex.com/maps/?text=38.9248,65.3482";

  const handleCopy = () => {
    navigator.clipboard.writeText("8600572952385602");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div id="wedding-map-panel" className="relative w-full min-h-[100dvh] bg-[#fdfbf7] py-16 px-6 flex flex-col items-center justify-center overflow-hidden">
      
      {/* Decorative floral leaf corners */}
      <div className="absolute top-8 right-8 text-[#b49e6a]/15 text-6xl pointer-events-none select-none font-serif">✿</div>
      <div className="absolute bottom-8 left-8 text-[#b49e6a]/15 text-6xl pointer-events-none select-none font-serif">✿</div>

      <div className="w-full max-w-lg flex flex-col items-center relative z-10 text-center">
        
        {/* Title */}
        <div className="mb-6">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#b49e6a] font-bold border-b border-[#b49e6a]/20 pb-1.5 px-3">
            TANTANA MANZILI
          </span>
          <h2 className="text-4xl font-serif text-[#3d3d3d] mt-4 font-semibold tracking-tight">
            Kasbi Tumani, Mesit Qishlog'i
          </h2>
          <p className="text-xs text-stone-500 font-medium italic mt-2">Elmirzayevlar xonadoni ("Muborak baxt kechasi")</p>
        </div>

        {/* Dynamic Stylized Map Holder */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative w-full bg-white border border-[#b49e6a]/20 p-4 rounded-3xl shadow-[0_15px_40px_rgba(40,30,10,0.03)] mb-8 overflow-hidden aspect-video flex flex-col items-center justify-center border-dashed"
        >
          {/* Animated stylized background grid showing map look */}
          <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
            backgroundImage: "radial-gradient(#b49e6a 1.5px, transparent 1.5px), radial-gradient(#b49e6a 1.5px, #ffffff 1.5px)",
            backgroundSize: "24px 24px",
            backgroundPosition: "0 0, 12px 12px"
          }} />
          
          {/* Beautiful concentric circles representing target pin point */}
          <div className="absolute w-40 h-40 bg-[#b49e6a]/5 rounded-full animate-ping pointer-events-none" />
          <div className="absolute w-24 h-24 bg-[#b49e6a]/10 rounded-full animate-pulse pointer-events-none" />
          
          <div className="relative z-15 flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-[#b49e6a] text-white rounded-full flex items-center justify-center shadow-lg">
              <MapPin className="w-6 h-6 animate-bounce" />
            </div>
            
            <div className="bg-white/95 border border-[#b49e6a]/30 py-1 px-4 rounded-full shadow-md text-xs font-semibold text-[#3d3d3d]">
              Qashqadaryo, Kasbi, Mesit
            </div>
          </div>

          <div className="absolute bottom-2 inset-x-4 flex justify-between items-center text-[10px] text-[#b49e6a] font-semibold font-mono">
            <span>COORDS: 38.9248° N, 65.3482° E</span>
            <span className="flex items-center gap-0.5"><Compass className="w-3 h-3 animate-spin" /> J-SH</span>
          </div>
        </motion.div>

        {/* Address card descriptions */}
        <div className="bg-[#fdbfb7]/10 border border-[#b49e6a]/20 rounded-2xl p-5 mb-8 w-full text-justify text-xs text-stone-600 leading-relaxed max-w-sm">
          <p className="font-semibold text-[#b49e6a] mb-1 font-sans text-center">Mehmonlar uchun eslatma:</p>
          Ushbu muqaddas manzilga yetib kelishda qiynalsangiz, quyidagi tugmalar yordamida Google Xarita yoki Yandex Navigator orqali yo'nalish (marshrut) olishingiz yoki biz bilan aloqaga chiqishingiz mumkin. Baxtli kunimizda hamxonalik qilayotganingiz uchun rahmat!
        </div>

        {/* Action button triggers for navigation apps */}
        <div className="flex flex-col gap-3 w-full max-w-xs">
          {/* YANDEX MAP LINK - heavily used in Uzbekistan */}
          <motion.a
            id="yandex-map-btn"
            href={yandexMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-[#b49e6a] hover:bg-[#a38c58] text-white rounded-2xl font-semibold text-xs tracking-wider uppercase border border-[#b49e6a]/40 shadow-md flex items-center justify-center gap-2 transition"
          >
            <Navigation className="w-4 h-4 text-stone-200" />
            <span>Yandex Navigatorda ochish</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </motion.a>

          {/* GOOGLE MAP LINK - universally used */}
          <motion.a
            id="google-map-btn"
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-white hover:bg-stone-50 text-[#b49e6a] rounded-2xl font-semibold text-xs tracking-wider uppercase border border-[#b49e6a]/30 shadow-md flex items-center justify-center gap-2 transition"
          >
            <MapPin className="w-4 h-4 text-[#b49e6a]" />
            <span>Google Xaritada ochish</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </motion.a>
        </div>




      </div>

    </div>
  );
}
