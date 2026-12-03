import { useEffect, type ReactNode } from 'react'
import { SiteFooter, SiteHeader } from './Chrome'
import { guides } from './content'
import { HeroDemo } from './HeroDemo'
import { Icon, MetaLogo, type IconName } from './icons'
import './home-page.css'

/* The homepage. Light, lavender-led, one idea per section, every section built on the
   same grid and card. Every claim here is checked against stilltyping-backend and stilltyping-frontend;
   examples are labelled as examples. Keep it that way when the product changes. */

const LANGS = [
  { word: 'price', name: 'English', native: 'English', cls: 'st-l-en', also: ['PRICE??', 'price pls 🙏'], tap: ['how much', 'cost'] },
  { word: 'விலை', name: 'Tamil', native: 'தமிழ்', cls: 'st-l-ta', also: ['விலையை', 'விலைக்கு'], tap: ['evlo', 'எவ்வளவு'] },
  { word: 'कीमत', name: 'Hindi', native: 'हिन्दी', cls: 'st-l-hi', also: ['क़ीमत'], tap: ['kitne ka', 'दाम'] },
  { word: 'വില', name: 'Malayalam', native: 'മലയാളം', cls: 'st-l-ml', also: ['വിലയെത്ര'], tap: ['ethra', 'എത്ര'] },
  { word: 'ಬೆಲೆ', name: 'Kannada', native: 'ಕನ್ನಡ', cls: 'st-l-kn', also: ['ಬೆಲೆಗೆ'], tap: ['eshtu', 'ಎಷ್ಟು'] },
  { word: 'ధర', name: 'Telugu', native: 'తెలుగు', cls: 'st-l-te', also: ['ధరలు'], tap: ['entha', 'ఎంత'] },
]

/* Sections and card groups rise in once, as they come into view, the way the rest of
   the page is introduced. Server HTML shows everything; only with JavaScript, and only
   without reduced motion, does anything start hidden. */
function useReveal() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.hp')
    if (!root || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = [...root.querySelectorAll<HTMLElement>('[data-reveal]')]
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' })
    root.classList.add('is-js')
    items.forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])
}

/* What people type, in all six languages: the strip that runs under the hero. */
const TICKER = [
  { text: 'price?', cls: '' }, { text: 'விலை என்ன?', cls: 'st-l-ta' }, { text: 'LINK pls', cls: '' },
  { text: 'कीमत क्या है?', cls: 'st-l-hi' }, { text: 'how much', cls: '' }, { text: 'വില എത്ര?', cls: 'st-l-ml' },
  { text: 'details', cls: '' }, { text: 'ಬೆಲೆ ಎಷ್ಟು?', cls: 'st-l-kn' }, { text: 'cost?', cls: '' },
  { text: 'ధర ఎంత?', cls: 'st-l-te' }, { text: 'size chart', cls: '' }, { text: 'delivery?', cls: '' },
]

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="hp-eyebrow">{children}</p>
}

/* ---------- the night, twice ---------- */

const cold = [
  ['11:40 pm', 'Someone comments “price?” under your reel.'],
  ['11:41 pm', 'You are asleep. They keep scrolling.'],
  ['9:10 am', 'You find it with your morning coffee.'],
  ['9:12 am', 'You answer a question that is nine hours old.'],
]
const warm = [
  ['11:40 pm', 'Someone comments “price?” under your reel.'],
  ['11:40 pm', 'Your price lands in their DMs, in your words.'],
  ['11:41 pm', 'They reply “send me the link”.'],
  ['9:10 am', 'You read a conversation that already started.'],
]

/* ---------- match types ---------- */

const matchTypes: { icon: IconName; name: string; words: string[]; yes: string; no: string }[] = [
  { icon: 'comment', name: 'Contains any of these', words: ['price', 'how much', 'விலை'], yes: '“so how much is it?”', no: '“pricey!”' },
  { icon: 'key', name: 'Exactly one of these', words: ['link'], yes: '“link”', no: '“where is the link for the blue one”' },
  { icon: 'zap', name: 'Every comment', words: [], yes: 'everyone on the reel you pick', no: '' },
]

