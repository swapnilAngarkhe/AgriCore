import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Mail, Lock, LogIn, Command, Smartphone, Chrome } from 'lucide-react'

const LoginPage = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [phone, setPhone] = useState('')
    const [otp, setOtp] = useState('')
    const [showOtp, setShowOtp] = useState(false)
    const [authMethod, setAuthMethod] = useState('email') // 'email' or 'phone'
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { signIn, signInWithGoogle, signInWithPhone, verifyOtp } = useAuth()
    const navigate = useNavigate()

    const handleEmailLogin = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const { error } = await signIn(email, password)
            if (error) throw error
            navigate('/')
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
        setError('')
        setLoading(true)
        try {
            const { error } = await signInWithGoogle()
            if (error) throw error
        } catch (error) {
            setError(error.message)
            setLoading(false)
        }
    }

    const handlePhoneSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const { error } = await signInWithPhone(phone)
            if (error) throw error
            setShowOtp(true)
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleVerifyOtp = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const { error } = await verifyOtp(phone, otp)
            if (error) throw error
            navigate('/')
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black px-6 font-sans pt-24 pb-12">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <div className="flex justify-center mb-6">
                        <div className="p-3 bg-ai-primary/10 rounded-2xl border border-ai-primary/20">
                            <Command className="w-8 h-8 text-ai-primary" />
                        </div>
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                        Welcome <span className="text-ai-primary">Back</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-3 font-medium">
                        Secure access to your agricultural data center.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800 p-8 rounded-[2rem] shadow-2xl shadow-slate-200/50 dark:shadow-none backdrop-blur-sm">
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl text-center">
                            {error}
                        </div>
                    )}

                    <div className="flex gap-2 mb-8 p-1 bg-slate-100 dark:bg-gray-800 rounded-xl">
                        <button
                            onClick={() => { setAuthMethod('email'); setShowOtp(false); }}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${authMethod === 'email' ? 'bg-white dark:bg-gray-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-gray-300'}`}
                        >
                            EMAIL
                        </button>
                        <button
                            onClick={() => { setAuthMethod('phone'); setShowOtp(false); }}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${authMethod === 'phone' ? 'bg-white dark:bg-gray-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-gray-300'}`}
                        >
                            PHONE
                        </button>
                    </div>

                    {authMethod === 'email' ? (
                        <form onSubmit={handleEmailLogin} className="space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="name@company.com"
                                        className="ai-input w-full pl-12 h-14 rounded-xl"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider ml-1">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="ai-input w-full pl-12 h-14 rounded-xl"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="ai-btn-primary w-full h-14 mt-4"
                            >
                                {loading ? 'Processing...' : (
                                    <>
                                        <LogIn size={18} /> Sign In
                                    </>
                                )}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={showOtp ? handleVerifyOtp : handlePhoneSubmit} className="space-y-5">
                            {!showOtp ? (
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider ml-1">Phone Number</label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <input
                                            type="tel"
                                            required
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="+1 (555) 000-0000"
                                            className="ai-input w-full pl-12 h-14 rounded-xl"
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider ml-1">Verification Code</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <input
                                            type="text"
                                            required
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            placeholder="Enter 6-digit code"
                                            className="ai-input w-full pl-12 h-14 rounded-xl tracking-[0.5em] text-center font-bold"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setShowOtp(false)}
                                        className="text-[10px] text-ai-primary font-bold uppercase ml-1 mt-1 hover:underline"
                                    >
                                        Change Number
                                    </button>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="ai-btn-primary w-full h-14 mt-4"
                            >
                                {loading ? 'Processing...' : (
                                    <>
                                        {showOtp ? <LogIn size={18} /> : <Smartphone size={18} />}
                                        {showOtp ? 'Verify OTP' : 'Send OTP'}
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-100 dark:border-gray-800"></div>
                        </div>
                        <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                            <span className="bg-white dark:bg-gray-900 px-4 text-slate-400">Or continue with</span>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        disabled={loading}
                        className="ai-btn-secondary w-full h-14 mb-8"
                    >
                        <Chrome size={18} /> Google Account
                    </button>

                    <div className="text-center">
                        <p className="text-xs font-semibold text-slate-400 dark:text-gray-500">
                            New to AgriCore? <Link to="/signup" className="text-ai-primary hover:text-ai-primary/80 transition-colors ml-1 font-bold">Create Account</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginPage
