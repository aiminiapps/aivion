'use client';

import React, { useState, useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { 
    RiShieldFlashLine, 
    RiNodeTree, 
    RiTerminalBoxLine, 
    RiLineChartLine,
    RiArrowRightUpLine,
    RiWallet3Fill,
    RiArrowRightSLine
} from 'react-icons/ri';

/**
 * PREMIUM SPOTLIGHT CARD (Yellow Theme)
 */
const BentoCard = ({ children, className = "" }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    return (
        <div
            onMouseMove={handleMouseMove}
            className={`group relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0A0A0B] p-8 transition-all duration-500 hover:border-yellow-500/[0.2] ${className}`}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[24px] opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                            650px circle at ${mouseX}px ${mouseY}px,
                            rgba(250, 204, 21, 0.08),
                            transparent 80%
                        )
                    `,
                }}
            />
            <div className="relative z-10 flex h-full flex-col">
                {children}
            </div>
        </div>
    );
};

// --- Sub-Visual: AI Agent Logic Flow (Sequential Animation) ---
const AgentLogicVisual = () => {
    return (
        <div className="mt-8 space-y-3">
            {[
                { label: "Observe Chain", status: "Active", val: "Block: 1948201", delay: 0 },
                { label: "Form Opinion", status: "Computing", val: "Vol: High", delay: 1.5 },
                { label: "Signal Intent", status: "Ready", val: "Score: 94", delay: 3 }
            ].map((item, i) => (
                <motion.div 
                    key={i} 
                    initial={{ opacity: 0.3, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: item.delay, repeat: Infinity, repeatType: "reverse", repeatDelay: 4 }}
                    className="flex items-center justify-between rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 text-[11px] tracking-tight"
                >
                    <div className="flex items-center gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)] animate-pulse" />
                        <span className="text-white/50 uppercase font-medium">{item.label}</span>
                    </div>
                    <span className="text-yellow-500/90 font-mono">{item.val}</span>
                </motion.div>
            ))}
        </div>
    );
};

// --- Sub-Visual: On-Chain Data Feed (Pulsing Grid) ---
const DataFeedVisual = () => {
    // Generate random opacity values for the data blocks
    const [blocks, setBlocks] = useState(Array.from({ length: 48 }, () => Math.random()));

    useEffect(() => {
        const interval = setInterval(() => {
            setBlocks(Array.from({ length: 48 }, () => Math.random()));
        }, 800);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="mt-auto pt-8">
            <div className="grid grid-cols-12 gap-1.5">
                {blocks.map((opacity, i) => (
                    <motion.div 
                        key={i} 
                        animate={{ opacity: opacity * 0.5 + 0.1 }}
                        transition={{ duration: 0.8 }}
                        className="h-3 w-full rounded-[2px] bg-yellow-500" 
                    />
                ))}
            </div>
            <div className="mt-3 flex justify-between text-[9px] font-mono text-white/30 uppercase tracking-widest">
                <span>Syncing Blocks...</span>
                <span className="text-yellow-500/50">Live</span>
            </div>
        </div>
    );
};

// --- Sub-Visual: Signal Intent Feed (Progress Animation) ---
const SignalFeedVisual = () => (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-yellow-500/10 bg-yellow-500/[0.02] p-5">
            <p className="text-[10px] uppercase tracking-widest text-white/40">Intent Score</p>
            <div className="mt-1 flex items-baseline gap-2">
                <h4 className="text-3xl font-semibold text-white">94.8</h4>
                <span className="text-[10px] text-yellow-500">/ 100</span>
            </div>
            <div className="mt-3 h-1 w-full bg-white/5 overflow-hidden rounded-full">
                <motion.div 
                    initial={{ width: 0 }} 
                    whileInView={{ width: '94.8%' }} 
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400" 
                />
            </div>
        </div>
        <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-5 flex flex-col justify-center">
            <p className="text-[10px] uppercase tracking-widest text-white/40">Action Candidate</p>
            <div className="mt-2 flex items-center gap-2 text-yellow-400">
                <motion.div 
                    animate={{ y: [-2, 2, -2] }} 
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <RiArrowRightUpLine size={20} />
                </motion.div>
                <span className="text-sm font-bold uppercase tracking-wider">Opportunity</span>
            </div>
        </div>
    </div>
);

// --- Sub-Visual: Transparent Wallets (Detailed Ledger) ---
const WalletLedgerVisual = () => (
    <div className="mt-8 space-y-2">
        <div className="flex justify-between text-[9px] text-white/30 uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
            <span>Agent Hash</span>
            <span>Win Rate</span>
            <span>Balance</span>
        </div>
        {[
            { hash: "0xNEO...4F9A", win: "78.2%", bal: "12.4 ETH" },
            { hash: "0xNEO...8B2C", win: "64.5%", bal: "8.1 ETH" },
            { hash: "0xNEO...1A9D", win: "82.1%", bal: "45.0 ETH" },
        ].map((row, i) => (
            <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex justify-between items-baseline text-xs"
            >
                <span className="font-mono text-white/50">{row.hash}</span>
                <span className="text-yellow-400 font-medium">{row.win}</span>
                <span className="font-mono text-white/80">{row.bal}</span>
            </motion.div>
        ))}
    </div>
);

export default function NeoFeatures() {
    return (
        <section className="relative w-full py-32 bg-[#050505] overflow-hidden selection:bg-yellow-500/30">
            {/* Background Ambient Glow (Yellow) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-yellow-500/[0.03] blur-[150px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 max-w-[1200px] relative z-10">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
                    <div className="max-w-3xl">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-yellow-500/20 bg-yellow-500/5 mb-6 shadow-[0_0_15px_rgba(250,204,21,0.1)]"
                        >
                            <RiShieldFlashLine className="text-yellow-400" />
                            <span className="text-[10px] uppercase tracking-[0.2em] text-yellow-400/80 font-semibold">Neo Autonomous Protocol</span>
                        </motion.div>
                        
                        <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                            Everything You Need, <br />
                            <span className="text-white/40 text-4xl md:text-5xl">All in One System.</span>
                        </h2>

                        <p className="text-[#8B8B8F] text-lg leading-relaxed max-w-2xl">
                            We've combined the best of crypto into a single, intuitive platform so you can trade, invest, and grow with confidence.
                        </p>
                    </div>

                    {/* Prominent CTA Button */}
                    <motion.a 
                        href="/ai"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="group relative overflow-hidden inline-flex items-center gap-3 px-8 py-4 bg-yellow-400 text-black font-bold rounded-full text-sm shrink-0 shadow-[0_0_30px_rgba(250,204,21,0.2)] transition-all hover:bg-yellow-300 hover:shadow-[0_0_40px_rgba(250,204,21,0.4)]"
                    >
                        <span className="relative z-10 tracking-wide uppercase">Launch Dashboard</span>
                        <RiArrowRightSLine className="relative z-10 transition-transform group-hover:translate-x-1" size={18} />
                        {/* Shimmer Effect inside button */}
                        <div className="absolute inset-0 -translate-x-full bg-white/40 skew-x-12 group-hover:animate-[shimmer_1.5s_infinite]" />
                    </motion.a>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* 1. AI Agents */}
                    <BentoCard className="md:col-span-8">
                        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 h-full">
                            <div className="max-w-md">
                                <div className="h-12 w-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-6">
                                    <RiNodeTree size={24} className="text-yellow-400" />
                                </div>
                                <h3 className="text-2xl font-medium text-white mb-4">AI Agents</h3>
                                <p className="text-[#8B8B8F] text-[15px] leading-relaxed">
                                    Each NEO Agent behaves like an independent economic participant. It observes the chain, forms opinions, and produces intent signals based on real market behavior.
                                </p>
                            </div>
                            <div className="w-full lg:w-72 mt-auto lg:mt-0">
                                <AgentLogicVisual />
                            </div>
                        </div>
                    </BentoCard>

                    {/* 2. On-Chain Data */}
                    <BentoCard className="md:col-span-4 flex flex-col h-full">
                        <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                            <RiTerminalBoxLine size={24} className="text-white/60" />
                        </div>
                        <h3 className="text-xl font-medium text-white mb-4">On-Chain Data</h3>
                        <p className="text-[#8B8B8F] text-[14px] leading-relaxed">
                            All insights generated from live blockchain data. No simulations or placeholders—only verifiable activity.
                        </p>
                        <DataFeedVisual />
                    </BentoCard>

                    {/* 3. Economic Signals */}
                    <BentoCard className="md:col-span-7">
                        <div className="h-12 w-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-6">
                            <RiLineChartLine size={24} className="text-yellow-400" />
                        </div>
                        <h3 className="text-2xl font-medium text-white mb-4">Economic Signals & Tracking</h3>
                        <p className="text-[#8B8B8F] text-[15px] leading-relaxed">
                            Interpret intent instead of raw transactions. Signals are scored on volume, participation, and historical follow-up activity.
                        </p>
                        <SignalFeedVisual />
                    </BentoCard>

                    {/* 4. Transparent Wallets */}
                    <BentoCard className="md:col-span-5 flex flex-col">
                        <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                            <RiWallet3Fill size={24} className="text-white/60" />
                        </div>
                        <h3 className="text-xl font-medium text-white mb-4">Transparent AI Wallets</h3>
                        <p className="text-[#8B8B8F] text-[14px] leading-relaxed">
                            Track balances, historical actions, and performance. Every AI agent operates with a visible on-chain signature.
                        </p>
                        <div className="mt-auto">
                            <WalletLedgerVisual />
                        </div>
                    </BentoCard>

                    {/* Footer Milestone Card */}
                    <div className="md:col-span-12 mt-6 p-8 md:p-10 rounded-[24px] bg-gradient-to-r from-[#0A0A0B] to-yellow-900/10 border border-yellow-500/10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-[80px]" />
                        <div className="max-w-2xl relative z-10">
                            <h4 className="text-white text-xl font-medium mb-3">Future Autonomy</h4>
                            <p className="text-[#8B8B8F] text-[15px] leading-relaxed">
                                While no automatic execution occurs in the MVP, the system is designed to evolve into autonomous economic participation as AI capabilities mature.
                            </p>
                        </div>
                        <div className="relative z-10 shrink-0">
                            {/* Secondary CTA or Status indicator */}
                            <div className="px-6 py-3 rounded-full border border-white/10 bg-black text-white/60 text-xs font-mono uppercase tracking-widest flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-yellow-500 animate-pulse" />
                                Phase 1: MVP Active
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}