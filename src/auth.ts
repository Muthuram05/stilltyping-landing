import { APP_URL } from './Chrome'

/* Signing in runs on the app (automation.stilltyping.in), which owns the session
   cookie: Google first, then Instagram connected to that sign-in. /sign-in here starts
   it, and asks the app who is signed in to show the right step. The two addresses are
   the same site, so the app's cookie comes along (the app allows this origin by CORS). */

/* The live app by default; in development, .env.development.local can set
   VITE_APP_URL=http://localhost:5174 to test against a local stilltyping-frontend. */
const app = ((import.meta.env.VITE_APP_URL as string | undefined) || APP_URL).replace(/\/$/, '')

export const appLinks = {
  dashboard: `${app}/`,
  connectInstagram: `${app}/auth/instagram`,
  session: `${app}/api/session`,
  logout: `${app}/auth/logout`,
}

export function googleSignInUrl(ref?: string | null): string {
  const params = new URLSearchParams({ source: 'site' })
  if (ref) params.set('ref', ref)
  return `${app}/auth/google?${params}`
}

export type SignInState =
  | { kind: 'out' }
  | { kind: 'connect'; email: string }
  | { kind: 'ready' }

/* Who is signed in on the app. Anything unexpected counts as signed out, so the page
   always offers a way forward. */
export async function signInState(): Promise<SignInState> {
  try {
    const res = await fetch(appLinks.session, { credentials: 'include' })
    if (!res.ok) return { kind: 'out' }
    const data = await res.json() as { user?: { email?: string }; account?: unknown }
    if (data.account) return { kind: 'ready' }
    return { kind: 'connect', email: data.user?.email ?? '' }
  } catch {
    return { kind: 'out' }
  }
}
