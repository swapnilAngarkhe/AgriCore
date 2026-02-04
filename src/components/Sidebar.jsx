import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import {
    MessageSquare,
    Users,
    FileCode,
    PieChart,
    User,
    Settings,
    ChevronDown,
    ChevronRight,
    Plus,
    History,
    Activity,
    PlusCircle,
    Zap,
    Leaf,
    Radar,
    Home
} from 'lucide-react'

const Sidebar = ({ isOpen }) => {
    const location = useLocation()
    const isHome = location.pathname === '/'

    const [expandedSections, setExpandedSections] = useState({
        main: true,
        predictions: true,
        'farmers-community': true,
        account: false
    })

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }))
    }

    const isActive = (path) => location.pathname === path

    const menuSections = [
        {
            id: 'main',
            title: 'Core System',
            items: [
                { path: '/', label: 'Home', icon: Home, id: 'home' },
                { path: '/chat', label: 'AI Assistant', icon: MessageSquare, id: 'ai-assistant' },
                { path: '/chat/history', label: 'Chat History', icon: History },
                { path: '/schemes', label: 'Gov Schemes', icon: FileCode, id: 'schemes' }
            ]
        },
        {
            id: 'predictions',
            title: 'AI Predictions',
            items: [
                { path: '/disease/rice', label: 'Rice Predictions', icon: Radar },
                { path: '/disease/wheat', label: 'Wheat Predictions', icon: Radar },
                { path: '/disease/corn', label: 'Corn Predictions', icon: Radar },
                { path: '/disease/potato', label: 'Potato Predictions', icon: Radar },
                { path: '/disease/sugarcane', label: 'Sugarcane Predictions', icon: Radar }
            ]
        },
        {
            id: 'farmers-community',
            title: 'Global Network',
            items: [
                { path: '/raise-problem', label: 'Raise Issue', icon: PlusCircle, id: 'raise-problem' },
                { path: '/solve-problems', label: 'Community Feed', icon: Users, id: 'solve-problems' }
            ]
        },
        {
            id: 'account',
            title: 'User Protocol',
            items: [
                { path: '/profile', label: 'Profile', icon: User },
                { path: '/settings', label: 'Settings', icon: Settings }
            ]
        }
    ]

    const handleNavClick = (e, item) => {
        // Reset chat session if New Chat is clicked
        if (item.label === 'Chat History' && location.pathname === '/chat') {
            e.preventDefault()
            window.location.href = '/chat'
            return
        }

        if (isHome && item.id) {
            const element = document.getElementById(item.id)
            if (element) {
                e.preventDefault()
                element.scrollIntoView({ behavior: 'smooth' })
                window.history.pushState(null, '', `/#${item.id}`)
            }
        }
    }

    return (
        <aside
            className={`
                fixed top-0 left-0 h-screen
                bg-white/90 dark:bg-[#050505]/90 backdrop-blur-xl border-r border-slate-200 dark:border-white/5
                transition-all duration-500 cubic-bezier(0.22, 1, 0.36, 1) z-[90]
                shadow-[10px_0_30px_-10px_rgba(0,0,0,0.1)] dark:shadow-[10px_0_30px_-10px_rgba(0,0,0,0.5)]
                ${isOpen ? 'w-[300px] opacity-100 translate-x-0' : 'w-0 opacity-0 -translate-x-10 pointer-events-none'}
            `}
        >
            {/* Tech Decoration: Top Border Gradient */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-ai-primary/50 to-transparent opacity-50"></div>

            <div className="h-full flex flex-col pt-24 pb-6 px-6 overflow-hidden relative">



                {/* Navigation Tree */}
                <nav className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar relative z-10">
                    {menuSections.map((section) => (
                        <div key={section.id} className="relative group mb-4">

                            {/* Section Header (Terminal Style) */}
                            <button
                                onClick={() => toggleSection(section.id)}
                                className={`
                                    w-full flex items-center justify-between py-2 px-3 rounded-lg transition-all duration-300 border border-transparent
                                    ${expandedSections[section.id]
                                        ? 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-900 dark:text-white'
                                        : 'hover:bg-slate-50 dark:hover:bg-white/5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}
                                `}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-ai-primary/60 font-mono text-[10px]">&gt;_</span>
                                    <span className={`text-[11px] font-mono font-bold tracking-[0.1em] uppercase ${expandedSections[section.id] ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
                                        {section.title}
                                    </span>
                                </div>
                                <div className={`w-1.5 h-1.5 border-r border-b border-current transition-transform duration-300 ${expandedSections[section.id] ? 'rotate-45 mb-1 text-ai-primary' : '-rotate-45 mt-1 opacity-50'}`}></div>
                            </button>

                            {/* Circuit Tree */}
                            <div
                                className={`
                                    relative pl-0 overflow-hidden transition-all duration-500 ease-in-out
                                    ${expandedSections[section.id] ? 'max-h-[800px] opacity-100 mt-2' : 'max-h-0 opacity-0'}
                                `}
                            >
                                <div className="flex flex-col relative py-1">
                                    {section.items.map((item, idx) => {
                                        const isLast = idx === section.items.length - 1
                                        return (
                                            <Link
                                                key={item.path}
                                                to={item.path}
                                                onClick={(e) => handleNavClick(e, item)}
                                                className="relative flex items-center group/item pl-[3rem] pr-2 py-1.5"
                                            >
                                                {/* Circuit Line Logic */}

                                                {/* Vertical Trace */}
                                                <div className={`absolute left-[1.6rem] w-[1px] bg-slate-200 dark:bg-white/10 group-hover/item:bg-ai-primary/50 transition-colors ${isLast ? 'top-0 h-[50%]' : 'top-0 bottom-0'}`}></div>

                                                {/* Horizontal Trace */}
                                                <div className="absolute left-[1.6rem] top-1/2 w-[1.4rem] h-[1px] bg-slate-200 dark:bg-white/10 group-hover/item:bg-ai-primary/50 transition-colors"></div>

                                                {/* Node Dot (The "Joint") */}
                                                <div className="absolute left-[calc(1.6rem-2px)] top-[calc(50%-2.5px)] w-[5px] h-[5px] rounded-full bg-white dark:bg-[#111] border border-slate-300 dark:border-white/20 group-hover/item:border-ai-primary group-hover/item:bg-ai-primary z-10 transition-colors"></div>

                                                {/* Active/Content Item */}
                                                <div className={`
                                                    relative w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-medium transition-all duration-200 border
                                                    ${isActive(item.path)
                                                        ? 'bg-ai-primary/10 border-ai-primary/30 text-ai-primary shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]'
                                                        : 'bg-transparent border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'
                                                    }
                                                `}>
                                                    {/* Icon with slight glow if active */}
                                                    <item.icon
                                                        size={14}
                                                        className={`transition-colors ${isActive(item.path) ? 'text-ai-primary drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'text-slate-400 dark:text-slate-600 group-hover/item:text-slate-600 dark:group-hover/item:text-slate-400'}`}
                                                    />
                                                    <span className="tracking-wide">{item.label}</span>

                                                    {/* Active Indicator Dot on right */}
                                                    {isActive(item.path) && (
                                                        <div className="ml-auto w-1 h-1 bg-ai-primary rounded-full shadow-[0_0_5px_theme(colors.ai.primary)]"></div>
                                                    )}
                                                </div>
                                            </Link>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    ))}
                </nav>


            </div>

            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 2px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #cbd5e1;
                    border-radius: 10px;
                }
                :global(.dark) .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #333;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #94a3b8;
                }
                :global(.dark) .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #10B981;
                }
            `}</style>
        </aside>
    )
}

export default Sidebar
