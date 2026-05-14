'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    RiDashboardLine,
    RiPulseLine,
    RiEye2Line,
    RiRobot2Line,
    RiPieChart2Line,
    RiMenu4Line,
    RiCloseLine,
    RiListCheck3,
} from 'react-icons/ri';

/* ─────────────────────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────────────────────── */
const sidebarItems = [
    { id: 'overview',  label: 'Command Center', icon: RiDashboardLine, href: '/ai' },
    { id: 'signals',   label: 'Signal Feed',    icon: RiPulseLine,     href: '/ai/signals' },
    { id: 'watchlist', label: 'Watchlist',       icon: RiEye2Line,      href: '/ai/watchlist' },
    { id: 'agents',    label: 'AI Agents',       icon: RiRobot2Line,    href: '/ai/agents' },
    { id: 'analytics', label: 'Analytics',       icon: RiPieChart2Line, href: '/ai/analytics' },
    { id: 'tasks',     label: 'Tasks',           icon: RiListCheck3,    href: '/ai/tasks' },
];

/* ─────────────────────────────────────────────────────────────────────────────
   NAV BUTTON  (self-contained, drop-in)
───────────────────────────────────────────────────────────────────────────── */
function NavButton({
    item,
    isActive,
    setIsOpen,
}) {
    const [hovered, setHovered] = useState(false);
    const lit = isActive || hovered;

    return (
        <Link
            href={item.href}
            onClick={() => setIsOpen(false)}
            className="block"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <motion.div
                animate={{
                    background: isActive
                        ? 'linear-gradient(135deg,#1c1c1c 0%,#111111 100%)'
                        : hovered
                        ? 'linear-gradient(135deg,#161616 0%,#0d0d0d 100%)'
                        : 'linear-gradient(135deg,#111111 0%,#0a0a0a 100%)',
                    borderColor: isActive
                        ? 'rgba(255,194,26,0.28)'
                        : hovered
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(255,255,255,0.04)',
                    boxShadow: isActive
                        ? '0 0 0 1px rgba(255,194,26,0.12), inset 0 1px 0 rgba(255,255,255,0.03)'
                        : hovered
                        ? '0 6px 24px rgba(0,0,0,0.5)'
                        : '0 2px 8px rgba(0,0,0,0.3)',
                }}
                transition={{ duration: 0.3 }}
                className="relative h-[54px] rounded-[10px] overflow-hidden border flex items-center cursor-pointer group"
            >
                {/* ── Yellow expanding background ──────────────────────────────────────── */}
                <motion.div
                    animate={{ width: lit ? '100%' : '50px' }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-0 bottom-0 z-0 bg-gradient-to-br from-[#ffe030] via-[#ffc21a] to-[#e6a500]"
                    style={{ borderRadius: lit ? '10px' : '9px 0 0 9px' }}
                >
                    {/* dot-grid texture */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.15)_1.5px,transparent_1.5px)] bg-[length:7px_7px] bg-center" />
                </motion.div>

                {/* ── Icon ──────────────────────────────────────── */}
                <div className="absolute left-0 top-0 bottom-0 w-[50px] flex items-center justify-center z-10 text-[#1a1000] pointer-events-none">
                    <item.icon size={18} />
                </div>

                {/* ── Shimmer sweep ──────────────────────────────────────── */}
                <AnimatePresence>
                    {hovered && (
                        <motion.div
                            key="shimmer"
                            initial={{ x: '-120%' }}
                            animate={{ x: '240%' }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.55, ease: 'easeInOut' }}
                            className="absolute inset-0 w-[35%] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none z-10"
                        />
                    )}
                </AnimatePresence>

                {/* ── Label + arrow ──────────────────────────────────────── */}
                <div className="relative z-20 flex items-center justify-between flex-1 pl-[62px] pr-4 pointer-events-none">
                    <motion.span
                        animate={{
                            color: lit ? '#1a1000' : '#888888',
                        }}
                        transition={{ duration: 0.3 }}
                        className="text-[13px] font-semibold  tracking-wide"
                    >
                        {item.label}
                    </motion.span>

                    {/* Arrow — enters from left on hover/active */}
                    <div className="relative w-[22px] h-[18px] overflow-hidden shrink-0">
                        {/* exit arrow */}
                        <motion.div
                            animate={
                                lit
                                    ? { x: 22, opacity: 0 }
                                    : { x: 2, opacity: 0.35 }
                            }
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute top-1/2 -translate-y-1/2 flex items-center text-[#555]"
                        >
                            <ArrowIcon />
                        </motion.div>
                        {/* enter arrow */}
                        <motion.div
                            animate={
                                lit
                                    ? { x: 2, opacity: 1 }
                                    : { x: -20, opacity: 0 }
                            }
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute top-1/2 -translate-y-1/2 flex items-center text-[#1a1000]"
                        >
                            <ArrowIcon />
                        </motion.div>
                    </div>
                </div>

                {/* ── Bottom glow bar ────────────────────────────────────── */}
                <motion.div
                    animate={{
                        scaleX: isActive ? 1 : hovered ? 0.38 : 0,
                        opacity: isActive ? 1 : hovered ? 0.45 : 0,
                        boxShadow: isActive
                            ? '0 0 14px rgba(255,194,26,0.7)'
                            : 'none',
                    }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFC21A] origin-left z-20"
                />
            </motion.div>
        </Link>
    );
}

/* tiny inline arrow icon */
function ArrowIcon() {
    return (
        <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M2.5 7.5h10M9 4l3.5 3.5L9 11" />
        </svg>
    );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SIDEBAR
───────────────────────────────────────────────────────────────────────────── */
export default function DashboardSidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <>
            {/* ── Mobile Toggle ─────────────────────────────────────────── */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.93 }}
                className="lg:hidden fixed bottom-6 right-6 z-50 w-[52px] h-[52px] bg-gradient-to-br from-[#ffe030] to-[#ffc21a] rounded-[13px] flex items-center justify-center text-[#1a1000] cursor-pointer shadow-[0_0_0_1px_rgba(255,194,26,0.3),0_8px_24px_rgba(255,194,26,0.25)] border-none"
            >
                {isOpen ? <RiCloseLine size={22} /> : <RiMenu4Line size={22} />}
            </motion.button>

            {/* ── Mobile backdrop ───────────────────────────────────────── */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="lg:hidden fixed inset-0 bg-black/85 backdrop-blur-[8px] z-40"
                    />
                )}
            </AnimatePresence>

            {/* ── Sidebar ───────────────────────────────────────────────── */}
            <aside
                className={`fixed top-0 left-0 h-screen w-[282px] z-40 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${!isOpen ? '-translate-x-full lg:translate-x-0' : 'translate-x-0'}`}
            >
                {/* ── Background layers ─────────────────────────────────── */}
                <div className="absolute inset-0 bg-[#070707]/95 backdrop-blur-[20px] border-r border-white/5" />

                {/* Subtle dot-grid wallpaper */}
                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:28px_28px] pointer-events-none" />

                {/* Animated yellow node on right edge */}
                <svg className="absolute top-0 right-0 h-full w-[18px] pointer-events-none" preserveAspectRatio="none">
                    <path
                        d="M9,0 L9,200 L18,230 L18,500 L9,530 L9,1200"
                        fill="none"
                        stroke="rgba(255,255,255,0.04)"
                        strokeWidth="1"
                    />
                    <circle r="2.5" fill="#FFC21A" opacity="0.7">
                        <animateMotion
                            path="M9,0 L9,200 L18,230 L18,500 L9,530 L9,1200"
                            dur="9s"
                            repeatCount="indefinite"
                        />
                    </circle>
                </svg>

                {/* ── Content ───────────────────────────────────────────── */}
                <div className="relative z-10 flex flex-col h-full px-[18px]">
                    {/* Logo / brand area */}
                    <div className="h-[100px] opacity-0 flex items-center gap-3 pl-1">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#ffe030] to-[#ffc21a] rounded-lg flex items-center justify-center shrink-0">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <rect x="1" y="1" width="6" height="6" rx="1.5" fill="#1a1000" />
                                <rect x="9" y="1" width="6" height="6" rx="1.5" fill="#1a1000" />
                                <rect x="1" y="9" width="6" height="6" rx="1.5" fill="#1a1000" />
                                <rect x="9" y="9" width="6" height="6" rx="1.5" fill="#1a1000" />
                            </svg>
                        </div>
                        <div>
                            <div className="text-[15px] font-bold tracking-[0.08em] text-white uppercase">
                                Aivion
                            </div>
                            <div className="font-mono text-[10px] text-[#FFC21A]/70 tracking-[0.2em] uppercase mt-[1px]">
                                v2.4.1
                            </div>
                        </div>
                    </div>

                    {/* Section label */}
                    <div className="font-mono text-[10px] text-[#444] tracking-[0.22em] uppercase pl-1 pb-3">
                        :: Navigation
                    </div>

                    {/* Nav items */}
                    <nav className="flex-1 overflow-y-auto flex flex-col gap-1.5 pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                        {sidebarItems.map((item) => (
                            <NavButton
                                key={item.id}
                                item={item}
                                isActive={pathname === item.href}
                                setIsOpen={setIsOpen}
                            />
                        ))}
                    </nav>

                    {/* Bottom user card */}
                    <div className="pb-6 border-t hidden border-white/5 pt-4">
                        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] bg-white/[0.03] border border-white/5 cursor-pointer hover:bg-white/[0.05] transition-colors">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ffe030] to-[#ffc21a] flex items-center justify-center font-bold text-[13px] text-[#1a1000] shrink-0">
                                AK
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-[13px] font-bold text-[#ddd] tracking-[0.05em] truncate">
                                    Alex Kumar
                                </div>
                                <div className="text-[11px] text-[#444] mt-[1px] truncate">
                                    Pro · Operator
                                </div>
                            </div>
                            <div className="w-[7px] h-[7px] rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] shrink-0" />
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}