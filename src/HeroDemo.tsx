import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Icon } from './icons'
import { matches } from './match'

/* The hero's live demo: the customer's own phone. They comment on @your.shop's reel and
   the reply lands in their Instagram DMs, matched by the same rules the product uses
   (match.ts). The server renders a finished exchange, so the first frame is complete
   without JavaScript. */

type Lang = 'en' | 'ta' | 'hi' | 'ml' | 'kn' | 'te'

interface DemoRule { lang: Lang; label: string; keywords: string[]; reply: string }

/* One automation per language, as a seller would set it up. The replies are examples;
   a seller writes their own. */
const RULES: DemoRule[] = [
  { lang: 'ta', label: 'விலை', keywords: ['விலை'], reply: 'வணக்கம்! விலை ₹1,290, டெலிவரி உட்பட. 👉 yourshop.in/new' },
  { lang: 'hi', label: 'कीमत', keywords: ['कीमत', 'दाम'], reply: 'नमस्ते! कीमत ₹1,290, डिलीवरी सहित। 👉 yourshop.in/new' },
  { lang: 'ml', label: 'വില', keywords: ['വില'], reply: 'നമസ്കാരം! വില ₹1,290, ഡെലിവറി ഉൾപ്പെടെ. 👉 yourshop.in/new' },
  { lang: 'kn', label: 'ಬೆಲೆ', keywords: ['ಬೆಲೆ'], reply: 'ನಮಸ್ಕಾರ! ಬೆಲೆ ₹1,290, ಡೆಲಿವರಿ ಸೇರಿ. 👉 yourshop.in/new' },
  { lang: 'te', label: 'ధర', keywords: ['ధర'], reply: 'నమస్తే! ధర ₹1,290, డెలివరీతో కలిపి. 👉 yourshop.in/new' },
  { lang: 'en', label: 'price', keywords: ['price', 'cost', 'how much'], reply: 'Hi! It’s ₹1,290 including delivery. Full range here 👉 yourshop.in/new' },
  { lang: 'en', label: 'link', keywords: ['link'], reply: 'Hi! Here’s the link you asked for 👉 yourshop.in/new' },
]

const EXAMPLES: { text: string; lang: Lang }[] = [
  { text: 'price?', lang: 'en' },
  { text: 'விலை என்ன?', lang: 'ta' },
  { text: 'कीमत क्या है?', lang: 'hi' },
  { text: 'വില എത്ര?', lang: 'ml' },
  { text: 'ಬೆಲೆ ಎಷ್ಟು?', lang: 'kn' },
  { text: 'ధర ఎంత?', lang: 'te' },
  { text: 'LINK pls!', lang: 'en' },
  { text: 'pricey!', lang: 'en' },
]

function find(text: string) {
  return RULES.find(rule => matches('contains', rule.keywords, text)) ?? null
}

/* Script detection only chooses a font for the visitor's own comment. */
function scriptOf(text: string): Lang {
  if (/[஀-௿]/.test(text)) return 'ta'
  if (/[ऀ-ॿ]/.test(text)) return 'hi'
  if (/[ഀ-ൿ]/.test(text)) return 'ml'
  if (/[ಀ-೿]/.test(text)) return 'kn'
  if (/[ఀ-౿]/.test(text)) return 'te'
  return 'en'
}

interface Exchange { comment: string; rule: DemoRule | null; pending: boolean }

const FIRST = 'price?'

function StatusBar() {
  return (
    <div className="hd-status" aria-hidden="true">
      <span>11:40</span>
      <span className="hd-island" />
      <span className="hd-sys">
        <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
        <svg width="16" height="11" viewBox="0 0 16 11"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4C5.2.4 2.7 1.5.8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.3A7 7 0 0 0 8 3.8a7 7 0 0 0-4.8 1.9L4.4 7c1-.9 2.2-1.4 3.6-1.4zM8 9a1.6 1.6 0 0 0-1.2.5L8 10.8l1.2-1.3A1.6 1.6 0 0 0 8 9z" /></svg>
        <svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="15" height="8" rx="2" /><rect x="22.6" y="4" width="1.6" height="4" rx=".8" opacity=".4" /></svg>
      </span>
    </div>
  )
}

