import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, LogOut, User } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

const Navbar = ({ onToggle }) => {
    const location = useLocation()
    const navigate = useNavigate()
    const { user, signOut } = useAuth()
    const isHome = location.pathname === '/'

    const navItems = [
        { label: 'Home', id: 'home', to: '/' },
        { label: 'Dashboard', id: 'dashboard', to: '/dashboard' },
        { label: 'Assistant', id: 'ai-assistant', to: '/chat' },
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
                window.history.pushState(null, '', `/#${item.id}`);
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
        <nav className="fixed top-6 left-0 w-full z-[100] px-6 pointer-events-none flex items-center justify-between">

            {/* Left Spacer (for balance if needed, or sidebar toggle could go here independently) */}
            <div className="w-[200px] hidden lg:block"></div>

            {/* CENTER ISLAND: Navigation & Logo - LIQUID GLASS */}
            <div className="pointer-events-auto mx-auto">
                <div className="bg-white/80 dark:bg-black/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-2xl shadow-slate-200/50 dark:shadow-black/20 rounded-full px-5 py-2.5 flex items-center gap-6 transition-all duration-300">
                    {/* Logo Area */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onToggle}
                            className="p-2 rounded-full text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
                        >
                            <Menu className="h-4 w-4" />
                        </button>

                        <Link to="/" className="flex items-center gap-2 group pr-4 border-r border-slate-200 dark:border-white/10 transition-colors">
                            <div className="bg-indigo-600 dark:bg-white text-white dark:text-black p-1.5 rounded-full shadow-lg shadow-indigo-200 dark:shadow-white/10 group-hover:scale-110 transition-all duration-300">
                                <div className="w-3.5 h-3.5 flex items-center justify-center font-black italic text-[10px]">A</div>
                            </div>
                            <span className="text-sm font-bold text-slate-700 dark:text-slate-200 tracking-wide uppercase group-hover:text-indigo-600 dark:group-hover:text-white transition-colors hidden sm:block">AgriCore</span>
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
                                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5'}
                                `}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* RIGHT ISLAND: Profile & Actions - LIQUID GLASS & SEPARATE */}
            <div className="pointer-events-auto w-[200px] flex justify-end">
                <div className="bg-white/80 dark:bg-black/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-2xl shadow-slate-200/50 dark:shadow-black/20 rounded-full px-3 py-2 flex items-center gap-2 transition-all duration-300">
                    {user ? (
                        <>
                            <Link to="/profile" className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                                <User size={14} />
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 border border-red-200 dark:border-red-500/20 text-xs font-bold hover:bg-red-500 hover:text-white transition-all shadow-lg active:scale-95"
                            >
                                <LogOut size={14} />
                            </button>
                        </>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link to="/login" className="px-4 py-2 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                                Login
                            </Link>
                            <Link to="/signup" className="px-5 py-2 rounded-full bg-indigo-600 dark:bg-white text-white dark:text-black text-xs font-bold hover:bg-indigo-700 dark:hover:bg-slate-200 transition-all shadow-lg active:scale-95">
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar