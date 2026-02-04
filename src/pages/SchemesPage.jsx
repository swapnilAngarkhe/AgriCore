import { Link } from 'react-router-dom'
import GovernmentSchemes from '../components/GovernmentSchemes'

const SchemesPage = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-black py-16">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 text-center">
                    <span className="text-ai-primary font-mono text-[10px] uppercase tracking-[0.4em] block mb-6">RESOURCE_ASSISTANCE</span>
                    <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-slate-800 dark:text-gray-100 mb-6">
                        Government <span className="text-ai-primary">Schemes</span>
                    </h1>
                    <p className="text-slate-500 dark:text-gray-400 text-lg max-w-3xl mx-auto">
                        Comprehensive repository of government-backed optimization programs and structural support initiatives for high-yield agricultural operations.
                    </p>
                </div>

                <div className="mb-12">
                    <GovernmentSchemes />
                </div>

                <div className="text-center pt-12 border-t border-slate-100 dark:border-gray-700">
                    <Link 
                        to="/" 
                        className="inline-block px-8 py-4 rounded-full bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-200 font-bold hover:bg-slate-200 dark:hover:bg-gray-700 transition-all duration-300 uppercase text-xs tracking-widest"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default SchemesPage