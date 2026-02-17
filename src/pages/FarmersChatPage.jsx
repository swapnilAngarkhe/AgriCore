import { useState, useEffect, useRef } from 'react'
import {
    Send,
    Mic,
    Sparkles,
    Bot,
    User,
    Paperclip,
    Globe,
    Cpu,
    ArrowUp
} from 'lucide-react'

const FarmersChatPage = () => {
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [isListening, setIsListening] = useState(false)
    const scrollRef = useRef(null)

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [messages])

    const handleSend = () => {
        if (!input.trim()) return

        const userMsg = {
            id: Date.now(),
            text: input,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }

        setMessages(prev => [...prev, userMsg])
        setInput('')

        // Simulate AI Response
        setTimeout(() => {
            let responseText = "Input received. Analyzing parameters...";
            const lowerInput = input.toLowerCase();

            // Jarvis-like Logic
            if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                responseText = "System Online. Greetings, User. Awaiting your agricultural directives.";
            }
            else if (lowerInput.includes('rice') && (lowerInput.includes('brown spot') || lowerInput.includes('brown spots'))) {
                responseText = "Scanning crop database... Match confirmed: **Cochliobolus miyabeanus** (Brown Spot of Rice).\n\n**Pathogen analysis:** Fungal infection detected.\n**Threat Assessment:** Moderate-High.\n\n**Mitigation Protocols:**\n- **Protocol A:** Deploy Thiram/Captan fungicide treatment (2g/kg).\n- **Protocol B:** Optimize soil nutrient algorithms (increase Potash/Zinc).\n- **Clean-up:** Eliminate infected biomass post-harvest.";
            }
            else if (lowerInput.includes('wheat') && (lowerInput.includes('rust') || lowerInput.includes('powder'))) {
                responseText = "Visual pattern detected: **Puccinia triticina** (Leaf Rust).\n\n**status:** Active infection.\n**Recommendation:**\n- Engage resistant cultivars (e.g., HD 2967).\n- Reduce Nitrogen input stream.\n- Monitor atmospheric humidity levels.";
            }
            else if (lowerInput.includes('blast')) {
                responseText = "**Blast Pathogen** identified. \n\n**Counter-measures:**\n- Execute Tricyclazole treatment sequence (3g/kg).\n- Adjust Nitrogen feed rate: Negative.\n- Maintain H2O depth static.";
            }
            else if (lowerInput.includes('healthy')) {
                responseText = "**Optimal Crop Protocol** accessed:\n- **Seed Quality:** Certified yield > 98%.\n- **Preparation:** Raised-bed nursery configuration.\n- **Input:** Balanced NPK stoichiometry.";
            }
            else if (lowerInput.includes('weather')) {
                responseText = "Meteorological link unstable. General directive: If precipitation probability > 60%, abort irrigation and fertilization cycles.";
            }
            else {
                responseText = "Query input insufficient for analysis. Please specify **Crop Type** and **Observed Anomalies** for pattern recognition.";
            }

            const aiMsg = {
                id: Date.now() + 1,
                text: responseText,
                sender: 'ai',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
            setMessages(prev => [...prev, aiMsg])
        }, 1500)
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    const suggestions = [
        "Analyze Rice Brown Spot patterns",
        "Wheat Rust mitigation protocols",
        "Blast Disease prevention sequence",
        "Optimize Paddy crop health"
    ]

    return (
        <div className="relative w-full h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-slate-200 overflow-hidden flex flex-col font-sans transition-colors duration-300">

            {/* Background Ambient Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-50 dark:bg-ai-primary/5 rounded-full blur-[120px] pointer-events-none opacity-50 dark:opacity-100"></div>

            {/* HEADER */}
            <header className="absolute top-0 left-0 w-full px-8 py-6 z-20 flex justify-between items-center bg-gradient-to-b from-white via-white/80 to-transparent dark:from-[#050505] dark:via-[#050505]/80">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-ai-primary animate-pulse shadow-[0_0_10px_theme(colors.indigo.600)] dark:shadow-[0_0_10px_theme(colors.ai.primary)]"></div>
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-indigo-900 dark:text-ai-primary uppercase">A.G.R.I.O.S. Mainframe</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 backdrop-blur-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Online</span>
                </div>
            </header>

            {/* CHAT AREA */}
            <div className="flex-1 overflow-y-auto relative z-10 custom-scrollbar pt-24 pb-32">
                <div className="max-w-3xl mx-auto px-6">

                    {/* Empty State / Welcome */}
                    {messages.length === 0 && (
                        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in duration-500">
                            <div className="w-20 h-20 bg-gradient-to-br from-indigo-50 to-white dark:from-white/5 dark:to-white/0 rounded-3xl border border-indigo-100 dark:border-white/10 flex items-center justify-center shadow-xl shadow-indigo-100/50 dark:shadow-black">
                                <Bot size={40} className="text-indigo-600 dark:text-ai-primary drop-shadow-md dark:drop-shadow-[0_0_15px_rgba(16,185,129,0.6)]" />
                            </div>
                            <div className="space-y-4 max-w-lg">
                                <h1 className="text-4xl font-medium text-slate-900 dark:text-white tracking-tight">
                                    Systems Operational.
                                </h1>
                                <p className="text-slate-500 dark:text-slate-500 text-lg font-light leading-relaxed">
                                    A.G.R.I.O.S. (Agricultural Global Resource Intelligence Operating System) is ready. Initialize query sequence.
                                </p>
                            </div>

                            {/* Suggestions Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg pt-4">
                                {suggestions.map((s, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setInput(s)}
                                        className="text-left px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-indigo-300 dark:hover:border-ai-primary/30 hover:shadow-lg hover:shadow-indigo-100/50 dark:hover:shadow-[0_0_15px_-5px_rgba(16,185,129,0.2)] transition-all group"
                                    >
                                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-white transition-colors">{s}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Messages List */}
                    <div className="space-y-8 pb-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex gap-6 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
                            >
                                {/* AI Avatar */}
                                {msg.sender === 'ai' && (
                                    <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-ai-primary/10 border border-indigo-100 dark:border-ai-primary/20 flex items-center justify-center shrink-0 mt-1">
                                        <Sparkles size={14} className="text-indigo-600 dark:text-ai-primary" />
                                    </div>
                                )}

                                {/* Bubble */}
                                <div className={`relative max-w-xl p-5 rounded-2xl leading-relaxed text-sm ${msg.sender === 'user'
                                    ? 'bg-indigo-600 dark:bg-white/10 text-white rounded-tr-sm shadow-md shadow-indigo-200/50 dark:shadow-none'
                                    : 'bg-white dark:bg-black/40 border border-slate-100 dark:border-ai-primary/20 text-slate-800 dark:text-slate-200 shadow-sm dark:shadow-[0_0_30px_-10px_rgba(16,185,129,0.1)] rounded-tl-sm backdrop-blur-sm'
                                    }`}>
                                    {msg.text}
                                    {msg.sender === 'ai' && (
                                        <div className="absolute -bottom-5 left-0 text-[10px] text-slate-400 dark:text-slate-600 font-mono flex items-center gap-2">
                                            <span>AI Thinking...</span>
                                            <span className="text-indigo-600 dark:text-ai-primary">Completed</span>
                                        </div>
                                    )}
                                </div>

                                {/* User Avatar */}
                                {msg.sender === 'user' && (
                                    <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 border border-white dark:border-white/10 flex items-center justify-center shrink-0 mt-1">
                                        <User size={14} className="text-slate-500 dark:text-slate-400" />
                                    </div>
                                )}
                            </div>
                        ))}
                        <div ref={scrollRef} />
                    </div>
                </div>
            </div>

            {/* INPUT AREA */}
            <div className="absolute bottom-6 left-0 w-full px-6 z-30">
                <div className="max-w-3xl mx-auto">
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/0 to-emerald-500/0 dark:from-ai-primary/30 dark:to-emerald-600/30 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                        <div className="relative flex flex-col bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl shadow-slate-200/50 dark:shadow-black/50 overflow-hidden focus-within:border-indigo-300 dark:focus-within:border-ai-primary/50 focus-within:ring-4 focus-within:ring-indigo-100 dark:focus-within:ring-ai-primary/20 transition-all">

                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask anything to the agricultural assistant..."
                                className="w-full bg-transparent text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm px-6 py-4 min-h-[60px] max-h-[200px] resize-none focus:outline-none custom-scrollbar font-medium"
                                rows={1}
                            />

                            <div className="flex items-center justify-between px-4 pb-3 pt-1">
                                <div className="flex items-center gap-2">
                                    <button className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                                        <Paperclip size={16} />
                                    </button>
                                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/10 transition-all">
                                        <Globe size={10} />
                                        <span>Deep Search</span>
                                    </button>
                                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/10 transition-all">
                                        <Cpu size={10} />
                                        <span>Reasoning</span>
                                    </button>
                                </div>

                                <div className="flex items-center gap-3">
                                    {/* Mic Button */}
                                    <button
                                        className={`p-2 rounded-full transition-all ${isListening ? 'bg-red-500/10 text-red-500 animate-pulse' : 'text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5'}`}
                                        onClick={() => setIsListening(!isListening)}
                                    >
                                        <Mic size={18} />
                                    </button>

                                    {/* Send Button */}
                                    <button
                                        onClick={handleSend}
                                        disabled={!input.trim()}
                                        className={`
                                            p-2 rounded-xl transition-all duration-300
                                            ${input.trim()
                                                ? 'bg-indigo-600 dark:bg-ai-primary/10 text-white dark:text-ai-primary hover:bg-indigo-700 dark:hover:bg-ai-primary dark:hover:text-black shadow-lg shadow-indigo-200 dark:shadow-[0_0_15px_-5px_theme(colors.ai.primary)] scale-100'
                                                : 'bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-600 scale-95 opacity-50 cursor-not-allowed'}
                                        `}
                                    >
                                        {/* Using ArrowUp as per Perplexity style, or Send */}
                                        <ArrowUp size={18} strokeWidth={3} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="text-center text-[10px] text-slate-400 dark:text-slate-600 mt-4 font-medium transition-colors">
                        AI can make mistakes. Please verify critical farming recommendations.
                    </p>
                </div>
            </div>

            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                /* Light Mode Scrollbar */
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #cbd5e1; /* slate-300 */
                    border-radius: 20px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #94a3b8; /* slate-400 */
                }

                /* Dark Mode Scrollbar override */
                @media (prefers-color-scheme: dark) {
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: #333;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: #444;
                    }
                }
                /* Assuming a class 'dark' is added to html/body for manual toggle, better safe: */
                :global(.dark) .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #333;
                }
                :global(.dark) .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #444;
                }
            `}</style>
        </div>
    )
}

export default FarmersChatPage
