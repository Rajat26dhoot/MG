/**
 * Application constants
 */

// User roles
export const USER_ROLES = {
    STUDENT: 'student',
    ADMIN: 'admin'
  };
  
  // Assignment statuses
  export const ASSIGNMENT_STATUS = {
    NOT_STARTED: 'not_started',
    IN_PROGRESS: 'in_progress',
    SUBMITTED: 'submitted'
  };
  
  // Sort options
  export const SORT_OPTIONS = {
    DEADLINE: 'deadline',
    TITLE: 'title',
    STATUS: 'status',
    CREATED: 'created'
  };
  
  // Filter options
  export const FILTER_OPTIONS = {
    ALL: 'all',
    PENDING: 'pending',
    SUBMITTED: 'submitted',
    OVERDUE: 'overdue'
  };
  
  // localStorage keys
  export const STORAGE_KEYS = {
    AUTH_USER: 'auth_user',
    ASSIGNMENTS: 'assignments',
    SUBMISSIONS: 'submissions',
    STUDENTS: 'students',
    USERS: 'users'
  };
  
  // Date formats
  export const DATE_FORMATS = {
    FULL: {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    },
    SHORT: {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    },
    TIME: {
      hour: '2-digit',
      minute: '2-digit'
    }
  };
  
  // Validation rules
  export const VALIDATION = {
    TITLE_MIN_LENGTH: 3,
    TITLE_MAX_LENGTH: 100,
    DESCRIPTION_MIN_LENGTH: 10,
    DESCRIPTION_MAX_LENGTH: 1000,
    URL_PATTERN: /^https?:\/\/.+/,
    EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  };
  
  // Toast notification durations (ms)
  export const TOAST_DURATION = {
    SHORT: 2000,
    MEDIUM: 3000,
    LONG: 5000
  };
  
  // Breakpoints (matching Tailwind)
  export const BREAKPOINTS = {
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280,
    '2XL': 1536
  };
  
  // Color palette
  export const COLORS = {
    PRIMARY: '#3b82f6',
    SUCCESS: '#10b981',
    WARNING: '#f59e0b',
    DANGER: '#ef4444',
    INFO: '#06b6d4',
    GRAY: '#6b7280'
  };
  
  export default {
    USER_ROLES,
    ASSIGNMENT_STATUS,
    SORT_OPTIONS,
    FILTER_OPTIONS,
    STORAGE_KEYS,
    DATE_FORMATS,
    VALIDATION,
    TOAST_DURATION,
    BREAKPOINTS,
    COLORS
  };