import { Link } from 'react-router-dom'
import { Command, ArrowRight } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

// Sections
import Dashboard from '../components/Dashboard'
import ChatBot from '../components/ChatBot'
import CommunityPage from './CommunityPage'
import GovernmentSchemes from '../components/GovernmentSchemes'

const HomePage = () => {
    const { user } = useAuth()
    return (
        <div id="home" className="relative bg-white dark:bg-black overflow-x-hidden min-h-screen text-slate-600 dark:text-slate-300 font-sans">

            {/* --- HERO SECTION --- */}
            <section className="relative h-screen flex flex-col justify-center overflow-hidden">

                <div className="absolute inset-0 z-0 overflow-hidden">
                    <img
                        src="/hero-bg2.jpg"
                        alt="AgriCore Field Analytics"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Main Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">

                        <div className="pb-20">
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1] mb-0 text-white">
                                The Most <span className="italic font-light">Powerful</span> <br />
                                Field Analytics <br />
                                Platform For <br />
                                Crop Insights
                            </h1>
                        </div>

                        <div className="flex flex-col items-start lg:items-end lg:text-right pb-10">
                            <div className="max-w-md lg:ml-auto">
                                <p className="text-base md:text-lg text-slate-100 leading-relaxed font-light mb-10">
                                    AgriCore integrates high-precision satellite telemetry and drone intelligence into a single intuitive interface.
                                    Optimize your yields with real-time field data and advanced predictive analytics.
                                </p>
                                <div className="flex flex-wrap items-center justify-start lg:justify-end gap-4">
                                    {!user ? (
                                        <>
                                            <Link to="/signup" className="ai-btn-primary px-10 py-4 rounded-full relative overflow-hidden group">
                                                <span className="relative z-10 text-white">Start Free Trial</span>
                                            </Link>
                                            <Link to="/login" className="px-10 py-4 rounded-full border-2 border-white/50 bg-white/10 text-white hover:bg-white hover:text-black transition-all duration-300 font-bold backdrop-blur-sm relative overflow-hidden">
                                                <span className="relative z-10">Sign In</span>
                                            </Link>
                                        </>
                                    ) : (
                                        <>
                                            <Link to="/dashboard" className="ai-btn-primary px-10 py-4 rounded-full relative overflow-hidden group">
                                                <span className="relative z-10 text-white">Go to Dashboard</span>
                                            </Link>
                                            <Link to="/chat" className="px-10 py-4 rounded-full border-2 border-white/50 bg-white/10 text-white hover:bg-white hover:text-black transition-all duration-300 font-bold backdrop-blur-sm relative overflow-hidden">
                                                <span className="relative z-10">Consult Assistant</span>
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- PLATFORM ECOSYSTEM --- */}
            <div className="relative z-10 bg-white dark:bg-black">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-gray-700 to-transparent"></div>

                {/* Dashboard: Data Hub */}
                <div id="dashboard" className="py-20 scroll-mt-20">

                    <Dashboard />
                </div>

                {/* Assistant: AI Interface */}
                <div id="ai-assistant" className="h-screen border-y border-slate-100 dark:border-gray-800 bg-white dark:bg-black scroll-mt-20 overflow-hidden relative flex items-center py-8">
                    <div className="max-w-[1400px] mx-auto px-8 relative z-10 w-full">
                        <div className="grid lg:grid-cols-2 gap-20 items-center">
                            {/* Left: Content */}
                            <div className="max-w-2xl">
                                <span className="text-ai-primary font-bold text-xs uppercase tracking-[0.2em] block mb-3">AI Powered</span>
                                <h2 className="text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-slate-800 dark:text-gray-100 mb-6 leading-tight">
                                    Intelligent <br />
                                    <span className="italic font-light">Assistant</span>
                                </h2>
                                <p className="text-slate-500 dark:text-gray-400 text-lg md:text-xl font-light leading-relaxed mb-8">
                                    AgriCore’s AI helps farmers take the right decisions on time.
                                    It uses crop data, weather information, and expert farming knowledge to give simple and clear guidance.
                                    Farmers can easily understand when to water crops, identify problems early, and protect their fields from diseases and pests.
                                    This helps reduce losses and improve overall crop yield.
                                </p>
                                <div className="flex gap-4">
                                    <Link to="/chat" className="ai-btn-primary px-10 py-4 text-base rounded-full relative overflow-hidden group">
                                        <span className="relative z-10 text-white">Open Assistant</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Right: Exact Photo */}
                            <div className="relative group flex justify-end">
                                <div className="absolute -inset-6 bg-ai-primary/5 rounded-[3rem] blur-3xl group-hover:bg-ai-primary/10 transition-all duration-700"></div>
                                <img
                                    src="/assistant-drone.jpg"
                                    alt="AI Drone Tech"
                                    className="relative w-full aspect-square max-h-[550px] object-cover rounded-[3rem] shadow-2xl border border-white dark:border-gray-800"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Community: Network Hub */}
                <div id="community" className="min-h-screen py-24 scroll-mt-20 relative flex items-center overflow-hidden">

                    {/* Background Image with Cinematic Overlay */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src="/farmer-handshake.jpg"
                            alt="Farmer Community"
                            className="w-full h-full object-cover scale-105"
                        />
                        <div className="absolute inset-0 bg-black/70"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
                    </div>

                    <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
                        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                            {/* Left: Content & Actions */}
                            <div className="space-y-10">
                                <div className="space-y-6">
                                    <span className="text-ai-primary font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-2">
                                        <div className="w-8 h-[1px] bg-ai-primary"></div>
                                        Global Network
                                    </span>
                                    <h2 className="text-5xl md:text-7xl font-medium tracking-tighter text-white leading-[0.9]">
                                        Farmer <br />
                                        <span className="italic font-light text-slate-500">Community</span>
                                    </h2>
                                    <p className="text-slate-400 text-lg font-light leading-relaxed max-w-lg border-l border-white/10 pl-6">
                                        Join 12,000+ farmers in a collaborative ecosystem. Share crop insights, identify diseases early with peer support, and get verified solutions from agricultural experts.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <Link to="/raise-problem" className="group block p-1 rounded-full bg-gradient-to-r from-ai-primary/50 to-emerald-600/50 hover:from-ai-primary hover:to-emerald-500 transition-all duration-300">
                                        <div className="bg-[#050505] rounded-full px-8 py-5 flex items-center justify-between group-hover:bg-black/80 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-ai-primary/10 flex items-center justify-center text-ai-primary group-hover:scale-110 transition-transform">
                                                    <Command size={20} />
                                                </div>
                                                <div className="text-left">
                                                    <div className="text-white text-sm font-bold uppercase tracking-wider">Raise a Problem</div>
                                                    <div className="text-slate-500 text-[10px] font-medium tracking-widest">GET EXPERT HELP</div>
                                                </div>
                                            </div>
                                            <ArrowRight className="text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" size={20} />
                                        </div>
                                    </Link>

                                    <Link to="/solve-problems" className="group block p-1 rounded-full border border-white/10 hover:border-white/30 transition-all duration-300">
                                        <div className="rounded-full px-8 py-5 flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 group-hover:scale-110 transition-transform">
                                                    <Command size={20} />
                                                </div>
                                                <div className="text-left">
                                                    <div className="text-slate-200 text-sm font-bold uppercase tracking-wider">Solve Problems</div>
                                                    <div className="text-slate-500 text-[10px] font-medium tracking-widest">CONTRIBUTE KNOWLEDGE</div>
                                                </div>
                                            </div>
                                            <ArrowRight className="text-slate-600 group-hover:text-white transition-colors" size={20} />
                                        </div>
                                    </Link>
                                </div>
                            </div>

                            {/* Right: Visual Grid of Features */}
                            <div className="relative">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-4 pt-12">
                                        <div className="bg-[#111] border border-white/5 rounded-3xl p-6 space-y-4 hover:border-ai-primary/30 transition-colors group">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-900/20 to-black border border-white/5 flex items-center justify-center text-emerald-400 group-hover:text-white transition-colors">
                                                <Command size={24} />
                                            </div>
                                            <h3 className="text-white font-bold text-lg leading-tight">Disease Alerts</h3>
                                            <p className="text-slate-500 text-xs leading-relaxed">Early warning system for local crop diseases reported by nearby farmers.</p>
                                        </div>
                                        <div className="bg-[#111] border border-white/5 rounded-3xl p-6 space-y-4 hover:border-ai-primary/30 transition-colors group">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-900/20 to-black border border-white/5 flex items-center justify-center text-yellow-400 group-hover:text-white transition-colors">
                                                <Command size={24} />
                                            </div>
                                            <h3 className="text-white font-bold text-lg leading-tight">Market Rates</h3>
                                            <p className="text-slate-500 text-xs leading-relaxed">Crowdsourced mandi prices updated daily by the community.</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="bg-[#111] border border-white/5 rounded-3xl p-6 space-y-4 hover:border-ai-primary/30 transition-colors group">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-900/20 to-black border border-white/5 flex items-center justify-center text-blue-400 group-hover:text-white transition-colors">
                                                <Command size={24} />
                                            </div>
                                            <h3 className="text-white font-bold text-lg leading-tight">Expert Advice</h3>
                                            <p className="text-slate-500 text-xs leading-relaxed">Get solutions from verified agronomists and experienced farmers.</p>
                                        </div>
                                        <div className="bg-ai-primary rounded-3xl p-6 space-y-4 relative overflow-hidden group">
                                            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
                                            <div className="relative z-10">
                                                <h3 className="text-white font-black text-2xl leading-none uppercase italic tracking-tighter mb-2">12k+</h3>
                                                <p className="text-emerald-900 font-bold text-xs uppercase tracking-wider">Active Members</p>
                                            </div>
                                            <div className="mt-8 flex -space-x-3">
                                                {[1, 2, 3, 4].map(i => (
                                                    <div key={i} className="w-8 h-8 rounded-full bg-emerald-800 border-2 border-ai-primary"></div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Schemes: Resource Center (Redesigned) */}
                <div id="schemes" className="min-h-screen py-24 scroll-mt-20 relative bg-slate-50 dark:bg-[#050505] border-t border-slate-200 dark:border-white/5 flex flex-col justify-center">

                    {/* Decorative Background */}
                    <div className="absolute top-1/4 left-0 w-full h-[500px] bg-gradient-to-r from-ai-primary/5 via-transparent to-blue-900/10 blur-[100px] pointer-events-none"></div>

                    <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col gap-16 h-full">

                        {/* Header */}
                        <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-slate-200 dark:border-white/10 pb-8">
                            <div className="space-y-4 max-w-2xl">
                                <span className="text-ai-primary font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-2">
                                    <div className="w-8 h-[1px] bg-ai-primary"></div>
                                    Strategic Support
                                </span>
                                <h2 className="text-5xl md:text-7xl font-medium tracking-tighter text-slate-800 dark:text-white leading-none">
                                    Government <br />
                                    <span className="italic font-light text-slate-400 dark:text-slate-500">Schemes</span>
                                </h2>
                                <p className="text-slate-500 dark:text-slate-400 text-lg font-light leading-relaxed pt-2">
                                    Access verified financial support, insurance protocols, and infrastructure grants designed to scale your agricultural operations.
                                </p>
                            </div>

                            <Link
                                to="/schemes"
                                className="group flex items-center gap-3 px-8 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full hover:bg-slate-50 dark:hover:bg-white text-slate-700 dark:text-white dark:hover:text-black transition-all duration-300"
                            >
                                <span className="text-sm font-bold uppercase tracking-widest relative z-10">View All Protocols</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        {/* Content Grid Wrapper - Passing dark mode context implicitly via styling */}
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-b from-transparent via-slate-200/30 dark:via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none"></div>
                            <GovernmentSchemes limit={8} />
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <footer className="py-16 border-t border-slate-200 dark:border-gray-800">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-16">
                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <Command className="w-10 h-10 text-ai-primary p-2 border border-ai-primary/20 dark:border-ai-primary/30 rounded-xl" />
                                    <span className="text-3xl font-black tracking-tighter uppercase italic text-slate-800 dark:text-gray-100">
                                        AGRI<span className="text-ai-primary">CORE</span>
                                    </span>
                                </div>
                                <p className="text-slate-400 dark:text-gray-500 max-w-xs text-sm font-light leading-relaxed">
                                    The definitive operating system for high-performance agriculture. Scale precision with AgriCore.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-20">
                                {[
                                    { title: 'Core', items: ['Dashboard', 'Assistant', 'Diagnostics'] },
                                    { title: 'Ecosystem', items: ['Community', 'Network', 'Schemes'] },
                                    { title: 'Technical', items: ['API Access', 'Field Protocols', 'Sensors'] },
                                    { title: 'Company', items: ['System Status', 'Privacy', 'Contact'] }
                                ].map((group, i) => (
                                    <div key={i} className="space-y-4">
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-800/60 dark:text-gray-400">{group.title}</h4>
                                        <ul className="space-y-2">
                                            {group.items.map(item => (
                                                <li key={item}><a href="#" className="text-sm text-slate-400 dark:text-gray-500 hover:text-ai-primary transition-colors">{item}</a></li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-16 pt-8 border-t border-slate-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
                            <p className="text-[10px] font-medium text-slate-400 dark:text-gray-500 uppercase tracking-[0.2em]">
                                © 2026 AGRI CORE ANALYTICS. ALL RIGHTS RESERVED.
                            </p>
                            <div className="flex gap-8 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-[0.2em]">
                                <a href="#" className="hover:text-slate-800 dark:hover:text-gray-300 transition-colors">Security</a>
                                <a href="#" className="hover:text-slate-800 dark:hover:text-gray-300 transition-colors">Terms of Use</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    )
}

export default HomePage
