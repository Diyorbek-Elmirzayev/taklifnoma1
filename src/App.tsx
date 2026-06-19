import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import CoverPage from "./components/CoverPage";
import StoryPage from "./components/StoryPage";
import DetailsPage from "./components/DetailsPage";
import MapPage from "./components/MapPage";
import MusicAndControls from "./components/MusicAndControls";
import { Calendar, MapPin, Heart } from "lucide-react";
import weddingCrescentMoon from "./assets/images/wedding_crescent_moon_1781764168322.jpg";
import weddingFlowerRibbon from "./assets/images/wedding_flower_ribbon_1781764190184.jpg";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [guestName, setGuestName] = useState("Hurmatli Mehmonlar");

  // Load URL query params to look for a custom guest name
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const guestParam = params.get("guest") || params.get("mehmon") || params.get("name");
    if (guestParam) {
      // Decode and sanitise parameter
      setGuestName(decodeURIComponent(guestParam).trim());
    } else {
      setGuestName("Hurmatli Mehmonimiz");
    }
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    // Scroll smoothly to top on open
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const navItems = [
    { label: "Hikoya", icon: <Heart className="w-4 h-4" />, targetId: "wedding-story-panel" },
    { label: "Sana", icon: <Calendar className="w-4 h-4" />, targetId: "wedding-details-panel" },
    { label: "Xarita", icon: <MapPin className="w-4 h-4" />, targetId: "wedding-map-panel" },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full text-[#3d3d3d] bg-[#fdfbf7] selection:bg-[#b49e6a]/20 selection:text-[#3d3d3d] overflow-x-hidden">
      
      {/* Dynamic Background Audio Deck */}
      <MusicAndControls autoPlay={false} />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="cover"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full h-full"
          >
            <CoverPage onOpen={handleOpenInvitation} guestName={guestName} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full flex flex-col min-h-screen"
          >
            {/* FLOATING TOP NAVIGATION RAIL FOR EASY USER BROWSING */}
            <motion.header
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="fixed top-0 inset-x-0 bg-white/80 backdrop-blur-md border-b border-[#b49e6a]/20 py-3 px-6 z-40 flex justify-between items-center select-none"
            >
              <div className="flex flex-col items-start leading-none pointer-events-none">
                <span className="font-serif text-sm font-semibold text-[#b49e6a]">Diyorbek & Fotimaxon</span>
                <span className="text-[9px] text-[#b49e6a]/70 uppercase tracking-widest font-sans font-bold mt-0.5">08.07.2026</span>
              </div>
              
              <nav className="hidden sm:flex items-center gap-5">
                {navItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => scrollToSection(item.targetId)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#b49e6a] border-b border-transparent hover:border-[#b49e6a]/30 pb-0.5 transition cursor-pointer"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </motion.header>

            {/* SECTIONS */}
            <main className="flex-1 w-full flex flex-col pt-12">
              <StoryPage />
              <DetailsPage />
              <MapPage />
            </main>

            {/* PERSISTENT ELEVATED INVITER DETAIL / FOOTER DESIGNED ACCORDING TO USER'S UPLOADED IMAGE */}
            <footer id="wedding-invitation-footer" className="w-full bg-[#fdfbf7] py-20 px-4 text-center border-t border-[#b49e6a]/20 z-10 relative overflow-hidden select-none flex flex-col items-center">
              
              {/* Star sparkles floating around the footer resembling the uploaded design */}
              <div className="absolute top-10 left-10 text-[#b49e6a]/40 text-sm animate-pulse">✦</div>
              <div className="absolute top-24 right-12 text-[#b49e6a]/30 text-lg animate-pulse delay-700">✦</div>
              <div className="absolute bottom-20 left-8 text-[#b49e6a]/30 text-base animate-pulse">✦</div>
              <div className="absolute bottom-36 right-16 text-[#b49e6a]/40 text-xs animate-pulse delay-500">✦</div>
              
              {/* Outer symmetry header resembling the gold geometric lines in the image */}
              <div className="flex items-center gap-3 mb-10 opacity-70">
                <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#b49e6a]" />
                <span className="text-amber-700 text-xs">◆ ✦ ◆</span>
                <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#b49e6a]" />
              </div>

              {/* CARD CONTAINER WITH DOUBLE GOLD & DOTED/DASHED BORDER FRAME */}
              <div className="w-full max-w-[340px] xs:max-w-md bg-white border border-[#b49e6a]/50 rounded-[32px] p-6 sm:p-8 pt-16 pb-12 shadow-[0_15px_45px_rgba(180,158,106,0.04)] relative flex flex-col items-center gap-5 my-4">
                
                {/* OVERLAPPING TOP FLOWER RIBBON BOUQUET WITH GREEN RIBBON DETAILED AS SEEN IN THE IMAGE */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-28 h-28 pointer-events-none drop-shadow-md">
                  <img 
                    src={weddingFlowerRibbon} 
                    alt="Gullar va tasma" 
                    className="w-full h-full object-contain mix-blend-multiply" 
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Left/Right elegant leaf SVG vine accents to frame the top gracefully */}
                <span className="absolute top-3 left-4 text-[#b49e6a]/30 text-lg select-none">✿</span>
                <span className="absolute top-3 right-4 text-[#b49e6a]/30 text-lg select-none">✿</span>

                {/* Inner dashed gold border element */}
                <div className="absolute inset-2 border border-dashed border-[#b49e6a]/25 rounded-[26px] pointer-events-none" />

                {/* Small sparkler dots for vintage invitation feel in the corners */}
                <div className="absolute bottom-4 left-4 text-[#b49e6a] text-xs">✦</div>
                <div className="absolute bottom-4 right-4 text-[#b49e6a] text-xs">✦</div>

                {/* Main Card Content */}
                <span className="text-[10px] sm:text-xs tracking-[0.25em] text-[#b49e6a] font-bold uppercase font-sans mt-2">
                  Hurmat va ehtirom ila
                </span>

                <h2 
                  style={{ fontFamily: 'var(--font-cursive)' }}
                  className="text-[#144230] text-4xl sm:text-5xl leading-tight py-1 my-1 text-center font-normal break-words max-w-[90%] select-text"
                >
                  Elmirzayevlar oilasi
                </h2>

                <div className="flex flex-col gap-1 text-stone-500 font-serif italic text-xs leading-relaxed max-w-[270px]">
                  <p>bu muborak kechani siz azizlar bilan</p>
                  <p>birga nishonlashni iltimos etamiz</p>
                </div>

              </div>

              {/* CENTER DIVIDER - 8-pointed gold star design from image */}
              <div className="my-8 flex flex-col items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-[1px] w-14 bg-stone-200" />
                  <div className="w-8 h-8 rounded-full border border-[#b49e6a]/40 bg-white flex items-center justify-center p-1 shadow-sm">
                    <div className="w-4 h-4 rounded bg-[#b49e6a]/20 border border-[#b49e6a]/60 rotate-45 flex items-center justify-center">
                      <span className="text-[6px] text-[#b49e6a]">✦</span>
                    </div>
                  </div>
                  <div className="h-[1px] w-14 bg-stone-200" />
                </div>
              </div>

              {/* BARAKALLAHU LAKUMA section */}
              <div className="flex flex-col items-center text-center gap-2 mb-10 select-text">
                <h3 className="font-serif italic text-[#b49e6a] text-xl font-medium tracking-wide">
                  Barakallahu lakuma
                </h3>
                <p className="text-stone-400 font-serif italic text-[11px]">
                  Allohning barakasi sizlarga bo'lsin
                </p>
              </div>

              {/* TASHRIFINGIZNI KUTIB QOLAMIZ line */}
              <h4 className="font-serif text-[#3d3d3d] text-[15px] sm:text-lg tracking-wider font-semibold mb-10 select-text">
                Tashrifingizni kutib qolamiz!
              </h4>

              {/* WATERCOLOR FLOWERY CRESCENT MOON AS SEEN IN THE BOTTOM */}
              <div className="w-36 h-36 mt-2 relative">
                <img 
                  src={weddingCrescentMoon} 
                  alt="Hilol va Gulyor" 
                  className="w-full h-full object-contain mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>

            </footer>

            {/* FLOATING MOBILE BOTTOM NAVIGATION */}
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="sm:hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur border border-[#b49e6a]/20 px-5 py-2.5 rounded-full shadow-2xl z-40 flex items-center gap-5"
            >
              {navItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToSection(item.targetId)}
                  className="flex flex-col items-center text-center text-[9px] font-bold text-stone-500 hover:text-[#b49e6a] transition gap-0.5 cursor-pointer"
                >
                  <span className="text-[#b49e6a]">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
