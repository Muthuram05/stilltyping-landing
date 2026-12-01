import type { ReactNode } from 'react'
import { guides } from './content'
import { Icon, MetaLogo } from './icons'
import './home.css'
import './doc.css'

/* The product that actually runs. The guide pages still point at the older portal. */
export const APP_URL = 'https://automation.stilltyping.in/'
export const SUPPORT_EMAIL = 'support@stilltyping.in'

export function Wordmark({ className = 'st-word' }: { className?: string }) {
  return (
    <a className={className} href="/" aria-label="stilltyping home">
      <img src="/stilltyping.png" width="28" height="28" alt="" aria-hidden="true" draggable={false} />
      <span>stilltyping</span>
    </a>
  )
}

/* A floating pill. On small screens the links fold into a menu built on <details>, so
   it opens without JavaScript too. */
export function SiteHeader({ navLabel, children }: { navLabel: string; children: ReactNode }) {
  return (
    <header className="st-head">
      <div className="st-wrap st-head-in">
        <Wordmark />
        <nav className="st-head-nav" aria-label={navLabel}>{children}</nav>
        <div className="st-head-end">
          <a className="st-head-login" href="/sign-in">Log in</a>
          <a className="st-btn st-btn-sm" href={APP_URL}>Start free</a>
          <details className="st-menu">
            <summary aria-label="Menu"><Icon name="menu" size={22} /></summary>
            <nav className="st-menu-panel" aria-label={`${navLabel} (menu)`}>
              {children}
              <a href="/sign-in">Log in</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="st-foot">
      <div className="st-wrap st-foot-in">
        <div className="st-foot-brand">
          <Wordmark />
          <p>Instagram comment and DM replies, in English, Tamil, Hindi, Malayalam, Kannada and Telugu. Free.</p>
          <p className="st-foot-meta"><MetaLogo height={13} /> Verified business · Official Instagram API</p>
        </div>
        <nav aria-label="Product">
          <b>Product</b>
          <a href="/#how">How it works</a>
          <a href="/#languages">Languages</a>
          <a href="/#free">Free plan</a>
          <a href="/#questions">Questions</a>
        </nav>
        <nav aria-label="Coming next">
          <b>Coming next</b>
          {guides.map(guide => <a key={guide.path} href={guide.path}>{guide.label}</a>)}
          <a href="/#next">MCP support</a>
        </nav>
        <nav aria-label="Help">
          <b>Help</b>
          <a href="/sign-in">Log in</a>
          <a href="/support">Support</a>
          <a href="/privacy">Privacy policy</a>
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </nav>
      </div>
    </footer>
  )
}

/* What we are building next. It also keeps every public page one click from the others. */
function RelatedGuides() {
  return (
    <section className="st-wrap st-next" aria-labelledby="related-title">
      <h2 className="st-h2" id="related-title">Where stilltyping is going</h2>
      <p className="st-lede">Answering by keyword is the first step. These are the parts we are building next.</p>
      <div className="st-next-list">
        {guides.map(guide => (
          <a key={guide.path} href={guide.path}>
            <strong>{guide.label}</strong>
            <span>{guide.description}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

/* The shell the written pages share: the homepage's header, a soft lavender masthead,
   then a reading column. */
export function DocPage(
  { label, title, lead, actions, children }:
  { label: string; title: string; lead: string; actions?: ReactNode; children: ReactNode },
) {
  return (
    <div className="st-home st-doc">
      <a className="st-skip" href="#main">Skip to content</a>
      <SiteHeader navLabel="Pages">
        <a href="/">Home</a>
        <a href="/support">Support</a>
        <a href="/privacy">Privacy</a>
      </SiteHeader>

      <main id="main">
        <div className="st-night st-doc-top">
          <div className="st-wrap">
            <nav className="st-crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{label}</span>
            </nav>
            <h1>{title}</h1>
            <p className="st-doc-lead">{lead}</p>
            {actions && <div className="st-doc-do">{actions}</div>}
          </div>
        </div>

        {children}
        <RelatedGuides />
      </main>

      <SiteFooter />
    </div>
  )
}
