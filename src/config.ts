export const MIST_API_BASE = (import.meta.env.VITE_MIST_API_BASE as string | undefined)?.replace(/\/$/, '') || ''

export function apiUrl(path: string) {
  return `${MIST_API_BASE}${path}`
}

export function hasApi() {
  return Boolean(MIST_API_BASE)
}
