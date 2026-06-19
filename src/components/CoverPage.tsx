import React, { useState, useEffect } from "react";
import { ChevronUp, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import closedDoorImage from "../assets/images/closed_wedding_door_1781520761617.jpg";
import newlywedsPathImage from "../assets/images/newlyweds_path_1781520788798.jpg";

interface CoverPageProps {
  onOpen: () => void;
  guestName: string;
}

export default function CoverPage({ onOpen, guestName }: CoverPageProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleOpenClick = () => {
    setIsOpened(true);
    setHasInteracted(true);
    
    // Attempt direct synchronous playback under the mobile user click context
    if (typeof (window as any).playWeddingMusicDirect === "function") {
      (window as any).playWeddingMusicDirect();
    } else {
      // Fallback custom event
      window.dispatchEvent(new CustomEvent("playWeddingMusic"));
    }

    // Give 2 seconds for the majestic 3D door swing open animation before scrolling to the main content
    setTimeout(() => {
      onOpen();
    }, 1800);
  };

  return (
    <div id="wedding-cover-container" className="relative w-full h-[100dvh] bg-[#fdfcf9] flex items-center justify-center overflow-hidden font-sans shadow-2xl">
      
      {/* BACKGROUND (The newlyweds path that is revealed under the doors) */}
      <div className="absolute inset-0 z-0">
        <img
          src={newlywedsPathImage}
          alt="Bizning hikoya"
          className="w-full h-full object-cover brightness-95 scale-102"
          referrerPolicy="no-referrer"
        />
        {/* Soft yellow/gold vignette behind the doors */}
        <div className="absolute inset-y-0 inset-x-0 bg-gradient-to-t from-amber-950/20 via-transparent to-amber-950/10 pointer-events-none" />
      </div>

      {/* 3D DOORS OVERLAY (Each door swings around its hinge) */}
      <div className="absolute inset-0 z-10 flex overflow-hidden perspective-1500">
        
        {/* LEFT DOOR */}
        <motion.div
          id="left-gate"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: isOpened ? -100 : 0 }}
          transition={{ duration: 1.8, ease: [0.25, 1, 0.5, 1] }}
          className="absolute top-0 left-0 w-1/2 h-full origin-left overflow-hidden shadow-[10px_0_30px_rgba(0,0,0,0.15)] z-25"
        >
          <img
            src={closedDoorImage}
            alt="Taklifnoma"
            className="absolute top-0 left-0 w-[200%] h-full object-cover"
            style={{ objectPosition: "left center" }}
            referrerPolicy="no-referrer"
          />
          {/* Subtle wooden gate shadow on the inner center seam */}
          <div className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-l from-amber-950/25 to-transparent" />
          <div className="absolute inset-0 bg-black/5" />
        </motion.div>

        {/* RIGHT DOOR */}
        <motion.div
          id="right-gate"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: isOpened ? 100 : 0 }}
          transition={{ duration: 1.8, ease: [0.25, 1, 0.5, 1] }}
          className="absolute top-0 right-0 w-1/2 h-full origin-right overflow-hidden shadow-[-10px_0_30px_rgba(0,0,0,0.15)] z-25"
        >
          <img
            src={closedDoorImage}
            alt="Taklifnoma"
            className="absolute top-0 right-0 w-[200%] h-full object-cover"
            style={{ objectPosition: "right center" }}
            referrerPolicy="no-referrer"
          />
          {/* Subtle wooden gate shadow on the inner center seam */}
          <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-r from-amber-950/25 to-transparent" />
          <div className="absolute inset-0 bg-black/5" />
        </motion.div>
      </div>

      {/* REVELATION GLOW (Bright starburst beam when doors crack open) */}
      <AnimatePresence>
        {isOpened && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 0.4, 0], scale: [0.8, 1.5, 2, 2.5] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-100 to-transparent mix-blend-screen z-30 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* FRONT TEXT CONTENT CONTAINER (Pitted directly on the doors, moving with them if needed or faded out) */}
      <motion.div
        id="gate-labels"
        animate={{ 
          opacity: isOpened ? 0 : 1,
          scale: isOpened ? 0.95 : 1,
          y: isOpened ? -20 : 0
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute inset-0 z-30 flex flex-col justify-between items-center py-14 px-6 text-center select-none"
      >
        {/* Oriental Bismillah Arabic Calligraphy Representation / Decorative Stars */}
        <div className="flex flex-col items-center gap-1">
          <div className="text-[#b49e6a] tracking-[0.3em] uppercase text-[11px] font-semibold">
            Bismillaahir Rohmaanir Rohiym
          </div>
          <div className="h-[1px] w-12 bg-[#b49e6a] mx-auto mt-2"></div>
        </div>

        {/* Guest Name & Greeting Board */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="max-w-[85%] bg-[#fdfbf7]/95 backdrop-blur-sm border border-[#b49e6a]/40 p-6 rounded-2xl shadow-[0_15px_30px_rgba(40,30,10,0.06)] flex flex-col items-center"
        >
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#b49e6a] font-bold font-sans">
            Assalomu alaykum!
          </span>
          <h2 id="guest-card-name" className="text-xl sm:text-2xl font-serif text-[#3d3d3d] mt-3.5 mb-1 px-4 leading-relaxed font-semibold">
            {guestName}
          </h2>
        </motion.div>

        {/* Pulsing opening trigger button */}
        <div className="flex flex-col items-center gap-3 w-full">
          {/* Swipe indicator label */}
          <span className="text-[10px] text-[#b49e6a] uppercase tracking-[0.25em] font-bold font-sans">
            Musiqa bilan ochish uchun
          </span>
          
          <motion.button
            id="open-invitation-btn"
            onClick={handleOpenClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-68 py-3.5 bg-[#b49e6a] hover:bg-[#a38c58] text-white rounded-full font-serif font-semibold text-xs uppercase tracking-widest shadow-lg border border-[#b49e6a]/30 flex items-center justify-center gap-2 relative overflow-hidden group cursor-pointer transition-all duration-300"
          >
            {/* Elegant pulse shine effect */}
            <span className="absolute inset-y-0 left-0 w-8 bg-white/20 -skew-x-12 translate-x-[-100%] group-hover:translate-x-[500%] transition-transform duration-1000 ease-in-out" />
            
            <Eye className="w-4 h-4 text-stone-100" />
            <span>Taklifnomani ochish</span>
            <ChevronUp className="w-4 h-4 text-stone-100 pulsing-arrow" />
          </motion.button>
        </div>
      </motion.div>

      {/* Elegant Border around the cover container matching Design HTML */}
      <div className="absolute inset-4 border border-[#b49e6a] opacity-30 pointer-events-none z-30"></div>

    </div>
  );
}
