import { useState, useRef, useEffect } from 'react'
import { Send, MessageSquare, Clock, Database, Activity, Terminal } from 'lucide-react'

const ChatBot = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Neural connection confirmed. J.A.R.V.I.S. is online. How can I assist you with field diagnostics today?', timestamp: new Date() }
    ])
    const [input, setInput] = useState('')
    const [isThinking, setIsThinking] = useState(false)
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(scrollToBottom, [messages, isThinking])

    const handleSend = async (e) => {
        e.preventDefault()
        if (!input.trim()) return

        const userMsg = { role: 'user', content: input, timestamp: new Date() }
        setMessages(prev => [...prev, userMsg])
        const currentInput = input
        setInput('')
        setIsThinking(true)

        setTimeout(() => {
            let response = "Processing query. Additional telemetry required.";
            const lowerInput = currentInput.toLowerCase();

            if (lowerInput.includes('pest') || lowerInput.includes('insect')) {
                response = "Bio-threat detected. Analysis suggests potential insect activity (Leaf biter/Sap sucker). Recommended counter-measure: Neem oil solution (5ml/liter).";
            } else if (lowerInput.includes('water') || lowerInput.includes('irrigation')) {
                response = "Hydration levels analysis initiated. Directive: Avoid saturation. Wheat crop requires 5-6 critical irrigation cycles.";
            } else if (lowerInput.includes('yellow') && lowerInput.includes('leaf')) {
                response = "Spectral analysis: Chlorophyll deficiency detected. Probable cause: Nitrogen or Zinc depletion. Recommendation: Supplement with Urea or Zinc Sulphate.";
            } else if (lowerInput.includes('brown spot') || lowerInput.includes('rust')) {
                response = "Fungal pathogen signature matched. Please specify host organism (Rice/Wheat) for precise eradication protocol.";
            }

            const botMsg = { role: 'assistant', content: response, timestamp: new Date() }
            setMessages(prev => [...prev, botMsg])
            setIsThinking(false)
        }, 1200)
    }

    return (
        <div className="flex flex-col h-[500px] max-w-4xl mx-auto py-2">
            <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-700 rounded-2xl flex-1 flex flex-col shadow-lg overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 dark:border-gray-700 flex items-center justify-between bg-slate-50/50 dark:bg-black">
                    <div className="flex items-center gap-3">
                        <div className="bg-ai-primary/10 p-2 rounded-lg border border-ai-primary/20">
                            <Terminal className="h-4 w-4 text-ai-primary" />
                        </div>
                        <div>
                            <h2 className="text-[10px] font-black text-slate-800 dark:text-gray-100 uppercase tracking-[0.15em] leading-none">J.A.R.V.I.S. Interface</h2>
                            <span className="text-[8px] font-bold text-ai-primary uppercase tracking-widest mt-0.5 block">Systems Integral</span>
                        </div>
                    </div>
                </div>

                {/* Chat Log */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-white dark:bg-black">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-fadeIn`}>
                            <div className="flex items-center gap-1 mb-1 px-1">
                                <span className="text-[8px] font-black text-slate-400 dark:text-gray-500 uppercase tracking-wider">
                                    {msg.role === 'user' ? 'Operator' : 'AI_Core'}
                                </span>
                            </div>
                            <div className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${msg.role === 'user'
                                ? 'bg-ai-primary text-white font-bold'
                                : 'bg-slate-50 dark:bg-gray-900 border border-slate-100 dark:border-gray-700 text-slate-700 dark:text-gray-300 font-medium'}`}>
                                <div className="text-xs leading-snug whitespace-pre-wrap">
                                    {msg.content}
                                </div>
                            </div>
                            <span className="text-[7px] font-bold text-slate-300 dark:text-gray-500 mt-1 uppercase tracking-tighter">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    ))}
                    {isThinking && (
                        <div className="flex flex-col items-start px-1">
                            <div className="bg-slate-50 dark:bg-gray-900 border border-slate-100 dark:border-gray-700 rounded-xl px-4 py-2 flex items-center gap-2">
                                <div className="w-1 h-1 bg-ai-primary rounded-full animate-pulse"></div>
                                <span className="text-[8px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider">Syncing Data...</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Matrix */}
                <div className="p-4 bg-slate-50/50 dark:bg-black border-t border-slate-100 dark:border-gray-700">
                    <form onSubmit={handleSend} className="relative">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Initialize query or protocol command..."
                            className="w-full bg-white dark:bg-black border border-slate-200 dark:border-gray-600 rounded-xl py-3 pl-5 pr-16 text-xs text-slate-800 dark:text-gray-200 focus:border-ai-primary focus:ring-1 focus:ring-ai-primary/20 outline-none font-medium transition-all shadow-sm placeholder:text-slate-300 dark:placeholder:text-gray-500"
                        />
                        <button
                            type="submit"
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-ai-primary text-white rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-lg relative overflow-hidden group"
                        >
                            <span className="relative z-10 flex items-center justify-center text-white">
                                <Send className="h-3 w-3" />
                            </span>
                        </button>
                    </form>
                    <div className="mt-3 flex items-center justify-center gap-4 text-[8px] font-black text-slate-300 dark:text-gray-500 uppercase tracking-[0.25em]">
                        <div className="flex items-center gap-1.5"><Clock className="h-2.5 w-2.5" /> Uptime_Verified</div>
                        <div className="flex items-center gap-1.5"><Database className="h-2.5 w-2.5" /> Sec_Layer_On</div>
                        <div className="flex items-center gap-1.5"><Activity className="h-2.5 w-2.5" /> Encrypted_Sync</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChatBot
