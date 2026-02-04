import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import {
    Search,
    ArrowUpRight,
    Droplets,
    Sprout,
    Globe,
    CreditCard,
    Shield,
    Zap,
    HelpCircle,
    CheckCircle2,
    Info,
    ChevronDown,
    ChevronUp,
    Anchor,
    Box,
    CloudRain,
    Sun,
    Truck,
    Beef,
    Fish,
    Leaf,
    ThermometerSun,
    Briefcase,
    Store,
    Activity,
    Factory,
    Ship
} from 'lucide-react'

// Exporting data so it can be used in Navbar
export const ALL_SCHEMES = [
    {
        id: 'PM-KISAN',
        name: 'Income Support',
        fullName: 'Pradhan Mantri Kisan Samman Nidhi',
        desc: 'Direct financial assistance of ₹6,000 per year provided to all eligible landholding farmer families.',
        benefit: '₹6,000 Annual Grant',
        status: 'Active',
        icon: CreditCard,
        color: 'text-emerald-500',
        bgColor: 'bg-emerald-500/10',
        eligibility: ['Small & Marginal Farmers', 'Valid Land Records', 'Operational Bank Account'],
        link: 'https://pmkisan.gov.in/'
    },
    {
        id: 'PMFBY',
        name: 'Crop Insurance',
        fullName: 'Pradhan Mantri Fasal Bima Yojana',
        desc: 'Comprehensive insurance coverage against crop failure due to natural calamities, pests, or diseases.',
        benefit: 'Full Risk Coverage',
        status: 'Registration Open',
        icon: Shield,
        color: 'text-sky-500',
        bgColor: 'bg-sky-500/10',
        eligibility: ['All Farmers including Sharecroppers', 'Crop Loss Documentation', 'Aadhar Linked Bank Account'],
        link: 'https://pmfby.gov.in/'
    },
    {
        id: 'KCC',
        name: 'Credit Access',
        fullName: 'Kisan Credit Card System',
        desc: 'Streamlined access to institutional credit for agricultural inputs at subsidized interest rates.',
        benefit: 'Low-Interest Capital',
        status: 'Verified Access',
        icon: Zap,
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10',
        eligibility: ['Individual/Joint Borrowers', 'Tenant Farmers', 'Self Help Groups'],
        link: 'https://www.myscheme.gov.in/'
    },
    {
        id: 'PMKSY',
        name: 'Irrigation Hub',
        fullName: 'Pradhan Mantri Krishi Sinchai Yojana',
        desc: 'Enhancing physical access to water on farms and expanding cultivable areas through improved efficiency.',
        benefit: 'Water Infrastructure',
        status: 'Support Active',
        icon: Droplets,
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10',
        eligibility: ['Farmers with Irrigable Land', 'Community Irrigation Projects', 'Micro-irrigation Adopters'],
        link: 'https://pmksy.gov.in/'
    },
    {
        id: 'PKVY',
        name: 'Organic farming',
        fullName: 'Paramparagat Krishi Vikas Yojana',
        desc: 'Promoting commercial organic farming through cluster approach and PGS certification.',
        benefit: '₹50,000 / Hectare Assistance',
        status: 'Cluster Active',
        icon: Sprout,
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-400/10',
        eligibility: ['Farmer Clusters (min 20ha)', 'Organic Transitioning Land', 'Regional Council Approval'],
        link: 'https://pgsindia-ncof.dacnet.nic.in/'
    },
    {
        id: 'PMMSY',
        name: 'Fisheries Hub',
        fullName: 'Pradhan Mantri Matsya Sampada Yojana',
        desc: 'Development of the fisheries sector and for the welfare of fishers/fish farmers.',
        benefit: 'Up to 60% Subsidy',
        status: 'Applications Open',
        icon: Anchor,
        color: 'text-cyan-500',
        bgColor: 'bg-cyan-500/10',
        eligibility: ['Fishers & Fish Farmers', 'Fisheries Cooperatives', 'Private Entrepreneurs'],
        link: 'https://pmmsy.dof.gov.in/'
    },
    {
        id: 'SHC',
        name: 'Soil Diagnostics',
        fullName: 'Soil Health Card Program',
        desc: 'Detailed soil status reports and customized nutrient recommendations based on laboratory analysis.',
        benefit: 'Nutrient Optimization',
        status: 'Available',
        icon: Box,
        color: 'text-amber-400',
        bgColor: 'bg-amber-400/10',
        eligibility: ['All Landholdings', 'Valid KCC/Aadhar Card', 'Soil Sample Submission'],
        link: 'https://soilhealth.dac.gov.in/'
    },
    {
        id: 'PM-KMY',
        name: 'Pension Scheme',
        fullName: 'Pradhan Mantri Kisan Maandhan Yojana',
        desc: 'Voluntary and contributory pension scheme for small and marginal farmers for old age security.',
        benefit: '₹3,000 Monthly Pension',
        status: 'Enrolling',
        icon: CreditCard,
        color: 'text-indigo-400',
        bgColor: 'bg-indigo-400/10',
        eligibility: ['Age 18-40 Years', 'SMF Category', 'Contributory Membership'],
        link: 'https://pmkmy.gov.in/'
    },
    {
        id: 'NAM',
        name: 'Digital Market',
        fullName: 'National Agriculture Market',
        desc: 'Unified pan-India electronic trading portal for agricultural commodities for better price discovery.',
        benefit: 'Direct Global Sales',
        status: 'Operational',
        icon: Globe,
        color: 'text-violet-500',
        bgColor: 'bg-violet-500/10',
        eligibility: ['Registered Farmers/APMCs', 'FPOs', 'Valid Trading License'],
        link: 'https://enam.gov.in/'
    },
    {
        id: 'PM-AASHA',
        name: 'Price Support',
        fullName: 'PM-Annadata Aay Sanrakshan Abhiyan',
        desc: 'Ensuring remunerative prices to the farmers for their produce as announced in the Union Budget.',
        benefit: 'Guaranteed MSP Support',
        status: 'Active',
        icon: Shield,
        color: 'text-rose-500',
        bgColor: 'bg-rose-500/10',
        eligibility: ['Oilseed Farmers', 'Pulses Growers', 'Copra Producers'],
        link: 'https://pib.gov.in/'
    },
    {
        id: 'RKVY',
        name: 'Infrastructure',
        fullName: 'Rashtriya Krishi Vikas Yojana',
        desc: 'Ensuring holistic development of agriculture and allied sectors through infrastructure support.',
        benefit: 'Project-based Funding',
        status: 'Active',
        icon: Factory,
        color: 'text-slate-600',
        bgColor: 'bg-slate-100',
        eligibility: ['State Agri Departments', 'FPOs', 'Agri-Entrepreneurs'],
        link: 'https://rkvy.nic.in/'
    },
    {
        id: 'PM-KUSUM',
        name: 'Solar Pumps',
        fullName: 'PM Kisan Urja Suraksha evam Utthaan Mahabhiyan',
        desc: 'Installation of solar pumps and grid connected solar and other renewable power plants.',
        benefit: '60% Solar Subsidy',
        status: 'Applications Open',
        icon: Sun,
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        eligibility: ['Individual Farmers', 'Water User Associations', 'Community/Cluster Farmers'],
        link: 'https://mnre.gov.in/solar-agriculture-pumps/'
    },
    {
        id: 'MIDH',
        name: 'Horticulture',
        fullName: 'Mission for Integrated Development of Horticulture',
        desc: 'Holistic growth of the horticulture sector covering fruits, vegetables, root & tuber crops.',
        benefit: 'Specialized Input Support',
        status: 'Active',
        icon: Leaf,
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        eligibility: ['Horticulture Farmers', 'Nursery Owners', 'Small processing units'],
        link: 'https://midh.gov.in/'
    },
    {
        id: 'SMAM',
        name: 'Mechanization',
        fullName: 'Sub-Mission on Agricultural Mechanization',
        desc: 'Increasing the reach of farm mechanization to small and marginal farmers.',
        benefit: 'Up to 50% Tool Subsidy',
        status: 'Open',
        icon: Truck,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        eligibility: ['Small Farmers', 'Custom Hiring Centers', 'FPOs'],
        link: 'https://farmech.dac.gov.in/'
    },
    {
        id: 'NFSM',
        name: 'Food Security',
        fullName: 'National Food Security Mission',
        desc: 'Increasing production of rice, wheat, pulses, coarse cereals and commercial crops.',
        benefit: 'Quality Seed Distribution',
        status: 'Active',
        icon: Activity,
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        eligibility: ['Cereal Farmers', 'Cluster Demonstrations', 'Agri-Graduate Entrepreneurs'],
        link: 'https://www.nfsm.gov.in/'
    },
    {
        id: 'NMSA',
        name: 'Sustainable Agri',
        fullName: 'National Mission for Sustainable Agriculture',
        desc: 'Making agriculture more productive, sustainable, remunerative and climate resilient.',
        benefit: 'Soil Health Management',
        status: 'Implementing',
        icon: ThermometerSun,
        color: 'text-emerald-700',
        bgColor: 'bg-emerald-50',
        eligibility: ['Climate-vulnerable districts', 'Integrated Farming adopters', 'Water-shed Projects'],
        link: 'https://nmsa.dac.gov.in/'
    },
    {
        id: 'NGM',
        name: 'Gokul Mission',
        fullName: 'Rashtriya Gokul Mission',
        desc: 'Development and conservation of indigenous bovine breeds to enhance milk production.',
        benefit: 'Genetic Improvement Grant',
        status: 'Active',
        icon: Beef,
        color: 'text-amber-700',
        bgColor: 'bg-amber-50',
        eligibility: ['Dairy Farmers', 'Livestock Owners', 'Gaushalas'],
        link: 'https://dahd.nic.in/'
    },
    {
        id: 'BLUE-REV',
        name: 'Blue Revolution',
        fullName: 'Integrated Development of Fisheries',
        desc: 'Unlocking the full potential of the fisheries sector through integrated development and management.',
        benefit: 'Modern Pond Construction',
        status: 'Active',
        icon: Fish,
        color: 'text-sky-600',
        bgColor: 'bg-sky-50',
        eligibility: ['Aquaculture Farmers', 'Traditional Fishers', 'SHGs'],
        link: 'https://dof.gov.in/'
    },
    {
        id: 'OP-GREENS',
        name: 'Operation Greens',
        fullName: 'Supply Chain for Veggies',
        desc: 'Stabilizing the supply of Tomato, Onion and Potato (TOP) crops and to ensure their availability throughout the year.',
        benefit: 'Processing Hub Grant',
        status: 'Operational',
        icon: Store,
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        eligibility: ['FPOs', 'Agri-Logistics Units', 'Exporters'],
        link: 'https://mofpi.gov.in/'
    },
    {
        id: 'BAMBOO',
        name: 'Bamboo Mission',
        fullName: 'National Bamboo Mission',
        desc: 'Increasing the area under bamboo plantation in non-forest Government and private lands.',
        benefit: 'Planting Material Subsidy',
        status: 'Active',
        icon: Sprout,
        color: 'text-green-700',
        bgColor: 'bg-green-100',
        eligibility: ['Bamboo Growers', 'Artisans', 'Bamboo Entrepreneurs'],
        link: 'https://nbm.nic.in/'
    },
    {
        id: 'HONEY',
        name: 'Honey Mission',
        fullName: 'National Beekeeping & Honey Mission',
        desc: 'Promoting beekeeping and honey production for sweet revolution and biodiversity.',
        benefit: 'Beehives & Toolkits',
        status: 'Active',
        icon: Zap,
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-50',
        eligibility: ['Beekeepers', 'Farmer Groups', 'Unemployed Youth'],
        link: 'https://www.kvic.gov.in/'
    },
    {
        id: 'LIVESTOCK-INS',
        name: 'Livestock Insura',
        fullName: 'Livestock Insurance Scheme',
        desc: 'Providing protection mechanism to the farmers against any eventual loss of their animals.',
        benefit: 'Animal Death Coverage',
        status: 'Open',
        icon: Shield,
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        eligibility: ['Cattle Owners', 'Buffalo Owners', 'Indigenous Breed Holders'],
        link: 'https://dahd.nic.in/'
    },
    {
        id: 'PASHU-KCC',
        name: 'Pashu Credit',
        fullName: 'Pashu Kisan Credit Card',
        desc: 'Short term credit requirements for rearing of animals, birds, fish, shrimp, other aquatic organisms.',
        benefit: 'Zero Collateral Credit',
        status: 'Verified',
        icon: CreditCard,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50',
        eligibility: ['Animal Husbandry Farmers', 'Poultry Farmers', 'Silk Worm Rearers'],
        link: 'https://dahd.nic.in/'
    },
    {
        id: 'AGRI-CLINIC',
        name: 'Agri-Clinics',
        fullName: 'Agri-Clinics and Agri-Business Centres',
        desc: 'Promoting self-employment opportunities to graduates in agriculture/allied sectors.',
        benefit: 'Startup Capital Support',
        status: 'Active',
        icon: Briefcase,
        color: 'text-indigo-600',
        bgColor: 'bg-indigo-50',
        eligibility: ['Agri Graduates', 'Biological Science Grads', 'Diploma Holders'],
        link: 'https://www.manage.gov.in/'
    },
    {
        id: 'RAD',
        name: 'Rainfed Dev',
        fullName: 'Rainfed Area Development',
        desc: 'Promoting Integrated Farming System (IFS) with emphasis on multi-cropping, rotational cropping.',
        benefit: 'IFS Setup Grant',
        status: 'Implementing',
        icon: CloudRain,
        color: 'text-sky-800',
        bgColor: 'bg-sky-100',
        eligibility: ['Farmers in Rainfed zones', 'Dryland Agriculture groups'],
        link: 'https://nmsa.dac.gov.in/'
    },
    {
        id: 'VAN-DHAN',
        name: 'Van Dhan Yojana',
        fullName: 'Pradhan Mantri Van Dhan Yojana',
        desc: 'Mechanism for marketing of Minor Forest Produce (MFP) and value addition of products.',
        benefit: 'Tribal Startup Hubs',
        status: 'Active',
        icon: Sprout,
        color: 'text-green-800',
        bgColor: 'bg-green-50',
        eligibility: ['Tribal Gatherers', 'Forest Dwellers', 'SHGs'],
        link: 'https://trifed.tribal.gov.in/'
    },
    {
        id: 'STORAGE-G',
        name: 'Storage Scheme',
        fullName: 'Gramin Bhandaran Yojana',
        desc: 'Construction and renovation of rural godowns to help farmers to store their produce.',
        benefit: 'Godown Construction Sub',
        status: 'Open',
        icon: Box,
        color: 'text-orange-700',
        bgColor: 'bg-orange-50',
        eligibility: ['FPOs', 'Individuals', 'Cooperatives'],
        link: 'https://dmi.gov.in/'
    },
    {
        id: 'SFAC',
        name: 'Business Consor',
        fullName: 'Small Farmers\' Agri-Business Consortium',
        desc: 'Promotion of agribusiness by encouraging institutional & private investment.',
        benefit: 'Venture Capital Assist',
        status: 'Active',
        icon: Store,
        color: 'text-emerald-800',
        bgColor: 'bg-emerald-50',
        eligibility: ['Farmer Groups', 'Agri-Graduates', 'Private Entrepreneurs'],
        link: 'http://sfacindia.com/'
    },
    {
        id: 'APEDA',
        name: 'Export Support',
        fullName: 'Agricultural & Processed Food Export',
        desc: 'Development of industries relating to the scheduled products for export.',
        benefit: 'International Marketing',
        status: 'Active',
        icon: Ship,
        color: 'text-blue-800',
        bgColor: 'bg-blue-100',
        eligibility: ['Exporter Farmers', 'Registered Processors', 'Agri-Exporters'],
        link: 'https://apeda.gov.in/'
    },
    {
        id: 'MPEDA',
        name: 'Marine Export',
        fullName: 'Marine Products Export Development',
        desc: 'Promoting the marine products industry with special focus on market promotion & exports.',
        benefit: 'Cold Chain Subsidies',
        status: 'Active',
        icon: Anchor,
        color: 'text-cyan-800',
        bgColor: 'bg-cyan-100',
        eligibility: ['Shrimp Gowers', 'Marine Processors', 'Fish Harvesters'],
        link: 'https://mpeda.gov.in/'
    }
]