export function HeroDemo() {
  const [draft, setDraft] = useState(FIRST)
  const [exchange, setExchange] = useState<Exchange>({ comment: FIRST, rule: find(FIRST), pending: false })
  const timer = useRef<number>()

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function post(text: string) {
    const comment = text.trim()
    if (!comment) return
    window.clearTimeout(timer.current)
    const rule = find(comment)
    setExchange({ comment, rule, pending: Boolean(rule) })
    if (rule) timer.current = window.setTimeout(() => setExchange(now => ({ ...now, pending: false })), 900)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    post(draft)
  }

  const { comment, rule, pending } = exchange

  return (
    <div className="hd">
      <div className="hd-stage">
      <div className="hd-float hd-float-rule" aria-hidden="true">
        <div className="hd-float-top"><span className="hd-float-ico"><Icon name="key" size={14} /></span><b>Price question</b><em><i />Live</em></div>
        <small>When a comment contains</small>
        <div className="hd-float-words"><span>price</span><span className="st-l-ta">விலை</span><span className="st-l-hi">कीमत</span></div>
      </div>
      <div className="hd-float hd-float-stat" aria-hidden="true">
        <small>Replied tonight</small>
        <b>37</b>
        <span className="hd-float-bar"><i /></span>
        <small className="hd-float-note">0 failed · example</small>
      </div>
      <div className="hd-phone">
        <div className="hd-screen">
          <StatusBar />
          <div className="hd-top">
            <Icon name="chevronLeft" size={22} />
            <span className="hd-ava" aria-hidden="true">Y</span>
            <div className="hd-who"><b>your.shop</b><small>Business chat</small></div>
            <Icon name="phone" size={20} />
            <Icon name="video" size={22} />
          </div>

          <div className="hd-thread" aria-live="polite" aria-label="Instagram conversation">
            <div className="hd-profile" aria-hidden="true">
              <span className="hd-ava hd-ava-lg">Y</span>
              <b>your.shop</b>
              <small>Instagram · Business</small>
            </div>

            <div className="hd-context">
              <small>You commented on their reel</small>
              <p className={`hd-mine st-l-${scriptOf(comment)}`}>{comment}</p>
            </div>

            {rule && pending && (
              <div className="hd-row"><span className="hd-ava hd-ava-sm" aria-hidden="true">Y</span><p className="hd-typing" aria-label="your.shop is typing"><i /><i /><i /></p></div>
            )}
            {rule && !pending && (
              <div className="hd-row">
                <span className="hd-ava hd-ava-sm" aria-hidden="true">Y</span>
                <p className={`hd-bub st-l-${rule.lang}`}>{rule.reply}</p>
              </div>
            )}
            {!rule && <p className="hd-quiet">No keyword matched, so nothing was sent. The comment waits in the shop’s inbox.</p>}
          </div>

          <div className="hd-compose" aria-hidden="true">
            <span className="hd-cam"><Icon name="camera" size={17} /></span>
            <span className="hd-msg">Message…</span>
            <Icon name="mic" size={19} />
            <Icon name="image" size={19} />
          </div>
          <span className="hd-home" aria-hidden="true" />
        </div>
      </div>
      </div>

      <p className="hd-rule" aria-live="polite">
        {rule
          ? <><Icon name="zap" size={15} /><span>Matched <b className={`st-l-${rule.lang}`}>{rule.label}</b> · sent in about two seconds</span></>
          : <><Icon name="pause" size={15} /><span>No keyword matched, nothing sent</span></>}
      </p>

      <form className="hd-try" onSubmit={submit}>
        <label htmlFor="hd-comment">Try it: comment on @your.shop’s reel</label>
        <div className="hd-field">
          <input
            id="hd-comment"
            value={draft}
            onChange={event => setDraft(event.target.value)}
            autoComplete="off"
            maxLength={120}
            className={`st-l-${scriptOf(draft)}`}
          />
          <button type="submit">Post</button>
        </div>
        <div className="hd-chips" role="group" aria-label="Example comments">
          {EXAMPLES.map(example => (
            <button
              type="button"
              key={example.text}
              className={`st-l-${example.lang}`}
              onClick={() => { setDraft(example.text); post(example.text) }}
            >
              {example.text}
            </button>
          ))}
        </div>
      </form>
    </div>
  )
}
