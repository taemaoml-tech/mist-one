import { apiUrl, hasApi } from './config'

export type MistUser = { id: string; email?: string; phone_number?: string; display_name?: string; username?: string }
const TOKEN_KEY = 'mist.accessToken'
const REFRESH_KEY = 'mist.refreshToken'

export function getToken() { return localStorage.getItem(TOKEN_KEY) || '' }
export function setSession(token?: string, refreshToken?: string) {
  if (token) localStorage.setItem(TOKEN_KEY, token); else localStorage.removeItem(TOKEN_KEY)
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken); else localStorage.removeItem(REFRESH_KEY)
}
export function clearSession() { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(REFRESH_KEY) }

export async function fetchMe(): Promise<MistUser | null> {
  if (!hasApi() || !getToken()) return null
  const res = await fetch(apiUrl('/api/mist-account/me'), { headers: { Authorization: `Bearer ${getToken()}` }, credentials: 'include' })
  if (!res.ok) return null
  const data = await res.json().catch(() => ({}))
  return (data?.user as MistUser) || null
}
