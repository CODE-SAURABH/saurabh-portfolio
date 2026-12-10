const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL
const isLocalHost =
  typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1'].includes(window.location.hostname)

export const API_BASE_URL = configuredBaseUrl || 'http://localhost:8000/api/v1'
export const PUBLIC_API_ENABLED = Boolean(configuredBaseUrl) || isLocalHost