const GovernmentSchemes = ({ limit = null }) => {
    const location = useLocation()
    const [searchTerm, setSearchTerm] = useState('')
    const [expandedIds, setExpandedIds] = useState([])
    const [highlightedId, setHighlightedId] = useState(null)

    const schemes = limit ? ALL_SCHEMES.slice(0, limit) : ALL_SCHEMES

    useEffect(() => {
        const hash = location.hash.replace('#', '')
        if (hash) {
            setHighlightedId(hash)
            const element = document.getElementById(hash)
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }
            // Auto expand the highlighted card
            setExpandedIds(prev => prev.includes(hash) ? prev : [...prev, hash])
        }
    }, [location.hash])

    const toggleExpand = (id) => {
        setExpandedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        )
    }

    const filtered = schemes.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.desc.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="ai-container py-8">
            {/* --- HEADER --- */}
            {!limit && (
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6 border-b border-slate-100 dark:border-gray-700 pb-6">
                    <div className="space-y-3">
                        <span className="text-ai-primary font-mono text-[9px] uppercase tracking-[0.4em] block">PROTOCOL_ACCESS_LAYER</span>
                        <h1 className="text-3xl font-black text-slate-800 dark:text-gray-100 italic uppercase tracking-tighter">
                            Welfare <span className="text-ai-primary">Schemes</span>
                        </h1>
                        <p className="text-slate-500 dark:text-gray-400 font-medium text-base max-w-2xl leading-snug">
                            Authorized repository of government-backed optimizations and structural support programs
                            for high-yield agricultural nodes.
                        </p>
                    </div>
                    <div className="relative w-full md:w-[350px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-gray-500 h-4 w-4" />
                        <input
                            type="text"
                            placeholder="Initialize protocol search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-slate-50 dark:bg-black border border-slate-200 dark:border-gray-600 text-slate-800 dark:text-gray-200 w-full pl-12 h-12 rounded-xl focus:border-ai-primary focus:ring-1 focus:ring-ai-primary/20 transition-all shadow-sm outline-none text-xs font-medium placeholder:text-slate-300 dark:placeholder:text-gray-500"
                        />
                    </div>
                </div>
            )}

            {/* --- SCHEMES GRID --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filtered.map((s) => (
                    <div
                        key={s.id}
                        id={s.id}
                        className={`
                            bg-white dark:bg-black border transition-all duration-300 group overflow-hidden shadow-sm
                            ${expandedIds.includes(s.id) ? 'ring-2 ring-ai-primary/30 bg-slate-50/50 dark:bg-gray-900/50 rounded-2xl' : 'hover:bg-slate-50 dark:hover:bg-gray-900 hover:border-slate-300 dark:hover:border-gray-600 rounded-xl hover:shadow-md hover:-translate-y-1'}
                            ${highlightedId === s.id ? 'border-ai-primary ring-2 ring-ai-primary/20' : 'border-slate-200 dark:border-gray-700'}
                        `}
                    >
                        <div className="p-4 flex flex-col h-full">
                            {/* Card Top */}
                            <div className="flex justify-between items-start mb-3">
                                <div className={`p-2.5 rounded-lg ${s.bgColor} ${s.color} border border-white transition-all duration-300 group-hover:scale-110 shadow-sm`}>
                                    <s.icon size={18} />
                                </div>
                                <div className="flex flex-col items-end gap-0.5">
                                    <span className="text-[7px] font-black text-slate-400 dark:text-gray-500 border border-slate-100 dark:border-gray-600 px-1.5 py-0.5 rounded-full uppercase tracking-wider bg-slate-50 dark:bg-black">
                                        {s.status}
                                    </span>
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="space-y-1.5 mb-4 flex-1">
                                <h3 className="text-base font-black text-slate-800 dark:text-gray-100 uppercase italic tracking-tight group-hover:text-ai-primary transition-colors">
                                    {s.name}
                                </h3>
                                <p className="text-slate-500 dark:text-gray-400 text-[10px] leading-snug font-medium line-clamp-2">
                                    {s.desc}
                                </p>
                            </div>

                            {/* Expandable Section */}
                            {expandedIds.includes(s.id) && (
                                <div className="mb-4 pt-3 border-t border-slate-100 dark:border-gray-700 space-y-3">
                                    <div className="space-y-1.5">
                                        <h4 className="text-[7px] font-black text-slate-400 dark:text-gray-500 uppercase tracking-[0.3em] flex items-center gap-1">
                                            <Info size={9} className="text-ai-primary" /> Eligibility
                                        </h4>
                                        <div className="space-y-0.5">
                                            {s.eligibility.map((item, idx) => (
                                                <div key={idx} className="flex items-center gap-1.5 p-1.5 bg-slate-50 dark:bg-gray-900 rounded-md border border-slate-100 dark:border-gray-600">
                                                    <CheckCircle2 size={9} className="text-ai-primary" />
                                                    <span className="text-[9px] font-bold text-slate-600 dark:text-gray-300 tracking-wide">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="p-2 bg-ai-primary/5 border border-ai-primary/10 rounded-lg text-[9px] leading-tight text-slate-600 dark:text-gray-300 font-medium italic">
                                        <span className="text-ai-primary font-black uppercase text-[7px] block mb-0.5 tracking-[0.15em]">Benefit:</span>
                                        {s.benefit}
                                    </div>
                                </div>
                            )}

                            {/* Card Footer */}
                            <div className="pt-3 mt-auto border-t border-slate-100 dark:border-gray-700 flex items-center justify-between gap-1.5">
                                <button
                                    onClick={() => toggleExpand(s.id)}
                                    className={`
                                        flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[8px] font-black uppercase tracking-wider transition-all duration-200
                                        ${expandedIds.includes(s.id) ? 'bg-ai-primary text-white shadow-lg hover:shadow-xl hover:brightness-110' : 'bg-slate-100 dark:bg-gray-800 text-slate-400 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-gray-700 hover:text-slate-600 dark:hover:text-white hover:shadow-md'}
                                    `}
                                >
                                    {expandedIds.includes(s.id) ? (
                                        <><ChevronUp size={10} /></>
                                    ) : (
                                        <><ChevronDown size={10} /></>
                                    )}
                                </button>

                                <a
                                    href={s.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 bg-slate-100 dark:bg-gray-800 text-slate-400 dark:text-gray-400 rounded-md hover:text-ai-primary dark:hover:text-ai-primary hover:bg-slate-200 dark:hover:bg-gray-700 transition-all duration-200 hover:shadow-md"
                                >
                                    <ArrowUpRight size={12} />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- BOTTOM CTA --- */}
            {!limit && (
                <div className="mt-12 relative overflow-hidden bg-white dark:bg-black rounded-xl p-6 border border-slate-200 dark:border-gray-700 shadow-lg">
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="p-4 bg-ai-primary/10 rounded-xl border border-ai-primary/20 text-ai-primary shadow-sm">
                                <HelpCircle className="h-6 w-6" />
                            </div>
                            <div className="space-y-1.5 text-left">
                                <h3 className="text-xl font-black text-slate-800 dark:text-gray-100 uppercase italic tracking-tighter">Need Assistance?</h3>
                                <p className="text-slate-500 dark:text-gray-400 text-xs font-medium max-w-md">
                                    Our experts can help you verify eligibility and sync your applications.
                                </p>
                            </div>
                        </div>
                        <button className="bg-ai-primary text-white font-black uppercase italic tracking-[0.2em] text-[9px] px-6 py-3 rounded-lg hover:brightness-105 hover:shadow-lg hover:shadow-ai-primary/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 relative overflow-hidden group">
                            <span className="relative z-10 text-white">Contact Support</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default GovernmentSchemes
