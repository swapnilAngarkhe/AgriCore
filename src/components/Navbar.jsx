import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, LogOut, User, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

const Navbar = ({ onToggle, isOpen }) => {
    const location = useLocation()
    const navigate = useNavigate()
    const { user, signOut } = useAuth()
    const isHome = location.pathname === '/'

    const navItems = [
        { label: 'Home', id: 'home', to: '/' },
        { label: 'Dashboard', id: 'dashboard', to: '/dashboard' },
        { label: 'Assistant', id: 'ai-assistant', to: '/chat' },
        { label: 'Community', id: 'community', to: '/community' },
        { label: 'Schemes', id: 'schemes', to: '/schemes' },
    ]

    const handleNavClick = (e, item) => {
        // Always navigate to the route for Home tab, regardless of current page
        if (item.id === 'home') {
            e.preventDefault();
            navigate(item.to);
            return;
        }

        if (isHome && item.id) {
            const element = document.getElementById(item.id);
            if (element) {
                e.preventDefault();
                element.scrollIntoView({ behavior: 'smooth' });
                window.history.pushState(null, '', `#${item.id}`);
            }
        }
    }

    const handleLogout = async () => {
        if (window.confirm('Are you sure you want to log out?')) {
            await signOut()
            navigate('/login')
        }
    }

    return (
        <nav className="fixed top-6 inset-x-0 z-[100] px-6 grid grid-cols-[1fr_auto_1fr] items-center pointer-events-none">

            {/* Left Spacer Column */}
            <div></div>

            {/* CENTER ISLAND: Navigation & Logo */}
            <div className="pointer-events-auto">
                <div className="bg-white/80 dark:bg-black/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-2xl shadow-slate-200/50 dark:shadow-black/20 rounded-full px-5 py-2.5 flex items-center gap-6 transition-all duration-300">
                    {/* Logo Area */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onToggle}
                            className="p-2 rounded-full text-slate-500 dark:text-white hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
                        >
                            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                        </button>

                        <Link to="/" className="flex items-center gap-2 group pr-4 border-r border-slate-200 dark:border-white/10 transition-colors">
                            <div className="bg-green-600 text-white p-1.5 rounded-full shadow-lg shadow-green-200 dark:shadow-green-900/10 group-hover:scale-110 transition-all duration-300">
                                <div className="w-3.5 h-3.5 flex items-center justify-center font-black italic text-[10px]">A</div>
                            </div>
                            <span className="text-sm font-bold text-slate-700 dark:text-slate-200 tracking-wide uppercase group-hover:text-green-600 dark:group-hover:text-white transition-colors hidden sm:block">AgriCore</span>
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.id}
                                to={item.to}
                                onClick={(e) => handleNavClick(e, item)}
                                className={`
                                    text-xs font-medium px-4 py-2 rounded-full transition-all duration-300 relative overflow-hidden
                                    ${location.pathname === item.to
                                        ? 'text-white dark:text-black bg-indigo-600 dark:bg-gray-100 shadow-lg shadow-indigo-200 dark:shadow-white/20 font-bold'
                                        : 'text-slate-500 dark:text-white hover:text-ai-primary dark:hover:text-ai-primary hover:bg-slate-100 dark:hover:bg-white/5'}
                                `}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* RIGHT ISLAND: Profile & Actions */}
            <div className="pointer-events-auto flex justify-end">
                {user && (
                    <div className="bg-white/80 dark:bg-black/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-2xl shadow-slate-200/50 dark:shadow-black/20 rounded-full px-3 py-2 flex items-center gap-2 transition-all duration-300">
                        <Link to="/profile" className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full text-xs font-bold text-slate-600 dark:text-white hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                            <User size={14} />
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 border border-red-200 dark:border-red-500/20 text-xs font-bold hover:bg-red-500 hover:text-white transition-all shadow-lg active:scale-95"
                        >
                            <LogOut size={14} />
                        </button>
                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navbar
