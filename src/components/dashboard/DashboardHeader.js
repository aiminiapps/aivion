'use client';

import WalletConnect from '@/components/wallet/WalletConnect';
import NetworkIndicator from '@/components/wallet/NetworkIndicator';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function DashboardHeader() {
    return (
        <header className="sticky top-0 z-50 w-full bg-[#050505]/70 backdrop-blur-2xl border-b border-white/[0.06]">
            {/* 1. Main Content Container */}
            <div className="relative mx-auto px-6 h-[80px] flex items-center justify-between">
                
                {/* Left: Logo Section */}
                <div className="flex items-center">
                    <Link href="/" className="group relative block outline-none">
                        <motion.div 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="relative z-10"
                        >
                            <Image
                                src="/logo.png"
                                alt="Logo"
                                width={110}
                                height={40} // Slightly tighter height for a sleeker profile
                                className="object-contain drop-shadow-md transition-opacity duration-300 group-hover:opacity-90"
                                priority
                            />
                        </motion.div>
                        {/* Subtle Logo Back Glow */}
                        <div className="absolute inset-0 bg-white/[0.03] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full pointer-events-none" />
                    </Link>
                </div>

                {/* Right: Actions & Status */}
                <div className="flex items-center gap-5">
                    
                    {/* Minimalist Live Status Pill */}
                    <div className="hidden md:flex items-center gap-2.5 px-3 py-1.5 bg-white/[0.02] border border-white/[0.05] rounded-full">
                        <div className="relative flex h-2 w-2">
                            {/* The pulsing ring */}
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60"></span>
                            {/* The solid core */}
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </div>
                        <span className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                            System Online
                        </span>
                    </div>

                    {/* Elegant Divider */}
                    <div className="h-6 w-px bg-white/[0.08]" />

                    {/* Wallet Area */}
                    <div className="flex items-center gap-3">
                        <NetworkIndicator />
                        <WalletConnect />
                    </div>
                </div>
            </div>
            
            {/* 2. Premium Bottom Edge Highlight */}
            {/* This creates a very subtle light reflection on the bottom edge of the header */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent pointer-events-none" />
        </header>
    );
}