/* ---------- the log ---------- */

const activity = [
  { time: '11:40 pm', user: 'priya.r', said: 'price?', rule: 'Price', ok: true },
  { time: '11:52 pm', user: 'kavi.makes', said: 'விலை என்ன?', rule: 'Price · Tamil', ok: true, cls: 'st-l-ta' },
  { time: '12:31 am', user: 'meera_designs', said: 'LINK pls', rule: 'New drop link', ok: true },
  { time: '1:07 am', user: 'arun_93', said: 'link', rule: 'New drop link', ok: false },
  { time: '2:15 am', user: 'nila.home', said: 'ಬೆಲೆ ಎಷ್ಟು?', rule: 'Price · Kannada', ok: true, cls: 'st-l-kn' },
]

/* ---------- scope ---------- */

const does: { icon: IconName; text: string }[] = [
  { icon: 'comment', text: 'Reply to comments on every reel and post, or on one you choose' },
  { icon: 'message', text: 'Reply to direct messages, in the same thread' },
  { icon: 'camera', text: 'Answer replies to your stories, and thank people who mention you in theirs' },
  { icon: 'key', text: 'Match keywords three ways, or reply to everything' },
  { icon: 'globe', text: 'Post a public reply under the comment too, if you want one' },
  { icon: 'shield', text: 'Send each person a DM once, with a cooldown and words or accounts it never answers' },
  { icon: 'x', text: 'Hide or delete spam comments on every reel or just one: your words, links, tag spam, repeats' },
  { icon: 'flask', text: 'Try a comment before it goes live, and see when two automations want the same one' },
  { icon: 'list', text: 'Show every reply it sent, held back or failed, and why' },
]
const leavesOut = [
  'A flow builder, AI credits or anything else to learn',
  'Messaging anyone who hasn’t contacted you first',
  'Posting to your feed or your stories',
  'Replying to likes: Instagram doesn’t tell apps when someone likes a post',
  'Taking orders or payments, or checking your stock',
  'WhatsApp and Messenger: it does Instagram, properly',
]

/* ---------- free plan ---------- */

const plan = [
  '1,500 replies a month, and a busy reel keeps going to 2,000',
  'Unlimited automations',
  '1 Instagram account',
  'Comments, DMs, story replies and mentions, with public replies',
  'All six languages',
  'Spam control and spam-comment hiding, Try it, overlap warnings and the activity log',
  '+500 replies a month for you and each shop you invite',
]

/* Free plans as each company published them, checked on 1 December 2026. */
const compare = [
  { name: 'stilltyping', free: '1,500 replies a month', us: true },
  { name: 'LinkDM', free: '1,000 DMs a month' },
  { name: 'CreatorFlow', free: '500 DMs a month' },
  { name: 'ManyChat', free: '25 contacts in total' },
]

/* ---------- coming next ---------- */

const nextIcons: Record<string, IconName> = {
  '/ai-customer-support': 'bot',
  '/website-chatbot': 'browser',
  '/appointment-booking': 'calendar',
}
const nextUp: Record<string, string> = {
  '/ai-customer-support': 'Answers written from what your business knows, not only the words you set.',
  '/website-chatbot': 'The same answers on your own website, not only on Instagram.',
  '/appointment-booking': 'Turn a conversation into a booking request your team confirms.',
}

