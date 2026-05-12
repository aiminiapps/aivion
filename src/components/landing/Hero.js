'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { RiArrowRightLine } from 'react-icons/ri';
import SoftAurora from './SoftAurora';

// Premium Grain effect using SVG inline
const NoiseLayer = () => (
    <div className="absolute inset-0 pointer-events-none z-[2] opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}
    />
);

const PremiumButton = () => {
    return (
        <Link href="/ai" className="group relative inline-flex items-center justify-center mt-12">
            <div className="relative z-10 flex items-center h-14 bg-transparent border border-white/20 rounded-full overflow-hidden transition-all duration-700 hover:border-[#FFD700]/50 hover:pr-2">
                
                {/* Elegant fill sweep on hover */}
                <div className="absolute inset-0 bg-white/[0.03] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                
                <span className="relative z-10 text-xs sm:text-sm font-light text-white tracking-[0.2em] uppercase px-8 transition-colors duration-500 group-hover:text-[#FFD700]">
                    Enter Platform
                </span>
                
                <div className="relative z-10 w-10 h-10 mr-2 rounded-full border border-white/10 bg-white/5 flex items-center justify-center transition-all duration-700 group-hover:bg-[#FFD700] group-hover:border-[#FFD700] group-hover:scale-90 text-white group-hover:text-black">
                    <RiArrowRightLine size={18} className="transition-transform duration-500 group-hover:translate-x-0.5" />
                </div>
            </div>
        </Link>
    );
};

export default function Hero() {
    return (
        <section className="relative w-full h-screen bg-[#020202] overflow-hidden flex flex-col items-center justify-center">
            {/* A. 3D BACKGROUND AURORA */}
            <div className="absolute inset-0 z-0 opacity-60 mix-blend-screen">
                <SoftAurora 
                    color1="#FFD700" 
                    color2="#FF8C00" 
                    speed={0.6} 
                    colorSpeed={1.5}
                    noiseFrequency={2.8}
                    noiseAmplitude={1.2}
                    brightness={0.9}
                    enableMouseInteraction={true}
                    mouseInfluence={0.4}
                />
            </div>
            
            {/* B. TEXTURE OVERLAYS */}
            <NoiseLayer />
            
            {/* Subtle radial gradient for depth instead of glow */}
            <div className="absolute inset-0 pointer-events-none z-[3] bg-[radial-gradient(circle_at_center,transparent_0%,#020202_100%)]" />

            {/* D. HERO CONTENT */}
            <div className="relative z-20 container mx-auto px-4 flex flex-col items-center text-center">
                
                {/* Main Title */}
                <div className="relative max-w-4xl">
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
                        className="text-5xl md:text-7xl lg:text-8xl font-medium text-white tracking-tight leading-[1.05]"
                    >
                        AI that drives <br />
                        <span className="text-white/60 font-light italic">
                            real value
                        </span>
                    </motion.h1>
                </div>

                {/* Subtext */}
                <motion.p 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4, ease: [0.19, 1, 0.22, 1] }}
                    className="mt-8 max-w-xl text-base sm:text-lg text-white/40 font-light leading-relaxed"
                >
                    Experience the next generation of intelligent agents. They analyze markets, understand trends, and help you discover the best opportunities with precision and speed.
                </motion.p>

                {/* THE CTA */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6, ease: [0.19, 1, 0.22, 1] }}
                >
                    <PremiumButton />
                </motion.div>

            </div>
        </section>
    );
}