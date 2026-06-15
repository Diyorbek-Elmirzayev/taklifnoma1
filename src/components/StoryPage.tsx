import React from "react";
import { Heart } from "lucide-react";
import { motion } from "motion/react";
import nikohBookImage from "../assets/images/nikoh_book_detail_1781520812627.jpg";

export default function StoryPage() {
  return (
    <div id="wedding-story-panel" className="relative w-full min-h-[100dvh] bg-[#faf8f2] py-16 px-6 overflow-hidden flex flex-col justify-center items-center shadow-inner">
      
      {/* Background Frame / Watercolor decoration */}
      <div className="absolute inset-x-0 inset-y-0 opacity-15 pointer-events-none z-0">
        <img
          src={nikohBookImage}
          alt="Fon bezagi"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Decorative Golden Corner Symmetries */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-[#b49e6a]/40 rounded-tl-lg pointer-events-none" />
      <div className="absolute top-4 right-4 w-12 h-12 border-t border-r border-[#b49e6a]/40 rounded-tr-lg pointer-events-none" />
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b border-l border-[#b49e6a]/40 rounded-bl-lg pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-[#b49e6a]/40 rounded-br-lg pointer-events-none" />

      {/* Center card body */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-lg bg-white/90 backdrop-blur-sm border border-[#b49e6a]/30 rounded-3xl p-8 text-center shadow-[0_20px_50px_rgba(40,30,10,0.04)] flex flex-col items-center animate-fade-in"
      >
        
        {/* Heart Floral Ring/Icon */}
        <div className="w-14 h-14 rounded-full bg-[#fdfbf7] flex items-center justify-center text-[#b49e6a] shadow-inner border border-[#b49e6a]/20 mb-6">
          <Heart className="w-6 h-6 fill-[#b49e6a]/10 animate-pulse" />
        </div>

        {/* Traditional Scripture Verse */}
        <p className="text-[10px] text-[#b49e6a] leading-relaxed max-w-xs uppercase tracking-[0.2em] font-bold font-sans">
          Muqaddas Nikoh Rishtasi
        </p>
        
        {/* Quran Verse quote */}
        <blockquote className="text-xs text-stone-600 italic font-medium leading-relaxed my-4 border-l-2 border-[#b49e6a]/40 pl-4 pr-2 text-justify select-none font-serif max-w-sm">
          "Sizlarga osoyishtalik topishingiz uchun o’zlaringizdan juftlar yaratishimiz va oralaringizda mehr-muhabbat va rahmat paydo qilishi Uning (Allohning) buyuk alomatlaridandir."
          <span className="block text-[10px] text-[#b49e6a] font-semibold uppercase mt-1 text-right font-sans tracking-wider">
            — Rum Surasi, 21-oyat
          </span>
        </blockquote>

        <div className="w-16 h-[1px] bg-[#b49e6a]/40 my-4" />

        {/* Groom & Bride Calligraphic Headline */}
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#b49e6a] font-bold font-sans">
          SIZNI FARZANDLARIMIZ
        </span>

        {/* Big Groom Name */}
        <h1 id="groom-name" className="text-5xl xs:text-6xl font-light font-serif text-[#3d3d3d] mt-3 tracking-tight">
          Diyorbek
        </h1>

        <span className="text-2xl text-[#b49e6a] font-serif italic my-1">
          &
        </span>

        {/* Big Bride Name */}
        <h1 id="bride-name" className="text-5xl xs:text-6xl font-light font-serif text-[#3d3d3d] mb-4 tracking-tight">
          Fotimaxon
        </h1>

        <span className="text-[12px] uppercase tracking-[0.15em] text-[#5c5643] font-bold font-sans max-w-xs mt-1 leading-normal">
          muborak nikoh kechasiga chin qalbdan chorlaymiz!
        </span>

        <div className="w-20 h-[1px] bg-[#b49e6a]/30 my-6" />

        {/* Additional invitation text */}
        <p className="text-[12px] text-stone-500 font-sans tracking-wide leading-relaxed max-w-sm">
          Ikki yoshning quvonchli lahzalariga hamroh bo'lishingiz, ularning oilaviy saodatlari yo'lida ezgu tilaklaringiz bilan to'yimizni bezashingizdan bexad baxtiyor bo'lamiz.
        </p>

        {/* Swell signatures */}
        <div className="mt-8 flex justify-around w-full max-w-xs text-[9px] uppercase tracking-wider text-[#b49e6a] font-bold border-t border-stone-100 pt-5">
          <div>
            <p className="text-stone-400 mb-0.5">Kuyov Tomon</p>
            <p className="font-bold text-[#3d3d3d]">Elmirzayevlar oilasi</p>
          </div>
          <div className="w-[1px] h-6 bg-stone-200" />
          <div>
            <p className="text-stone-400 mb-0.5">Kelin Tomon</p>
            <p className="font-bold text-[#3d3d3d]">Shamsiyevlar oilasi</p>
          </div>
        </div>

      </motion.div>
      
    </div>
  );
}
