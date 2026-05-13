'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    RiArrowRightUpLine, 
    RiFlashlightFill,
    RiWifiLine,
    RiAddLine,
    RiSubtractLine
} from 'react-icons/ri';

// --- SUB-COMPONENT: LEFT VISUAL (Dynamic Signal Card) ---
const SignalCard = ({ activeIndex }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="w-full max-w-[420px] mx-auto"
        >
            <div className="relative bg-[#090909] border border-white/[0.08] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-2">
                
                {/* SVG Grain Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-screen" 
                     style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
                />

                {/* --- Block 0: Autonomous Observation --- */}
                <motion.div 
                    animate={{ 
                        opacity: activeIndex === 0 ? 1 : 0.3,
                        scale: activeIndex === 0 ? 1 : 0.97,
                    }}
                    transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                    className={`relative p-5 md:p-6 rounded-[1.5rem] transition-colors duration-500 border ${activeIndex === 0 ? 'bg-[#FFD700]/[0.03] border-[#FFD700]/20' : 'border-transparent'}`}
                >
                    {activeIndex === 0 && (
                        <motion.div layoutId="signal-indicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-12 bg-[#FFD700] rounded-r-full shadow-[0_0_12px_#FFD700]" />
                    )}
                    
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-2.5">
                            <span className="relative flex h-2 w-2">
                                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 ${activeIndex === 0 ? 'opacity-75' : 'opacity-0'}`}></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">Live Stream</span>
                        </div>
                        <div className="text-[10px] text-[#FFD700] font-mono tracking-widest">ID: ALPHA-01</div>
                    </div>
                    
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold uppercase tracking-wider mb-4">
                        <RiFlashlightFill size={12} className="text-[#FFD700]" /> Opportunity
                    </div>

                    <h3 className="text-[18px] md:text-[20px] text-white/90 font-medium leading-[1.3] tracking-tight">
                        Large capital movement detected: <br/><span className="text-[#FFD700]">15,000 ETH</span> transferred.
                    </h3>
                </motion.div>

                {/* --- Block 1: AI-Powered Analysis --- */}
                <motion.div 
                    animate={{ 
                        opacity: activeIndex === 1 ? 1 : 0.3,
                        scale: activeIndex === 1 ? 1 : 0.97,
                    }}
                    transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                    className={`relative p-5 md:p-6 rounded-[1.5rem] mt-2 transition-colors duration-500 border ${activeIndex === 1 ? 'bg-[#FFD700]/[0.03] border-[#FFD700]/20' : 'border-transparent'}`}
                >
                    {activeIndex === 1 && (
                        <motion.div layoutId="signal-indicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-12 bg-[#FFD700] rounded-r-full shadow-[0_0_12px_#FFD700]" />
                    )}
                    
                    <p className="text-[13px] md:text-[14px] text-white/70 leading-relaxed font-light">
                        <span className="block mb-2.5 text-[10px] uppercase tracking-wider text-[#FFD700] font-semibold">AI Interpretation</span>
                        Transferred from whale wallet <span className="font-mono text-white/90 bg-white/10 px-1.5 py-0.5 rounded">0x7a...ff0a</span> to Binance. Pattern suggests market supply increase within <span className="text-white font-medium">6 hours</span>.
                    </p>
                </motion.div>

                {/* --- Block 2: Economic Intent Calculation --- */}
                <motion.div 
                    animate={{ 
                        opacity: activeIndex === 2 ? 1 : 0.3,
                        scale: activeIndex === 2 ? 1 : 0.97,
                    }}
                    transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                    className={`relative p-5 md:p-6 rounded-[1.5rem] mt-2 transition-colors duration-500 border ${activeIndex === 2 ? 'bg-[#FFD700]/[0.03] border-[#FFD700]/20' : 'border-transparent'}`}
                >
                    {activeIndex === 2 && (
                        <motion.div layoutId="signal-indicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-12 bg-[#FFD700] rounded-r-full shadow-[0_0_12px_#FFD700]" />
                    )}
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-[0.15em] text-white/40 mb-2 font-medium">Intent Score</span>
                            <div className="flex items-end gap-1.5">
                                <span className="text-3xl font-medium text-white tracking-tight leading-none">8.7</span>
                                <span className="text-xs text-white/40 mb-0.5">/ 10</span>
                            </div>
                            <div className="w-full h-1 bg-white/10 mt-3 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: activeIndex === 2 ? '87%' : '0%' }}
                                    transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                                    className="h-full bg-gradient-to-r from-[#FF8C00] to-[#FFD700]" 
                                />
                            </div>
                        </div>

                        <div className="flex flex-col pl-5 border-l border-white/10">
                            <span className="text-[10px] uppercase tracking-[0.15em] text-white/40 mb-2 font-medium">Confidence</span>
                            <div className="flex items-center gap-2 mt-0.5">
                                <div className="p-1 rounded-md bg-green-500/20 text-green-400">
                                    <RiWifiLine size={14} />
                                </div>
                                <span className="text-[14px] font-mono text-white/90">High (98%)</span>
                            </div>
                            <div className="mt-auto flex items-center gap-1.5 text-[10px] text-[#FFD700] font-mono tracking-wider">
                                <span>VERIFIED</span>
                                <RiArrowRightUpLine />
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </motion.div>
    );
};

// --- SUB-COMPONENT: ACCORDION ITEM ---
const AccordionItem = ({ num, title, desc, isActive, onClick }) => {
    return (
        <motion.div 
            onClick={onClick}
            className={`cursor-pointer overflow-hidden rounded-[2rem] transition-all duration-500 ease-[0.19,1,0.22,1] ${
                isActive 
                ? 'bg-gradient-to-br from-[#FFD700] to-[#FF8C00] shadow-[0_10px_40px_rgba(255,140,0,0.15)] p-[1px]' 
                : 'bg-transparent py-2 md:py-4 border border-transparent hover:bg-white/[0.02]'
            }`}
        >
            <div className={`w-full h-full rounded-[2rem] transition-all duration-500 ${isActive ? 'bg-gradient-to-br from-[#FFD700] to-[#F5A623] px-6 md:px-10 py-8 md:py-10' : 'px-6 md:px-10 py-6'}`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-5 md:gap-8">
                        <span className={`font-mono text-lg md:text-xl ${isActive ? 'text-black/50' : 'text-[#FFD700]'}`}>
                            {num}
                        </span>
                        <h4 className={`text-xl md:text-[26px] font-medium tracking-tight ${isActive ? 'text-black' : 'text-white/80 group-hover:text-white transition-colors'}`}>
                            {title}
                        </h4>
                    </div>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isActive ? 'bg-black/10 text-black' : 'text-[#FFD700]'}`}>
                        {isActive ? <RiSubtractLine size={24} /> : <RiAddLine size={24} />}
                    </div>
                </div>

                <AnimatePresence initial={false}>
                    {isActive && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                            className="overflow-hidden"
                        >
                            <p className="pt-5 text-black/80 text-[15px] md:text-[16px] leading-relaxed max-w-lg md:pl-[4.5rem] font-medium">
                                {desc}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default function AIAgentsSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    const features = [
        {
            title: "Autonomous Observation",
            desc: "Monitor whale wallets, exchange flows, and liquidity pools 24/7 without fatigue. Our agents never sleep, ensuring you never miss a critical market movement."
        },
        {
            title: "AI-Powered Analysis",
            desc: "Generate contextual explanations using advanced AI models, not just raw alerts. Understand the 'why' behind the transaction instantly with human-readable intelligence."
        },
        {
            title: "Economic Intent Calculation",
            desc: "Score signals based on size, participation, and market impact to determine true intent. Separate the noise from high-probability opportunities automatically."
        }
    ];

    return (
        <section className="relative w-full py-20 bg-[#020202] overflow-hidden border-t border-white/[0.02]">
            
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1200px] relative z-10">
                
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                        className="text-3xl md:text-5xl font-medium text-white mb-6 tracking-tight leading-[1.15]"
                    >
                        Meet the <span className="text-[#FFD700]">NEO Units.</span>
                    </motion.h2>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-white/50 text-[15px] sm:text-[17px] font-light leading-relaxed max-w-2xl mx-auto"
                    >
                        NEO Units are AI agents that act as independent economic actors. 
                        Unlike traditional bots, they don't just execute trades they observe, interpret, and communicate.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    
                    {/* LEFT COLUMN: Visual Presentation Container */}
                    <div className="lg:col-span-5 relative w-full aspect-square md:aspect-auto md:h-[650px] rounded-[3rem] overflow-hidden flex items-center justify-center p-6 md:p-12 shadow-2xl">
                        
                        {/* Soft Orange Background with Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/10 via-[#FF8C00]/5 to-transparent" />
                        <div className="absolute inset-0 bg-[#020202]/40 backdrop-blur-3xl" />
                        
                        {/* Inner Glowing Orb (Luxury effect) */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#FFD700]/20 rounded-full blur-[120px] pointer-events-none" />

                        {/* Central Card */}
                        <div className="relative z-10 w-full">
                            <SignalCard activeIndex={activeIndex} />
                        </div>
                        
                        {/* Border for the container */}
                        <div className="absolute inset-0 border border-white/[0.05] rounded-[3rem] pointer-events-none" />
                    </div>

                    {/* RIGHT COLUMN: Accordion */}
                    <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
                        {features.map((feature, index) => (
                            <AccordionItem 
                                key={index}
                                num={`(0${index + 1})`}
                                title={feature.title}
                                desc={feature.desc}
                                isActive={activeIndex === index}
                                onClick={() => setActiveIndex(index)}
                            />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}