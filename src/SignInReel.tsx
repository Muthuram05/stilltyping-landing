import { useEffect, useState } from 'react'
import { Icon } from './icons'

/* The sign-in page's phone. Same hardware as the homepage phone (HeroDemo), a
   different screen: the homepage shows the DM thread, this shows the post the
   questions come from. Comments arrive under it and each is answered in a DM a moment
   later. Decorative (aria-hidden) and labelled as an example.

   The server renders the finished state, which is also what reduced motion and
   no-JS visitors see. After hydration it replays: one beat every 1.4s. */

const comments = [
  { who: 'meera.k', said: 'விலை என்ன?', cls: 'st-l-ta', lang: 'Tamil' },
  { who: 'rahul.dsgn', said: 'कीमत?', cls: 'st-l-hi', lang: 'Hindi' },
  { who: 'anu.makes', said: 'LINK pls', cls: '', lang: 'English' },
]

/* beat 0: no comments · 1: a comment arrives · 2: it's answered · 3: the next … then
   a short hold on the full state before it starts again. */
const LAST = comments.length * 2
const HOLD = 3

export function SignInReel() {
  const [beat, setBeat] = useState(LAST)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let n = 0
    setBeat(0)
    const id = window.setInterval(() => {
      n = (n + 1) % (LAST + HOLD + 1)
      setBeat(Math.min(n, LAST))
    }, 1400)
    return () => window.clearInterval(id)
  }, [])

  const shown = comments.slice(0, Math.ceil(beat / 2))
  const answered = Math.floor(beat / 2)
  const latest = answered > 0 ? comments[answered - 1] : null

  return (
    <div className="sr" aria-hidden="true">
      <div className="sr-stage">
      <div className="sr-float sr-float-rule">
        <div className="sr-float-top"><span className="sr-float-ico"><Icon name="key" size={13} /></span><b>Price question</b><em><i />Live</em></div>
        <small>When a comment says</small>
        <div className="sr-float-words"><span>price</span><span className="st-l-ta">விலை</span><span className="st-l-hi">कीमत</span></div>
      </div>
      <div className="sr-float sr-float-count">
        <small>Tonight, on this post</small>
        <div className="sr-count">
          <span><b>{shown.length}</b>Asked</span>
          <Icon name="chevronLeft" size={14} className="sr-count-arrow" />
          <span><b>{answered}</b>Answered</span>
        </div>
      </div>
      <div className="sr-phone">
        <div className="sr-screen">
          <div className="sr-status">
            <span>9:41</span>
            <span className="sr-island" />
            <span className="sr-sys"><i /><i /><i /><b /></span>
          </div>

          {latest && (
            <div className="sr-notify" key={latest.who}>
              <span className="sr-notify-ico"><Icon name="message" size={13} /></span>
              <span>
                <b>stilltyping</b>
                <small>Sent @{latest.who} your reply in {latest.lang}</small>
              </span>
              <em>now</em>
            </div>
          )}

          <div className="sr-post-top">
            <span className="sr-ava">Y</span>
            <b>your.shop</b>
            <span className="sr-more">•••</span>
          </div>
          <div className="sr-media">
            <span className="sr-product" />
            <span className="sr-reel-ico"><Icon name="video" size={14} /></span>
            <span className="sr-hearts"><i /><i /><i /></span>
          </div>
          <div className="sr-actions">
            <Icon name="heart" size={19} />
            <Icon name="comment" size={19} />
            <Icon name="arrow" size={19} />
          </div>
          <p className="sr-likes">2,431 likes</p>
          <p className="sr-caption"><b>your.shop</b> New drop is live. Comment and we’ll DM you the details.</p>

          <ul className="sr-comments">
            {shown.map((c, i) => (
              <li key={c.who}>
                <span className="sr-ava sr-ava-sm">{c.who.slice(0, 1).toUpperCase()}</span>
                <span className="sr-text">
                  <b>{c.who}</b> <span className={c.cls}>{c.said}</span>
                  {i < answered
                    ? <small className="sr-sent"><Icon name="check" size={11} />Replied in DM</small>
                    : <small className="sr-typing"><i /><i /><i /></small>}
                </span>
              </li>
            ))}
          </ul>

          <span className="sr-home" />
        </div>
      </div>
      </div>
      <span className="sr-tag">Example</span>
    </div>
  )
}
