import type { ReactNode } from 'react'
import { APP_URL, DocPage, SUPPORT_EMAIL } from './Chrome'

/* The five things that actually go wrong, in the order they go wrong. Each one names
   the control in the dashboard by the label it really carries. */
const fixes: { title: string; body: ReactNode }[] = [
  {
    title: 'Replies stopped overnight',
    body: (
      <>
        <p>
          Instagram connections expire, and they end early if you change your password or
          remove stilltyping under <b>Apps and websites</b> in your Instagram settings.
        </p>
        <p>
          The dashboard says so at the top of the page and shows a{' '}
          <span className="st-ui">Reconnect</span> button. Logging in again restores
          every automation exactly as you left it — you do not rebuild anything.
        </p>
      </>
    ),
  },
  {
    title: 'Nothing happens when you connect',
    body: (
      <>
        <p>
          The account has to be an Instagram <b>Business</b> or <b>Creator</b> account.
          A personal account cannot use Instagram&rsquo;s messaging API at all, so there is
          nothing for us to connect to.
        </p>
        <p>
          You can switch it in the Instagram app under Settings, Account type and tools.
          It is free, and you can switch back.
        </p>
      </>
    ),
  },
  {
    title: 'One person got a reply and another did not',
    body: (
      <>
        <p>
          A reply goes out only when the comment or message contains one of the words you
          set. Capital letters, punctuation and emoji are ignored, but the word still has
          to be in there.
        </p>
        <p>
          Open <span className="st-ui">Test an automation</span>, type what they actually
          wrote, and it tells you whether it would reply — without sending anything.
        </p>
      </>
    ),
  },
  {
    title: 'An old comment never got answered',
    body: (
      <>
        <p>
          Instagram closes the door after a while. A comment can be answered for{' '}
          <b>7 days</b>; a direct message for <b>24 hours</b> after that person last wrote
          to you. Past that, Instagram refuses the reply and so do we.
        </p>
        <p>These are Meta&rsquo;s limits on every app, not ours. Nothing works around them.</p>
      </>
    ),
  },
  {
    title: 'You want it to stop, right now',
    body: (
      <>
        <p>
          Every automation has a <span className="st-ui">Pause</span> switch, and a paused
          one sends nothing while you think about it. Your keywords and your message are
          kept.
        </p>
        <p>
          Removing stilltyping under <b>Apps and websites</b> in Instagram stops
          everything immediately, from Instagram&rsquo;s side.
        </p>
      </>
    ),
  },
  {
    title: 'A reply went out that you did not want',
    body: (
      <>
        <p>
          The activity list shows every reply that was sent and every one that failed, with
          the handle and the time. That tells you which automation did it.
        </p>
        <p>
          We can only add replies — stilltyping never hides, edits or deletes anything
          already in your inbox, so you can always answer again yourself.
        </p>
      </>
    ),
  },
]

export function SupportPage() {
  return (
    <DocPage
      label="Support"
      title="Something not working?"
      lead="Most problems have one of six causes, and all six are listed below. If none of them is yours, write to us — a person reads it."
      actions={
        <>
          <a className="st-btn" href={`mailto:${SUPPORT_EMAIL}`}>Email support</a>
          <a className="st-btn st-btn-ghost" href={APP_URL}>Open your dashboard</a>
        </>
      }
    >
      <section className="st-wrap st-section" aria-labelledby="fixes-title">
        <h2 className="st-h2" id="fixes-title">Check these first</h2>
        <p className="st-lede">
          These are the six things that go wrong, roughly in the order they go wrong. Each
          one names the control in your dashboard by the label it carries.
        </p>
        <div className="st-fixes">
          {fixes.map(fix => (
            <article className="st-fix" key={fix.title}>
              <h3>{fix.title}</h3>
              {fix.body}
            </article>
          ))}
        </div>
      </section>

      <section className="st-band" aria-labelledby="write-title">
        <div className="st-wrap">
          <h2 className="st-h2" id="write-title">Write to us</h2>
          <p className="st-lede">
            stilltyping is built and run by a small team in Coimbatore. We read everything
            that arrives and answer as soon as we can, usually within a working day. We are
            not going to promise you a response time we cannot keep.
          </p>
          <div className="st-write">
            <div className="st-write-main">
              <h3>{SUPPORT_EMAIL}</h3>
              <p>
                One address for everything — a bug, a question, a refund, a request to delete
                your data, or to tell us the product is wrong about something.
              </p>
              <a className="st-btn" href={`mailto:${SUPPORT_EMAIL}`}>Write to support</a>
            </div>
            <aside className="st-write-side">
              <h3>Four things that get it fixed faster</h3>
              <ol>
                <li><i>1</i><span>Your Instagram handle, so we can find the account.</span></li>
                <li><i>2</i><span>What you expected to happen.</span></li>
                <li><i>3</i><span>What happened instead.</span></li>
                <li><i>4</i><span>Roughly when — the date and hour is enough.</span></li>
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section className="st-wrap st-doc-body" aria-labelledby="data-title">
        <nav className="st-toc" aria-label="On this page">
          <b>On this page</b>
          <ol>
            <li><a href="#fixes-title">Check these first</a></li>
            <li><a href="#write-title">Write to us</a></li>
            <li><a href="#data-title">Your account and your data</a></li>
            <li><a href="/privacy">Privacy policy</a></li>
          </ol>
        </nav>
        <div className="st-prose">
          <section id="data-title">
            <h2>Your account and your data</h2>
            <p>
              You can delete everything yourself, without asking us. In the dashboard,{' '}
              <span className="st-ui">Delete my account &amp; data</span> removes your
              automations, your reply history and the Instagram access token we hold for
              you. Replies stop immediately, and the deletion cannot be undone.
            </p>
            <p>
              If you would rather we did it, write to{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> from the email on the
              account. Either way you can connect again later from scratch.
            </p>
            <p>
              What we hold while your account is open, why we hold it, and who else ever
              sees it is set out in the <a href="/privacy">privacy policy</a>.
            </p>
          </section>
          <section id="billing">
            <h2>Billing</h2>
            <p>
              There is nothing to pay. stilltyping takes no card and stores no card, and
              there is no payment step anywhere in the product today. If that ever changes,
              it will say so on this page before it does.
            </p>
          </section>
          <section id="what-we-cannot">
            <h2>What support cannot do</h2>
            <p>
              We cannot read your Instagram inbox for you, recover a comment or message that
              Instagram has already deleted, or lift the 7-day and 24-hour reply windows —
              those belong to Meta. We also cannot reply on behalf of your business: the
              words that go out are always the ones you wrote.
            </p>
          </section>
        </div>
      </section>
    </DocPage>
  )
}
