import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import HomePage from './pages/HomePage'
import FarmersChatPage from './pages/FarmersChatPage'
import ChatHistoryPage from './pages/ChatHistoryPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ProfilePage from './pages/ProfilePage'
import SettingsPage from './pages/SettingsPage'
import SchemesPage from './pages/SchemesPage'
import CommunityPage from './pages/CommunityPage'

// Components as Pages
import Dashboard from './components/Dashboard'
import ChatBot from './components/ChatBot'
import DiseasePredictor from './components/DiseasePredictor'
import GovernmentSchemes from './components/GovernmentSchemes'

const AppContent = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const { user } = useAuth()
    const mainContentRef = useRef(null);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen)

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (isSidebarOpen && mainContentRef.current && mainContentRef.current.contains(event.target)) {
                setIsSidebarOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, [isSidebarOpen]);

    return (
        <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
            <Navbar onToggle={toggleSidebar} isOpen={isSidebarOpen} />

            <div className="flex flex-1 relative">
                <Sidebar isOpen={isSidebarOpen} />

                <main ref={mainContentRef} className={`flex-1 transition-all duration-300 relative z-10 bg-white ${isSidebarOpen ? 'md:ml-64' : 'ml-0'}`}>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/signup" element={<SignupPage />} />
                        <Route path="/schemes" element={<SchemesPage />} />

                        {/* Protected Routes */}
                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <div className="pt-20 min-h-screen"><Dashboard /></div>
                            </ProtectedRoute>
                        } />

                        <Route path="/chat" element={
                            <ProtectedRoute>
                                <FarmersChatPage />
                            </ProtectedRoute>
                        } />

                        <Route path="/chat/history" element={
                            <ProtectedRoute>
                                <ChatHistoryPage />
                            </ProtectedRoute>
                        } />

                        <Route path="/community" element={
                            <ProtectedRoute>
                                <div className="pt-20 min-h-screen"><CommunityPage /></div>
                            </ProtectedRoute>
                        } />
                        <Route path="/raise-problem" element={
                            <ProtectedRoute>
                                <div className="pt-20 min-h-screen"><CommunityPage /></div>
                            </ProtectedRoute>
                        } />
                        <Route path="/solve-problems" element={
                            <ProtectedRoute>
                                <div className="pt-20 min-h-screen"><CommunityPage /></div>
                            </ProtectedRoute>
                        } />
                        <Route path="/disease/:cropType" element={
                            <ProtectedRoute>
                                <div className="pt-20 min-h-screen"><DiseasePredictor /></div>
                            </ProtectedRoute>
                        } />

                        <Route path="/profile" element={
                            <ProtectedRoute>
                                <div className="pt-20 min-h-screen">
                                    <ProfilePage />
                                </div>
                            </ProtectedRoute>
                        } />

                        <Route path="/settings" element={
                            <ProtectedRoute>
                                <div className="pt-20 min-h-screen">
                                    <SettingsPage />
                                </div>
                            </ProtectedRoute>
                        } />

                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </main>
            </div>
        </div>
    )
}

function App() {
    return (
        <Router>
            <ThemeProvider>
                <AuthProvider>
                    <AppContent />
                </AuthProvider>
            </ThemeProvider>
        </Router>
    )
}

export default App
