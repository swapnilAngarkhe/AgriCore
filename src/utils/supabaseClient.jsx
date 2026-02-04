// Supabase Client Configuration
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase credentials not found. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper functions for database operations ONLY (Auth removed)
export const dbHelpers = {
    // Queries operations
    createQuery: async (queryData) => {
        const { data, error } = await supabase
            .from('queries')
            .insert([queryData])
            .select()
        return { data, error }
    },

    getAllQueries: async () => {
        const { data, error } = await supabase
            .from('queries')
            .select(`
        *,
        users:user_id (name, location),
        responses (count)
      `)
            .order('created_at', { ascending: false })
        return { data, error }
    },

    getQueryById: async (id) => {
        const { data, error } = await supabase
            .from('queries')
            .select(`
        *,
        users:user_id (name, location),
        responses (*, users:user_id (name))
      `)
            .eq('id', id)
            .single()
        return { data, error }
    },

    // Responses operations
    createResponse: async (responseData) => {
        const { data, error } = await supabase
            .from('responses')
            .insert([responseData])
            .select()
        return { data, error }
    },

    // Chat operations (Simplified for guest nodes)
    createConversation: async (userId, title) => {
        const { data, error } = await supabase
            .from('chat_conversations')
            .insert([{ user_id: userId, title }])
            .select()
        return { data, error }
    },

    getConversations: async (userId) => {
        const { data, error } = await supabase
            .from('chat_conversations')
            .select('*')
            .eq('user_id', userId)
            .order('updated_at', { ascending: false })
        return { data, error }
    },

    getChatMessages: async (conversationId) => {
        const { data, error } = await supabase
            .from('chat_messages')
            .select('*')
            .eq('conversation_id', conversationId)
            .order('created_at', { ascending: true })
        return { data, error }
    },

    addChatMessage: async (messageData) => {
        const { data, error } = await supabase
            .from('chat_messages')
            .insert([messageData])
            .select()
        return { data, error }
    },

    // Government schemes
    getGovernmentSchemes: async () => {
        const { data, error } = await supabase
            .from('government_schemes')
            .select('*')
            .order('created_at', { ascending: false })
        return { data, error }
    },

    // User profile
    getUserProfile: async (userId) => {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .single()
        return { data, error }
    },

    // Analytics
    getUserStats: async () => {
        const { count: totalUsers } = await supabase
            .from('users')
            .select('*', { count: 'exact', head: true })

        const { count: activeQueries } = await supabase
            .from('queries')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'open')

        return { totalUsers, activeQueries }
    },

    // User Settings
    getUserSettings: async (userId) => {
        const { data, error } = await supabase
            .from('user_settings')
            .select('*')
            .eq('user_id', userId)
            .single()
        
        // If no settings exist, create default settings
        if (error && error.code === 'PGRST116') {
            const { data: newSettings, error: createError } = await supabase
                .from('user_settings')
                .insert([
                    {
                        user_id: userId,
                        theme: 'light',
                        notifications_enabled: true,
                        email_notifications: true,
                        system_alerts: true,
                        marketing_updates: false,
                        language: 'en',
                        timezone: 'Asia/Kolkata',
                        auto_save_preferences: true
                    }
                ])
                .select()
                .single()
            
            return { data: newSettings, error: createError }
        }
        
        return { data, error }
    },

    updateUserSettings: async (userId, settings) => {
        const { data, error } = await supabase
            .from('user_settings')
            .upsert(
                { user_id: userId, ...settings },
                { onConflict: 'user_id' }
            )
            .select()
            .single()
        return { data, error }
    },

    // Password Update
    updatePassword: async (currentPassword, newPassword) => {
        // First verify current password by attempting sign in
        const { data: { user }, error: signInError } = await supabase.auth.signInWithPassword({
            email: (await supabase.auth.getUser()).data.user.email,
            password: currentPassword
        })

        if (signInError) {
            return { error: { message: 'Current password is incorrect' } }
        }

        // Update password
        const { error } = await supabase.auth.updateUser({
            password: newPassword
        })

        return { error }
    }
}

export default supabase
