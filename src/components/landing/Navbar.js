'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    RiTwitterXFill, 
    RiFileTextLine, 
    RiCompass3Line, 
    RiMenu4Line, 
    RiCloseLine,
    RiArrowRightSLine
} from 'react-icons/ri';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Track scroll position to adjust navbar appearance
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'X', href: '#', icon: RiTwitterXFill },
        { name: 'Docs', href: '#', icon: RiFileTextLine },
        { name: 'BSC Scan', href: '#', icon: RiCompass3Line },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100, x: '-50%', opacity: 0 }}
                animate={{ y: 0, x: '-50%', opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-6 left-1/2 z-[100] w-[95%] max-w-[1200px] flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 ${
                    isScrolled 
                    ? 'bg-black/60 backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' 
                    : 'bg-transparent border border-transparent'
                }`}
            >
                {/* 1. BRAND LOGO */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#EAB308] flex items-center justify-center">
                        <span className="text-black font-bold text-lg">A</span>
                    </div>
                    <span className="text-xl font-bold tracking-tighter text-white hidden sm:block">
                        Aivion
                    </span>
                </div>

                {/* 2. CENTER LINKS (Desktop) */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="flex items-center gap-2 text-sm font-medium text-white/50 hover:text-[#FFD700] transition-colors duration-300"
                        >
                            <link.icon size={16} />
                            <span>{link.name}</span>
                        </a>
                    ))}
                </div>

                {/* 3. RIGHT ACTIONS */}
                <div className="flex items-center gap-4">
                    <motion.a
                        href="/ai"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="hidden sm:flex items-center gap-2 px-5 py-2 bg-[#FFD700] text-black text-xs font-bold rounded-full shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] transition-all"
                    >
                        <span>INTELLIGENCE LAYER</span>
                        <RiArrowRightSLine size={16} />
                    </motion.a>

                    {/* Mobile Toggle */}
                    <button 
                        onClick={() => setMobileMenuOpen(true)}
                        className="md:hidden p-2 text-white/70 hover:text-white"
                    >
                        <RiMenu4Line size={24} />
                    </button>
                </div>
            </motion.nav>

            {/* 4. MOBILE OVERLAY MENU */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[200] bg-black p-8 flex flex-col"
                    >
                        <div className="flex justify-between items-center mb-16">
                            <span className="text-2xl font-bold text-white tracking-tighter">Aivion</span>
                            <button 
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-2 text-white/70"
                            >
                                <RiCloseLine size={32} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-4 text-2xl font-medium text-white/50 hover:text-[#FFD700]"
                                >
                                    <link.icon size={28} />
                                    <span>{link.name}</span>
                                </a>
                            ))}
                            <a
                                href="/ai"
                                onClick={() => setMobileMenuOpen(false)}
                                className="mt-8 flex items-center justify-center gap-2 w-full py-4 bg-[#FFD700] text-black font-bold rounded-2xl"
                            >
                                <span>INTELLIGENCE LAYER</span>
                                <RiArrowRightSLine size={20} />
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;