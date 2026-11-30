import posthog from 'posthog-js'

// PostHog calls this a write-only key and states it is safe in public apps: it can send
// events, never read them. Keeping it here rather than only in an environment variable
// means a deploy cannot silently lose analytics by forgetting to set one.
const KEY = (import.meta.env.VITE_POSTHOG_KEY as string | undefined) ?? 'phc_nBxYhVLqPYRtXT9RwRYdqCqsQMGd9THiSHAk9pu5VUWk'
const HOST = (import.meta.env.VITE_POSTHOG_HOST as string | undefined) ?? 'https://us.i.posthog.com'

// Running the site locally should not add to the real product data.
const LOCAL = ['localhost', '127.0.0.1', '']

export function startAnalytics() {
  if (!KEY || LOCAL.includes(window.location.hostname)) return
  try {
    posthog.init(KEY, {
      api_host: HOST,
      // Nothing on this site belongs to a customer, so autocapture is left on here —
      // unlike the app, where it could pick up the text of someone's message.
      disable_session_recording: true,
    })
  } catch {
    // Analytics must never stop the page rendering.
  }
}
