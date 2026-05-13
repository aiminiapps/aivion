'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
    RiTwitterXFill, 
    RiFileTextLine, 
    RiGlobalLine 
} from 'react-icons/ri';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-[#050505] pt-12 pb-6 px-6 md:px-12 overflow-hidden border-t border-white/[0.04]">
            <div className="max-w-[1400px] mx-auto">
                
                {/* TOP BAR: Utility & Socials (Matching image_4a278f.png layout) */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
                    
                    {/* Left: Logo & Copyright */}
                    <div className="flex items-center gap-4 text-white/40 text-sm font-light">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#B8860B] flex items-center justify-center">
                            <span className="text-black font-bold text-lg">A</span>
                        </div>
                        <p>© {currentYear} Aivion. All rights reserved.</p>
                    </div>

                    {/* Middle: Legal Links */}
                    <div className="flex items-center gap-6 text-white/40 text-sm font-light">
                        {['Terms & Conditions', 'Privacy', 'Cookies'].map((link) => (
                            <motion.a
                                key={link}
                                href="#"
                                whileHover={{ color: '#ffffff' }}
                                className="transition-colors"
                            >
                                {link}
                            </motion.a>
                        ))}
                    </div>

                    {/* Right: Project Links (X, BSC Scan, Docs) */}
                    <div className="flex items-center gap-5">
                        <SocialLink icon={RiTwitterXFill} label="X" href="#" />
                        <SocialLink icon={RiGlobalLine} label="BSC Scan" href="#" />
                        <SocialLink icon={RiFileTextLine} label="Docs" href="#" />
                    </div>
                </div>

                {/* BOTTOM: Massive Glass Shine Brand Text */}
                <div className="relative flex justify-center items-center py-10">
                    <motion.h1 
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[12vw] md:text-[15vw] font-bold tracking-tighter leading-none select-none pointer-events-none"
                        style={{
                            color: 'rgba(255, 255, 255, 0.03)', // Very faint base color
                            WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)',
                            // The "Glass Shine" logic:
                            textShadow: `
                                0px 4px 10px rgba(0,0,0,0.9),
                                0px -2px 10px rgba(255,255,255,0.05),
                                inset 0px 2px 4px rgba(255,255,255,0.1)
                            `,
                            filter: 'drop-shadow(0px 20px 40px rgba(0,0,0,0.5))'
                        }}
                    >
                        Aivion
                    </motion.h1>

                    {/* Subtle glow behind the text */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[40%] bg-[#FFD700]/5 rounded-full blur-[120px] pointer-events-none" />
                </div>

            </div>
        </footer>
    );
};

// Helper Component for Links
const SocialLink = ({ icon: Icon, label, href }) => (
    <motion.a
        href={href}
        whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
        className="p-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-white/60 hover:text-white transition-all flex items-center justify-center"
        title={label}
    >
        <Icon size={20} />
    </motion.a>
);

export default Footer;