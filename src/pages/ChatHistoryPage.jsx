import { useState } from 'react'
import { MessageSquare, Clock, Search } from 'lucide-react'

const ChatHistoryPage = () => {
    const [searchQuery, setSearchQuery] = useState('')

    const chatHistory = [
        { id: 1, title: "Crop disease suggestion", preview: "I need help identifying a disease affecting my wheat crop...", timestamp: "2 hours ago", messageCount: 8 },
        { id: 2, title: "Fertilizer Recommendations", preview: "What is the best fertilizer for tomato plants in sandy soil?", timestamp: "Yesterday", messageCount: 12 },
        { id: 3, title: "Weather Impact Analysis", preview: "How will the upcoming heavy rains affect my cotton harvest?", timestamp: "3 days ago", messageCount: 5 },
        { id: 4, title: "Market Price Inquiry", preview: "Current market rates for organic basmati rice in Punjab mandi.", timestamp: "Last week", messageCount: 3 },
        { id: 5, title: "Pest Control Options", preview: "Organic ways to control aphids on vegetable crops.", timestamp: "Last week", messageCount: 15 },
        { id: 6, title: "Irrigation Schedule", preview: "Optimal watering schedule for sugarcane during summer.", timestamp: "2 weeks ago", messageCount: 6 }
    ]

    const filteredHistory = chatHistory.filter(chat =>
        chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="pt-20 p-8 min-h-screen bg-white dark:bg-[#050505]">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-black mb-6 uppercase italic text-slate-800 dark:text-white tracking-tight">Chat <span className="text-ai-primary/80 text-indigo-600 dark:text-emerald-400">History</span></h1>

                <div className="mb-6 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search chat history..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-indigo-500 dark:focus:border-emerald-500 transition-colors text-sm"
                    />
                </div>

                <div className="space-y-3">
                    {filteredHistory.length > 0 ? (
                        filteredHistory.map((chat) => (
                            <div key={chat.id} className="bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 rounded-xl p-4 hover:border-indigo-200 dark:hover:border-emerald-500/30 transition-all cursor-pointer group shadow-sm hover:shadow-md">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-emerald-500/10 flex items-center justify-center shrink-0">
                                        <MessageSquare size={18} className="text-indigo-600 dark:text-emerald-400" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-base font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-emerald-400 transition-colors">{chat.title}</h3>
                                            <span className="text-xs font-mono text-slate-400">{chat.timestamp}</span>
                                        </div>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{chat.preview}</p>
                                        <div className="flex items-center gap-4 text-xs text-slate-400 mt-3">
                                            <div className="flex items-center gap-1">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                                <span>Completed</span>
                                            </div>
                                            <span>•</span>
                                            <span>{chat.messageCount} messages</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-xl">
                            <MessageSquare size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                            <p className="text-slate-500 dark:text-slate-400">No chat history found matching your search</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ChatHistoryPage
