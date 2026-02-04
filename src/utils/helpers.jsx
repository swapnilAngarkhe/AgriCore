/**
 * Formats a date string to a human-readable format
 * @param {string|Date} date 
 */
export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
};

/**
 * Capitalizes the first letter of a string
 * @param {string} string 
 */
export const capitalize = (string) => {
    return string ? string.charAt(0).toUpperCase() + string.slice(1) : '';
};

/**
 * Truncates text with ellipsis
 * @param {string} text 
 * @param {number} length 
 */
export const truncate = (text, length = 100) => {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
};

/**
 * Simulation of a follow-up reminder check
 * In a real app, this would be a background job on the server
 */
export const checkFollowUpReminders = () => {
    console.log('Checking for query resolutions that need follow-up (10-12 days)...');
    // Logic to identify queries solved 10 days ago and trigger notification
};
