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

        {/* --- TO'YONA (WEDDING CONTRIBUTION CARD) SECTION --- */}
        <div className="w-full mt-16 flex flex-col items-center">
          {/* Section Divider & Header */}
          <div className="flex flex-col items-center mb-6">
            <div className="flex items-center gap-3 text-[#b49e6a]/25 text-lg select-none">
              <span>✦</span>
              <span>✦</span>
            </div>
            
            <h3 className="text-2xl font-serif text-[#3d3d3d] font-semibold tracking-[0.16em] uppercase mt-2">
              To'yona
            </h3>

            <div className="relative w-28 h-[1px] bg-gradient-to-r from-transparent via-[#b49e6a]/50 to-transparent my-3.5 flex items-center justify-center">
              <span className="bg-[#fdfbf7] px-2 text-[#b49e6a] text-xs font-serif">✿</span>
            </div>

            <p className="text-xs text-stone-500 font-medium italic max-w-sm px-6 text-center leading-relaxed">
              Qalban to'yona atamoqchi bo'lsangiz, quyidagi karta raqamidan foydalanishingiz mumkin
            </p>
          </div>

          {/* Interactive Emerald Gradient Credit Card Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="relative w-full max-w-[340px] aspect-[1.58/1] rounded-[28px] bg-gradient-to-br from-[#0a442e] via-[#105c3f] to-[#04281a] p-6 shadow-[0_15px_35px_rgba(10,50,30,0.18)] border border-[#b49e6a]/35 overflow-hidden flex flex-col justify-between"
          >
            {/* Background luxury diagonal subtle grid patterns */}
            <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{
              backgroundImage: `linear-gradient(45deg, #b49e6a 25%, transparent 25%), 
                                linear-gradient(-45deg, #b49e6a 25%, transparent 25%), 
                                linear-gradient(45deg, transparent 75%, #b49e6a 75%), 
                                linear-gradient(-45deg, transparent 75%, #b49e6a 75%)`,
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0, 10px 0, 10px -10px, 0px 10px"
            }} />

            {/* Glowing orb decorations deep inside */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#b49e6a]/10 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-[#105c3f]/40 rounded-full blur-xl pointer-events-none" />

            {/* Top row: Brand / Microdetails */}
            <div className="flex justify-between items-center z-10">
              <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-white/90 uppercase">
                To'yona Kartasi
              </span>
              
              {/* Golden Microchip Graphic represent */}
              <div className="w-9 h-7 rounded-md bg-gradient-to-br from-[#f2dfb1] via-[#dcae61] to-[#bca057] p-[1px] shadow-sm relative overflow-hidden">
                <div className="w-full h-full rounded-[5px] bg-[#d9ab5c]/85 flex flex-wrap p-0.5 opacity-90">
                  <div className="w-full h-[1px] bg-stone-900/15 my-0.5" />
                  <div className="w-[1px] h-full bg-stone-900/15 mx-1" />
                  <div className="w-[1px] h-full bg-stone-900/15 mx-1" />
                  <div className="w-[1px] h-full bg-stone-900/15 mx-1" />
                </div>
              </div>
            </div>

            {/* Middle Row: Formatted credit card numbers */}
            <div className="z-10 mt-2">
              <span className="text-xl sm:text-2xl font-serif font-semibold tracking-[0.16em] text-[#fbf8f0] drop-shadow-md">
                8600 5729 5238 5602
              </span>
            </div>

            {/* Bottom Row: Card Holder Name */}
            <div className="flex justify-between items-end z-10">
              <div className="flex flex-col">
                <span className="text-[8px] tracking-widest text-[#b49e6a] uppercase font-semibold font-sans mb-0.5">
                  Karta Egasi
                </span>
                <span className="text-xs font-sans font-bold text-white/95 tracking-wider uppercase">
                  Diyorbek Elmirzayev
                </span>
              </div>

              {/* Decorative minimal traditional circular seal */}
              <div className="w-7 h-7 rounded-full border border-[#b49e6a]/40 flex items-center justify-center bg-white/5">
                <span className="text-[8px] text-[#b49e6a]/70 font-serif">♥</span>
              </div>
            </div>
          </motion.div>

          {/* Copy Button Panel */}
          <div className="mt-5 relative z-10">
            <motion.button
              onClick={handleCopy}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 bg-white hover:bg-stone-50 text-[#105c3f] border border-[#b49e6a]/30 hover:border-[#b49e6a]/70 rounded-full font-serif text-xs font-semibold shadow-md inline-flex items-center gap-2.5 transition-all duration-300 select-none cursor-pointer"
            >
              <span className="text-[#b49e6a] text-[10px]">✿</span>
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-600 stroke-[3]" />
                  <span className="text-green-700 font-sans font-bold">Raqam nusxalandi!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#b49e6a]" />
                  <span className="text-[#3d3d3d] font-sans font-semibold">Raqamni nusxalash</span>
                </>
              )}
              <span className="text-[#b49e6a] text-[10px]">✿</span>
            </motion.button>
          </div>
        </div>


      </div>

    </div>
  );
}
