import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Mail, Lock, UserPlus, Command } from 'lucide-react'

const SignupPage = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { signUp } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (password !== confirmPassword) {
            return setError('Passwords do not match')
        }

        setLoading(true)
        try {
            const { error } = await signUp(email, password)
            if (error) throw error
            alert('Registration initiated. Please check your email inbox to verify your node.')
            navigate('/login')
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
                        Register <span className="text-ai-primary">Node</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-3 font-medium">
                        Create your unique identity in the AgriCore network.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-900/50 border border-slate-200 dark:border-gray-800 p-8 rounded-[2rem] shadow-2xl shadow-slate-200/50 dark:shadow-none backdrop-blur-sm">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl text-center">
                                {error}
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="operator@agricore.io"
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

                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider ml-1">Confirm Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="password"
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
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
                            {loading ? 'Initializing...' : (
                                <>
                                    <UserPlus size={18} /> Deploy Identity
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-xs font-semibold text-slate-400 dark:text-gray-500">
                            Already Registered? <Link to="/login" className="text-ai-primary hover:text-ai-primary/80 transition-colors ml-1 font-bold">Access Terminal</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SignupPage
