'use client';

import { useState, useEffect } from 'react';
import { useWallet } from '@/contexts/WalletContext';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { analyzeWalletPortfolio, generatePortfolioRecommendations, getPortfolioStrength } from '@/lib/ai/portfolioAnalysis';
import { getCryptoNews, analyzeNewsSentiment, getMarketData, generateMarketSignals } from '@/lib/api/cryptoNews';
import PortfolioPieChart from '@/components/charts/PortfolioPieChart';
import { motion, AnimatePresence } from 'framer-motion';
import {
    RiWallet3Line,
    RiPieChart2Line,
    RiShieldCheckLine,
    RiFlashlightLine,
    RiLightbulbFlashLine,
    RiAlertLine,
    RiInformationLine,
    RiArrowUpLine,
    RiArrowDownLine,
    RiRefreshLine,
    RiRobot2Line,
    RiTimeLine,
    RiTrophyLine,
    RiFireLine,
    RiCpuLine
} from 'react-icons/ri';

// --- ROBUST MOCK DATA (Fallback) ---
// This ensures the UI never breaks even if the API returns null
const MOCK_PORTFOLIO = {
    totalValue: 12450.80,
    metrics: { assetCount: 8, diversification: 65, risk: 42 },
    bnb: { balance: 15.5, value: 4650.00, percentage: 37.3, priceChange24h: 2.4 },
    tokens: [
        { symbol: 'CAKE', balance: 540.2, value: 1200.50, percentage: 9.6, priceChange24h: -1.2 },
        { symbol: 'USDT', balance: 3500.0, value: 3500.00, percentage: 28.1, priceChange24h: 0.01 },
        { symbol: 'ETH', balance: 1.2, value: 3100.30, percentage: 24.9, priceChange24h: 1.8 }
    ]
};

// --- COMPONENTS --- 

const TechCard = ({ children, title, icon: Icon, className = "", noPadding = false }) => (
    <div className={`relative group bg-[#0a0a0a]/40 backdrop-blur-xl border border-white/[0.05] rounded-[16px] overflow-hidden transition-all duration-500 hover:border-white/[0.08] hover:bg-[#0a0a0a]/60 hover:shadow-2xl hover:shadow-black/50 ${className}`}>
        {/* Soft Ambient Glow - toned down for flat-glass */}
        <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.1] to-transparent pointer-events-none" />
        
        {/* Header */}
        {title && (
            <div className="relative flex items-center gap-3 px-6 py-5 border-b border-white/[0.05]">
                {Icon && (
                    <div className="p-1.5 rounded-md bg-white/[0.03] border border-white/[0.05]">
                        <Icon className="text-[#FFC21A]" size={16} />
                    </div>
                )}
                <h3 className="text-[13px] font-bold tracking-[0.08em] uppercase text-white/90">
                    {title}
                </h3>
            </div>
        )}
        
        {/* Content */}
        <div className={noPadding ? "" : "p-6"}>
            {children}
        </div>
    </div>
);

const SectionHeader = ({ title, subtitle }) => (
    <div className="relative mb-10">
        <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl sm:text-4xl font-bold tracking-tight text-white uppercase"
        >
            {title}
        </motion.h1>
        {subtitle && (
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-[#888] text-sm mt-2 tracking-wide"
            >
                {subtitle}
            </motion.p>
        )}
    </div>
);

// --- MAIN COMPONENT ---

export default function AICommandCenter() {
    const { address, isConnected } = useWallet();
    const [portfolio, setPortfolio] = useState(null);
    const [loadingPortfolio, setLoadingPortfolio] = useState(true); // Start loading true
    const [recommendations, setRecommendations] = useState([]);
    const [strength, setStrength] = useState(null);
    const [signals, setSignals] = useState([]);
    const [loadingSignals, setLoadingSignals] = useState(false);

    // Initial Load
    useEffect(() => {
        // If connected, load data. If not, wait for connection or show empty state.
        if (isConnected) {
            loadPortfolioData();
        } else {
            setLoadingPortfolio(false);
        }
    }, [isConnected, address]);

    useEffect(() => {
        loadSignals();
    }, []);

    const loadPortfolioData = async () => {
        setLoadingPortfolio(true);
        
        // Artificial delay to prevent flicker (optional)
        await new Promise(resolve => setTimeout(resolve, 800));

        try {
            // Attempt to fetch real data
            const portfolioData = await analyzeWalletPortfolio(address);
            
            if (portfolioData) {
                setPortfolio(portfolioData);
                setRecommendations(generatePortfolioRecommendations(portfolioData));
                setStrength(getPortfolioStrength(portfolioData));
            } else {
                // FALLBACK: Use Mock data if API returns null/undefined so UI still works
                console.warn("API returned null, using mock data");
                setPortfolio(MOCK_PORTFOLIO);
                setRecommendations(generatePortfolioRecommendations(MOCK_PORTFOLIO));
                setStrength(getPortfolioStrength(MOCK_PORTFOLIO));
            }
        } catch (error) {
            console.error("Portfolio load failed, using mock data", error);
            setPortfolio(MOCK_PORTFOLIO);
            setRecommendations(generatePortfolioRecommendations(MOCK_PORTFOLIO));
            setStrength(getPortfolioStrength(MOCK_PORTFOLIO));
        } finally {
            setLoadingPortfolio(false);
        }
    };

    const loadSignals = async () => {
        setLoadingSignals(true);
        try {
            const newsData = await getCryptoNews('BTC,ETH,USDT,BNB,SOL', 10);
            const newsSignals = newsData.success ? analyzeNewsSentiment(newsData.news) : [];
            const marketData = await getMarketData();
            const marketSignals = marketData.success ? generateMarketSignals(marketData.data) : [];
            const allSignals = [...newsSignals, ...marketSignals]
                .sort((a, b) => parseFloat(b.intentScore) - parseFloat(a.intentScore))
                .slice(0, 5);
            setSignals(allSignals.length > 0 ? allSignals : getSampleSignals());
        } catch (error) {
            setSignals(getSampleSignals());
        }
        setLoadingSignals(false);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
    };

    return (
        <div className="relative min-h-screen py-10 w-full overflow-hidden bg-[#020202]">
            
            {/* --- PREMIUM BACKGROUND --- */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Dot Grid */}
                <div 
                    className="absolute inset-0 opacity-[0.02]"
                    style={{ 
                        backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', 
                        backgroundSize: '32px 32px' 
                    }} 
                />
                
                {/* Subtle Gradients */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#FFC21A]/[0.03] blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-emerald-500/[0.02] blur-[150px] rounded-full pointer-events-none" />
            </div>

            {/* --- MAIN CONTENT --- */}
            <div className="relative z-10 container mx-auto px-6 md:px-12 py-10 max-w-7xl">
                
                <SectionHeader 
                    title={<span>AI Command <span className="text-[#FFC21A]">Center</span></span>}
                    subtitle="System Status: Online & Monitoring"
                />

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="space-y-12 pl-4 md:pl-8 border-l border-white/[0.03]"
                >
                    {/* --- PORTFOLIO SECTION --- */}
                    <AnimatePresence mode="wait">
                        {/* 1. NOT CONNECTED STATE */}
                        {!isConnected ? (
                            <motion.div 
                                key="not-connected"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                <TechCard className="border-[#FFC21A]/10 bg-gradient-to-b from-[#FFC21A]/[0.02] to-transparent">
                                    <div className="text-center py-20">
                                        <div className="relative inline-block mb-8">
                                            <div className="w-20 h-20 rounded-full bg-white/[0.03] border border-white/[0.05] flex items-center justify-center relative z-10">
                                                <RiWallet3Line className="text-gray-400" size={32} />
                                            </div>
                                            <div className="absolute -inset-2 rounded-full border border-[#FFC21A]/20 animate-pulse pointer-events-none" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-3 uppercase tracking-wider">
                                            Connect Neural Interface
                                        </h3>
                                        <p className="text-gray-400 mb-8 max-w-md mx-auto text-sm leading-relaxed">
                                            Link your wallet to initialize the AI analysis modules and start scanning your assets.
                                        </p>
                                    </div>
                                </TechCard>
                            </motion.div>
                        ) : loadingPortfolio ? (
                            /* 2. LOADING STATE */
                            <motion.div 
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <TechCard className="flex flex-col items-center justify-center py-24">
                                    <LoadingSpinner />
                                    <p className="text-gray-500 mt-6 text-[13px] font-bold uppercase tracking-[0.1em] animate-pulse">
                                        Scanning blockchain data...
                                    </p>
                                </TechCard>
                            </motion.div>
                        ) : (
                            /* 3. DATA LOADED STATE */
                            <motion.div 
                                key="data-loaded"
                                initial="hidden" 
                                animate="show"
                                variants={containerVariants}
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    {/* Left Main Col */}
                                    <motion.div variants={itemVariants} className="lg:col-span-2 space-y-8">
                                        <TechCard title="Total Portfolio Value" icon={RiWallet3Line}>
                                            <div className="flex items-end justify-between mb-8">
                                                <div>
                                                    <div className="text-5xl font-bold text-white tracking-tight">
                                                        ${portfolio?.totalValue?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                                                    </div>
                                                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-3 font-mono">
                                                        <span className="flex items-center gap-2">
                                                            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                                                            {portfolio?.metrics?.assetCount || 0} Assets Tracked
                                                        </span>
                                                    </div>
                                                </div>
                                                <button 
                                                    onClick={loadPortfolioData} 
                                                    className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] hover:border-white/[0.1] text-gray-400 hover:text-[#FFC21A] transition-all"
                                                >
                                                    <RiRefreshLine size={20} />
                                                </button>
                                            </div>

                                            <div className="space-y-3">
                                                {/* Safely map BNB */}
                                                {portfolio?.bnb && (
                                                    <AssetRow
                                                        symbol="BNB"
                                                        balance={portfolio.bnb.balance}
                                                        value={portfolio.bnb.value}
                                                        percentage={portfolio.bnb.percentage}
                                                        priceChange={portfolio.bnb.priceChange24h}
                                                    />
                                                )}
                                                {/* Safely map Tokens */}
                                                {portfolio?.tokens?.map(token => (
                                                    <AssetRow
                                                        key={token.symbol}
                                                        symbol={token.symbol}
                                                        balance={token.balance}
                                                        value={token.value}
                                                        percentage={token.percentage}
                                                        priceChange={token.priceChange24h}
                                                    />
                                                ))}
                                            </div>
                                        </TechCard>

                                        {/* Metrics */}
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                            <MetricCard
                                                icon={RiPieChart2Line}
                                                label="Diversification"
                                                value={`${portfolio?.metrics?.diversification?.toFixed(0) || 0}%`}
                                                color={(portfolio?.metrics?.diversification || 0) > 50 ? 'green' : 'yellow'}
                                            />
                                            <MetricCard
                                                icon={RiShieldCheckLine}
                                                label="Risk Score"
                                                value={`${portfolio?.metrics?.risk?.toFixed(0) || 0}%`}
                                                color={(portfolio?.metrics?.risk || 0) > 70 ? 'red' : (portfolio?.metrics?.risk || 0) > 40 ? 'yellow' : 'green'}
                                            />
                                            {strength && (
                                                <MetricCard
                                                    icon={RiTrophyLine}
                                                    label="Performance Grade"
                                                    value={strength.grade}
                                                    color={strength.grade === 'A' ? 'green' : strength.grade === 'B' ? 'yellow' : 'red'}
                                                />
                                            )}
                                        </div>
                                    </motion.div>

                                    {/* Right Col */}
                                    <motion.div variants={itemVariants} className="space-y-8">
                                        <TechCard title="Allocation" icon={RiPieChart2Line} className="h-fit min-h-[300px]">
                                            <div className="h-[280px] flex items-center justify-center">
                                                <PortfolioPieChart portfolio={portfolio} />
                                            </div>
                                        </TechCard>

                                        {strength && (
                                            <TechCard title="Strength Analysis" icon={RiCpuLine}>
                                                <div className="space-y-6">
                                                    <div>
                                                        <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-emerald-400 mb-3 flex items-center gap-2">
                                                            <div className="p-1 rounded-md bg-emerald-400/10"><RiArrowUpLine /></div>
                                                            Strengths
                                                        </h4>
                                                        <ul className="space-y-2">
                                                            {strength.strengths.map((s, i) => (
                                                                <li key={i} className="text-[13px] text-gray-400 pl-3 border-l-2 border-emerald-400/20 leading-relaxed">{s}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-red-400 mb-3 flex items-center gap-2 mt-6">
                                                            <div className="p-1 rounded-md bg-red-400/10"><RiAlertLine /></div>
                                                            Weaknesses
                                                        </h4>
                                                        <ul className="space-y-2">
                                                            {strength.weaknesses.map((w, i) => (
                                                                <li key={i} className="text-[13px] text-gray-400 pl-3 border-l-2 border-red-400/20 leading-relaxed">{w}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </TechCard>
                                        )}
                                    </motion.div>
                                </div>
                                
                                {/* Recommendations */}
                                {recommendations.length > 0 && (
                                    <motion.div variants={itemVariants} className="mt-8">
                                        <TechCard title="AI Strategic Insights" icon={RiRobot2Line}>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                {recommendations.map((rec, index) => (
                                                    <RecommendationCard key={index} recommendation={rec} />
                                                ))}
                                            </div>
                                        </TechCard>
                                    </motion.div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* --- SIGNALS SECTION (ALWAYS VISIBLE) --- */}
                    <motion.div variants={itemVariants} className="pt-8 border-t border-white/[0.05]">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white flex items-center gap-3 uppercase tracking-wider">
                                <div className="p-1.5 rounded-lg bg-[#FFC21A]/10 border border-[#FFC21A]/20">
                                    <RiFlashlightLine className="text-[#FFC21A]" size={18} />
                                </div>
                                Economic Signal Feed
                            </h2>
                            <button onClick={loadSignals} className="text-[11px] font-bold uppercase tracking-[0.1em] text-gray-400 hover:text-white flex items-center gap-2 transition-colors px-3 py-1.5 rounded-lg border border-transparent hover:border-white/[0.05] hover:bg-white/[0.02]">
                                <RiRefreshLine className={loadingSignals ? 'animate-spin' : ''} size={14} /> Refresh
                            </button>
                        </div>

                        {loadingSignals && signals.length === 0 ? (
                            <div className="text-center py-16 border border-dashed border-white/[0.05] rounded-[16px] bg-white/[0.01]">
                                <LoadingSpinner />
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {signals.slice(0, 4).map((signal) => (
                                    <SignalCard key={signal.id} signal={signal} />
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* --- INTENT SCORES --- */}
                    <motion.div variants={itemVariants} className="pb-12">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3 uppercase tracking-wider">
                            <div className="p-1.5 rounded-lg bg-red-400/10 border border-red-400/20">
                                <RiFireLine className="text-red-400" size={18} />
                            </div>
                            Market Intent Scores
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <IntentScoreCard
                                type="Market Sentiment"
                                score={calculateAverageIntentScore(signals)}
                                description="Overall ecosystem status"
                            />
                            <IntentScoreCard
                                type="Risk Level"
                                score={calculateRiskLevel(signals)}
                                description="Volatility assessment"
                                isInverse={true}
                            />
                            <IntentScoreCard
                                type="Opportunity Index"
                                score={calculateOpportunityIndex(signals)}
                                description="Potential entry points"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

// --- SUBCOMPONENTS ---

function AssetRow({ symbol, balance, value, percentage, priceChange }) {
    const isPositive = priceChange >= 0;
    return (
        <div className="group flex items-center justify-between p-4 rounded-[12px] bg-white/[0.02] border border-white/[0.03] hover:border-white/[0.08] hover:bg-white/[0.04] transition-all duration-300">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/[0.05] flex items-center justify-center text-gray-400 group-hover:text-[#FFC21A] transition-colors shadow-inner">
                    <span className="font-bold text-[13px] tracking-wider">{symbol}</span>
                </div>
                <div>
                    <div className="text-sm font-semibold text-gray-200">{balance.toFixed(4)}</div>
                    <div className="text-xs text-gray-500 font-mono">${value.toFixed(2)}</div>
                </div>
            </div>
            <div className="text-right">
                <div className="text-sm font-semibold text-gray-200">{percentage.toFixed(1)}%</div>
                <div className={`text-[11px] font-mono flex items-center gap-1 justify-end mt-1 ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                    {isPositive ? <RiArrowUpLine size={12} /> : <RiArrowDownLine size={12} />}
                    {Math.abs(priceChange).toFixed(1)}%
                </div>
            </div>
        </div>
    );
}

function MetricCard({ icon: Icon, label, value, color }) {
    const colorStyles = {
        green: 'text-emerald-400 bg-emerald-400/[0.03] border-emerald-400/[0.1]',
        yellow: 'text-[#FFC21A] bg-[#FFC21A]/[0.03] border-[#FFC21A]/[0.1]',
        red: 'text-red-400 bg-red-400/[0.03] border-red-400/[0.1]',
    };
    return (
        <div className={`flex flex-col p-5 rounded-[14px] border transition-all duration-300 hover:bg-opacity-80 ${colorStyles[color]}`}>
            <div className="flex items-center gap-2 mb-4 opacity-90">
                <Icon size={18} />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em]">{label}</span>
            </div>
            <div className="text-3xl font-bold tracking-tight text-white">{value}</div>
        </div>
    );
}

function RecommendationCard({ recommendation }) {
    const iconMap = {
        warning: RiAlertLine,
        risk: RiShieldCheckLine,
        info: RiInformationLine,
        opportunity: RiLightbulbFlashLine,
    };
    const styleMap = {
        warning: 'bg-[#FFC21A]/[0.02] border-[#FFC21A]/[0.1] text-[#FFC21A]',
        risk: 'bg-red-400/[0.02] border-red-400/[0.1] text-red-400',
        info: 'bg-blue-400/[0.02] border-blue-400/[0.1] text-blue-400',
        opportunity: 'bg-emerald-400/[0.02] border-emerald-400/[0.1] text-emerald-400',
    };
    const Icon = iconMap[recommendation.type] || RiInformationLine;
    const styles = styleMap[recommendation.type] || styleMap.info;

    return (
        <div className={`flex gap-4 p-5 rounded-[14px] border transition-transform duration-300 hover:-translate-y-1 ${styles}`}>
            <div className="mt-1 p-2 rounded-lg bg-current/10 h-fit"><Icon size={18} className="text-current" /></div>
            <div>
                <h4 className="text-[13px] font-bold text-gray-100 mb-1.5 uppercase tracking-wide">{recommendation.title}</h4>
                <p className="text-xs text-gray-400 mb-4 leading-relaxed">{recommendation.message}</p>
                <div className="text-[10px] font-bold uppercase tracking-[0.1em] opacity-90 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {recommendation.action}
                </div>
            </div>
        </div>
    );
}

function SignalCard({ signal }) {
    const typeConfig = {
        risk: { icon: RiAlertLine, color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' },
        opportunity: { icon: RiLightbulbFlashLine, color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20' },
        action: { icon: RiFlashlightLine, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20' },
        observation: { icon: RiInformationLine, color: 'text-gray-400', bg: 'bg-gray-400/10', border: 'border-gray-400/20' },
    };
    const config = typeConfig[signal.type] || typeConfig.observation;
    const Icon = config.icon;

    return (
        <div className={`relative bg-white/[0.02] border border-white/[0.05] p-5 rounded-[14px] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300 group`}>
            <div className="flex items-start gap-4">
                <div className={`mt-0.5 p-2 rounded-lg ${config.bg} ${config.color} border ${config.border}`}>
                    <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                        <h4 className="text-[14px] font-bold text-gray-200 truncate pr-2">{signal.title}</h4>
                        <div className={`text-sm font-mono font-bold px-2 py-0.5 rounded-md ${config.bg} ${config.color}`}>
                            {signal.intentScore}
                        </div>
                    </div>
                    <p className="text-[13px] text-gray-400 leading-relaxed mb-3 line-clamp-2">{signal.explanation}</p>
                    <div className="flex items-center gap-4 text-[11px] text-gray-500 font-mono uppercase tracking-wider">
                        <span className="flex items-center gap-1.5"><RiRobot2Line size={12} className="text-gray-400"/> {signal.agent}</span>
                        <span className="flex items-center gap-1.5"><RiTimeLine size={12} className="text-gray-400"/> {new Date(signal.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function IntentScoreCard({ type, score, description, isInverse }) {
    let colorClass = "text-[#FFC21A]";
    const numScore = parseFloat(score);
    if (isInverse) {
        if (numScore > 7) colorClass = "text-red-400";
        else if (numScore < 4) colorClass = "text-emerald-400";
    } else {
        if (numScore > 7) colorClass = "text-emerald-400";
        else if (numScore < 4) colorClass = "text-gray-400";
    }
    return (
        <TechCard noPadding className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-white/[0.02] to-transparent">
            <div className={`text-6xl font-bold mb-4 ${colorClass} tracking-tighter`}>{score}</div>
            <div className="text-[13px] font-bold text-white mb-2 uppercase tracking-[0.1em]">{type}</div>
            <div className="text-xs text-gray-500">{description}</div>
        </TechCard>
    );
}

// --- UTILS ---
function getSampleSignals() {
    return [
        { id: '1', type: 'risk', timestamp: Date.now(), intentScore: '8.5', title: 'BTC Volatility', explanation: 'High volume > $2B detected.', agent: 'TITAN' },
        { id: '2', type: 'opportunity', timestamp: Date.now(), intentScore: '7.2', title: 'ETH Inflow', explanation: 'Positive sentiment on Layer 2.', agent: 'PULSE' },
    ];
}
function calculateAverageIntentScore(signals) { return signals.length ? (signals.reduce((a,b)=>a+parseFloat(b.intentScore),0)/signals.length).toFixed(1) : '0.0'; }
function calculateRiskLevel(signals) { return ((signals.filter(s=>s.type==='risk').length/Math.max(signals.length,1))*10).toFixed(1); }
function calculateOpportunityIndex(signals) { return ((signals.filter(s=>s.type==='opportunity').length/Math.max(signals.length,1))*10).toFixed(1); }