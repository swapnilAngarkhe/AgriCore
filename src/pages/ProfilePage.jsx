import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import {
    User, Mail, Phone, MapPin, Sprout, Ruler, Clock, History,
    Edit3, Check, X, Shield, Calendar, Activity, ChevronRight,
    Droplets, Briefcase, ExternalLink
} from 'lucide-react'

const ProfilePage = () => {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [isEditing, setIsEditing] = useState(false)
    const [activeTab, setActiveTab] = useState('personal')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })

    // Profile State
    const [profile, setProfile] = useState({
        // Personal
        fullName: '',
        phone: '',
        email: '',
        village: '',
        district: '',
        state: '',
        // Farmer Details
        cropTypes: '',
        landSize: '',
        experience: '',
        irrigationType: ''
    })

    useEffect(() => {
        if (user) {
            const metadata = user.user_metadata || {}
            setProfile({
                fullName: metadata.full_name || user.email?.split('@')[0] || '',
                phone: user.phone || metadata.phone || '',
                email: user.email || '',
                village: metadata.village || '',
                district: metadata.district || '',
                state: metadata.state || '',
                cropTypes: metadata.crop_types || '',
                landSize: metadata.land_size || '',
                experience: metadata.experience || '',
                irrigationType: metadata.irrigation_type || ''
            })
        }
    }, [user])

    const handleSave = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage({ type: '', text: '' })

        try {
            const { error } = await supabase.auth.updateUser({
                data: {
                    full_name: profile.fullName,
                    phone: profile.phone,
                    village: profile.village,
                    district: profile.district,
                    state: profile.state,
                    crop_types: profile.cropTypes,
                    land_size: profile.landSize,
                    experience: profile.experience,
                    irrigation_type: profile.irrigationType
                }
            })

            if (error) throw error

            setMessage({ type: 'success', text: 'Profile updated successfully!' })
            setIsEditing(false)

            // Auto hide message after 3 seconds
            setTimeout(() => setMessage({ type: '', text: '' }), 3000)
        } catch (err) {
            setMessage({ type: 'error', text: err.message })
        } finally {
            setLoading(false)
        }
    }

    if (!user) return null

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A'
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        })
    }

    const formatTime = (dateString) => {
        if (!dateString) return 'Just now'
        return new Date(dateString).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const SectionHeader = ({ title, subtitle, icon: Icon, color }) => (
        <div className="flex items-center gap-4 mb-8">
            <div className={`p-3 rounded-2xl ${color} bg-white dark:bg-black border border-slate-100 dark:border-gray-700 shadow-sm`}>
                <Icon size={20} />
            </div>
            <div>
                <h3 className="text-lg font-black text-slate-800 dark:text-gray-100 uppercase italic tracking-tight">{title}</h3>
                <p className="text-slate-400 dark:text-gray-500 text-[10px] font-bold uppercase tracking-widest">{subtitle}</p>
            </div>
        </div>
    )

    return (
        <div className="max-w-6xl mx-auto py-12 px-6">
            <div className="flex flex-col lg:flex-row gap-10">

                {/* Fixed Sidebar Navigation */}
                <div className="lg:w-72 shrink-0">
                    <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-800 rounded-[2.5rem] p-8 space-y-8 shadow-sm">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 rounded-full bg-ai-primary/10 dark:bg-ai-primary/20 border-4 border-white dark:border-gray-800 shadow-xl flex items-center justify-center text-ai-primary mb-4 overflow-hidden">
                                {user.user_metadata?.avatar_url ? (
                                    <img src={user.user_metadata.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-3xl font-black">{profile.fullName[0]?.toUpperCase() || 'U'}</span>
                                )}
                            </div>
                            <h2 className="text-xl font-black text-slate-800 dark:text-gray-100 uppercase italic truncate max-w-full px-2">{profile.fullName}</h2>
                            <p className="text-slate-400 dark:text-gray-500 text-[9px] font-black uppercase tracking-[0.2em] mt-1">Farmer ID: {user.id.slice(0, 8)}</p>
                        </div>

                        <nav className="flex flex-col gap-2">
                            {[
                                { id: 'personal', label: 'Personal Info', icon: User },
                                { id: 'farming', label: 'Farmer Details', icon: Sprout },
                                { id: 'account', label: 'Account Info', icon: Shield },
                                { id: 'activity', label: 'Activity Overview', icon: Activity }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-3 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-ai-primary text-white shadow-lg shadow-ai-primary/20' : 'text-slate-500 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-black hover:text-slate-800 dark:hover:text-gray-200'}`}
                                >
                                    <tab.icon size={16} />
                                    {tab.label}
                                </button>
                            ))}
                        </nav>

                        <div className="pt-6 border-t border-slate-50 dark:border-gray-800">
                            {!isEditing ? (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="w-full py-4 bg-slate-900 dark:bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-gray-900 transition-all shadow-xl shadow-slate-200 dark:shadow-gray-950"
                                >
                                    <Edit3 size={14} /> Edit Profile
                                </button>
                            ) : (
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleSave}
                                        disabled={loading}
                                        className="flex-1 py-4 bg-ai-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:brightness-105 transition-all shadow-lg shadow-ai-primary/20"
                                    >
                                        <Check size={14} /> {loading ? 'Saving...' : 'Save'}
                                    </button>
                                    <button
                                        onClick={() => { setIsEditing(false); setMessage({ type: '', text: '' }); }}
                                        className="p-4 bg-slate-100 dark:bg-gray-800 text-slate-500 dark:text-gray-400 rounded-2xl hover:bg-slate-200 dark:hover:bg-black transition-all"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 min-w-0">
                    {message.text && (
                        <div className={`mb-6 p-4 rounded-2xl text-xs font-bold uppercase tracking-widest text-center border animate-in fade-in slide-in-from-top-4 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                            {message.text}
                        </div>
                    )}

                    <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-800 rounded-[2.5rem] p-8 md:p-12 shadow-sm min-h-[600px]">

                        {/* 1. Personal Information Section */}
                        {activeTab === 'personal' && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                <SectionHeader
                                    title="Personal"
                                    subtitle="Information"
                                    icon={User}
                                    color="text-indigo-500"
                                />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={profile.fullName}
                                                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                                                className="ai-input w-full h-14 bg-slate-50 dark:bg-black"
                                                placeholder="Enter your full name"
                                            />
                                        ) : (
                                            <div className="h-14 flex items-center px-6 bg-white dark:bg-black border border-slate-100 dark:border-gray-700 rounded-2xl font-bold text-slate-700 dark:text-gray-200">{profile.fullName || 'Not provided'}</div>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                        <div className="h-14 flex items-center px-6 bg-slate-50 dark:bg-gray-900 border border-slate-50 dark:border-gray-800 rounded-2xl font-bold text-slate-400 cursor-not-allowed">
                                            <Mail size={14} className="mr-3 opacity-50" /> {profile.email}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                                        {isEditing ? (
                                            <input
                                                type="tel"
                                                value={profile.phone}
                                                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                                className="ai-input w-full h-14 bg-slate-50 dark:bg-black"
                                                placeholder="+91-XXXXX-XXXXX"
                                            />
                                        ) : (
                                            <div className="h-14 flex items-center px-6 bg-white dark:bg-black border border-slate-100 dark:border-gray-700 rounded-2xl font-bold text-slate-700 dark:text-gray-200">
                                                <Phone size={14} className="mr-3 text-ai-primary opacity-50" /> {profile.phone || 'Not linked'}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2 md:col-span-2 mt-4 pt-6 border-t border-slate-50">
                                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-4">
                                            <MapPin size={12} /> Geographic Location
                                        </label>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            {['village', 'district', 'state'].map((field) => (
                                                <div key={field} className="space-y-1.5">
                                                    <label className="text-[9px] font-bold text-slate-400 uppercase ml-1 italic">{field}</label>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            value={profile[field]}
                                                            onChange={(e) => setProfile({ ...profile, [field]: e.target.value })}
                                                            className="ai-input w-full h-12 bg-slate-50 dark:bg-black"
                                                            placeholder={`Enter ${field}`}
                                                        />
                                                    ) : (
                                                        <div className="h-12 flex items-center px-4 bg-white dark:bg-black border border-slate-100 dark:border-gray-700 rounded-xl text-xs font-bold text-slate-600 capitalize">
                                                            {profile[field] || '—'}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. Farmer Details Section */}
                        {activeTab === 'farming' && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                <SectionHeader
                                    title="Agricultural"
                                    subtitle="Protocol"
                                    icon={Sprout}
                                    color="text-emerald-500"
                                />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                            <History size={12} /> Typical Crop Types
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={profile.cropTypes}
                                                onChange={(e) => setProfile({ ...profile, cropTypes: e.target.value })}
                                                className="ai-input w-full h-14 bg-slate-50 dark:bg-black"
                                                placeholder="e.g. Rice, Wheat, Sugarcane"
                                            />
                                        ) : (
                                            <div className="px-6 py-4 bg-white dark:bg-black border border-slate-100 dark:border-gray-700 rounded-2xl min-h-[56px] flex flex-wrap gap-2 items-center">
                                                {profile.cropTypes ? profile.cropTypes.split(',').map((crop, i) => (
                                                    <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase rounded-lg border border-emerald-100">{crop.trim()}</span>
                                                )) : <span className="text-slate-300 italic text-xs">No crops listed</span>}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                            <Ruler size={12} /> Cultivation Area (Acres)
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={profile.landSize}
                                                onChange={(e) => setProfile({ ...profile, landSize: e.target.value })}
                                                className="ai-input w-full h-14 bg-slate-50 dark:bg-black"
                                                placeholder="e.g. 5.5"
                                            />
                                        ) : (
                                            <div className="h-14 flex items-center px-6 bg-white dark:bg-black border border-slate-100 dark:border-gray-700 rounded-2xl font-bold text-slate-700 dark:text-gray-200">
                                                {profile.landSize || '0'} <span className="ml-2 text-slate-300 font-medium">Acres</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                            <Briefcase size={12} /> Farming Experience
                                        </label>
                                        {isEditing ? (
                                            <select
                                                value={profile.experience}
                                                onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                                                className="ai-input w-full h-14 bg-slate-50 dark:bg-black"
                                            >
                                                <option value="">Select Experience</option>
                                                <option value="1-5 Years">1-5 Years</option>
                                                <option value="5-10 Years">5-10 Years</option>
                                                <option value="10-20 Years">10-20 Years</option>
                                                <option value="20+ Years">20+ Years</option>
                                            </select>
                                        ) : (
                                            <div className="h-14 flex items-center px-6 bg-white dark:bg-black border border-slate-100 dark:border-gray-700 rounded-2xl font-bold text-slate-700 dark:text-gray-200">
                                                {profile.experience || 'Not specified'}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                            <Droplets size={12} /> Irrigation Type
                                        </label>
                                        {isEditing ? (
                                            <select
                                                value={profile.irrigationType}
                                                onChange={(e) => setProfile({ ...profile, irrigationType: e.target.value })}
                                                className="ai-input w-full h-14 bg-slate-50 dark:bg-black"
                                            >
                                                <option value="">Select Type</option>
                                                <option value="Drip">Drip Irrigation</option>
                                                <option value="Sprinkler">Sprinkler</option>
                                                <option value="Tube Well">Tube Well</option>
                                                <option value="Rainfed">Rainfed</option>
                                                <option value="Canal">Canal</option>
                                            </select>
                                        ) : (
                                            <div className="h-14 flex items-center px-6 bg-white dark:bg-black border border-slate-100 dark:border-gray-700 rounded-2xl font-bold text-slate-700 dark:text-gray-200">
                                                {profile.irrigationType || 'Not specified'}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 3. Account Information Section */}
                        {activeTab === 'account' && (
                            <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
                                <SectionHeader
                                    title="Security"
                                    subtitle="Registry"
                                    icon={Shield}
                                    color="text-slate-800"
                                />

                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="p-6 bg-slate-50 dark:bg-black rounded-3xl border border-slate-100 dark:border-gray-700 flex flex-col gap-2">
                                            <Calendar size={16} className="text-slate-400" />
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Created Date</span>
                                            <span className="text-sm font-black text-slate-800 dark:text-gray-200">{formatDate(user.created_at)}</span>
                                        </div>
                                        <div className="p-6 bg-slate-50 dark:bg-black rounded-3xl border border-slate-100 dark:border-gray-700 flex flex-col gap-2">
                                            <Clock size={16} className="text-slate-400" />
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Terminal Link</span>
                                            <span className="text-sm font-black text-slate-800 dark:text-gray-200">{formatDate(user.last_sign_in_at)} {formatTime(user.last_sign_in_at)}</span>
                                        </div>
                                        <div className="p-6 bg-slate-50 dark:bg-black rounded-3xl border border-slate-100 dark:border-gray-700 flex flex-col gap-2">
                                            <Shield size={16} className="text-slate-400" />
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Auth Method</span>
                                            <span className="text-sm font-black text-ai-primary uppercase italic">{user.app_metadata?.provider || 'EMAIL_PASS'}</span>
                                        </div>
                                    </div>

                                    <div className="p-8 bg-slate-900 dark:bg-black rounded-[2.5rem] text-white flex flex-col md:flex-row items-center gap-8 shadow-2xl shadow-slate-200 dark:shadow-gray-950">
                                        <div className="w-16 h-16 rounded-full bg-ai-primary/20 flex items-center justify-center text-ai-primary shrink-0 border border-ai-primary/30">
                                            <Shield size={32} />
                                        </div>
                                        <div className="flex-1 space-y-2 text-center md:text-left">
                                            <h4 className="text-lg font-black uppercase italic tracking-tight">Security Hardening</h4>
                                            <p className="text-slate-400 text-xs font-medium leading-relaxed max-w-md">Your account is currently protected by standard encryption. Enable Two-Factor Authentication for enhanced node security.</p>
                                        </div>
                                        <button
                                            onClick={() => alert('Encryption protocol active. Enabling Two-Factor Authentication... Check your notification channel.')}
                                            className="px-8 py-4 bg-ai-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:brightness-105 transition-all shrink-0"
                                        >
                                            Enable 2FA
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 4. Activity Overview Section */}
                        {activeTab === 'activity' && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                <SectionHeader
                                    title="Protocol"
                                    subtitle="History"
                                    icon={Activity}
                                    color="text-ai-secondary"
                                />

                                <div className="space-y-4">
                                    {[
                                        { title: 'Disease Diagnostics', info: 'Potato Late Blight Search', date: '2 hours ago', icon: Activity, color: 'bg-rose-50 text-rose-500' },
                                        { title: 'Community Portal', info: 'Replied to Soil Experts Hub', date: 'Yesterday', icon: History, color: 'bg-indigo-50 text-indigo-500' },
                                        { title: 'Scheme Registry', info: 'Viewed PM-KISAN Protocol', date: 'Jan 28, 2026', icon: ExternalLink, color: 'bg-emerald-50 text-emerald-500' }
                                    ].map((item, i) => (
                                        <div key={i} className="group p-6 bg-white dark:bg-black border border-slate-100 dark:border-gray-700 rounded-3xl flex items-center gap-6 hover:bg-slate-50 dark:hover:bg-gray-900 transition-all cursor-pointer">
                                            <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center shrink-0`}>
                                                <item.icon size={20} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-sm font-black text-slate-800 dark:text-gray-200 uppercase italic leading-none mb-1">{item.title}</h4>
                                                <p className="text-xs text-slate-500 dark:text-gray-400 font-medium truncate">{item.info}</p>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <span className="text-[9px] font-black text-slate-300 dark:text-gray-500 uppercase tracking-widest block mb-1">{item.date}</span>
                                                <ChevronRight size={16} className="text-slate-200 dark:text-gray-600 group-hover:text-ai-primary group-hover:translate-x-1 transition-all ml-auto" />
                                            </div>
                                        </div>
                                    ))}

                                    <button
                                        onClick={() => alert('Encryption protocol active. Full logs are restricted to terminal access.')}
                                        className="w-full py-4 border-2 border-dashed border-slate-100 dark:border-gray-700 rounded-3xl text-[10px] font-black text-slate-300 dark:text-gray-500 uppercase tracking-[0.3em] hover:border-slate-200 dark:hover:border-gray-600 hover:text-slate-400 dark:hover:text-gray-400 transition-all mt-6"
                                    >
                                        View All Logged Data
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfilePage
