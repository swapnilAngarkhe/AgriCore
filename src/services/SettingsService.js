import { dbHelpers } from '../utils/supabaseClient'
import { supabase } from '../lib/supabase'

class SettingsService {
    constructor() {
        this.cache = new Map()
        this.cacheTimeout = 5 * 60 * 1000 // 5 minutes
    }

    // Cache management
    setCache(key, data) {
        this.cache.set(key, {
            data,
            timestamp: Date.now()
        })
    }

    getCache(key) {
        const cached = this.cache.get(key)
        if (cached && (Date.now() - cached.timestamp) < this.cacheTimeout) {
            return cached.data
        }
        this.cache.delete(key)
        return null
    }

    clearCache(userId) {
        // Clear all cache entries for this user
        const userKeys = Array.from(this.cache.keys()).filter(key => key.startsWith(userId))
        userKeys.forEach(key => this.cache.delete(key))
    }

    // User Settings Operations
    async getUserSettings(userId) {
        const cacheKey = `settings_${userId}`
        const cached = this.getCache(cacheKey)
        if (cached) return { data: cached, error: null }

        try {
            const result = await dbHelpers.getUserSettings(userId)
            if (!result.error) {
                this.setCache(cacheKey, result.data)
            }
            return result
        } catch (error) {
            return { data: null, error }
        }
    }

    async updateUserSettings(userId, settings) {
        try {
            const result = await dbHelpers.updateUserSettings(userId, settings)
            
            if (!result.error) {
                // Update cache
                const cacheKey = `settings_${userId}`
                this.setCache(cacheKey, result.data)
                
                // Trigger real-time update
                this.broadcastSettingsUpdate(userId, result.data)
            }
            
            return result
        } catch (error) {
            return { data: null, error }
        }
    }

    // Password Operations
    async updatePassword(currentPassword, newPassword) {
        try {
            // Validate password strength
            if (newPassword.length < 6) {
                return { 
                    data: null, 
                    error: { message: 'Password must be at least 6 characters long' } 
                }
            }

            const result = await dbHelpers.updatePassword(currentPassword, newPassword)
            return result
        } catch (error) {
            return { data: null, error }
        }
    }

    // Notification Settings
    async updateNotifications(userId, notificationSettings) {
        const validSettings = {
            notifications_enabled: typeof notificationSettings.notifications_enabled === 'boolean' 
                ? notificationSettings.notifications_enabled 
                : true,
            email_notifications: typeof notificationSettings.email_notifications === 'boolean' 
                ? notificationSettings.email_notifications 
                : true,
            system_alerts: typeof notificationSettings.system_alerts === 'boolean' 
                ? notificationSettings.system_alerts 
                : true,
            marketing_updates: typeof notificationSettings.marketing_updates === 'boolean' 
                ? notificationSettings.marketing_updates 
                : false
        }

        return await this.updateUserSettings(userId, validSettings)
    }

    // Preference Settings
    async updatePreferences(userId, preferences) {
        const validPreferences = {}
        
        if (preferences.language && ['en', 'hi', 'hn'].includes(preferences.language)) {
            validPreferences.language = preferences.language
        }
        
        if (preferences.timezone) {
            validPreferences.timezone = preferences.timezone
        }
        
        if (typeof preferences.auto_save_preferences === 'boolean') {
            validPreferences.auto_save_preferences = preferences.auto_save_preferences
        }

        return await this.updateUserSettings(userId, validPreferences)
    }

    // Real-time updates (optional enhancement)
    broadcastSettingsUpdate(userId, settings) {
        // This could be extended to use WebSocket or Supabase real-time
        const event = new CustomEvent('settingsUpdate', {
            detail: { userId, settings }
        })
        window.dispatchEvent(event)
    }

    // Listen for settings updates
    onSettingsUpdate(callback) {
        const handler = (event) => callback(event.detail)
        window.addEventListener('settingsUpdate', handler)
        return () => window.removeEventListener('settingsUpdate', handler)
    }

    // Bulk operations
    async saveMultipleSettings(userId, settingsArray) {
        const results = []
        
        for (const settings of settingsArray) {
            const result = await this.updateUserSettings(userId, settings)
            results.push(result)
            
            // Add small delay to prevent rate limiting
            await new Promise(resolve => setTimeout(resolve, 100))
        }
        
        return results
    }

    // Validation helpers
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(email)
    }

    validatePassword(password) {
        return password && password.length >= 6
    }

    // Cleanup
    cleanup() {
        // Clear expired cache entries
        const now = Date.now()
        for (const [key, value] of this.cache.entries()) {
            if ((now - value.timestamp) >= this.cacheTimeout) {
                this.cache.delete(key)
            }
        }
    }
}

// Singleton instance
export const settingsService = new SettingsService()

// Auto cleanup every 10 minutes
setInterval(() => {
    settingsService.cleanup()
}, 10 * 60 * 1000)

export default settingsService