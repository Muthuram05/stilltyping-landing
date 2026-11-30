import { useEffect, useRef, useState } from 'react'
import { APP_URL, SiteFooter, SiteHeader } from './Chrome'
import { guides } from './content'

/* Two screens, because the product spans two of them: the comment lands on the post,
   the answer arrives in Direct. Both account names are on screen so it is clear who is
   writing to whom. The only motion on the page lives here. */
function Stage() {
  return (
    <figure className="st-stage">
      {/* The LCP element: eager, sized, and never lazy-loaded. */}
      <img
        className="st-shot"
        src="/hero-phones.webp"
        width={1122}
        height={1402}
        decoding="async"
        alt={
          'An Instagram post from your.shop in Coimbatore, where priya.r has commented ' +
          '\u201cprice?\u201d, beside the direct message she gets two seconds later: ' +
          '\u201cHi @priya.r! It\u2019s Rs.1,290 including delivery. Full range here ' +
          'yourshop.in/new\u201d \u2014 and her answer, \u201cperfect, send me the link ' +
          'for the blue one\u201d.'
        }
      />
      <figcaption>
        Only <b>priya.r</b> hears back &mdash; she used your keyword. The other two comments are left for you.
      </figcaption>
    </figure>
  )
}

function useSeenOnce() {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'' | 'js' | 'seen'>('')
  useEffect(() => {
    const node = ref.current
    if (!node) return
    setState('js')
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setState('seen')
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, state] as const
}

/* The automation form, drawn. It mirrors the real one field for field. */
function RuleCard() {
  return (
    <aside className="st-build" aria-label="Building an automation">
      <div className="st-build-head">New automation</div>
      <div className="st-build-body">
        <label>1. Where should this listen?</label>
        <div className="st-select">Comments on your reels and posts</div>

        <label>2. When someone comments…</label>
        <div className="st-select">a comment containing any of these words</div>

        <label>Keywords</label>
        <div className="st-chipline">
          <span>price</span><span>how much</span><span>cost</span><span className="st-tamil">விலை</span>
        </div>

        <label>3. Send them this DM</label>
        <div className="st-textarea">
          Hi {'{username}'}! It&rsquo;s ₹1,290 including delivery. Full range here 👉 yourshop.in/new
        </div>

        <div className="st-preview">
          <span>Preview, as @priya.r sees it</span>
          <p>Hi @priya.r! It&rsquo;s ₹1,290 including delivery. Full range here 👉 yourshop.in/new</p>
        </div>

        <div className="st-build-go">Create automation</div>
      </div>
    </aside>
  )
}

const coldNight = [
  ['11:40 pm', 'Someone comments “price?” under your reel.'],
  ['11:41 pm', 'You are asleep. They keep scrolling.'],
  ['9:10 am', 'You find it with your morning coffee.'],
  ['9:12 am', 'You answer a question that is nine hours old.'],
]

const warmNight = [
  ['11:40 pm', 'Someone comments “price?” under your reel.'],
  ['11:40 pm', 'They get your price in a direct message.'],
  ['11:41 pm', 'They reply “send me the link”.'],
  ['9:10 am', 'You read a conversation that already started.'],
]

const beats = [
  {
    out: false,
    title: 'Someone comments “link” under your reel',
    body: 'It arrives like any other comment, while you are with a customer or asleep.',
  },
  {
    out: true,
    title: 'stilltyping sends them a direct message',
    body: 'The message you wrote, with their @handle in it. Your reel keeps the comment; they get the answer in their inbox.',
  },
  {
    out: false,
    title: (
      <>
        Someone messages <span className="st-tamil">விலை என்ன?</span>
      </>
    ),
    body: 'Keywords work the same in Tamil and Hindi as they do in English. Capital letters, punctuation and emoji are ignored.',
  },
  {
    out: true,
    title: 'They get your price, in your words',
    body: 'Every reply is logged, so you can see what went out and what did not.',
  },
  {
    out: false,
    title: 'Someone asks something you have not set up',
    body: 'Nothing is sent. It stays in your inbox, waiting for you — which is where an unusual question belongs.',
  },
]

const canDo = [
  'Answer comments on every reel, or on one you choose',
  'Answer direct messages in your inbox',
  'Match keywords three ways, or reply to everything',
  'Reply publicly under the comment as well, if you want that',
  'Show every reply it sent, and every one that failed',
  'Let you try a rule on a made-up message before it goes live',
]

const cannotDo = [
  'Message anyone who has not contacted you first',
  'Post to your feed or your stories',
  'Confirm an order, take a payment or check your stock',
  'Reply to a comment more than 7 days old, or a message more than 24 hours old — those are Instagram’s limits, not ours',
]

const matchTypes = [
  {
    name: 'Contains any of these',
    words: ['price', 'how much', 'cost'],
    yes: '“so how much is it?” gets your price',
    no: '“pricey!” is left alone',
  },
  {
    name: 'Exactly one of these',
    words: ['link'],
    yes: '“link” gets the link',
    no: '“where is the link for the blue one” waits for you',
  },
  {
    name: 'Anything at all',
    words: ['every comment'],
    yes: 'everyone on one reel gets the same reply',
    no: 'nothing is skipped — use it for a giveaway',
  },
]

const faqs = [
  {
    q: 'Is this allowed by Instagram?',
    a: 'Yes. It runs on Meta’s official API, and Meta reviewed the app before approving it. It replies only to people who contacted you first — it never starts a conversation.',
  },
  {
    q: 'Will it answer everyone who comments?',
    a: 'Only the comments and messages that match the words you chose. Everything else is left in your inbox for you, untouched.',
  },
  {
    q: 'What if I would rather answer one myself?',
    a: 'Pause a single automation, or switch them all off. stilltyping only adds replies — it never hides, moves or deletes anything in your inbox.',
  },
  {
    q: 'Which accounts does it work with?',
    a: 'Instagram Business and Creator accounts. A personal account cannot use the messaging API at all, so you would switch it over in Instagram first.',
  },
  {
    q: 'What happens to my data?',
    a: 'Your access token is encrypted before it is stored. Deleting your account removes your automations and your history, and you can do that yourself from the dashboard at any time.',
  },
]

/* The guide pages carry search-engine descriptions; these are written for reading. */
const nextUp: Record<string, string> = {
  '/ai-customer-support': 'Answers written from what your business knows, not only the words you set.',
  '/website-chatbot': 'The same answers on your own website, not only on Instagram.',
  '/appointment-booking': 'Turn a conversation into a booking request your team confirms.',
}


/* Four facts, not four claims. Every one of these can be checked. */
const proof: [string, string][] = [
  ['Instagram’s official API', 'Not a browser bot quietly logging in as you.'],
  ['Reviewed by Meta', 'Checked and approved before it was allowed to go live.'],
  ['Seconds, not hours', 'The reply arrives while they are still on your reel.'],
  ['Tamil, Hindi, English', 'Your keywords match the same way in all three.'],
]

function WhySection() {
  const [ref, state] = useSeenOnce()
  return (
    <section className="st-section" id="why" aria-labelledby="why-title">
      <div className="st-wrap">
        <h2 className="st-h2" id="why-title">The same night, twice</h2>
        <p className="st-lede">
          You cannot sit on your phone all evening, and questions do not wait until you are
          free. This is the whole difference an automatic reply makes.
        </p>
        <div className={`st-vs st-vs-${state}`} ref={ref}>
          <article className="st-vs-card">
            <h3>On your own</h3>
            <ol>
              {coldNight.map(([time, line]) => (
                <li key={time + line}><b>{time}</b><span>{line}</span></li>
              ))}
            </ol>
            <div className="st-meter" aria-hidden="true"><span className="st-meter-cold" /></div>
            <small>One reply, nine hours later</small>
          </article>
          <article className="st-vs-card st-vs-warm">
            <h3>With stilltyping</h3>
            <ol>
              {warmNight.map(([time, line]) => (
                <li key={time + line}><b>{time}</b><span>{line}</span></li>
              ))}
            </ol>
            <div className="st-meter" aria-hidden="true"><span className="st-meter-warm" /></div>
            <small>A conversation already waiting for you</small>
          </article>
        </div>
      </div>
    </section>
  )
}

export function LandingPage() {
  return (
    <div className="st-home">
      <a className="st-skip" href="#main">Skip to content</a>

      <SiteHeader navLabel="Sections">
        <a href="#why">Why it matters</a>
        <a href="#how">How it works</a>
        <a href="#questions">Questions</a>
      </SiteHeader>

      <main id="main">
        <div className="st-night">
        <section className="st-wrap st-hero">
          <div className="st-hero-copy">
            <div className="st-badge"><b>Meta reviewed</b> Official Instagram API</div>
            <h1>
              Someone asked your price at 11:40 pm.
              <em>They already have an answer.</em>
            </h1>
            <p>
              stilltyping watches your Instagram comments and messages, and replies in your own
              words the moment a question arrives — not the next morning.
            </p>
            <div className="st-hero-do">
              <a className="st-btn" href={APP_URL}>Connect your Instagram</a>
              <a className="st-btn st-btn-ghost" href="#why">See why it matters</a>
            </div>
            <small>Set up your first reply in about two minutes. Switch it off whenever you like.</small>
          </div>
          <Stage />
        </section>

        <ul className="st-wrap st-proof">
          {proof.map(([title, line]) => (
            <li key={title}><b>{title}</b><span>{line}</span></li>
          ))}
        </ul>
        </div>

        <WhySection />

        <section className="st-band" id="how" aria-labelledby="how-title">
          <div className="st-wrap">
          <h2 className="st-h2" id="how-title">A morning of messages, handled before you wake up</h2>
          <p className="st-lede">
            You decide which words matter and what the reply says. stilltyping does the rest, and
            stays out of the way when a question is not one of yours.
          </p>
          <div className="st-how">
          <ol className="st-thread">
            {beats.map((beat, i) => (
              <li className={`st-beat${beat.out ? ' st-beat-out' : ''}`} key={i}>
                <h3>{beat.title}</h3>
                <p>{beat.body}</p>
              </li>
            ))}
          </ol>
          <RuleCard />
          </div>
          </div>
        </section>

        <section className="st-section" id="rules" aria-labelledby="rules-title">
          <div className="st-wrap">
            <h2 className="st-h2" id="rules-title">Three ways to decide when it replies</h2>
            <p className="st-lede">
              Set the words once. The same three choices work on comments and on direct messages.
            </p>
            <div className="st-rules">
              {matchTypes.map(type => (
                <article className="st-rule" key={type.name}>
                  <h3>{type.name}</h3>
                  <div className="st-chipline">
                    {type.words.map(word => <span key={word}>{word}</span>)}
                  </div>
                  <ul>
                    <li className="st-yes"><i aria-hidden="true">✓</i><span>{type.yes}</span></li>
                    <li className="st-nope"><i aria-hidden="true">✕</i><span>{type.no}</span></li>
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="st-limits" id="limits" aria-labelledby="limits-title">
          <div className="st-wrap">
          <h2 className="st-h2" id="limits-title">What it will do, and what it will not</h2>
          <p className="st-lede">
            A short list on purpose. It answers questions you have already planned for, and leaves
            everything else exactly where it is.
          </p>
          <div className="st-cols">
            <div>
              <h3>It will</h3>
              <ul>
                {canDo.map(item => (
                  <li key={item}><span className="st-tick" aria-hidden="true">✓</span><span>{item}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h3>It will not</h3>
              <ul>
                {cannotDo.map(item => (
                  <li key={item}><span className="st-no" aria-hidden="true">—</span><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </div>
          </div>
        </section>

        <section className="st-band" id="questions" aria-labelledby="q-title">
          <div className="st-wrap">
            <h2 className="st-h2" id="q-title">The questions people actually ask</h2>
            <div className="st-faq">
              {faqs.map(item => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="st-end" aria-labelledby="end-title">
          <div className="st-wrap">
            <h2 id="end-title">Set up your first reply in about two minutes</h2>
            <p>
              Log in with Instagram, choose the words that matter, write the message you would have
              typed yourself. You can test it before anyone sees it.
            </p>
            <a className="st-btn" href={APP_URL}>Connect your Instagram</a>
            <small>
              Built on Instagram&rsquo;s official API and reviewed by Meta. Your access token is
              encrypted, and deleting your account removes everything we hold.
            </small>
          </div>
        </section>

        <section className="st-wrap st-next" aria-labelledby="next-title">
          <h2 className="st-h2" id="next-title">Where stilltyping is going</h2>
          <p className="st-lede">
            Answering by keyword is the first step. These are the parts we are building next.
          </p>
          <div className="st-next-list">
            {guides.map(guide => (
              <a key={guide.path} href={guide.path}>
                <strong>{guide.label}</strong>
                <span>{nextUp[guide.path] ?? guide.description}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
