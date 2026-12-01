import { useEffect, useState } from 'react'
import { appLinks, googleSignInUrl, signInState, type SignInState } from './auth'
import { Wordmark } from './Chrome'
import { GoogleG, Icon, MetaLogo } from './icons'
import { SignInReel } from './SignInReel'
import './sign-in.css'

/* /sign-in: Google first, then Instagram connected to that sign-in, on the app. One
   screen on a laptop, no scrolling: the form on paper, and a dark panel showing what
   an evening looks like once it runs. */

/* What the app does, in its own tabs. Only what ships today. */
const feats = [
  { icon: 'comment', title: 'Comment replies', text: 'A keyword in a comment gets your reply in their DMs' },
  { icon: 'message', title: 'DM replies', text: 'Questions sent straight to your inbox, answered too' },
  { icon: 'flask', title: 'Test first', text: 'Try a comment before anything goes live' },
  { icon: 'list', title: 'Activity', text: 'Every reply sent, with who asked and when' },
] as const

export function SignInPage() {
  /* The server HTML is the first step. After hydration the page asks the app who is
     signed in: already connected goes straight to the dashboard, signed in without
     Instagram sees the connect step. ?ref (invite), ?error and ?step come from links
     and from the app's redirects. */
  const [ref, setRef] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [state, setState] = useState<{ kind: 'checking' } | SignInState>({ kind: 'out' })

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('ref')
    if (code && /^[A-Za-z0-9]{4,16}$/.test(code)) setRef(code.toUpperCase())
    setError(params.get('error') ?? '')
    if (params.get('step') === 'connect') setState({ kind: 'connect', email: '' })
    let live = true
    signInState().then(found => {
      if (!live) return
      setState(found)
      if (found.kind === 'ready') window.location.replace(appLinks.dashboard)
    })
    return () => { live = false }
  }, [])

  async function logout() {
    try {
      await fetch(appLinks.logout, { method: 'POST', credentials: 'include' })
    } finally {
      setState({ kind: 'out' })
    }
  }

  const connecting = state.kind === 'connect' || state.kind === 'ready'

  return (
    <div className="st-home si">
      <a className="st-skip" href="#main">Skip to content</a>

      <main id="main" className="si-main">
        <div className="si-form-side">
          <div className="si-top"><Wordmark /><a className="si-back" href="/"><Icon name="chevronLeft" size={16} />Home</a></div>

          <div className="si-card" aria-busy={state.kind === 'checking' || state.kind === 'ready'}>
            <ol className="si-steps" aria-label="Steps">
              <li className={connecting ? 'done' : 'on'} aria-current={connecting ? undefined : 'step'}>
                <span>{connecting ? <Icon name="check" size={13} /> : 1}</span>Sign in
              </li>
              <li className={connecting ? 'on' : ''} aria-current={connecting ? 'step' : undefined}><span>2</span>Connect Instagram</li>
            </ol>

            {state.kind === 'ready' ? (
              <>
                <h1>Welcome back</h1>
                <p className="si-lede">Your Instagram is connected. Opening your dashboard…</p>
                <a className="st-btn si-submit" href={appLinks.dashboard}>Open the dashboard <Icon name="arrow" size={18} /></a>
              </>
            ) : state.kind === 'connect' ? (
              <>
                <h1>Connect your Instagram</h1>
                <p className="si-lede">You’re signed in. stilltyping replies from your Instagram account, so Instagram asks for your permission next. We never see your password.</p>
                <ul className="si-checks">
                  <li><Icon name="user" size={18} /><span><b>A Business or Creator account.</b> A personal account can switch for free in the Instagram app.</span></li>
                  <li><Icon name="key" size={18} /><span><b>Linked to you.</b> Once connected, it belongs to {state.email ? <b>{state.email}</b> : 'this sign-in'} and nobody else can connect it.</span></li>
                </ul>
                <a className="st-btn si-submit si-ig" href={appLinks.connectInstagram}><Icon name="instagram" size={20} />Connect Instagram</a>
                <ol className="si-next" aria-label="What happens next">
                  <li><span>1</span><p>Instagram’s own page opens, so your password stays with Instagram.</p></li>
                  <li><span>2</span><p>Pick <b>Continue with Instagram</b> and approve.</p></li>
                  <li><span>3</span><p>You land on your dashboard.</p></li>
                </ol>
                <p className="si-who">
                  Signed in as <b>{state.email || 'your Google account'}</b> ·{' '}
                  <button type="button" className="si-link-btn" onClick={logout}>Not you? Log out</button>
                </p>
              </>
            ) : (
              <>
                <h1>Sign in to stilltyping</h1>
                <p className="si-lede">Sign in with Google, then connect the Instagram account you want answered. New here? The same button makes your free account.</p>

                {error && <p className="si-error" role="alert">{error}</p>}

                {ref && (
                  <p className="si-invite" role="status">
                    <Icon name="sparkle" size={18} />
                    <span><b>You were invited.</b> Once your first reply goes out, you and the shop that invited you both get +500 replies a month.</span>
                  </p>
                )}

                <a className="si-google" href={googleSignInUrl(ref)}>
                  <GoogleG size={20} />Continue with Google
                </a>

                <p className="si-note">
                  <Icon name="instagram" size={16} />
                  <span>Used “Log in with Instagram” before? Sign in with Google, then connect the same Instagram account. Your automations come with it.</span>
                </p>

                <p className="si-terms">By continuing, you agree to our <a href="/privacy">Privacy policy</a>.</p>
              </>
            )}
          </div>

          <nav className="si-links" aria-label="Help">
            <a href="/support">Support</a>
            <a href="/privacy">Privacy</a>
            <a href="/privacy#retention">Data deletion</a>
          </nav>
        </div>

        <aside className="si-dark" aria-label="About stilltyping">
          <div className="si-dark-top">
            <span className="si-meta st-ig-ring"><MetaLogo height={14} /><span>Verified business</span></span>
          </div>
          <div className="si-dark-body">
            <div className="si-dark-copy">
              <h2>You make the reel. <em>We’ll take the “price?” that follows.</em></h2>
              <p>Pick the words that matter and write the reply once. stilltyping sends it the moment someone asks, in English, <span className="st-l-ta">தமிழ்</span>, <span className="st-l-hi">हिन्दी</span>, <span className="st-l-ml">മലയാളം</span>, <span className="st-l-kn">ಕನ್ನಡ</span> or <span className="st-l-te">తెలుగు</span>.</p>
              <ul className="si-feats">
                {feats.map(f => (
                  <li key={f.title}>
                    <Icon name={f.icon} size={17} />
                    <b>{f.title}</b>
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <SignInReel />
          </div>

          <ul className="si-trust">
            <li><Icon name="shield" size={15} />You approve access on Instagram</li>
            <li><Icon name="lock" size={15} />We never see your password</li>
            <li><Icon name="pause" size={15} />Pause or disconnect any time</li>
          </ul>
        </aside>
      </main>
    </div>
  )
}
