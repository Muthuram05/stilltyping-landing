# Sign-in: Google first, then Instagram

Built in stilltyping-backend and stilltyping-frontend on branch `google-login`. This site's `/sign-in`
(noindex, not in the sitemap) only starts it: "Continue with Google" goes to
`https://automation.stilltyping.in/auth/google`, carrying `?ref=` for invite links.

## Flow

1. `/auth/google` → Google (PKCE, `openid email profile`) → `/auth/google/callback`
   creates or finds the person (`users` table, matched on Google's `sub`) and signs them in.
2. The app shows "Connect your Instagram". `/auth/instagram` only works once signed in;
   the callback records the Instagram account against that person.
3. An Instagram account connected by someone else is refused, and the free plan allows one
   per person. Accounts connected before this existed are claimed, automations and all,
   by the first signed-in person who reconnects them.

## Before deploying

- Google Cloud → Credentials → OAuth client (Web). Authorised redirect URI:
  `<BASE_URL>/auth/google/callback` (BASE_URL is the app's public URL).
- Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` on stilltyping-backend. Without them the
  button says Google sign-in isn't set up.
- Everyone signed in today with Instagram only is signed out once and signs in with Google.
