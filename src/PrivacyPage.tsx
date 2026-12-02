import type { ReactNode } from 'react'
import { DocPage, SUPPORT_EMAIL } from './Chrome'
import { OPERATOR } from './operator'

type Section = { id: string; title: string; body: ReactNode }

const SECTIONS: Section[] = [
  {
    id: 'overview',
    title: 'Overview',
    body: (
      <p>
        Stilltyping ("Stilltyping", "we", "us", or "our") provides Instagram comment and
        message automation, and an AI-powered customer support and business operations
        platform. Stilltyping is operated by {OPERATOR.name}, a {OPERATOR.form} (Udyam
        Registration Number {OPERATOR.udyam}), which is the Data Fiduciary responsible for
        the personal data described in this policy. This Privacy Policy explains what
        information we collect, how we use it, and the choices you have. It applies to the
        businesses that use our platform ("Customers") and to the people who contact those
        businesses through Stilltyping ("End Users").
      </p>
    ),
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    body: (
      <>
        <p>We collect the following categories of information:</p>
        <ul>
          <li>
            <b>Account information</b> — names, email addresses, business details, and
            credentials used to create and secure accounts.
          </li>
          <li>
            <b>Instagram account data</b> — where you connect an Instagram account, the
            data described in the next section.
          </li>
          <li>
            <b>Customer &amp; order data</b> — information our Customers upload or
            generate, such as customer records, products, orders, and knowledge-base
            articles.
          </li>
          <li>
            <b>Conversations</b> — comments, direct messages, chat messages and support
            tickets exchanged between End Users and a business, including any content
            processed by our AI agents.
          </li>
          <li>
            <b>Usage &amp; device data</b> — log data, IP addresses, browser type, and
            analytics about how the platform is used.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'instagram',
    title: 'Instagram Data and Permissions',
    body: (
      <>
        <p>
          When you connect an Instagram Business or Creator account, Meta&rsquo;s official
          Instagram API gives us an access token and the following, and nothing else:
        </p>
        <ul>
          <li>
            <b>Your account</b> — your Instagram username, account identifier and profile
            picture.
          </li>
          <li>
            <b>Comments on your posts and reels</b> — the text of the comment, the
            commenter&rsquo;s username, and which post it belongs to, for comments that
            arrive while your account is connected.
          </li>
          <li>
            <b>Direct messages sent to you</b> — the text and the sender&rsquo;s username,
            for messages that arrive while your account is connected.
          </li>
          <li>
            <b>The replies we send for you</b> — what was sent, to whom, when, and whether
            Instagram accepted it.
          </li>
          <li>
            <b>Comments removed by spam control</b> — if you switch it on, which comments were
            hidden or deleted and why. To spot the same comment posted twice, we keep the
            commenter&rsquo;s identifier and a fingerprint of the comment&rsquo;s text for two days.
          </li>
        </ul>
        <p>
          Your access token is encrypted before it is stored, and is used only to read
          those comments and messages, to send the replies you configured, and to hide or
          delete comments on your posts when you have switched on spam control for them. We do not
          post to your feed or your stories, we do not message anyone who has not
          contacted you first, and we do not use Instagram data for advertising or share
          it with any advertising network.
        </p>
        <p>
          You can disconnect at any time by removing Stilltyping under Apps and websites in
          your Instagram settings, which stops every reply immediately, or by deleting your
          account as described below.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How We Use Information',
    body: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide, operate, and maintain the platform.</li>
          <li>Send the automatic replies you have set up, to the people who contacted you.</li>
          <li>Power AI agents that answer questions and assist with support.</li>
          <li>Authenticate users and secure accounts against unauthorized access.</li>
          <li>Analyze usage to improve reliability, features, and performance.</li>
          <li>Communicate service updates, security notices, and support responses.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'ai-processing',
    title: 'AI Processing',
    body: (
      <p>
        Stilltyping&rsquo;s AI features use third-party large language model providers to
        generate agent responses. Conversation content may be transmitted to these
        providers solely to produce a response. We do not permit these providers to use
        Customer or End User content to train their models, and we take steps to limit the
        data shared to what is necessary to fulfill each request. Instagram comment and
        message automation replies with the words you wrote yourself and does not send your
        Instagram data to a language model provider.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'How We Share Information',
    body: (
      <>
        <p>We do not sell personal information. We share information only:</p>
        <ul>
          <li>With service providers who process data on our behalf under contract.</li>
          <li>With the Customer whose business an End User is interacting with.</li>
          <li>When required by law, legal process, or to protect rights and safety.</li>
          <li>In connection with a merger, acquisition, or sale of assets.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'Data Retention and Deletion',
    body: (
      <>
        <p>
          You can delete everything yourself. In the automation dashboard,{' '}
          <span className="st-ui">Delete my account &amp; data</span> removes your
          automations, your reply history and the encrypted Instagram access token we hold
          for you. Replies stop immediately and the deletion cannot be undone. You can also
          write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> from the address
          on the account and we will do it for you.
        </p>
        <p>
          We otherwise retain information for as long as an account is active or as needed
          to provide the platform, comply with legal obligations, resolve disputes, and
          enforce our agreements. Customers may request deletion of their data, subject to
          applicable legal retention requirements.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: (
      <p>
        We use administrative, technical, and organizational safeguards designed to protect
        information, including encryption in transit, encryption of stored access tokens,
        and access controls. No method of transmission or storage is completely secure, so
        we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    body: (
      <p>
        Depending on your location, you may have rights to access, correct, delete, or
        export your personal information, and to object to or restrict certain processing.
        End Users should direct these requests to the business they contacted; that
        business is the controller of its own customer data. Customers may contact us using
        the details below.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to This Policy',
    body: (
      <p>
        We may update this Privacy Policy from time to time. When we make material changes,
        we will update the "Last updated" date above and, where appropriate, provide
        additional notice.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    body: (
      <>
        <p>
          If you have questions about this Privacy Policy or our data practices, contact us
          at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>, or write to us at the
          registered address below. For help with the product itself, the{' '}
          <a href="/support">support page</a> is the faster route.
        </p>
        <address>
          <b>{OPERATOR.name}</b>
          Udyam Registration Number {OPERATOR.udyam}
          <br />
          {OPERATOR.address}
        </address>
      </>
    ),
  },
]

export function PrivacyPage() {
  return (
    <DocPage
      label="Privacy policy"
      title="Privacy policy"
      lead="What we collect, why we hold it, who else ever sees it, and how to make us delete all of it."
      actions={<span className="st-updated">Last updated 2 December 2026</span>}
    >
      <section className="st-wrap st-doc-body" aria-label="Privacy policy">
        <nav className="st-toc" aria-label="On this page">
          <b>On this page</b>
          <ol>
            {SECTIONS.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{index + 1}. {section.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="st-prose">
          {SECTIONS.map((section, index) => (
            <section key={section.id} id={section.id}>
              <h2>{index + 1}. {section.title}</h2>
              {section.body}
            </section>
          ))}
        </article>
      </section>
    </DocPage>
  )
}
