import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Heart, Sparkles, Navigation } from 'lucide-react';

interface SpawningFlower {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
}

interface SparkParticle {
  id: number;
  angle: number;
  velocity: number;
  color: string;
  delay: number;
  size: number;
}

interface FireworkBurst {
  id: number;
  x: number;
  y: number;
  particles: SparkParticle[];
}

export default function App() {
  const [phase, setPhase] = useState<'gate' | 'letter' | 'bloom'>('gate');
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState(false);
  const [flowers, setFlowers] = useState<SpawningFlower[]>([]);
  const [fireworks, setFireworks] = useState<FireworkBurst[]>([]);
  const [accepted, setAccepted] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);

  const handleVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim().toLowerCase() === 'saathi') {
      setError(false);
      setPhase('letter');
    } else {
      setError(true);
      setTimeout(() => setError(false), 2200);
    }
  };

  const handleInteraction = (clientX: number, clientY: number) => {
    if (phase !== 'bloom' || accepted || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const newFlower: SpawningFlower = {
      id: Date.now() + Math.random(),
      x,
      y,
      size: Math.random() * (65 - 45) + 45,
      rotation: Math.random() * 360,
    };

    setFlowers((prev) => [...prev, newFlower]);
  };

  const triggerGrandFinale = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    setAccepted(true);

    const fireworkColors = [
      'from-amber-400 via-yellow-300 to-amber-100',
      'from-yellow-400 via-amber-300 to-white',
      'from-orange-400 via-amber-400 to-yellow-200'
    ];

    // Masterfully orchestrate a lavish, multi-sequence firework display over a longer duration (16 distinct bursts)
    for (let b = 0; b < 16; b++) {
      setTimeout(() => {
        // Generate an expert-level dense particle array for each individual burst node
        const particles: SparkParticle[] = Array.from({ length: 32 }).map((_, p) => ({
          id: p,
          angle: (p * (360 / 32) * Math.PI) / 180 + (Math.random() * 0.2),
          velocity: Math.random() * (160 - 80) + 80, // Lavish wide dispersal radius
          color: fireworkColors[b % fireworkColors.length],
          delay: Math.random() * 0.15, // Smooth, organic overlapping stagger micro-timing
          size: Math.random() * (3.5 - 1.5) + 1.5,
        }));

        setFireworks((prev) => [
          ...prev,
          {
            id: Date.now() + b,
            x: Math.random() * (window.innerWidth - 120) + 60,
            y: Math.random() * (window.innerHeight - 300) + 80,
            particles
          },
        ]);
      }, b * 280); // Perfectly extended sequential rhythm to keep her screen alive longer
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[100dvh] bg-slate-950 overflow-hidden font-sans select-none antialiased text-slate-100 flex flex-col justify-between"
      onTouchStart={(e) => handleInteraction(e.touches[0].clientX, e.touches[0].clientY)}
      onClick={(e) => {
        if (e.clientX !== 0 && e.clientY !== 0) {
          handleInteraction(e.clientX, e.clientY);
        }
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.05)_0%,transparent_75%)] pointer-events-none z-0" />

      <AnimatePresence mode="wait">
        
        {/* PHASE 1: GATEWAY */}
        {phase === 'gate' && (
          <motion.div
            key="gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center w-full h-full px-6 text-center z-10 m-auto"
          >
            <motion.div 
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 25 }}
              className="w-full max-w-sm p-8 bg-slate-900/90 backdrop-blur-2xl border border-slate-800/80 rounded-3xl shadow-2xl"
            >
              <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
                <ShieldCheck className="w-6 h-6 text-amber-400" />
              </div>
              
              <h1 className="text-2xl font-bold tracking-tight text-white mb-2">
                Digital Jurisdiction Protocol
              </h1>
              <p className="text-xs text-slate-300 mb-6 leading-relaxed max-w-[280px] mx-auto">
                This secure node contains encrypted personal exhibits. Verification required.
              </p>

              <form onSubmit={handleVerification} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Enter Authorized Name"
                    className="w-full px-4 py-3.5 bg-slate-950/90 border border-slate-700 rounded-xl focus:outline-none focus:border-amber-500/60 text-center tracking-wide text-sm font-medium text-amber-400 placeholder-slate-500 transition-all"
                  />
                  <AnimatePresence>
                    {error && (
                      <motion.p 
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute -bottom-6 inset-x-0 text-[11px] text-rose-400 font-medium tracking-wide"
                      >
                        Access Denied: Identity unverified.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 mt-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-semibold text-sm rounded-xl shadow-lg shadow-amber-500/5 active:scale-[0.99] transition-transform flex items-center justify-center gap-2 cursor-pointer"
                >
                  Decrypt & Enter
                  <Navigation className="w-4 h-4 rotate-90" />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}

        {/* PHASE 2: THE APOLOGY */}
        {phase === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col justify-between w-full h-full px-6 py-12 max-w-md mx-auto z-10"
          >
            <div className="flex-1 flex flex-col justify-center space-y-6">
              {[
                "I know miles separate us right now.",
                "And I hate that I cannot just walk over and fix this in person.",
                "I know I messed up, and your anger is completely valid.",
                "But distance will never change how much you mean to me.",
                "Since I couldn't hand you your favorite bouquet tonight..."
              ].map((text, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 1.3, duration: 0.6 }}
                  className="text-[15px] sm:text-base font-light leading-relaxed text-slate-300 first-of-type:text-amber-200/90"
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 6.8 }}
              className="w-full flex justify-center pt-6"
            >
              <button
                onClick={() => setPhase('bloom')}
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-amber-500/30 rounded-full text-amber-400 font-medium text-xs tracking-widest uppercase shadow-xl flex items-center justify-center gap-2 active:scale-97 transition-all cursor-pointer"
              >
                I built you an interactive field instead
                <Sparkles className="w-4 h-4 animate-pulse" />
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* PHASE 3: THE INFINITE FIELD BOUQUET & GRAND FINALE */}
        {phase === 'bloom' && (
          <motion.div
            key="bloom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col justify-between px-4 py-10 z-10 bg-gradient-to-b from-slate-950 via-amber-950/10 to-slate-950"
          >
            {/* Interactive Vector Asset Render Canvas Layer */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {flowers.map((flower) => (
                <motion.div
                  key={flower.id}
                  initial={{ scale: 0, opacity: 0, rotate: flower.rotation - 30 }}
                  animate={{ scale: 1, opacity: 1, rotate: flower.rotation }}
                  className="absolute origin-center will-change-transform"
                  style={{
                    left: flower.x - flower.size / 2,
                    top: flower.y - flower.size / 2,
                    width: flower.size,
                    height: flower.size,
                  }}
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-lg">
                    <g transform="translate(50,50)">
                      {[...Array(16)].map((_, i) => (
                        <path
                          key={i}
                          d="M0,0 C4,8 8,28 0,38 C-8,28 -4,8 0,0"
                          fill="#F59E0B"
                          transform={`rotate(${i * 22.5})`}
                        />
                      ))}
                      {[...Array(16)].map((_, i) => (
                        <path
                          key={i}
                          d="M0,0 C2,6 6,20 0,26 C-6,20 -2,6 0,0"
                          fill="#FBBF24"
                          transform={`rotate(${i * 22.5 + 11.25}) scale(0.85)`}
                        />
                      ))}
                      <circle cx="0" cy="0" r="13" fill="#451A03" />
                      <circle cx="0" cy="0" r="9" fill="#1C0A00" />
                    </g>
                  </svg>
                </motion.div>
              ))}

              {/* Expert-Refined Smooth Lavish Firework Architecture */}
              {fireworks.map((fw) => (
                <div key={fw.id} className="absolute" style={{ left: fw.x, top: fw.y }}>
                  {fw.particles.map((particle) => (
                    <motion.div
                      key={particle.id}
                      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      animate={{ 
                        x: Math.cos(particle.angle) * particle.velocity, 
                        y: Math.sin(particle.angle) * particle.velocity + 35, // Premium subtle gravitational arch drop
                        scale: 0,
                        opacity: 0 
                      }}
                      transition={{ 
                        duration: 2.2, // Extended fluid decay sequence duration for deep atmospheric impact
                        delay: particle.delay,
                        ease: [0.1, 0.8, 0.25, 1] // Custom physics luxury easeout curve 
                      }}
                      className={`absolute rounded-full bg-gradient-to-r ${particle.color} shadow-lg backdrop-blur-xs`}
                      style={{
                        width: particle.size,
                        height: particle.size,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Static UI Nudge */}
            <motion.div 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: accepted ? 0 : 0.6, y: 0 }}
              className="text-center text-[10px] font-semibold tracking-widest text-amber-400/90 uppercase pointer-events-none z-20"
            >
              {flowers.length < 10 
                ? "✨ Tap anywhere on the screen to plant sunflowers" 
                : "The field is fully in bloom..."}
            </motion.div>

            {/* Central Document Display Layout */}
            <div className="w-full max-w-sm mx-auto flex-1 flex items-center justify-center z-20 px-2 pointer-events-none">
              <motion.div
                layout
                className="w-full p-6 sm:p-8 bg-slate-900/95 backdrop-blur-xl border border-amber-500/20 rounded-3xl shadow-2xl text-center space-y-4 pointer-events-auto"
              >
                <AnimatePresence mode="wait">
                  {!accepted ? (
                    <motion.div
                      key="letter-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto border border-amber-500/10">
                        <Heart className="w-5 h-5 text-amber-500 fill-amber-500" />
                      </div>

                      <h2 className="text-xl font-semibold tracking-wide text-amber-400 font-serif">
                        For Saathi
                      </h2>

                      <p className="text-xs sm:text-sm leading-relaxed text-slate-300 font-light text-justify sm:text-center">
                        Every single tap on this screen plants a fresh sunflower for you. I built this whole system from scratch to show you that no matter the distance or how badly I stumble, I am completely committed to putting in the effort to make things right for us.
                      </p>

                      <p className="text-xs sm:text-sm font-medium text-amber-300/90 pt-1">
                        I love you. Please let me make it up to you?
                      </p>

                      {/* Hidden lock reveal loop */}
                      {flowers.length >= 10 && (
                        <motion.button
                          initial={{ opacity: 0, scale: 0.93, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={triggerGrandFinale}
                          className="w-full py-3.5 mt-2 bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 text-slate-950 font-bold text-xs tracking-widest uppercase rounded-xl shadow-xl shadow-amber-500/20 cursor-pointer animate-bounce"
                        >
                          Accept My Apology ❤️
                        </motion.button>
                      )}
                    </motion.div>
                  ) : (
                    /* PRESTIGE GRAND FINALE MESSAGE CONTAINER */
                    <motion.div
                      key="grand-finale"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-4 py-2"
                    >
                      <motion.div 
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="text-3xl filter drop-shadow-md"
                      >
                        🌻
                      </motion.div>
                      
                      <h2 className="text-2xl font-bold tracking-wide text-amber-400 font-serif">
                        Ceasefire Confirmed
                      </h2>

                      <p className="text-sm leading-relaxed text-slate-200 font-normal italic px-1">
                        "In the court of my heart, you hold absolute jurisdiction. No distance can diminish it, and no silence can break it."
                      </p>

                      <p className="text-xs leading-relaxed text-slate-400 font-light pt-2">
                        Thank you for letting me fix this. Now check your WhatsApp—I am waiting for you.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            <div className="h-2 pointer-events-none" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}