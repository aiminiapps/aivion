'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { 
    RiSettings4Fill, 
    RiLoader4Line 
} from 'react-icons/ri';
import { LuClipboardCheck } from "react-icons/lu";

const SpotlightCard = ({ children, className = "", isBlue = false }) => {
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
            className={`group relative overflow-hidden rounded-[32px] transition-all duration-500 hover:shadow-2xl ${
                isBlue 
                ? 'bg-[#3A82F6]' 
                : 'bg-[#111216] border border-white/[0.04]'
            } ${className}`}
        >
            {/* Spotlight Gradient */}
            {!isBlue && (
                <motion.div
                    className="pointer-events-none absolute -inset-px rounded-[32px] opacity-0 transition duration-300 group-hover:opacity-100 z-10"
                    style={{
                        background: useMotionTemplate`
                            radial-gradient(
                                600px circle at ${mouseX}px ${mouseY}px,
                                rgba(255,255,255,0.06),
                                transparent 40%
                            )
                        `,
                    }}
                />
            )}
            
            {/* Subtle top inner reflection */}
            {!isBlue && <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-20" />}
            
            <div className="relative z-20 h-full w-full">
                {children}
            </div>
        </div>
    );
};

const MarketInsightsVisual = () => {
    const outlinePills = [
        { w: 'w-20', top: 'top-[20%]', left: 'left-[5%]' },
        { w: 'w-32', top: 'top-[20%]', left: 'left-[30%]' },
        { w: 'w-24', top: 'top-[20%]', left: 'left-[70%]' },
        { w: 'w-28', top: 'top-[45%]', left: 'left-[10%]' },
        { w: 'w-40', top: 'top-[45%]', left: 'left-[50%]' },
        { w: 'w-36', top: 'top-[70%]', left: 'left-[5%]' },
        { w: 'w-24', top: 'top-[70%]', left: 'left-[45%]' },
        { w: 'w-32', top: 'top-[70%]', left: 'left-[80%]' },
    ];

    return (
        <div className="relative w-full h-[200px] mt-8 overflow-hidden rounded-2xl flex flex-col items-center justify-center mask-image-[linear-gradient(to_bottom,white,transparent)]">
            {/* Background Outline Pills */}
            <div className="absolute inset-0 z-0 opacity-30">
                {outlinePills.map((pill, i) => (
                    <motion.div 
                        key={i}
                        animate={{ x: [0, i % 2 === 0 ? 10 : -10, 0] }}
                        transition={{ duration: 10 + i, repeat: Infinity, ease: "easeInOut" }}
                        className={`absolute h-[34px] border border-white/[0.08] rounded-full ${pill.w} ${pill.top} ${pill.left}`} 
                    />
                ))}
            </div>

            {/* Foreground Active Pills */}
            <div className="relative z-10 flex flex-col items-center gap-3 w-full">
                <motion.div 
                    whileHover={{ scale: 1.05 }}
                    animate={{ y: [-2, 2, -2] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="px-5 py-2 bg-[#1A1A1E]/80 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2 translate-x-4 shadow-[0_8px_30px_rgba(0,0,0,0.4)] cursor-pointer"
                >
                    <span className="text-[#FBBF24] font-bold text-sm">#</span>
                    <span className="text-white/90 text-xs font-medium tracking-wide">Market Forecasts</span>
                </motion.div>

                <div className="flex justify-center gap-4 w-full">
                    <motion.div 
                        whileHover={{ scale: 1.05 }}
                        animate={{ y: [2, -2, 2] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="px-5 py-2 bg-[#1A1A1E]/80 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2 shadow-[0_8px_30px_rgba(0,0,0,0.4)] cursor-pointer"
                    >
                        <span className="text-[#FBBF24] font-bold text-sm">#</span>
                        <span className="text-white/90 text-xs font-medium tracking-wide">Trend Analysis</span>
                    </motion.div>
                    
                    <motion.div 
                        whileHover={{ scale: 1.05 }}
                        animate={{ y: [-3, 3, -3] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                        className="px-5 py-2 bg-[#1A1A1E]/80 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2 shadow-[0_8px_30px_rgba(0,0,0,0.4)] cursor-pointer"
                    >
                        <span className="text-[#FBBF24] font-bold text-sm">#</span>
                        <span className="text-white/90 text-xs font-medium tracking-wide">Data Predictions</span>
                    </motion.div>
                </div>

                <motion.div 
                    whileHover={{ scale: 1.05 }}
                    animate={{ y: [1, -1, 1] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                    className="px-5 py-2 bg-[#1A1A1E]/80 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2 -translate-x-8 shadow-[0_8px_30px_rgba(0,0,0,0.4)] cursor-pointer"
                >
                    <span className="text-[#FBBF24] font-bold text-sm">#</span>
                    <span className="text-white/90 text-xs font-medium tracking-wide">Insightful Trends</span>
                </motion.div>
            </div>
            
            <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-[#111216] to-transparent z-10 pointer-events-none" />
        </div>
    );
};

const OptimizationVisual = () => (
    <div className="relative w-full h-[220px] mt-6 flex items-end justify-center overflow-hidden">
        {/* Layered Stack */}
        <div className="absolute bottom-[-30px] w-[200px] h-32 bg-[#17181C] border border-white/5 rounded-t-2xl z-0" />
        <div className="absolute bottom-[-15px] w-[240px] h-40 bg-[#1A1C23] border border-white/5 rounded-t-2xl z-10 shadow-[0_-5px_20px_rgba(0,0,0,0.5)]" />
        
        {/* Main Interface */}
        <div className="relative z-20 w-[280px] h-48 bg-[#0B0D14] border border-white/10 rounded-t-[28px] flex flex-col items-center pt-8 shadow-[0_-20px_40px_rgba(0,0,0,0.6)] group">
            
            {/* Hover scanning line effect */}
            <div className="absolute inset-0 overflow-hidden rounded-t-[28px] pointer-events-none">
                <motion.div 
                    className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent opacity-0 group-hover:opacity-50"
                    animate={{ y: [0, 192, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
            </div>

            <div className="relative mb-5 flex items-center justify-center">
                <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-[#3B82F6] rounded-full blur-xl" 
                />
                <div className="relative w-12 h-12 rounded-full bg-[#1A233A] border border-[#3B82F6]/30 flex items-center justify-center z-10">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}>
                        <RiSettings4Fill className="text-[#60A5FA]" size={24} />
                    </motion.div>
                </div>
            </div>
            
            <div className="text-white/90 font-medium text-[13px] mb-5 tracking-wide">Boost Efficiency</div>
            
            <motion.button 
                whileHover={{ scale: 1.05, textShadow: "0px 0px 8px rgba(0,0,0,0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="relative overflow-hidden w-28 py-2 bg-[#FBBF24] text-black text-[12px] font-bold rounded-full transition-colors group/btn"
            >
                <span className="relative z-10">Optimize</span>
                {/* Button shine effect */}
                <div className="absolute inset-0 -translate-x-full bg-white/30 skew-x-12 group-hover/btn:animate-[shimmer_1.5s_infinite]" />
            </motion.button>
        </div>
    </div>
);

const MetricsVisual = () => {
    return (
        <div className="relative w-full mt-8 flex flex-wrap gap-3">
            <div className="flex-1 bg-[#15161A] border border-white/5 rounded-2xl p-3 flex flex-col justify-center min-w-[100px] hover:bg-[#1c1d22] transition-colors">
                <div className="text-white/40 text-[10px] font-medium mb-1">AutoCompliance</div>
                <div className="text-white/90 text-xs font-semibold tracking-wide">200 checks/day</div>
            </div>
            
            {/* Active Audit Card with Shimmer */}
            <div className="relative flex-[1.5] bg-[#1A2035] border border-[#2563EB]/40 rounded-2xl p-3 flex items-center gap-3 min-w-[140px] overflow-hidden group">
                {/* Shimmer sweep animation */}
                <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
                    animate={{ x: ['-200%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                />
                <div className="relative z-10 w-8 h-8 shrink-0 rounded-full bg-[#2563EB]/20 flex items-center justify-center border border-[#2563EB]/50">
                    <LuClipboardCheck size={16} className="text-[#60A5FA]" />
                </div>
                <div className="relative z-10 flex flex-col justify-center">
                    <div className="text-[#60A5FA]/80 text-[10px] font-medium mb-0.5 leading-tight">Automated audits</div>
                    <div className="text-white text-xs font-semibold leading-tight tracking-wide">154/month</div>
                </div>
            </div>

            <div className="flex-1 bg-[#15161A] border border-white/5 rounded-2xl p-3 flex items-center gap-2 min-w-[100px] hover:bg-[#1c1d22] transition-colors">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}>
                    <RiLoader4Line size={18} className="text-[#4B5563]" />
                </motion.div>
                <div className="flex flex-col justify-center">
                    <div className="text-white/40 text-[10px] font-medium mb-0.5 leading-tight">RegTech</div>
                    <div className="text-white/90 text-xs font-semibold leading-tight tracking-wide">95%</div>
                </div>
            </div>
        </div>
    );
};

export default function Features() {
    return (
        <section className="relative w-full py-24 bg-[#020202] overflow-hidden font-sans">
            <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 max-w-[1100px]">
                
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-[44px] font-semibold text-white mb-6 tracking-tight leading-[1.15]"
                    >
                        Revolutionizing Your Business <br />
                        <span className="text-white">with AI-Powered Solutions</span>
                    </motion.h2>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-[#8B93A5] text-[15px] font-normal leading-relaxed max-w-2xl mx-auto"
                    >
                        Unlock the full potential of your business with AI-driven functions. Our solutions enhance decision-making and personalize customer experiences.
                    </motion.p>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    
                    <SpotlightCard className="md:col-span-12 lg:col-span-7 p-8 md:p-10 flex flex-col justify-between min-h-[360px]">
                        <div className="relative z-20">
                            <h3 className="text-[22px] font-medium text-white mb-3">Predictive Market Insights</h3>
                            <p className="text-[#8B93A5] text-[14px] leading-relaxed max-w-[90%]">
                                AI forecasts market trends and user behavior, offering insights for informed decisions and staying ahead in the Web3 ecosystem.
                            </p>
                        </div>
                        <MarketInsightsVisual />
                    </SpotlightCard>

                    <SpotlightCard className="md:col-span-12 lg:col-span-5 p-8 md:p-10 pb-0 flex flex-col justify-between min-h-[360px]">
                        <div className="mb-4 relative z-20">
                            <h3 className="text-[22px] font-medium text-white mb-3">Smart Contract Optimization</h3>
                            <p className="text-[#8B93A5] text-[14px] leading-relaxed">
                                AI algorithms optimize smart contracts, cutting gas fees, boosting performance, and identifying vulnerabilities.
                            </p>
                        </div>
                        <OptimizationVisual />
                    </SpotlightCard>

                    <SpotlightCard isBlue={true} className="md:col-span-12 lg:col-span-7 flex flex-col md:flex-row overflow-hidden min-h-[340px]">
                        <div className="p-8 md:p-10 md:w-[45%] flex flex-col justify-center z-10 shrink-0">
                            <h3 className="text-[22px] font-medium text-white mb-3">Personalized User Experience</h3>
                            <p className="text-white/85 text-[14px] leading-relaxed pr-2">
                                AI customizes user interactions by analyzing behavior and preferences, delivering tailored recommendations and content.
                            </p>
                        </div>
                    </SpotlightCard>

                    <SpotlightCard className="md:col-span-12 lg:col-span-5 p-8 md:p-10 flex flex-col justify-between min-h-[340px]">
                        <div className="relative z-20">
                            <h3 className="text-[22px] font-medium text-white mb-3">Automated Compliance Monitoring</h3>
                            <p className="text-[#8B93A5] text-[14px] leading-relaxed">
                                Continuously monitor regulatory compliance, automatically minimizing manual oversight.
                            </p>
                        </div>
                        <MetricsVisual />
                    </SpotlightCard>

                </div>
            </div>
        </section>
    );
}