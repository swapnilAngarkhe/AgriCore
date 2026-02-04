import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { dbHelpers } from '../utils/supabaseClient'

const ThemeContext = createContext({})

export const ThemeProvider = ({ children }) => {
    const { user } = useAuth()
    const [theme, setTheme] = useState('light')
    const [isLoading, setIsLoading] = useState(true)

    // Load theme from database or localStorage
    useEffect(() => {
        const loadTheme = async () => {
            if (user) {
                // Try to get theme from database
                try {
                    const { data: settings } = await dbHelpers.getUserSettings(user.id)
                    if (settings?.theme) {
                        setTheme(settings.theme)
                        setIsLoading(false)
                        return
                    }
                } catch (error) {
                    console.warn('Failed to load theme from database:', error)
                }
            }
            
            // Fallback to localStorage or system preference
            const savedTheme = localStorage.getItem('theme')
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
            
            if (savedTheme) {
                setTheme(savedTheme)
            } else if (prefersDark) {
                setTheme('dark')
            }
            setIsLoading(false)
        }

        loadTheme()
    }, [user])

    // Apply theme to document
    useEffect(() => {
        if (isLoading) return
        
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
        
        // Save to localStorage
        localStorage.setItem('theme', theme)
    }, [theme, isLoading])

    const toggleTheme = async () => {
        const newTheme = theme === 'light' ? 'dark' : 'light'
        setTheme(newTheme)
        
        // Save to database if user is logged in
        if (user) {
            try {
                await dbHelpers.updateUserSettings(user.id, { theme: newTheme })
            } catch (error) {
                console.error('Failed to save theme to database:', error)
            }
        }
    }

    const value = {
        theme,
        toggleTheme,
        isDark: theme === 'dark',
        isLoading
    }

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => useContext(ThemeContext)