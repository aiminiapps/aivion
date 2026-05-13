'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

// --- DATA: Real Crypto Logos ---
// We have added more rings and more logos to fill the space.
const orbitData = [
    {
        ringSize: 350, // Ring 1
        duration: 40,
        logos: [
            { url: 'https://cryptologos.cc/logos/bitcoin-btc-logo.svg?v=029', angle: 45, size: 40 },
            { url: 'https://cryptologos.cc/logos/ethereum-eth-logo.svg?v=029', angle: 225, size: 44 },
        ]
    },
    {
        ringSize: 550, // Ring 2
        duration: 60,
        logos: [
            { url: 'https://cryptologos.cc/logos/solana-sol-logo.svg?v=029', angle: 120, size: 36 },
            { url: 'https://cryptologos.cc/logos/polygon-matic-logo.svg?v=029', angle: 300, size: 38 },
        ]
    },
    {
        ringSize: 800, // Ring 3
        duration: 85,
        logos: [
            { url: 'https://cryptologos.cc/logos/cardano-ada-logo.svg?v=029', angle: 90, size: 34 },
            { url: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.svg?v=029', angle: 210, size: 42 },
            { url: 'https://cryptologos.cc/logos/cosmos-atom-logo.svg?v=029', angle: 330, size: 38 },
        ]
    },
    {
        ringSize: 1050, // Ring 4
        duration: 110,
        logos: [
            { url: 'https://cryptologos.cc/logos/chainlink-link-logo.svg?v=029', angle: 30, size: 36 },
            { url: 'https://cryptologos.cc/logos/uniswap-uni-logo.svg?v=029', angle: 180, size: 38 },
            { url: 'https://cryptologos.cc/logos/avalanche-avax-logo.svg?v=029', angle: 270, size: 36 },
        ]
    },
    {
        ringSize: 1350, // Ring 5
        duration: 140,
        logos: [
            { url: 'https://cryptologos.cc/logos/bnb-bnb-logo.svg?v=029', angle: 60, size: 40 },
            { url: 'https://cryptologos.cc/logos/xrp-xrp-logo.svg?v=029', angle: 150, size: 36 },
            { url: 'https://cryptologos.cc/logos/dogecoin-doge-logo.svg?v=029', angle: 240, size: 38 },
            { url: 'https://cryptologos.cc/logos/litecoin-ltc-logo.svg?v=029', angle: 330, size: 34 },
        ]
    },
    {
        ringSize: 1700, // Ring 6
        duration: 180,
        logos: [
            { url: 'https://cryptologos.cc/logos/tron-trx-logo.svg?v=029', angle: 100, size: 38 },
            { url: 'https://cryptologos.cc/logos/near-protocol-near-logo.svg?v=029', angle: 200, size: 36 },
            { url: 'https://cryptologos.cc/logos/algorand-algo-logo.svg?v=029', angle: 310, size: 38 },
        ]
    }
];

// --- ORBIT RING COMPONENT ---
// This part handles the math to make the logos spin in a circle.
const OrbitingRing = ({ ringSize, duration, logos }) => {
    const radius = ringSize / 2;

    return (
        <div 
            className="absolute top-1/2 left-1/2 rounded-full border border-white/[0.04] pointer-events-none"
            style={{ 
                width: `${ringSize}px`, 
                height: `${ringSize}px`,
                transform: 'translate(-50%, -50%)'
            }}
        >
            <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: duration, repeat: Infinity, ease: "linear" }}
                className="relative w-full h-full"
            >
                {logos.map((logo, index) => {
                    const transformString = `translate(-50%, -50%) rotate(${logo.angle}deg) translateY(-${radius}px)`;
                    
                    return (
                        <div
                            key={index}
                            className="absolute top-1/2 left-1/2"
                            style={{ transform: transformString }}
                        >
                            <motion.div
                                animate={{ rotate: [0, -360] }}
                                transition={{ duration: duration, repeat: Infinity, ease: "linear" }}
                                style={{ transform: `rotate(-${logo.angle}deg)` }}
                            >
                                <div 
                                    className="rounded-full bg-[#0A0A0A] border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.8)] backdrop-blur-sm"
                                    style={{ width: `${logo.size + 16}px`, height: `${logo.size + 16}px` }}
                                >
                                    <img 
                                        src={logo.url} 
                                        alt="Crypto Logo" 
                                        className="grayscale-[0.5] hover:grayscale-0 transition-all duration-500"
                                        style={{ width: `${logo.size}px`, height: `${logo.size}px` }}
                                        draggable="false"
                                    />
                                </div>
                            </motion.div>
                        </div>
                    );
                })}
            </motion.div>
        </div>
    );
};

// --- MAIN CTA COMPONENT ---
// This is the main section that puts everything together.
export default function NeoSapiensCTA() {
    return (
        <section className="relative w-full min-h-[50vh] flex items-center justify-center bg-[#020202] overflow-hidden font-sans">
            
            {/* Background Effects */}
            <div className="absolute hidden inset-0 z-0">
                <div 
                    className="absolute bottom-0 left-0 w-full h-1/2 opacity-[0.15]"
                    style={{ 
                        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)', 
                        backgroundSize: '16px 16px',
                        maskImage: 'linear-gradient(to top, black, transparent)',
                        WebkitMaskImage: 'linear-gradient(to top, black, transparent)'
                    }} 
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[100px]" />
            </div>

            {/* Orbiting Rings */}
            <div className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
                {orbitData.map((data, index) => (
                    <OrbitingRing 
                        key={index}
                        ringSize={data.ringSize}
                        duration={data.duration}
                        logos={data.logos}
                    />
                ))}
            </div>

            {/* Center Content with Yellow Theme */}
            <div className="relative z-20 flex flex-col items-center text-center max-w-2xl px-6">
                
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-6 tracking-tight leading-[1.1]"
                >
                    Ready to access the <br className="hidden sm:block" />
                    {/* The text is now yellow */}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FDE047] to-[#EAB308]">
                        Intelligence Layer?
                    </span>
                </motion.h2>

                <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-[15px] md:text-base text-gray-400 font-light leading-relaxed mb-10 max-w-lg mx-auto"
                >
                    Enter the Aivion command center. Monitor AI agents, track economic signals, and observe blockchain intelligence in real-time.
                </motion.p>
                <Link href="/ai">
                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    // The button is now yellow with a matching glow
                    className="group relative px-8 py-3.5 bg-gradient-to-b from-[#FFD700] to-[#EAB308] text-black rounded-lg font-bold text-sm tracking-wide overflow-hidden shadow-[0_0_30px_rgba(255,215,0,0.2)] hover:shadow-[0_0_50px_rgba(255,215,0,0.4)] transition-all duration-300"
                >
                    <span className="relative z-10">LAUNCH DASHBOARD</span>
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[shimmer_1s_ease-in-out_infinite]" />
                </motion.button>
                </Link>
            </div>

        </section>
    );
}