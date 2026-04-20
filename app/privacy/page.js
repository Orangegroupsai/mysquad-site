import Link from 'next/link'
import styles from './policy.module.css'

export const metadata = {
  title: 'Privacy Policy — MySquad by Orange Groups AI',
  description: 'Privacy Policy for MySquad and Orange Groups AI services.',
}

export default function PrivacyPolicy() {
  return (
    <div className={styles.wrapper}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.back}>← Back to MySquad</Link>
        <div className={styles.navRight}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/privacy" className={styles.navLinkActive}>Privacy Policy</Link>
          <Link href="/terms" className={styles.navLink}>Terms of Service</Link>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.header}>
          <div className={styles.tag}>Legal</div>
          <h1>Privacy Policy</h1>
          <p className={styles.meta}>Orange Groups AI · Last updated: April 2026</p>
          <div className={styles.headerActions}>
            <Link href="/" className={styles.btn}>Home</Link>
            <Link href="/privacy" className={styles.btnActive}>Privacy Policy</Link>
            <Link href="/terms" className={styles.btn}>Terms of Service</Link>
          </div>
        </div>

        <div className={styles.content}>

          <section>
            <h2>1. Who We Are</h2>
            <p>Orange Groups AI operates MySquad, an AI business agent platform accessible at <strong>orangegroupsai.online</strong>. We help Nigerian SMBs automate customer service, order management, payments, and delivery through AI agents on Telegram.</p>
            <p>For all privacy-related matters, contact us at: <a href="mailto:hello@orangegroupsai.online">hello@orangegroupsai.online</a></p>
          </section>

          <section>
            <h2>2. Information We Collect</h2>
            <h3>2.1 Information You Provide</h3>
            <ul>
              <li>Business name, type, description, location, and operating hours submitted during onboarding</li>
              <li>Full name, email address, WhatsApp number, and preferred name</li>
              <li>Product catalogue information and pricing</li>
              <li>Bot token for your Telegram bot</li>
              <li>Payment confirmation records and order details</li>
            </ul>

            <h3>2.2 Information from Your Customers</h3>
            <ul>
              <li>Telegram chat IDs and display names of customers who interact with your business bot</li>
              <li>Orders placed, delivery addresses, and payment proof images submitted by customers</li>
              <li>Message content exchanged with your AI agent</li>
            </ul>

            <h3>2.3 Google Account Data (if connected)</h3>
            <p>If you choose to connect your Google account, we access:</p>
            <ul>
              <li><strong>Gmail</strong>: read, search, compose, and send emails on your behalf</li>
              <li><strong>Google Calendar</strong>: view, create, update, and delete calendar events</li>
            </ul>
            <p>We access Google data only in response to your explicit instructions given through your AI agent. We do not store email content or calendar events on our servers beyond what is necessary to complete the requested action.</p>

            <h3>2.4 Automatically Collected Data</h3>
            <ul>
              <li>Conversation logs between you and your AI agent (stored to power conversation memory)</li>
              <li>Usage data including feature usage, credit consumption, and agent activity</li>
              <li>Telegram message metadata (message IDs, timestamps, file IDs)</li>
            </ul>
          </section>

          <section>
            <h2>3. How We Use Your Information</h2>
            <ul>
              <li>To provide, operate, and improve the MySquad platform</li>
              <li>To power your AI agent's memory, responses, and business knowledge</li>
              <li>To process customer orders and dispatch deliveries on your behalf</li>
              <li>To send daily business summaries to your Telegram account</li>
              <li>To execute Google Gmail and Calendar actions at your instruction</li>
              <li>To manage your credit balance and subscription</li>
              <li>To communicate with you about platform updates, billing, and support</li>
            </ul>
            <p>We do not sell your data to third parties. We do not use your data to train AI models.</p>
          </section>

          <section>
            <h2>4. Google API Data — Limited Use Disclosure</h2>
            <p>Our use of data obtained through Google APIs complies with the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
            <p>Specifically:</p>
            <ul>
              <li>We only use Google user data to provide the features you explicitly request (email and calendar management via your agent)</li>
              <li>We do not use Google data for advertising or to build user profiles</li>
              <li>We do not transfer Google data to third parties except as needed to provide the service (e.g. displaying email content to you through your agent)</li>
              <li>We do not allow humans to read your Google data unless you explicitly request support involving that data, or it is required for security purposes</li>
              <li>You can revoke Google access at any time via <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Google Account Permissions</a></li>
            </ul>
          </section>

          <section>
            <h2>5. Data Sharing</h2>
            <p>We share data only with the following service providers, who are bound by confidentiality obligations:</p>
            <ul>
              <li><strong>Telegram</strong>: message delivery and bot infrastructure</li>
              <li><strong>Groq</strong>: AI language model processing for agent responses</li>
              <li><strong>Terminal Africa</strong>: logistics and carrier dispatch</li>
              <li><strong>ElevenLabs</strong>: voice synthesis for audio responses</li>
              <li><strong>Fal.ai</strong>: image and video generation</li>
              <li><strong>Google</strong>: Gmail and Calendar API access</li>
            </ul>
            <p>We may disclose your information if required by law or to protect the rights and safety of Orange Groups AI and its users.</p>
          </section>

          <section>
            <h2>6. Data Retention</h2>
            <ul>
              <li>Conversation histories are retained to power agent memory. You can clear them on request.</li>
              <li>Order records are retained for business continuity and are deletable on request.</li>
              <li>Google OAuth tokens are stored securely and deleted immediately upon revocation.</li>
              <li>If you close your account, your data is deleted within 30 days.</li>
            </ul>
          </section>

          <section>
            <h2>7. Security</h2>
            <p>We store all data in encrypted PostgreSQL databases. API keys and OAuth tokens are encrypted at rest. We use HTTPS for all data transmission. We do not store passwords in plain text — passwords are hashed using industry-standard cryptography.</p>
          </section>

          <section>
            <h2>8. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Request a copy of the data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your account and associated data</li>
              <li>Revoke Google account access at any time</li>
            </ul>
            <p>To exercise these rights, contact us at <a href="mailto:hello@orangegroupsai.online">hello@orangegroupsai.online</a>.</p>
          </section>

          <section>
            <h2>9. Children</h2>
            <p>MySquad is not intended for users under 18 years of age. We do not knowingly collect personal data from minors.</p>
          </section>

          <section>
            <h2>10. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. Material changes will be communicated via Telegram to active users. Continued use of MySquad after changes constitutes acceptance.</p>
          </section>

          <section>
            <h2>11. Contact</h2>
            <p>Orange Groups AI<br />
            Lagos, Nigeria<br />
            Email: <a href="mailto:hello@orangegroupsai.online">hello@orangegroupsai.online</a><br />
            Website: <a href="https://orangegroupsai.online">orangegroupsai.online</a></p>
          </section>

        </div>
      </main>
    </div>
  )
}
