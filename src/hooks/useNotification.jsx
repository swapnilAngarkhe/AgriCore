import { useState, useCallback } from 'react'

export const useNotification = () => {
    const [notifications, setNotifications] = useState([])

    const addNotification = useCallback((message, type = 'info') => {
        const id = Date.now()
        setNotifications(prev => [...prev, { id, message, type, time: 'Just now' }])

        // Auto-remove after 5 seconds
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id))
        }, 5000)
    }, [])

    const removeNotification = useCallback((id) => {
        setNotifications(prev => prev.filter(n => n.id !== id))
    }, [])

    return {
        notifications,
        addNotification,
        removeNotification
    }
}
