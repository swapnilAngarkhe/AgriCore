import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import {
    PlusCircle,
    MessageSquare,
    Image as ImageIcon,
    Send,
    Camera,
    Clock,
    MapPin,
    AlertTriangle,
    MessageCircle,
    CheckCircle2,
    ChevronDown,
    User,
    ArrowRight,
    ArrowLeft,
    Upload,
    RefreshCcw,
    Database,
    Cpu,
    Zap,
    Info,
    ChevronUp,
    CheckCircle,
    Sprout
} from 'lucide-react'

const CommunityPage = ({ isStandalone = true }) => {
    const location = useLocation()
    const isRaisePath = location.pathname === '/raise-problem'
    const isSolvePath = location.pathname === '/solve-problems'
    const isCommunityPath = location.pathname === '/community'

    const showRaise = isRaisePath || (isCommunityPath && isStandalone)
    const showSolve = isSolvePath || isCommunityPath || (!isStandalone && !isRaisePath && !isSolvePath)

    // 1. Static Initial Data
    const [problems, setProblems] = useState([
        {
            id: 1,
            crop: 'Rice',
            area: 'Leaf',
            timeSince: '3–5 days',
            description: 'Noticed yellow streaks on the tips of my rice leaves. It started in the shade of the mango tree and is spreading.',
            img1: 'https://images.unsplash.com/photo-1590605330364-754f9a03dc36?auto=format&fit=crop&w=400&q=80',
            img2: 'https://images.unsplash.com/photo-1592918806214-72944b58e747?auto=format&fit=crop&w=400&q=80',
            solutions: [
                { id: 101, text: 'This looks like Bacterial Leaf Blight. Stop applying urea for a while.', author: 'Sohan Lal', timestamp: '2h ago' },
                { id: 102, text: 'Make sure there is no stagnant water near that tree area.', author: 'Meera G.', timestamp: '1h ago' },
                { id: 103, text: 'Check for diamond shaped spots if they appear later.', author: 'Dr. Rahul', timestamp: '30m ago' }
            ]
        },
        {
            id: 2,
            crop: 'Wheat',
            area: 'Stem',
            timeSince: '1 week',
            description: 'My wheat stems are showing black dusty rust. The plants look very weak.',
            img1: 'https://images.unsplash.com/photo-1500382017468-9049fee74a62?auto=format&fit=crop&w=400&q=80',
            img2: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=400&q=80',
            solutions: [
                { id: 104, text: 'This is Wheat Rust. You should use the recommended fungicide ASAP.', author: 'Anita Expert', timestamp: '5h ago' }
            ]
        }
    ])

    // 2. State for Raise Problem Form
    const [newProblem, setNewProblem] = useState({
        crop: '',
        area: '',
        description: '',
        timeSince: '',
        img1: null,
        img2: null
    })

    const [img1Preview, setImg1Preview] = useState(null)
    const [img2Preview, setImg2Preview] = useState(null)

    // 3. State for Solution Textareas (ID -> string)
    const [solutionInputs, setSolutionInputs] = useState({})
    const [expandedIds, setExpandedIds] = useState([])

    const crops = ["Rice", "Wheat", "Corn", "Potato", "Tomato"]
    const areas = ["Leaf", "Stem", "Root", "Fruit / Grain", "Not sure"]
    const timeOptions = ["1–2 days", "3–5 days", "1 week", "More than 1 week"]

    const handleProblemSubmit = (e) => {
        e.preventDefault()
        if (!newProblem.crop || !newProblem.area || !newProblem.description || !newProblem.timeSince || !newProblem.img1 || !newProblem.img2) {
            alert("All fields and both images are required.")
            return
        }

        const entry = {
            id: Date.now(),
            ...newProblem,
            img1: img1Preview,
            img2: img2Preview,
            solutions: [],
            timestamp: 'Just now'
        }

        setProblems([entry, ...problems])
        setNewProblem({ crop: '', area: '', description: '', timeSince: '', img1: null, img2: null })
        setImg1Preview(null)
        setImg2Preview(null)
        alert("Problem raised successfully!")
    }

    const handleSolutionSubmit = (problemId) => {
        const text = solutionInputs[problemId]
        if (!text || text.trim() === '') return

        setProblems(problems.map(p => {
            if (p.id === problemId) {
                return {
                    ...p,
                    solutions: [...p.solutions, {
                        id: Date.now(),
                        text: text,
                        author: 'Expert Farmer',
                        timestamp: 'Just now'
                    }]
                }
            }
            return p
        }))

        setSolutionInputs({ ...solutionInputs, [problemId]: '' })
    }

    const handleImageChange = (idx, file) => {
        if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
            const previewUrl = URL.createObjectURL(file)
            setNewProblem(prev => ({ ...prev, [`img${idx}`]: file }))
            if (idx === 1) setImg1Preview(previewUrl)
            else setImg2Preview(previewUrl)
        } else {
            alert("Please upload only JPG or PNG images.")
        }
    }

    const toggleExpand = (id) => {
        setExpandedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        )
    }

    return (
        <div className={`${isStandalone ? 'ai-container py-8' : ''} space-y-16`}>
            {/* 1️⃣ RAISE PROBLEM SECTION (Disease Predictor Style) */}
            {showRaise && (
                <section id="raise-problem">
                    {/* Header */}
                    <div className="relative mb-8 overflow-hidden rounded-2xl bg-[#0a0a0a] border border-white/5 group shadow-2xl">
                        <img
                            src="/forest-community.jpg"
                            alt="Raise Problem Header"
                            className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-1000"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>

                        <div className="relative p-8 md:p-10 flex flex-col md:flex-row justify-between items-center gap-8">
                            <div className="space-y-3">
                                <Link to="/" className="text-ai-primary hover:text-white text-[9px] font-black uppercase tracking-[0.4em] flex items-center gap-2 transition-all group-hover:translate-x-1">
                                    <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> BACK TO OVERVIEW
                                </Link>
                                <div className="space-y-1">
                                    <span className="text-ai-primary/60 font-bold text-[9px] uppercase tracking-[0.2em] block ml-1">Community Support</span>
                                    <h1 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter leading-none">
                                        REPORT A <span className="text-slate-500">PROBLEM</span>
                                    </h1>
                                </div>
                            </div>

                            <div className="bg-[#111] border border-white/10 px-6 py-3 rounded-full flex items-center gap-4 shadow-2xl backdrop-blur-sm">
                                <div className="w-2 h-2 bg-ai-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                                <span className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">Active Help</span>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleProblemSubmit} className="grid lg:grid-cols-2 gap-8 items-stretch">
                        {/* Left Column: Fixed Media Container */}
                        <div className="bg-slate-50 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800 rounded-2xl p-6 flex flex-col justify-center gap-6 h-full min-h-[400px]">
                            <div className="space-y-4">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Add Images</span>
                                <div className="grid grid-cols-2 gap-4 h-full">
                                    {[1, 2].map((idx) => {
                                        const preview = idx === 1 ? img1Preview : img2Preview
                                        return (
                                            <div key={idx} className="relative group overflow-hidden rounded-xl border-2 border-dashed border-slate-200 dark:border-gray-800 hover:border-ai-primary/50 transition-all bg-white dark:bg-black aspect-square">
                                                {preview ? (
                                                    <div className="relative h-full w-full">
                                                        <img src={preview} alt={`Upload ${idx}`} className="w-full h-full object-cover" />
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                if (idx === 1) { setImg1Preview(null); setNewProblem(p => ({ ...p, img1: null })) }
                                                                else { setImg2Preview(null); setNewProblem(p => ({ ...p, img2: null })) }
                                                            }}
                                                            className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full shadow-lg hover:scale-110 active:scale-90 transition-all"
                                                        >
                                                            <RefreshCcw size={12} />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <label className="flex flex-col items-center justify-center h-full gap-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-all">
                                                        <div className="p-3 rounded-full bg-slate-100 dark:bg-gray-800 text-slate-400 dark:text-gray-400">
                                                            <Upload size={24} />
                                                        </div>
                                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-gray-400">PHOTO {idx}</span>
                                                        <input type="file" onChange={(e) => handleImageChange(idx, e.target.files[0])} className="hidden" accept="image/*" />
                                                    </label>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: All Content */}
                        <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-800 rounded-2xl p-8 flex flex-col gap-6">
                            <div className="space-y-1 border-b border-slate-100 dark:border-gray-800 pb-6">
                                <span className="text-[10px] font-bold text-ai-primary uppercase tracking-[0.2em]">Problem Details</span>
                                <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase italic tracking-tight">Tell us what's happening</h2>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">CROP TYPE</label>
                                    <select
                                        required
                                        className="w-full bg-slate-50 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs font-bold text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-ai-primary/20 outline-none"
                                        value={newProblem.crop}
                                        onChange={(e) => setNewProblem({ ...newProblem, crop: e.target.value })}
                                    >
                                        <option value="">SELECT CROP</option>
                                        {crops.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">OBSERVED AREA</label>
                                    <select
                                        required
                                        className="w-full bg-slate-50 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs font-bold text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-ai-primary/20 outline-none"
                                        value={newProblem.area}
                                        onChange={(e) => setNewProblem({ ...newProblem, area: e.target.value })}
                                    >
                                        <option value="">SELECT AREA</option>
                                        {areas.map(a => <option key={a} value={a}>{a}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">TIME ELAPSED</label>
                                <select
                                    required
                                    className="w-full bg-slate-50 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs font-bold text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-ai-primary/20 outline-none"
                                    value={newProblem.timeSince}
                                    onChange={(e) => setNewProblem({ ...newProblem, timeSince: e.target.value })}
                                >
                                    <option value="">HOW LONG?</option>
                                    {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>

                            <div className="space-y-2 flex-1">
                                <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">PROBLEM DETAILS</label>
                                <textarea
                                    required
                                    className="w-full bg-slate-50 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs font-bold text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-ai-primary/20 outline-none h-32 resize-none"
                                    placeholder="DESCRIBE THE ISSUE IN DETAIL..."
                                    value={newProblem.description}
                                    onChange={(e) => setNewProblem({ ...newProblem, description: e.target.value })}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-ai-primary text-white h-14 rounded-xl font-bold uppercase text-[10px] tracking-[0.2em] hover:brightness-110 shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
                            >
                                <span className="relative z-10 flex items-center gap-3 text-white">
                                    <Send size={16} /> Send to Community
                                </span>
                            </button>
                        </div>
                    </form>
                </section>
            )}

            {/* 2️⃣ SOLVE PROBLEM SECTION (Government Schemes Style) */}
            {showSolve && (
                <section id="solve-problems" className={`${isStandalone ? 'space-y-12' : 'space-y-6'}`}>
                    {isStandalone && (
                        <div className="border-b border-slate-100 dark:border-gray-800 pb-6">
                            <div className="space-y-1">
                                <span className="text-ai-primary/60 font-bold text-[9px] uppercase tracking-[0.2em] block">Community Feed</span>
                                <h2 className="text-3xl font-black text-slate-800 dark:text-white italic uppercase tracking-tighter">
                                    HELP OTHER <span className="text-ai-primary">FARMERS</span>
                                </h2>
                            </div>
                        </div>
                    )}

                    <div className="space-y-6">
                        {problems.map((p) => (
                            <div
                                key={p.id}
                                className={`
                                    bg-white dark:bg-black border border-slate-200 dark:border-gray-800 rounded-2xl overflow-hidden transition-all duration-300
                                    ${expandedIds.includes(p.id) ? 'ring-2 ring-ai-primary/20 shadow-xl' : 'hover:border-ai-primary/30 hover:shadow-lg'}
                                `}
                            >
                                <div className="grid lg:grid-cols-2 items-stretch">
                                    {/* Left: Photos */}
                                    <div className="bg-slate-50 dark:bg-gray-900/50 p-6 flex flex-col justify-center gap-4">
                                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1">Images</span>
                                        <div className="grid grid-cols-2 gap-4 aspect-video">
                                            <img src={p.img1} alt="Ev 1" className="w-full h-full object-cover rounded-xl border border-white dark:border-gray-800 shadow-sm" />
                                            <img src={p.img2} alt="Ev 2" className="w-full h-full object-cover rounded-xl border border-white dark:border-gray-800 shadow-sm" />
                                        </div>
                                    </div>

                                    {/* Right: Content */}
                                    <div className="p-8 flex flex-col gap-5">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <span className="text-[10px] font-bold text-ai-primary uppercase tracking-[0.2em]">Community Support</span>
                                                <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase italic tracking-tight">{p.crop} Problem</h3>
                                            </div>
                                            <div className="flex flex-col items-end gap-1">
                                                <span className="text-[8px] font-black text-slate-400 border border-slate-200 dark:border-gray-800 px-2 py-0.5 rounded-full uppercase tracking-tighter bg-white dark:bg-black">{p.area}</span>
                                                <span className="text-[8px] font-black text-ai-primary border border-ai-primary/20 px-2 py-0.5 rounded-full uppercase tracking-tighter bg-ai-primary/5">{p.timeSince}</span>
                                            </div>
                                        </div>

                                        <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed italic">
                                            "{p.description}"
                                        </p>

                                        {expandedIds.includes(p.id) && (
                                            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-gray-800 animate-fadeIn">
                                                <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                                                    {p.solutions.map((sol) => (
                                                        <div key={sol.id} className="p-4 bg-slate-50 dark:bg-gray-900/50 border border-slate-100 dark:border-gray-800 rounded-xl space-y-2">
                                                            <div className="flex justify-between items-center">
                                                                <span className="text-[9px] font-black text-slate-800 dark:text-white uppercase italic">{sol.author}</span>
                                                                <span className="text-[8px] text-slate-400">{sol.timestamp}</span>
                                                            </div>
                                                            <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{sol.text}</p>
                                                        </div>
                                                    ))}
                                                    {p.solutions.length === 0 && (
                                                        <p className="text-center py-6 text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">Waiting for helpful answers...</p>
                                                    )}
                                                </div>

                                                <div className="pt-4 flex gap-3">
                                                    <textarea
                                                        className="flex-1 bg-slate-50 dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs font-bold text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-ai-primary/20 outline-none h-12 resize-none"
                                                        placeholder="Add expert solution..."
                                                        value={solutionInputs[p.id] || ''}
                                                        onChange={(e) => setSolutionInputs({ ...solutionInputs, [p.id]: e.target.value })}
                                                    ></textarea>
                                                    <button
                                                        onClick={() => handleSolutionSubmit(p.id)}
                                                        className="bg-black dark:bg-white text-white dark:text-black px-6 rounded-xl hover:brightness-110 active:scale-95 transition-all"
                                                    >
                                                        <Send size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        <div className="pt-4 mt-auto border-t border-slate-100 dark:border-gray-800 flex justify-end">
                                            <button
                                                onClick={() => toggleExpand(p.id)}
                                                className={`
                                                        text-[9px] font-black uppercase tracking-[0.3em] px-6 py-2 rounded-lg transition-all
                                                        ${expandedIds.includes(p.id) ? 'bg-ai-primary text-white' : 'bg-slate-100 dark:bg-gray-800 text-slate-400 dark:text-gray-300 hover:bg-ai-primary/10 hover:text-ai-primary'}
                                                    `}
                                            >
                                                {expandedIds.includes(p.id) ? 'Close Details' : 'View Details'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Styles for scrollbar and animation */}
            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #cbd5e1;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.4s ease-out forwards;
                }
            `}</style>
        </div>
    )
}

export default CommunityPage
