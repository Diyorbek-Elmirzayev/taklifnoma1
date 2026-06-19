import React, { useState, useEffect, useRef } from "react";
import { Music, Pause, Play, Volume2, VolumeX, Settings, Disc, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface MusicPlayerProps {
  autoPlay?: boolean;
}

// Function to convert user/preset Dropbox url to direct streaming raw format
function getDirectAudioUrl(url: string | undefined | null): string {
  if (!url) return "";
  let directUrl = url.trim();
  if (directUrl.includes("dropbox.com")) {
    // Standard direct streaming format on Dropbox is raw=1
    directUrl = directUrl.replace(/dl=1/g, "raw=1").replace(/dl=0/g, "raw=1");
    // Ensure raw=1 is added
    if (!directUrl.includes("raw=1")) {
      const separator = directUrl.includes("?") ? "&" : "?";
      directUrl = `${directUrl}${separator}raw=1`;
    }
  }
  return directUrl;
}

const PRESET_TRACKS = [
  {
    name: "Sehrli Skripka Kuyi",
    url: "https://www.dropbox.com/scl/fi/fo0ltac892ip359zqy210/01-Aytekin-Ayta-al-ku-u-Jener-k.mp4?rlkey=1gckjv8r7ypoprrmjg2dmcrwd&st=7mpbezbb&raw=1",
    desc: "Sokin, mayin va romantik to'y jozibasi"
  }
];

export default function MusicAndControls({ autoPlay = false }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [customUrl, setCustomUrl] = useState("");
  const [audioUrl, setAudioUrl] = useState(PRESET_TRACKS[0].url);
  const [trackName, setTrackName] = useState(PRESET_TRACKS[0].name);
  const [errorText, setErrorText] = useState("");
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync isPlaying and isMuted states directly with HTMLAudioElement
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = isMuted ? 0 : 0.6;
    audio.muted = isMuted;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((e) => {
          console.log("Autoplay blocked/handled:", e);
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying, isMuted, audioUrl]);

  // Expose a global direct play handler for synchronous call in the mobile user's click gesture
  useEffect(() => {
    const startAudioNow = () => {
      const audio = audioRef.current;
      if (audio) {
        audio.volume = isMuted ? 0 : 0.6;
        audio.muted = isMuted;
        
        // Force refresh the source loader context
        audio.load();

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              setErrorText("");
            })
            .catch((err) => {
              console.error("Direct play wedding music failed:", err);
              setErrorText("Musiqa yuklanmadi. Havolani tekshiring.");
              setIsPlaying(false);
            });
        }
      }
    };

    (window as any).playWeddingMusicDirect = startAudioNow;
    window.addEventListener("playWeddingMusic", startAudioNow);

    return () => {
      delete (window as any).playWeddingMusicDirect;
      window.removeEventListener("playWeddingMusic", startAudioNow);
    };
  }, [audioUrl, isMuted]);

  // Adjust volume / mute dynamically
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : 0.6;
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Control Play / Pause manual switcher
  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setErrorText("");
          })
          .catch((e) => {
            console.error("Audio manual play failed:", e);
            setErrorText("Musiqa yuklanmadi. Havolani tekshiring.");
            setIsPlaying(false);
          });
      }
    }
  };

  const handleMuteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  const selectPresetTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setAudioUrl(PRESET_TRACKS[index].url);
    setTrackName(PRESET_TRACKS[index].name);
    setCustomUrl("");
    setIsPlaying(true);
    setErrorText("");
  };

  const handleCustomUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;
    
    // Simple link check
    if (!customUrl.startsWith("http://") && !customUrl.startsWith("https://")) {
      setErrorText("Havola turi noto'g'ri (http:// yoki https:// bo'lishi kerak).");
      return;
    }

    setAudioUrl(customUrl.trim());
    setTrackName("Maxsus yuklangan musiqa");
    setIsPlaying(true);
    setErrorText("");
    setShowConfig(false);
  };

  return (
    <div id="wedding-music-player" className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 font-sans animate-fade-in">
      
      {/* Toast Error Alert */}
      <AnimatePresence>
        {errorText && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="bg-red-50 text-red-700 text-xs py-2 px-3 border border-red-200 rounded-lg shadow-lg max-w-xs text-right font-medium"
          >
            {errorText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Panel config */}
      <AnimatePresence>
        {showConfig && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white/95 backdrop-blur border border-amber-100 p-4 rounded-2xl shadow-xl w-80 sm:w-[350px] text-sm text-[#4d4a41] select-none flex flex-col gap-3 mr-1"
          >
            <div className="flex justify-between items-center border-b border-amber-50 pb-2 mb-1">
              <span className="font-semibold text-amber-800">Musiqa Sozlamalari</span>
              <button 
                onClick={() => setShowConfig(false)}
                className="text-gray-400 hover:text-gray-600 text-xs p-1"
              >
                Yopish
              </button>
            </div>

            {/* Presets */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-amber-900/60 font-serif">Kuy Tanlash:</span>
              {PRESET_TRACKS.map((track, i) => (
                <button
                  key={i}
                  id={`track-preset-${i}`}
                  onClick={() => selectPresetTrack(i)}
                  className={`flex items-start gap-2 text-left p-2 rounded-lg border transition ${
                    audioUrl === track.url 
                      ? 'bg-amber-50/50 border-amber-300 text-amber-900' 
                      : 'border-transparent hover:bg-amber-50/30'
                  }`}
                >
                  <div className="mt-0.5">
                    {audioUrl === track.url ? (
                      <Check className="w-3.5 h-3.5 text-amber-600" />
                    ) : (
                      <Disc className="w-3.5 h-3.5 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-semibold">{track.name}</p>
                    <p className="text-[10px] text-gray-400 leading-tight mt-0.5">{track.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Link format info */}
            <div className="bg-amber-50/40 border border-[#b49e6a]/20 rounded-xl p-2.5 text-[11px] leading-relaxed text-amber-950/80 flex flex-col gap-1.5">
              <span className="font-semibold text-amber-800 flex items-center gap-1 font-serif">
                ℹ️ Shaxsiy musiqani qanday qo'shish kerak:
              </span>
              <p className="text-stone-500">
                To'y taklifnomasiga o'zingiz yoqtirgan har qanday to'g'ridan-to'g'ri <code className="bg-amber-100/50 px-1 py-0.5 rounded text-[10px] text-amber-800">.mp3</code> havolani (linkni) joylashtirib eshitishingiz mumkin.
              </p>
            </div>

            {/* Link submission form */}
            <form onSubmit={handleCustomUrlSubmit} className="flex flex-col gap-1.5 border-t border-amber-50 pt-2">
              <label className="text-[11px] font-medium text-amber-900/60 font-serif" htmlFor="custom-url">
                Yoki shaxsiy .mp3 havola kiriting:
              </label>
              <div className="flex gap-1">
                <input
                  id="custom-url"
                  type="text"
                  placeholder="https://example.com/sound.mp3"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  className="bg-amber-50/30 border border-amber-200 outline-none text-xs rounded-lg p-1.5 flex-1 focus:ring-1 focus:ring-amber-400 focus:bg-white"
                />
                <button
                  id="submit-url"
                  type="submit"
                  className="bg-amber-700 hover:bg-amber-800 text-white text-xs font-medium px-2 rounded-lg transition"
                >
                  O'rnatish
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Circle Controller */}
      <div className="flex items-center gap-1.5">
        
        {/* Track details sticker */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white/90 backdrop-blur-sm border border-amber-100/50 px-3 py-1.5 rounded-full shadow-md text-[10px] font-medium text-amber-900 pointer-events-none flex items-center gap-1 max-w-[170px]"
            >
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping text-[10px]"></div>
              <span className="truncate">{trackName}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-2">
          {/* Settings Config Button */}
          <motion.button
            id="settings-trigger"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowConfig(!showConfig)}
            className="w-10 h-10 bg-white/90 backdrop-blur border border-amber-100 rounded-full shadow-lg flex items-center justify-center text-amber-800 hover:text-amber-950 transition-colors"
            title="Musiqani sozlash"
          >
            <Settings className="w-4 h-4 animate-spin-slow" />
          </motion.button>

          {/* Main Play Circular Disk */}
          <motion.button
            id="play-pause-toggle"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={togglePlay}
            className={`w-12 h-12 rounded-full border shadow-xl flex items-center justify-center transition-all ${
              isPlaying 
                ? "bg-amber-700 border-amber-600 text-white" 
                : "bg-white border-amber-200 text-amber-800"
            }`}
          >
            {isPlaying ? (
              <div className="relative flex items-center justify-center">
                
                {/* Vinyl Spin decoration */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  className="absolute inset-0 w-12 h-12 rounded-full border border-amber-500/25 border-dashed pointer-events-none"
                />
                
                <Pause className="w-5 h-5 relative z-10" />
              </div>
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </motion.button>

          {/* Squeezed Mute button inside main player ring */}
          <motion.button
            id="audio-mute-toggle"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleMuteToggle}
            className="w-8 h-8 rounded-full bg-white/80 border border-amber-100 shadow-md flex items-center justify-center text-amber-700 hover:text-amber-950 mt-2"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </motion.button>
        </div>

      </div>

      {/* Hidden high-compatibility HTML5 Audio Element */}
      <audio
        ref={audioRef}
        src={getDirectAudioUrl(audioUrl)}
        loop
        playsInline
        preload="auto"
        className="hidden"
        style={{ display: "none" }}
      />
    </div>
  );
}
