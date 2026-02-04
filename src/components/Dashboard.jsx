import { useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet'
import { Activity, Shield, Zap, Globe, PieChart } from 'lucide-react'
import 'leaflet/dist/leaflet.css'

import { useTheme } from '../contexts/ThemeContext'

const Dashboard = () => {
    const { theme } = useTheme()
    const [stats] = useState({
        totalFarmers: 12547,
        activeFarmers: 3842,
        totalQueries: 8934,
        resolvedQueries: 7123
    })

    const regionalData = [
        { name: 'Punjab', lat: 31.1471, lng: 75.3412, farmers: 2340, color: '#10B981' },
        { name: 'Haryana', lat: 29.0588, lng: 76.0856, farmers: 1890, color: '#0EA5E9' },
        { name: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462, farmers: 3210, color: '#8B5CF6' },
        { name: 'Maharashtra', lat: 19.7515, lng: 75.7139, farmers: 2560, color: '#F59E0B' }
    ]

    const StatCard = ({ icon: Icon, title, value, color }) => (
        <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex flex-col gap-2 hover:border-ai-primary/30 dark:hover:border-ai-primary/50 transition-all group shadow-sm dark:shadow-slate-900/10">
            <div className="flex justify-between items-center">
                <span className="text-[8px] font-black uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500">{title}</span>
                <div className={`p-2 rounded-lg bg-slate-50 dark:bg-slate-700 ${color} border border-slate-100 dark:border-slate-600`}>
                    <Icon size={16} />
                </div>
            </div>
            <div className="flex items-end gap-1">
                <span className="text-xl font-black text-slate-800 dark:text-slate-100 italic tracking-tighter">{value.toLocaleString()}</span>
                <span className="text-[8px] font-bold text-ai-primary border border-ai-primary/20 dark:border-ai-primary/30 px-1.5 py-0.5 rounded ml-1">LIVE</span>
            </div>
        </div>
    )

    return (
        <div className="ai-container py-8 space-y-10">
            {/* System Header */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-100 dark:border-slate-800 pb-8">
                <div className="space-y-2">
                    <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 italic uppercase tracking-tighter">Usage Overview</h1>
                    <p className="text-slate-400 dark:text-slate-500 text-sm font-medium">Monitoring platform growth and regional activity across the network.</p>
                </div>
                <div className="flex items-center gap-6 text-[10px] font-black text-slate-300 dark:text-slate-500 uppercase tracking-[0.3em]">
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <StatCard icon={Globe} title="Farmers Joined" value={stats.totalFarmers} color="text-emerald-500" />
                <StatCard icon={Activity} title="Active Now" value={stats.activeFarmers} color="text-sky-500" />
                <StatCard icon={Zap} title="Total Help Requests" value={stats.totalQueries} color="text-violet-500" />
                <StatCard icon={Shield} title="Success Rate" value={stats.resolvedQueries} color="text-emerald-500" />
            </div>

            {/* Core Visualization */}
            <div className="grid lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-3xl overflow-hidden h-[450px] relative shadow-lg dark:shadow-slate-900/20">
                        <MapContainer
                            center={[22.5937, 78.9629]}
                            zoom={4.5}
                            style={{ height: '100%', width: '100%', background: theme === 'dark' ? '#1e293b' : '#F8FAFC' }}
                            zoomControl={false}
                        >
                            <TileLayer
                                url={theme === 'dark'
                                    ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                                    : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                                }
                                attribution='&copy; CARTO'
                            />
                            {regionalData.map((node, i) => (
                                <CircleMarker
                                    key={i}
                                    center={[node.lat, node.lng]}
                                    radius={12}
                                    fillColor={node.color}
                                    color="#fff"
                                    weight={2}
                                    opacity={0.3}
                                    fillOpacity={0.6}
                                >
                                    <Tooltip direction="top" className="!bg-white dark:!bg-slate-800 !border-slate-200 dark:!border-slate-700 !text-slate-800 dark:!text-slate-200 p-3 !rounded-xl !shadow-2xl">
                                        <div className="font-black italic uppercase text-xs mb-1">{node.name}</div>
                                        <div className="text-[10px] text-ai-primary font-bold uppercase tracking-widest">{node.farmers} Farmers Registered</div>
                                    </Tooltip>
                                </CircleMarker>
                            ))}
                        </MapContainer>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 h-full space-y-8 flex flex-col justify-between shadow-sm dark:shadow-slate-900/10">
                        <div className="space-y-6">
                            <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] border-b border-slate-100 dark:border-slate-700 pb-4">
                                Regional Distribution
                            </h3>
                            <div className="space-y-6">
                                {regionalData.map((node, i) => (
                                    <div key={i} className="flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: node.color }}></div>
                                            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest">{node.name}</span>
                                        </div>
                                        <span className="text-sm font-black text-slate-800 dark:text-slate-200 italic underline decoration-ai-primary/30 dark:decoration-ai-primary/50 underline-offset-4">{node.farmers}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button className="bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-100 dark:hover:bg-slate-600 hover:text-slate-600 dark:hover:text-white transition-all shadow-sm">
                            Export Configuration
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Dashboard
