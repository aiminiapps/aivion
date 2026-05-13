'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
    RiTwitterXFill, 
    RiFileTextLine, 
    RiCompass3Line 
} from 'react-icons/ri';

const Footer = () => {
    return (
        <footer className="w-full bg-[#030303] pt-20 pb-10 px-6 md:px-12 overflow-hidden border-t border-white/[0.02]">
            <div className="max-w-[1400px] mx-auto">
                
                {/* 1. UTILITY BAR: Clean and High-Contrast */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-24">
                    
                    {/* Copyright/Brand Signature */}
                    <div className="flex items-center gap-4 text-white/30 text-[13px] font-light tracking-wide">
                        <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center border border-white/10">
                            <span className="text-white text-[10px]">A</span>
                        </div>
                        <p>© 2026 Aivion. Built for the Intelligence Layer.</p>
                    </div>

                    {/* Legal Links (Muted) */}
                    <div className="flex items-center gap-8 text-white/30 text-[13px] font-light">
                        {['Terms', 'Privacy', 'Security'].map((item) => (
                            <a key={item} href="#" className="hover:text-white transition-colors">
                                {item}
                            </a>
                        ))}
                    </div>

                    {/* Premium Social/Link Nodes */}
                    <div className="flex items-center gap-4">
                        <FooterLink icon={RiTwitterXFill} label="X" />
                        <FooterLink icon={RiCompass3Line} label="BSC Scan" />
                        <FooterLink icon={RiFileTextLine} label="Docs" />
                    </div>
                </div>

                {/* 2. BRAND SECTION: Liquid Glass Aivion */}
                <div className="relative flex justify-center group">
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[14vw] md:text-[18vw] font-bold tracking-tighter leading-none relative z-10"
                        style={{
                            // The Liquid Glass Logic
                            background: `linear-gradient(
                                to right, 
                                #111 0%, 
                                #222 15%, 
                                #fff 35%, 
                                #fff 45%, 
                                #222 65%, 
                                #111 100%
                            )`,
                            backgroundSize: '200% auto',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            // Custom Shimmer Animation
                            animation: 'liquidShimmer 8s linear infinite',
                            filter: `
                                drop-shadow(0px 10px 20px rgba(0,0,0,0.8))
                                drop-shadow(0px 2px 2px rgba(255,255,255,0.1))
                            `
                        }}
                    >
                        Aivion
                    </motion.h1>

                    {/* Ambient Glow behind the liquid text */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[60%] bg-[#FFD700]/5 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                </div>

            </div>

            {/* In-line CSS for the Liquid Animation */}
            <style jsx>{`
                @keyframes liquidShimmer {
                    0% { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
            `}</style>
        </footer>
    );
};

// Reusable link component with micro-interactions
const FooterLink = ({ icon: Icon, label }) => (
    <motion.a
        href="#"
        whileHover={{ y: -3, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
        className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.05] text-white/50 hover:text-white transition-all text-xs font-medium"
    >
        <Icon size={16} />
        <span>{label}</span>
    </motion.a>
);

export default Footer;