import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import { useAuth } from '../contexts/AuthContext'
import { settingsService } from '../services/SettingsService'
import {
    User, Palette, Shield, Bell, Globe, Moon, Sun, 
    Key, LogOut, ChevronRight, Eye, EyeOff, Save,
    Check, X, AlertCircle, Loader2
} from 'lucide-react'

const SettingsPage = () => {
    const { theme, toggleTheme, isDark } = useTheme()
    const { user, signOut } = useAuth()
    const navigate = useNavigate()
    
    // State management
    const [activeSection, setActiveSection] = useState('appearance')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })
    
    // Form states
    const [passwordForm, setPasswordForm] = useState({
        current: '',
        new: '',
        confirm: ''
    })
    
    const [notificationSettings, setNotificationSettings] = useState({
        notifications_enabled: true,
        email_notifications: true,
        system_alerts: true,
        marketing_updates: false
    })
    
    const [preferences, setPreferences] = useState({
        language: 'en',
        timezone: 'Asia/Kolkata',
        auto_save_preferences: true
    })
    
    // Load user settings on mount
    useEffect(() => {
        if (user) {
            loadUserSettings()
        }
    }, [user])
    
    const loadUserSettings = async () => {
        setLoading(true)
        try {
            const { data, error } = await settingsService.getUserSettings(user.id)
            if (!error && data) {
                // Update notification settings
                setNotificationSettings({
                    notifications_enabled: data.notifications_enabled ?? true,
                    email_notifications: data.email_notifications ?? true,
                    system_alerts: data.system_alerts ?? true,
                    marketing_updates: data.marketing_updates ?? false
                })
                
                // Update preferences
                setPreferences({
                    language: data.language || 'en',
                    timezone: data.timezone || 'Asia/Kolkata',
                    auto_save_preferences: data.auto_save_preferences ?? true
                })
            }
        } catch (error) {
            showMessage('error', 'Failed to load settings')
        } finally {
            setLoading(false)
        }
    }
    
    const showMessage = (type, text, duration = 3000) => {
        setMessage({ type, text })
        setTimeout(() => setMessage({ type: '', text: '' }), duration)
    }
    
    const clearMessage = () => {
        setMessage({ type: '', text: '' })
    }

    const sections = [
        { id: 'account', label: 'Account', icon: User },
        { id: 'appearance', label: 'Appearance', icon: Palette },
        { id: 'privacy', label: 'Privacy & Security', icon: Shield },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'preferences', label: 'Preferences', icon: Globe }
    ]

    const handleLogout = async () => {
        if (window.confirm('Are you sure you want to log out of your account?')) {
            try {
                await signOut()
                showMessage('success', 'Logged out successfully')
            } catch (error) {
                showMessage('error', 'Failed to logout')
            }
        }
    }

    const handlePasswordUpdate = async (e) => {
        e.preventDefault()
        
        // Validation
        if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
            showMessage('error', 'Please fill in all password fields')
            return
        }
        
        if (passwordForm.new !== passwordForm.confirm) {
            showMessage('error', 'New passwords do not match')
            return
        }
        
        if (passwordForm.new.length < 6) {
            showMessage('error', 'Password must be at least 6 characters long')
            return
        }
        
        setSaving(true)
        try {
            const { error } = await settingsService.updatePassword(
                passwordForm.current,
                passwordForm.new
            )
            
            if (error) {
                showMessage('error', error.message || 'Failed to update password')
            } else {
                showMessage('success', 'Password updated successfully')
                setPasswordForm({ current: '', new: '', confirm: '' })
            }
        } catch (error) {
            showMessage('error', 'Failed to update password')
        } finally {
            setSaving(false)
        }
    }

    const SectionButton = ({ section }) => (
        <button
            onClick={() => setActiveSection(section.id)}
            className={`flex items-center gap-4 w-full p-4 rounded-2xl text-left transition-all duration-300 ${
                activeSection === section.id
                    ? 'bg-ai-primary/10 text-ai-primary border border-ai-primary/20 shadow-sm'
                    : 'hover:bg-slate-50 dark:hover:bg-black text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-100'
            }`}
        >
            <section.icon size={20} />
            <span className="font-bold text-sm uppercase tracking-widest">{section.label}</span>
            {activeSection === section.id && (
                <ChevronRight size={16} className="ml-auto" />
            )}
        </button>
    )

    const renderAccountSection = () => (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-2">
                    Account Information
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                    Manage your account details and personal information
                </p>
            </div>
        
            <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-700 rounded-3xl p-8 shadow-sm">
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100 dark:border-slate-700">
                    <div className="w-16 h-16 rounded-full bg-ai-primary/10 dark:bg-ai-primary/20 border-2 border-ai-primary/20 dark:border-ai-primary/30 flex items-center justify-center text-ai-primary">
                        <User size={28} />
                    </div>
                    <div>
                        <h4 className="text-xl font-black text-slate-800 dark:text-slate-100 uppercase italic">
                            {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'}
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                            {user?.email}
                        </p>
                        <span className="inline-block mt-2 px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-full uppercase tracking-widest">
                            Active Account
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div>
                        <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                            Email Address
                        </label>
                        <div className="flex items-center gap-3">
                            <div className="flex-1 h-12 flex items-center px-4 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl font-medium text-slate-700 dark:text-slate-300">
                                {user?.email}
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                            Account ID
                        </label>
                        <div className="h-12 flex items-center px-4 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl font-mono text-xs text-slate-500 dark:text-slate-400">
                            {user?.id?.slice(0, 8)}...{user?.id?.slice(-4)}
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-8 border-t border-slate-100 dark:border-slate-700">
                    <button 
                        onClick={() => navigate('/profile')}
                        className="flex items-center gap-3 px-6 py-3 bg-ai-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:brightness-105 transition-all shadow-lg"
                    >
                        <User size={16} />
                        Edit Full Profile
                    </button>
                    
                    <button 
                        onClick={() => setActiveSection('privacy')}
                        className="flex items-center gap-3 px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
                    >
                        <Shield size={16} />
                        Security Settings
                    </button>
                </div>
            </div>
        </div>
    )

    const renderAppearanceSection = () => (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-2">
                    Appearance Settings
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                    Customize the look and feel of your dashboard
                </p>
            </div>
        
            <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-700 rounded-3xl p-8 shadow-sm">
                <div className="flex items-center justify-between mb-8 pb-8 border-b border-slate-100 dark:border-slate-700">
                    <div>
                        <h4 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-2">
                            Theme Mode
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                            Choose between light and dark appearance
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={async () => {
                                setSaving(true)
                                try {
                                    await toggleTheme()
                                    showMessage('success', `Switched to ${isDark ? 'Light' : 'Dark'} Mode`)
                                } catch (error) {
                                    showMessage('error', 'Failed to change theme')
                                } finally {
                                    setSaving(false)
                                }
                            }}
                            disabled={saving}
                            className="relative w-14 h-8 bg-slate-200 dark:bg-slate-600 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-ai-primary/50 focus:ring-offset-2 dark:focus:ring-offset-slate-800 disabled:opacity-50"
                        >
                            {saving ? (
                                <Loader2 className="absolute top-1 left-1/2 -translate-x-1/2 w-4 h-4 text-slate-600 animate-spin" />
                            ) : (
                                <div className={`absolute top-1 w-6 h-6 bg-white dark:bg-slate-300 rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${
                                    isDark ? 'translate-x-7' : 'translate-x-1'
                                }`}>
                                    {isDark ? (
                                        <Moon className="w-4 h-4 text-slate-600 dark:text-slate-800 m-1" />
                                    ) : (
                                        <Sun className="w-4 h-4 text-amber-500 m-1" />
                                    )}
                                </div>
                            )}
                        </button>
                        <span className="text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest">
                            {isDark ? 'Dark' : 'Light'}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div 
                        onClick={async () => {
                            if (isDark) return
                            setSaving(true)
                            try {
                                await toggleTheme()
                                showMessage('success', 'Switched to Light Mode')
                            } catch (error) {
                                showMessage('error', 'Failed to change theme')
                            } finally {
                                setSaving(false)
                            }
                        }}
                        className={`p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                            !isDark 
                                ? 'border-ai-primary bg-ai-primary/5 shadow-lg' 
                                : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500'
                        }`}
                    >
                        <div className="flex flex-col items-center text-center">
                            <Sun className={`w-8 h-8 mb-3 ${!isDark ? 'text-ai-primary' : 'text-amber-500'}`} />
                            <h5 className={`font-black text-sm uppercase tracking-widest mb-2 ${!isDark ? 'text-ai-primary' : 'text-slate-600 dark:text-slate-300'}`}>
                                Light Mode
                            </h5>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Clean and bright interface
                            </p>
                        </div>
                    </div>

                    <div 
                        onClick={async () => {
                            if (!isDark) return
                            setSaving(true)
                            try {
                                await toggleTheme()
                                showMessage('success', 'Switched to Dark Mode')
                            } catch (error) {
                                showMessage('error', 'Failed to change theme')
                            } finally {
                                setSaving(false)
                            }
                        }}
                        className={`p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                            isDark 
                                ? 'border-ai-primary bg-ai-primary/5 shadow-lg' 
                                : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500'
                        }`}
                    >
                        <div className="flex flex-col items-center text-center">
                            <Moon className={`w-8 h-8 mb-3 ${isDark ? 'text-ai-primary' : 'text-slate-600 dark:text-slate-400'}`} />
                            <h5 className={`font-black text-sm uppercase tracking-widest mb-2 ${isDark ? 'text-ai-primary' : 'text-slate-600 dark:text-slate-300'}`}>
                                Dark Mode
                            </h5>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Easy on the eyes experience
                            </p>
                        </div>
                    </div>

                    <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-600 opacity-50 cursor-not-allowed">
                        <div className="flex flex-col items-center text-center">
                            <Globe className="w-8 h-8 mb-3 text-slate-400" />
                            <h5 className="font-black text-sm uppercase tracking-widest mb-2 text-slate-400">
                                System
                            </h5>
                            <p className="text-xs text-slate-400">
                                Coming soon
                            </p>
                        </div>
                    </div>
                </div>

                {message.text && (
                    <div className={`mt-6 p-4 rounded-xl text-xs font-bold uppercase tracking-widest text-center ${
                        message.type === 'success' 
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800' 
                            : 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800'
                    }`}>
                        {message.text}
                    </div>
                )}
            </div>
        </div>
    )

    const renderPrivacySection = () => (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-2">
                    Privacy & Security
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                    Manage your security settings and privacy preferences
                </p>
            </div>
        
            <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-700 rounded-3xl p-8 shadow-sm space-y-8">
                <div>
                    <h4 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-6">
                        Password Management
                    </h4>
                    <form onSubmit={handlePasswordUpdate} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                                    Current Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={passwordForm.current}
                                        onChange={(e) => setPasswordForm(prev => ({ ...prev, current: e.target.value }))}
                                        className="w-full h-12 px-4 bg-slate-50 dark:bg-black border border-slate-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-ai-primary/50 focus:border-ai-primary text-slate-700 dark:text-slate-300"
                                        placeholder="Enter current password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                                    New Password
                                </label>
                                <input
                                    type="password"
                                    value={passwordForm.new}
                                    onChange={(e) => setPasswordForm(prev => ({ ...prev, new: e.target.value }))}
                                    className="w-full h-12 px-4 bg-slate-50 dark:bg-black border border-slate-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-ai-primary/50 focus:border-ai-primary text-slate-700 dark:text-slate-300"
                                    placeholder="Enter new password"
                                />
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                                Confirm New Password
                            </label>
                            <input
                                type="password"
                                value={passwordForm.confirm}
                                onChange={(e) => setPasswordForm(prev => ({ ...prev, confirm: e.target.value }))}
                                className="w-full h-12 px-4 bg-slate-50 dark:bg-black border border-slate-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-ai-primary/50 focus:border-ai-primary text-slate-700 dark:text-slate-300"
                                placeholder="Confirm new password"
                            />
                        </div>
                        
                        <div className="flex items-center gap-4 pt-4">
                            <button 
                                type="submit"
                                disabled={saving}
                                className="flex items-center gap-2 px-6 py-3 bg-ai-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:brightness-105 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {saving ? (
                                    <>
                                        <Loader2 size={16} className="animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        <Key size={16} />
                                        Update Password
                                    </>
                                )}
                            </button>
                            
                            <button 
                                type="button"
                                onClick={() => setPasswordForm({ current: '', new: '', confirm: '' })}
                                className="px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
                            >
                                <X size={16} />
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>

                <div className="pt-8 border-t border-slate-100 dark:border-slate-700">
                    <h4 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-6">
                        Session Management
                    </h4>
                    <div className="flex items-center justify-between p-6 bg-slate-50 dark:bg-black rounded-2xl">
                        <div>
                            <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                                Active Sessions
                            </h5>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                You're currently signed in on this device
                            </p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-rose-500/20 transition-all"
                        >
                            <LogOut size={14} />
                            Sign Out
                        </button>
                    </div>
                </div>

                {message.text && (
                    <div className={`p-4 rounded-xl text-xs font-bold uppercase tracking-widest text-center ${
                        message.type === 'success' 
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800' 
                            : 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800'
                    }`}>
                        {message.text}
                    </div>
                )}
            </div>
        </div>
    )

    const handleNotificationToggle = async (settingName, value) => {
        const newSettings = { ...notificationSettings, [settingName]: value }
        setNotificationSettings(newSettings)
        
        try {
            await settingsService.updateNotifications(user.id, newSettings)
            showMessage('success', 'Notification settings updated')
        } catch (error) {
            // Revert on error
            setNotificationSettings(prev => ({ ...prev, [settingName]: !value }))
            showMessage('error', 'Failed to update notification settings')
        }
    }

    const renderNotificationsSection = () => (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-2">
                    Notification Preferences
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                    Control how and when you receive notifications
                </p>
            </div>
        
            <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-700 rounded-3xl p-8 shadow-sm space-y-6">
                {[
                    { 
                        key: 'notifications_enabled',
                        title: 'Push Notifications', 
                        description: 'Receive real-time alerts and updates',
                        enabled: notificationSettings.notifications_enabled 
                    },
                    { 
                        key: 'email_notifications',
                        title: 'Email Notifications', 
                        description: 'Important updates sent to your email',
                        enabled: notificationSettings.email_notifications 
                    },
                    { 
                        key: 'system_alerts',
                        title: 'System Alerts', 
                        description: 'Critical system and security notifications',
                        enabled: notificationSettings.system_alerts 
                    },
                    { 
                        key: 'marketing_updates',
                        title: 'Marketing Updates', 
                        description: 'Product announcements and feature updates',
                        enabled: notificationSettings.marketing_updates 
                    }
                ].map((notification) => (
                    <div key={notification.key} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-black rounded-2xl">
                        <div>
                            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                                {notification.title}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                {notification.description}
                            </p>
                        </div>
                        <div className="relative">
                            <button
                                onClick={() => handleNotificationToggle(notification.key, !notification.enabled)}
                                className={`relative w-12 h-6 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-ai-primary/50 ${
                                    notification.enabled 
                                        ? 'bg-ai-primary' 
                                        : 'bg-slate-300 dark:bg-slate-600'
                                }`}
                            >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transform transition-transform duration-300 ease-in-out ${
                                    notification.enabled ? 'translate-x-7' : 'translate-x-1'
                                }`}></div>
                            </button>
                        </div>
                    </div>
                ))}

                {message.text && (
                    <div className={`mt-6 p-4 rounded-xl text-xs font-bold uppercase tracking-widest text-center ${
                        message.type === 'success' 
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800' 
                            : 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800'
                    }`}>
                        {message.text}
                    </div>
                )}
            </div>
        </div>
    )

    const handlePreferenceChange = async (preferenceName, value) => {
        const newPreferences = { ...preferences, [preferenceName]: value }
        setPreferences(newPreferences)
        
        try {
            await settingsService.updatePreferences(user.id, newPreferences)
            showMessage('success', 'Preferences updated')
        } catch (error) {
            // Revert on error
            setPreferences(prev => ({ ...prev, [preferenceName]: value === 'en' ? 'hi' : 'en' }))
            showMessage('error', 'Failed to update preferences')
        }
    }

    const handleClearCache = () => {
        if (window.confirm('Are you sure you want to clear cached data? This will free up storage space.')) {
            localStorage.clear()
            sessionStorage.clear()
            showMessage('success', 'Cache cleared successfully')
        }
    }

    const renderPreferencesSection = () => (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-2">
                    Application Preferences
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                    Customize your application experience
                </p>
            </div>
        
            <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-700 rounded-3xl p-8 shadow-sm space-y-8">
                <div>
                    <h4 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-6">
                        Language & Region
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                                Language
                            </label>
                            <select 
                                value={preferences.language}
                                onChange={(e) => handlePreferenceChange('language', e.target.value)}
                                className="w-full h-12 px-4 bg-slate-50 dark:bg-black border border-slate-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-ai-primary/50 focus:border-ai-primary text-slate-700 dark:text-slate-300 font-medium"
                            >
                                <option value="en">English (United States)</option>
                                <option value="hi">Hindi</option>
                                <option value="hn">हिंदी</option>
                            </select>
                        </div>
                        
                        <div>
                            <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                                Time Zone
                            </label>
                            <select 
                                value={preferences.timezone}
                                onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
                                className="w-full h-12 px-4 bg-slate-50 dark:bg-black border border-slate-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-ai-primary/50 focus:border-ai-primary text-slate-700 dark:text-slate-300 font-medium"
                            >
                                <option value="Asia/Kolkata">(GMT+05:30) India Standard Time</option>
                                <option value="UTC">(GMT+00:00) UTC</option>
                                <option value="America/New_York">(GMT-05:00) Eastern Time</option>
                                <option value="Europe/London">(GMT+00:00) London</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100 dark:border-slate-700">
                    <h4 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight mb-6">
                        Data & Storage
                    </h4>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-black rounded-2xl">
                            <div>
                                <h5 className="font-bold text-slate-800 dark:text-slate-200">
                                    Auto-save Preferences
                                </h5>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Automatically save your settings
                                </p>
                            </div>
                            <button
                                onClick={() => handlePreferenceChange('auto_save_preferences', !preferences.auto_save_preferences)}
                                className={`relative w-12 h-6 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-ai-primary/50 ${
                                    preferences.auto_save_preferences 
                                        ? 'bg-ai-primary' 
                                        : 'bg-slate-300 dark:bg-slate-600'
                                }`}>
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transform transition-transform duration-300 ease-in-out ${
                                    preferences.auto_save_preferences ? 'translate-x-7' : 'translate-x-1'
                                }`}></div>
                            </button>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-black rounded-2xl">
                            <div>
                                <h5 className="font-bold text-slate-800 dark:text-slate-200">
                                    Clear Cache
                                </h5>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Free up storage space by clearing cached data
                                </p>
                            </div>
                            <button 
                                onClick={handleClearCache}
                                className="px-4 py-2 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-300 dark:hover:bg-slate-500 transition-all">
                                    Clear Now
                                </button>
                            </div>
                    </div>
                </div>

                {message.text && (
                    <div className={`mt-6 p-4 rounded-xl text-xs font-bold uppercase tracking-widest text-center ${
                        message.type === 'success' 
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800' 
                            : 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800'
                    }`}>
                        {message.text}
                    </div>
                )}
            </div>
        </div>
    )

    const renderContent = () => {
        switch (activeSection) {
            case 'account': return renderAccountSection()
            case 'appearance': return renderAppearanceSection()
            case 'privacy': return renderPrivacySection()
            case 'notifications': return renderNotificationsSection()
            case 'preferences': return renderPreferencesSection()
            default: return renderAppearanceSection()
        }
    }

    return (
        <div className="max-w-7xl mx-auto py-12 px-6">
            <div className="flex flex-col lg:flex-row gap-10">
                {/* Sidebar Navigation */}
                <div className="lg:w-80 shrink-0">
                    <div className="bg-white dark:bg-black border border-slate-200 dark:border-gray-700 rounded-3xl p-6 shadow-sm sticky top-28">
                        <div className="mb-8 pb-6 border-b border-slate-100 dark:border-slate-700">
                            <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 uppercase italic tracking-tight">
                                Settings
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
                                Manage your account and preferences
                            </p>
                        </div>
                        
                        <nav className="space-y-2">
                            {sections.map(section => (
                                <SectionButton key={section.id} section={section} />
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 min-w-0">
                    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SettingsPage