/* ---------- questions ---------- */

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: 'Is it really free?',
    a: 'Yes. The free plan has every feature: 1,500 replies a month, unlimited automations, and one Instagram account. There is no card to enter and no trial that runs out.',
  },
  {
    q: 'What happens if a reel takes off and I pass 1,500?',
    a: 'Nothing goes quiet. Only replies actually delivered count, the dashboard warns you at 80%, and replies keep going until 2,000 that month. The count starts again on the 1st.',
  },
  {
    q: 'Can I get more replies for free?',
    a: 'Yes. Invite another shop with your link from the dashboard. Once it sends its first real reply, you both get +500 replies a month, for as long as it stays connected, up to +2,000.',
  },
  {
    q: 'Is this allowed by Instagram?',
    a: 'Yes. stilltyping runs on Meta’s official Instagram API, and is built by a Meta-verified business. It only replies to people who commented or messaged you first. It never starts a conversation.',
  },
  {
    q: 'Which languages does it understand?',
    a: 'English, Tamil, Hindi, Malayalam, Kannada and Telugu. Tamil, Malayalam, Kannada and Telugu keywords also match words with endings (விலை answers விலையை), spellings that look alike match each other (क़ीमत and कीमत), and one tap adds the usual ways to ask for a price, link, details, delivery, size or order in all six, including Tanglish and Hinglish like “evlo” and “kitne ka”. Capital letters, punctuation and emoji are ignored, and the reply is whatever you write.',
  },
  {
    q: 'How is this different from ManyChat?',
    a: 'ManyChat is a full chatbot builder, with flows, AI and several channels, priced by the contacts you reach. stilltyping does one job: it answers Instagram comments, DMs and story replies by keyword. A few short steps to set up, and it’s free.',
  },
  {
    q: 'Will it answer everyone who comments?',
    a: 'Only the comments and messages that match the words you chose. Everything else stays in your inbox for you, untouched. And someone who comments “link” ten times gets one DM, not ten.',
  },
  {
    q: 'Can it hide spam comments?',
    a: 'Yes, with a spam filter. Like an auto-reply, a filter covers every reel or just one, so a reel that draws spam can be stricter than the rest. It hides or deletes new comments that contain words you choose (in all six languages), links or phone numbers, tag three or more accounts, repeat the same comment, or come from accounts you’ve blocked. Hiding is the default: the commenter still sees their comment, nobody else does, and you can undo it in Activity. Removed comments never get a DM. It doesn’t touch comments that were already there, or comments on ads.',
  },
  {
    q: 'Can it reply when someone likes my post?',
    a: 'No. Instagram doesn’t tell apps when someone likes a post, so no tool can reply to a like. Ask people to comment a word like “link” instead, and stilltyping answers that.',
  },
  {
    q: 'What if I would rather answer one myself?',
    a: 'Pause a single automation, or switch them all off. stilltyping only adds replies. It never hides, moves or deletes anything in your inbox.',
  },
  {
    q: 'Which accounts does it work with?',
    a: 'Instagram Business and Creator accounts. A personal account can’t use Instagram’s messaging API, so switch it over in the Instagram app first. It takes a minute and is free.',
  },
  {
    q: 'What is MCP support?',
    a: 'MCP is the standard way AI assistants connect to other tools. When it ships, you will be able to create, pause and check your automations by asking an assistant that supports MCP. It is not available yet.',
  },
  {
    q: 'What happens to my data?',
    a: 'Your access token is encrypted before it is stored, and the activity log keeps 90 days. You can delete your account from the dashboard at any time, which removes your automations and your history.',
  },
]

export function LandingPage() {
  useReveal()
  return (
    <div className="st-home hp">
      <a className="st-skip" href="#main">Skip to content</a>

      <SiteHeader navLabel="Sections">
        <a href="#how">How it works</a>
        <a href="#languages">Languages</a>
        <a href="#free">Free plan</a>
        <a href="#next">MCP <span className="st-soon">Soon</span></a>
        <a href="#questions">FAQ</a>
      </SiteHeader>

      <main id="main">
        {/* ---------- hero ---------- */}
        <section className="hp-hero" aria-labelledby="hero-title">
          <div className="st-wrap hp-hero-in">
            <div className="hp-hero-copy">
              <ul className="hp-badges" aria-label="Trust">
                <li className="hp-badge-meta st-ig-ring"><MetaLogo height={14} /><span>Verified business</span></li>
                <li><Icon name="shield" size={16} /><span>Official Instagram API</span></li>
                <li className="hp-badge-soon"><Icon name="plug" size={16} /><span>MCP support</span><em>Coming soon</em></li>
              </ul>
              <h1 id="hero-title">
                Someone asked your price at 11:40 pm. <span className="hp-mark">They already have <span className="hp-brush">an answer.<svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><linearGradient id="hp-brush-g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#bca5ff" /><stop offset=".6" stopColor="#9b82ff" /><stop offset="1" stopColor="#f0a9c8" /></linearGradient></defs><path d="M5 16 C 70 6, 150 5, 295 12" /></svg></span></span>
              </h1>
              <p className="hp-hero-sub">
                stilltyping replies to your Instagram comments and DMs in your own words, the moment a
                question lands. In English, <span className="st-l-ta">தமிழ்</span>, <span className="st-l-hi">हिन्दी</span>, <span className="st-l-ml">മലയാളം</span>, <span className="st-l-kn">ಕನ್ನಡ</span> and <span className="st-l-te">తెలుగు</span>.
              </p>
              <div className="hp-hero-do">
                <a className="st-btn" href="/sign-in">Start free <Icon name="arrow" size={18} /></a>
                <a className="st-btn st-btn-ghost" href="#how">See how it works</a>
              </div>
              <ul className="hp-hero-facts">
                <li><Icon name="check" size={16} /> 1,500 replies a month, free</li>
                <li><Icon name="card" size={16} /> No card</li>
                <li><Icon name="clock" size={16} /> Live in about two minutes</li>
              </ul>
            </div>
            <HeroDemo />
          </div>
          <div className="hp-ticker" aria-hidden="true">
            <div className="hp-ticker-track">
              {[...TICKER, ...TICKER].map((item, index) => (
                <span key={index} className={item.cls}><Icon name="check" size={14} />{item.text}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- three reasons ---------- */}
        <section className="hp-band" aria-label="Why stilltyping">
          <div className="st-wrap hp-cards3" data-reveal="stagger">
            <article className="hp-card">
              <div className="hp-visual hp-visual-free">
                <span className="hp-free-big">₹0</span>
                <span className="hp-pill-dark">No card</span>
              </div>
              <Eyebrow>Free</Eyebrow>
              <h3>Free. Not a trial.</h3>
              <p>1,500 replies a month, every feature, no clock running down to a payment screen.</p>
              <a className="hp-link" href="#free">See the free plan <Icon name="arrow" size={16} /></a>
            </article>
            <article className="hp-card">
              <div className="hp-visual hp-visual-steps">
                <span><i>01</i>Connect</span><span><i>02</i>Keywords</span><span><i>03</i>Reply</span>
              </div>
              <Eyebrow>Setup</Eyebrow>
              <h3>Four fields, then it runs</h3>
              <p>No flow builder. Choose where it listens, the words, and what it sends. Test it, switch it on.</p>
              <a className="hp-link" href="#how">How it works <Icon name="arrow" size={16} /></a>
            </article>
            <article className="hp-card">
              <div className="hp-visual hp-visual-trust">
                <span className="hp-meta-chip"><MetaLogo height={13} /></span><span>Verified business · Instagram API · Encrypted tokens</span>
              </div>
              <Eyebrow>Trust</Eyebrow>
              <h3>The official Meta path</h3>
              <p>Instagram Login and Meta’s own API. It only answers people who wrote to you first.</p>
              <a className="hp-link" href="#questions">Is it allowed? <Icon name="arrow" size={16} /></a>
            </article>
          </div>
        </section>

        {/* ---------- the same night, twice ---------- */}
        <section className="hp-sec" id="why" aria-labelledby="why-title">
          <div className="st-wrap">
            <div className="hp-head" data-reveal="">
              <h2 id="why-title">The same night, twice</h2>
              <p>You can’t sit on your phone all evening, and questions don’t wait until you are free. Here is the whole difference an automatic reply makes.</p>
            </div>
            <div className="hp-nights" data-reveal="stagger">
              <div className="hp-night">
                <div className="hp-night-top"><span className="hp-ico hp-ico-grey"><Icon name="clock" /></span><h3>On your own</h3><em>9 h 32 min to reply</em></div>
                <ol>{cold.map(([time, line]) => <li key={time + line}><time>{time}</time><span>{line}</span></li>)}</ol>
              </div>
              <div className="hp-night hp-night-warm">
                <div className="hp-night-top"><span className="hp-ico"><Icon name="zap" /></span><h3>With stilltyping</h3><em>Under a minute</em></div>
                <ol>{warm.map(([time, line]) => <li key={time + line}><time>{time}</time><span>{line}</span></li>)}</ol>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- how it works ---------- */}
        <section className="hp-sec hp-tint" id="how" aria-labelledby="how-title">
          <div className="st-wrap">
            <div className="hp-head" data-reveal="">
              <h2 id="how-title">Four steps from connect to reply</h2>
              <p>Connect with Instagram Login, choose where it listens and the words that matter, write the reply. stilltyping stays out of the way when a question isn’t one of yours.</p>
            </div>
            <ol className="hp-steps" data-reveal="stagger">
              <li className="hp-step">
                <div className="hp-step-top"><span>01</span><small>Where it listens</small></div>
                <div className="hp-mini">
                  <div className="hp-seg"><span>Comments</span><span>DMs</span><span className="on">Both</span></div>
                  <div className="hp-mini-row"><Icon name="instagram" size={16} /> All reels and posts</div>
                </div>
                <h3>Connect Instagram</h3>
                <p>A Business or Creator account. Pick one reel, or let it listen on all of them.</p>
              </li>
              <li className="hp-step">
                <div className="hp-step-top"><span>02</span><small>Which words</small></div>
                <div className="hp-mini">
                  <div className="hp-chips"><span>price</span><span>how much</span><span className="st-l-ta">விலை</span><span className="st-l-hi">कीमत</span></div>
                </div>
                <h3>Choose the words</h3>
                <p>As many as you like, in any of the six languages, all in one box.</p>
              </li>
              <li className="hp-step">
                <div className="hp-step-top"><span>03</span><small>What it sends</small></div>
                <div className="hp-mini">
                  <p className="hp-mini-bub">Hi @priya.r! It’s ₹1,290 including delivery 👉 yourshop.in/new</p>
                </div>
                <h3>Write the reply</h3>
                <p>The DM you would have typed. {'{username}'} becomes their handle. Add a public reply if you want one.</p>
              </li>
              <li className="hp-step">
                <div className="hp-step-top"><span>04</span><small>Test it first</small></div>
                <div className="hp-mini">
                  <div className="hp-mini-test"><span>so how much is it?</span><b><Icon name="check" size={14} /> Would send</b></div>
                </div>
                <h3>Test, then switch on</h3>
                <p>Type a made-up comment and see exactly what would be sent, before anyone sees it.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* ---------- languages ---------- */}
        <section className="hp-sec hp-dark" id="languages" aria-labelledby="lang-title">
          <div className="st-wrap">
            <div className="hp-head" data-reveal="">
              <h2 id="lang-title">Six languages, matched the way people really type them.</h2>
              <p>Tamil, Malayalam, Kannada and Telugu words still match with an ending on them, so விலை answers விலையை. Spellings that look the same match too, like क़ीमत and कीमत. One tap adds the usual ways people ask in all six, including the ones typed in English letters, like “evlo” and “kitne ka”. And “link” answers “LINK pls!”, never “linkedin”.</p>
            </div>
            <ul className="hp-langs" data-reveal="stagger">
              {LANGS.map(lang => (
                <li key={lang.name}>
                  <span className={`hp-word ${lang.cls}`}>{lang.word}</span>
                  <span className="hp-also">
                    <span className="hp-also-row">also answers {lang.also.map(a => <span key={a} className={`hp-pill ${lang.cls}`}>{a}</span>)}</span>
                    <span className="hp-also-row">one tap adds {lang.tap.map(a => <span key={a} className={`hp-pill hp-pill-tap ${lang.cls}`}>{a}</span>)}</span>
                  </span>
                  <span className="hp-lang"><b>{lang.name}</b><span className={lang.cls}>{lang.native}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- match types ---------- */}
        <section className="hp-sec hp-tint" id="rules" aria-labelledby="rules-title">
          <div className="st-wrap">
            <div className="hp-head" data-reveal="">
              <h2 id="rules-title">Three ways to decide when it replies</h2>
              <p>Set the words once. The same three choices work on comments and on DMs.</p>
            </div>
            <div className="hp-cards3" data-reveal="stagger">
              {matchTypes.map(type => (
                <article className="hp-card hp-match" key={type.name}>
                  <span className="hp-ico"><Icon name={type.icon} /></span>
                  <h3>{type.name}</h3>
                  <div className="hp-chips">
                    {type.words.length
                      ? type.words.map(word => <span key={word} className={/[஀-௿]/.test(word) ? 'st-l-ta' : undefined}>{word}</span>)
                      : <span className="hp-chip-plain">No words needed</span>}
                  </div>
                  <ul className="hp-yesno">
                    <li className="yes"><Icon name="check" size={16} /> Replies to {type.yes}</li>
                    {type.no
                      ? <li className="no"><Icon name="x" size={16} /> Leaves alone {type.no}</li>
                      : <li className="no"><Icon name="x" size={16} /> Skips nobody on that reel, made for giveaways</li>}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- the log ---------- */}
        <section className="hp-sec" id="log" aria-labelledby="log-title">
          <div className="st-wrap hp-split">
            <div className="hp-head hp-head-left" data-reveal="">
              <h2 id="log-title">Every reply it sent, in one log</h2>
              <p>See what went out overnight and what failed. Pause, edit or delete any automation from the same screen.</p>
              <ul className="hp-ticks">
                <li><span className="hp-ico hp-ico-sm"><Icon name="list" size={16} /></span>Activity refreshes every 30 seconds</li>
                <li><span className="hp-ico hp-ico-sm"><Icon name="pause" size={16} /></span>Pause one automation, or all of them</li>
                <li><span className="hp-ico hp-ico-sm"><Icon name="lock" size={16} /></span>Each person gets one reply per comment, never a flood</li>
              </ul>
            </div>
            <figure className="hp-browser" data-reveal="" aria-label="Example of the stilltyping dashboard">
              <div className="hp-browser-bar" aria-hidden="true">
                <i /><i /><i /><span>automation.stilltyping.in</span><em>Example data</em><b className="hp-live"><i />Live</b>
              </div>
              <div className="hp-browser-body">
                <dl className="hp-stats">
                  <div><dt>DMs sent</dt><dd>1,284</dd></div>
                  <div><dt>Last 7 days</dt><dd>212</dd></div>
                  <div><dt>Failed, 7 days</dt><dd className="bad">3</dd></div>
                  <div><dt>Active</dt><dd>4</dd></div>
                </dl>
                <h3>Recent activity</h3>
                <ul className="hp-activity" data-reveal="stagger">
                  {activity.map(row => (
                    <li key={row.time + row.user}>
                      <time>{row.time}</time>
                      <span className="who">@{row.user}</span>
                      <span className={`said ${row.cls ?? ''}`}>“{row.said}”</span>
                      <span className="rule">{row.rule}</span>
                      <span className={row.ok ? 'hp-status' : 'hp-status bad'}>{row.ok ? 'Sent' : 'Failed'}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </figure>
          </div>
        </section>

        {/* ---------- scope ---------- */}
        <section className="hp-sec hp-tint" id="scope" aria-labelledby="scope-title">
          <div className="st-wrap">
            <div className="hp-head" data-reveal="">
              <h2 id="scope-title">Only what you need. Nothing to learn.</h2>
              <p>Essential, and easy to set up. Not too much, not too little.</p>
            </div>
            <div className="hp-scope" data-reveal="stagger">
              <div className="hp-card">
                <Eyebrow>It does</Eyebrow>
                <ul className="hp-does">
                  {does.map(item => <li key={item.text}><span className="hp-ico hp-ico-sm"><Icon name={item.icon} size={16} /></span>{item.text}</li>)}
                </ul>
              </div>
              <div className="hp-card hp-card-quiet">
                <Eyebrow>It leaves out</Eyebrow>
                <ul className="hp-leaves">
                  {leavesOut.map(item => <li key={item}><Icon name="x" size={16} />{item}</li>)}
                </ul>
                <p className="hp-fine">Instagram’s own rules apply: a comment can be answered for 7 days, and a DM within 24 hours.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- free plan ---------- */}
        <section className="hp-sec" id="free" aria-labelledby="free-title">
          <div className="st-wrap hp-split hp-split-top">
            <div className="hp-head hp-head-left" data-reveal="">
              <h2 id="free-title">Free. Not a trial.</h2>
              <p>Every feature is in the free plan. No card, and no clock running down to a payment screen.</p>
              <div className="hp-compare" role="table" aria-label="Free plans compared">
                <div className="hp-compare-row hp-compare-head" role="row"><span role="columnheader">Tool</span><span role="columnheader">Free plan includes</span></div>
                {compare.map(row => (
                  <div className={row.us ? 'hp-compare-row us' : 'hp-compare-row'} role="row" key={row.name}>
                    <span role="cell">{row.name}</span><span role="cell">{row.free}</span>
                  </div>
                ))}
              </div>
              <p className="hp-fine">Other tools’ free plans as each company published them on 1 December 2026.</p>
            </div>
            <div className="hp-plan" data-reveal="">
              <div className="hp-plan-top">
                <div><b>Free plan</b><small>For one shop, one account</small></div>
                <p><span>₹0</span>/month</p>
              </div>
              <ul>{plan.map(item => <li key={item}><Icon name="check" size={17} />{item}</li>)}</ul>
              <a className="st-btn" href="/sign-in">Start free <Icon name="arrow" size={18} /></a>
              <small>Only delivered replies count. The count resets on the 1st of each month, India time.</small>
            </div>
          </div>
        </section>

        {/* ---------- coming next ---------- */}
        <section className="hp-sec hp-tint" id="next" aria-labelledby="next-title">
          <div className="st-wrap">
            <div className="hp-head" data-reveal="">
              <h2 id="next-title">Coming next to stilltyping</h2>
              <p>Answering by keyword is the first step. These are the parts we are building now.</p>
            </div>
            <div className="hp-next" data-reveal="stagger">
              <article className="hp-card hp-next-mcp">
                <div className="hp-next-top"><span className="hp-ico"><Icon name="plug" /></span><span className="st-soon">Coming soon</span></div>
                <h3>MCP support</h3>
                <p>Create, pause and check your automations by asking an AI assistant that supports MCP.</p>
              </article>
              {guides.map(guide => (
                <a className="hp-card hp-next-link" key={guide.path} href={guide.path}>
                  <div className="hp-next-top"><span className="hp-ico"><Icon name={nextIcons[guide.path] ?? 'sparkle'} /></span><span className="st-soon">Soon</span></div>
                  <h3>{guide.label}</h3>
                  <p>{nextUp[guide.path] ?? guide.description}</p>
                  <span className="hp-link">Read more <Icon name="arrow" size={16} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- questions ---------- */}
        <section className="hp-sec hp-dark" id="questions" aria-labelledby="q-title">
          <div className="st-wrap hp-qa">
            <div className="hp-head hp-head-left" data-reveal="">
              <h2 id="q-title">Quick answers</h2>
              <p>Something else? <a href="/support">Visit support</a> or write to us. A person reads it.</p>
            </div>
            <div className="hp-faq" data-reveal="stagger">
              {faqs.map(item => (
                <details key={item.q}>
                  <summary>{item.q}<span aria-hidden="true" /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- close ---------- */}
        <section className="hp-close-wrap" aria-labelledby="end-title">
          <div className="st-wrap">
            <div className="hp-close" data-reveal="">
              <h2 id="end-title">Your next 11:40 pm question <em>deserves an answer.</em></h2>
              <p>Connect Instagram, choose the words that matter, write the reply you would have typed. Test it before anyone sees it.</p>
              <div className="hp-hero-do">
                <a className="st-btn st-btn-light" href="/sign-in">Start free <Icon name="arrow" size={18} /></a>
                <a className="st-btn st-btn-outline-light" href="/sign-in">Log in</a>
              </div>
              <ul className="hp-close-facts">
                <li className="st-ig-ring"><MetaLogo height={12} /> Verified business</li>
                <li><Icon name="shield" size={16} /> Official Instagram API</li>
                <li><Icon name="lock" size={16} /> Encrypted access token</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
