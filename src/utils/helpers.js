/**
 * Utility functions for the application
 */

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {object} options - Formatting options
 * @returns {string} - Formatted date string
 */
export const formatDate = (date, options = {}) => {
    if (!date) return 'N/A';
  
    const dateObj = typeof date === 'string' ? new Date(date) : date;
  
    if (isNaN(dateObj.getTime())) return 'Invalid Date';
  
    const defaultOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      ...options
    };
  
    return dateObj.toLocaleDateString('en-US', defaultOptions);
  };
  
  /**
   * Format date to short format (e.g., "Nov 15, 2025")
   * @param {string|Date} date - Date to format
   * @returns {string} - Formatted date string
   */
  export const formatDateShort = (date) => {
    return formatDate(date, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  /**
   * Format date to time only (e.g., "2:30 PM")
   * @param {string|Date} date - Date to format
   * @returns {string} - Formatted time string
   */
  export const formatTime = (date) => {
    if (!date) return 'N/A';
  
    const dateObj = typeof date === 'string' ? new Date(date) : date;
  
    if (isNaN(dateObj.getTime())) return 'Invalid Time';
  
    return dateObj.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  /**
   * Get relative time string (e.g., "2 hours ago", "in 3 days")
   * @param {string|Date} date - Date to compare
   * @returns {string} - Relative time string
   */
  export const getRelativeTime = (date) => {
    if (!date) return 'N/A';
  
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffMs = dateObj - now;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
  
    if (Math.abs(diffDays) > 7) {
      return formatDateShort(date);
    }
  
    if (diffDays > 0) return `in ${diffDays} day${diffDays !== 1 ? 's' : ''}`;
    if (diffDays < 0) return `${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? 's' : ''} ago`;
    if (diffHours > 0) return `in ${diffHours} hour${diffHours !== 1 ? 's' : ''}`;
    if (diffHours < 0) return `${Math.abs(diffHours)} hour${Math.abs(diffHours) !== 1 ? 's' : ''} ago`;
    if (diffMins > 0) return `in ${diffMins} minute${diffMins !== 1 ? 's' : ''}`;
    if (diffMins < 0) return `${Math.abs(diffMins)} minute${Math.abs(diffMins) !== 1 ? 's' : ''} ago`;
    
    return 'just now';
  };
  
  /**
   * Check if a date is overdue
   * @param {string|Date} deadline - Deadline to check
   * @returns {boolean} - True if overdue
   */
  export const isOverdue = (deadline) => {
    if (!deadline) return false;
  
    const deadlineDate = typeof deadline === 'string' ? new Date(deadline) : deadline;
    const now = new Date();
  
    return deadlineDate < now;
  };
  
  /**
   * Get days until deadline
   * @param {string|Date} deadline - Deadline to check
   * @returns {number} - Days until deadline (negative if overdue)
   */
  export const getDaysUntilDeadline = (deadline) => {
    if (!deadline) return 0;
  
    const deadlineDate = typeof deadline === 'string' ? new Date(deadline) : deadline;
    const now = new Date();
    const diffMs = deadlineDate - now;
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  
    return diffDays;
  };
  
  /**
   * Calculate percentage
   * @param {number} value - Current value
   * @param {number} total - Total value
   * @param {number} decimals - Decimal places (default: 0)
   * @returns {number} - Percentage
   */
  export const calculatePercentage = (value, total, decimals = 0) => {
    if (total === 0) return 0;
    const percentage = (value / total) * 100;
    return parseFloat(percentage.toFixed(decimals));
  };
  
  /**
   * Truncate text with ellipsis
   * @param {string} text - Text to truncate
   * @param {number} maxLength - Maximum length
   * @returns {string} - Truncated text
   */
  export const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };
  
  /**
   * Validate URL format
   * @param {string} url - URL to validate
   * @returns {boolean} - True if valid URL
   */
  export const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch (error) {
      return false;
    }
  };
  
  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} - True if valid email
   */
  export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  
  /**
   * Generate random ID
   * @param {string} prefix - Prefix for ID
   * @returns {string} - Random ID
   */
  export const generateId = (prefix = 'id') => {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };
  
  /**
   * Sort array by key
   * @param {Array} array - Array to sort
   * @param {string} key - Key to sort by
   * @param {string} order - 'asc' or 'desc'
   * @returns {Array} - Sorted array
   */
  export const sortByKey = (array, key, order = 'asc') => {
    return [...array].sort((a, b) => {
      const aVal = a[key];
      const bVal = b[key];
  
      if (aVal < bVal) return order === 'asc' ? -1 : 1;
      if (aVal > bVal) return order === 'asc' ? 1 : -1;
      return 0;
    });
  };
  
  /**
   * Group array by key
   * @param {Array} array - Array to group
   * @param {string} key - Key to group by
   * @returns {Object} - Grouped object
   */
  export const groupBy = (array, key) => {
    return array.reduce((result, item) => {
      const groupKey = item[key];
      if (!result[groupKey]) {
        result[groupKey] = [];
      }
      result[groupKey].push(item);
      return result;
    }, {});
  };
  
  /**
   * Debounce function
   * @param {Function} func - Function to debounce
   * @param {number} wait - Wait time in ms
   * @returns {Function} - Debounced function
   */
  export const debounce = (func, wait = 300) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };
  
  /**
   * Deep clone object
   * @param {Object} obj - Object to clone
   * @returns {Object} - Cloned object
   */
  export const deepClone = (obj) => {
    return JSON.parse(JSON.stringify(obj));
  };
  
  /**
   * Check if object is empty
   * @param {Object} obj - Object to check
   * @returns {boolean} - True if empty
   */
  export const isEmpty = (obj) => {
    if (!obj) return true;
    return Object.keys(obj).length === 0;
  };
  
  /**
   * Format file size
   * @param {number} bytes - Size in bytes
   * @returns {string} - Formatted size string
   */
  export const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
  
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
  
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };
  
  /**
   * Capitalize first letter
   * @param {string} string - String to capitalize
   * @returns {string} - Capitalized string
   */
  export const capitalize = (string) => {
    if (!string) return '';
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  };
  
  /**
   * Get initials from name
   * @param {string} name - Full name
   * @returns {string} - Initials
   */
  export const getInitials = (name) => {
    if (!name) return '';
    
    const names = name.trim().split(' ');
    if (names.length === 1) {
      return names[0].charAt(0).toUpperCase();
    }
    
    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
  };
  
  /**
   * Get random color for avatar
   * @param {string} seed - Seed for color generation
   * @returns {string} - Hex color
   */
  export const getRandomColor = (seed) => {
    const colors = [
      '#3b82f6', // blue
      '#10b981', // green
      '#f59e0b', // yellow
      '#ef4444', // red
      '#8b5cf6', // purple
      '#ec4899', // pink
      '#06b6d4', // cyan
      '#f97316', // orange
    ];
  
    if (!seed) return colors[0];
  
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    }
  
    return colors[Math.abs(hash) % colors.length];
  };
  
  /**
   * Copy text to clipboard
   * @param {string} text - Text to copy
   * @returns {Promise<boolean>} - Success status
   */
  export const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      console.error('Failed to copy:', error);
      return false;
    }
  };
  
  /**
   * Download data as JSON file
   * @param {Object} data - Data to download
   * @param {string} filename - Filename
   */
  export const downloadJSON = (data, filename = 'data.json') => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  
  /**
   * Get status color class
   * @param {string} status - Status value
   * @returns {string} - Tailwind color class
   */
  export const getStatusColor = (status) => {
    const colors = {
      submitted: 'text-green-600 bg-green-100',
      pending: 'text-yellow-600 bg-yellow-100',
      not_started: 'text-gray-600 bg-gray-100',
      overdue: 'text-red-600 bg-red-100'
    };
  
    return colors[status] || colors.not_started;
  };
  
  /**
   * Get priority badge color
   * @param {string} priority - Priority level
   * @returns {string} - Tailwind color class
   */
  export const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-red-600 bg-red-100',
      medium: 'text-yellow-600 bg-yellow-100',
      low: 'text-green-600 bg-green-100'
    };
  
    return colors[priority] || colors.medium;
  };
  
  export default {
    formatDate,
    formatDateShort,
    formatTime,
    getRelativeTime,
    isOverdue,
    getDaysUntilDeadline,
    calculatePercentage,
    truncateText,
    isValidUrl,
    isValidEmail,
    generateId,
    sortByKey,
    groupBy,
    debounce,
    deepClone,
    isEmpty,
    formatFileSize,
    capitalize,
    getInitials,
    getRandomColor,
    copyToClipboard,
    downloadJSON,
    getStatusColor,
    getPriorityColor
  };