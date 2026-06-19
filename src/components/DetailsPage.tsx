import React, { useState, useEffect } from "react";
import { Clock, Calendar, MapPin, HeartHandshake, CircleAlert, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import weddingMosqueImg from "../assets/images/wedding_mosque_1781524771787.jpg";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPassed: boolean;
}

export default function DetailsPage() {
  const weddingDate = new Promise<Date>((resolve) => {
    // 2026-07-08T19:00:00 (July 8, 2026 at 19:00 inside Kasbi)
    resolve(new Date("2026-07-08T19:00:00"));
  });

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPassed: false
  });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date("2026-07-08T19:00:00").getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isPassed: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="wedding-details-panel" className="relative w-full min-h-[100dvh] bg-[#fdfbf7] py-16 px-6 flex flex-col items-center justify-center overflow-hidden">
      
      {/* Decorative stars / ambient sparkles */}
      <div className="absolute top-10 left-10 text-[#b49e6a]/20 text-3xl font-serif">✦</div>
      <div className="absolute bottom-20 right-10 text-[#b49e6a]/25 text-4xl font-serif">✦</div>
      <div className="absolute top-1/2 right-12 text-[#b49e6a]/15 text-2xl font-serif">✦</div>

      <div className="w-full max-w-lg flex flex-col items-center relative z-10">
        
        {/* Header Ribbon */}
        <div className="text-center mb-8">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#b49e6a] font-bold border-b border-[#b49e6a]/30 pb-1.5 px-3">
            To'y Tantanalari Sanasi
          </span>
          <h2 className="text-4xl font-serif text-[#3d3d3d] mt-4 font-semibold tracking-tight">
            08 -Iyul, 2026-Yil
          </h2>
          <p className="text-sm text-stone-500 font-medium italic mt-2">
            Chorshanba kuni, soat <span className="text-[#b49e6a] font-bold font-sans text-base not-italic">19:00</span> da
          </p>
        </div>

        {/* Real-time Countdown Timer Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full bg-white border border-[#b49e6a]/20 p-5 rounded-2xl shadow-[0_10px_30px_rgba(45,39,26,0.03)] mb-6 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-1.5 text-xs text-[#b49e6a] font-bold uppercase tracking-wider font-sans">
            <Clock className="w-3.5 h-3.5 text-[#b49e6a] animate-pulse" />
            <span>Baxt Oqshomiga Qoldi</span>
          </div>

          <div id="countdown-block" className="grid grid-cols-4 gap-3 w-full max-w-sm">
            {[
              { label: "Kun", value: timeLeft.days },
              { label: "Soat", value: timeLeft.hours },
              { label: "Daqiqa", value: timeLeft.minutes },
              { label: "Soniya", value: timeLeft.seconds }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="bg-[#fdfbf7] border border-[#b49e6a]/15 rounded-xl py-3 flex flex-col items-center text-center shadow-inner"
              >
                <span className="text-2xl font-bold text-[#b49e6a] font-serif tabular-nums">
                  {timeLeft.isPassed ? "0" : String(item.value).padStart(2, "0")}
                </span>
                <span className="text-[9px] text-[#b49e6a]/70 font-semibold uppercase tracking-widest mt-0.5">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {timeLeft.isPassed && (
            <div className="text-center text-xs text-green-700 font-medium bg-green-50/70 border border-green-200 py-1.5 px-4 rounded-full mt-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>To'y tantanasi boshlandi! Ikki yoshga baxt tilaymiz!</span>
            </div>
          )}
        </motion.div>

        {/* July 2026 Calendar Grid */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="w-full bg-white border border-[#b49e6a]/20 p-5 rounded-2xl shadow-[0_10px_30px_rgba(45,39,26,0.03)] flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-1.5 text-xs text-[#b49e6a] font-bold uppercase tracking-wider font-sans">
            <Calendar className="w-3.5 h-3.5 text-[#b49e6a]" />
            <span>Taqvim</span>
          </div>

          <div className="w-full flex justify-between items-center px-1 border-b border-stone-100 pb-2">
            <h3 className="font-serif text-base font-semibold text-[#3d3d3d]">Iyul 2026</h3>
            <span className="text-[9px] uppercase tracking-wider text-[#b49e6a] font-bold bg-[#fdfbf7] border border-[#b49e6a]/15 px-2.5 py-1 rounded-full">
              Muborak kun: 8-Iyul
            </span>
          </div>

          <div className="w-full">
            {/* Week Days Headers */}
            <div className="grid grid-cols-7 text-center text-[9px] font-bold tracking-wider text-stone-400 uppercase font-sans mb-2.5">
              <span>Du</span>
              <span>Se</span>
              <span>Chor</span>
              <span>Pay</span>
              <span>Ju</span>
              <span className="text-[#b49e6a]">Sha</span>
              <span className="text-red-500/80">Yak</span>
            </div>

            {/* Calendar Days Matrix */}
            <div className="grid grid-cols-7 gap-y-1.5 gap-x-1.5 text-center text-xs font-sans">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1;
                const isWeddingDay = day === 8;
                return (
                  <div
                    key={`day-${day}`}
                    className={`relative flex items-center justify-center aspect-square rounded-full font-medium transition-all duration-300 ${
                      isWeddingDay
                        ? "bg-[#b49e6a] text-white font-bold shadow-[0_4px_10px_rgba(180,158,106,0.35)] scale-110 z-10"
                        : "text-stone-700 hover:bg-[#fdfbf7] hover:text-[#b49e6a] cursor-default"
                    }`}
                  >
                    <span>{day}</span>
                    {isWeddingDay && (
                      <>
                        <span className="absolute -inset-1 rounded-full border border-[#b49e6a] animate-ping opacity-60 pointer-events-none" />
                        <span className="absolute -bottom-1.5 text-[7px] text-[#b49e6a] font-serif">♥</span>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[10px] text-stone-400 italic text-center font-sans tracking-wide mt-1">
            * 8-iyul kuni sizni to'yimizda orziqib kutamiz!
          </p>
        </motion.div>

        {/* --- MEHRIYA / MOSQUE WATERCOLOR ILLUSTRATION CARD --- */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="w-full bg-white border border-[#b49e6a]/20 p-2.5 rounded-2xl shadow-[0_10px_30px_rgba(45,39,26,0.03)] mt-6 overflow-hidden flex flex-col items-center"
        >
          <div className="w-full relative rounded-xl overflow-hidden border border-[#b49e6a]/15 shadow-inner">
            <img 
              src={weddingMosqueImg} 
              alt="Muborak Maskan" 
              className="w-full h-auto object-cover max-h-[600px] select-none rounded-[10px]"
              referrerPolicy="no-referrer"
            />
            {/* Subtle premium golden watercolor vignetting / highlight */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/10 via-transparent to-transparent pointer-events-none" />
          </div>
          
          <div className="py-2.5 px-2 text-center select-none">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#b49e6a] font-bold font-sans">
              Muborak va Baxtli Oilaga Qadam
            </span>
            <p className="text-[11px] text-stone-500 font-medium italic mt-1 font-serif">
              "Baxt ostonasi muqaddasdir..."
            </p>
          </div>
        </motion.div>

      </div>

    </div>
  );
}
