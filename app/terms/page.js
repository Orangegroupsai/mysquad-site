import Link from 'next/link'
import styles from '../privacy/policy.module.css'

export const metadata = {
  title: 'Terms of Service — MySquad by Orange Groups AI',
  description: 'Terms of Service for MySquad and Orange Groups AI services.',
}

export default function TermsOfService() {
  return (
    <div className={styles.wrapper}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.back}>← Back to MySquad</Link>
        <div className={styles.navRight}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/privacy" className={styles.navLink}>Privacy Policy</Link>
          <Link href="/terms" className={styles.navLinkActive}>Terms of Service</Link>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.header}>
          <div className={styles.tag}>Legal</div>
          <h1>Terms of Service</h1>
          <p className={styles.meta}>Orange Groups AI · Last updated: April 2026</p>
          <div className={styles.headerActions}>
            <Link href="/" className={styles.btn}>Home</Link>
            <Link href="/privacy" className={styles.btn}>Privacy Policy</Link>
            <Link href="/terms" className={styles.btnActive}>Terms of Service</Link>
          </div>
        </div>

        <div className={styles.content}>

          <section>
            <h2>1. Agreement</h2>
            <p>By accessing or using MySquad (operated by Orange Groups AI at <strong>orangegroupsai.online</strong>), you agree to these Terms of Service. If you do not agree, do not use our services.</p>
          </section>

          <section>
            <h2>2. Description of Service</h2>
            <p>MySquad provides AI business agent software for Nigerian SMBs. The platform enables businesses to deploy AI agents on Telegram for customer service, order management, payment tracking, logistics coordination, and media generation.</p>
          </section>

          <section>
            <h2>3. Eligibility</h2>
            <ul>
              <li>You must be at least 18 years old to use MySquad</li>
              <li>You must register with accurate business and personal information</li>
              <li>You are responsible for maintaining the security of your account credentials</li>
              <li>One account per business entity</li>
            </ul>
          </section>

          <section>
            <h2>4. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use MySquad for any illegal, fraudulent, or harmful activity</li>
              <li>Impersonate another business or person through your AI agent</li>
              <li>Use the platform to spam customers or send unsolicited messages</li>
              <li>Attempt to reverse-engineer, exploit, or disrupt the platform</li>
              <li>Share your account credentials with unauthorised parties</li>
              <li>Use MySquad to collect sensitive personal data from customers without proper disclosure</li>
            </ul>
            <p>Orange Groups AI reserves the right to suspend or terminate accounts that violate these terms.</p>
          </section>

          <section>
            <h2>5. Credits and Billing</h2>
            <ul>
              <li>MySquad operates on a credit-based system. Each interaction consumes credits.</li>
              <li>New accounts receive a free credit allocation upon onboarding.</li>
              <li>Credits are non-refundable once consumed.</li>
              <li>Unused credits may expire based on your plan terms.</li>
              <li>Prices and credit rates may change with 14 days notice via Telegram.</li>
            </ul>
          </section>

          <section>
            <h2>6. Google Services Integration</h2>
            <p>If you connect your Google account:</p>
            <ul>
              <li>You authorise Orange Groups AI to access your Gmail and Google Calendar on your behalf</li>
              <li>You remain solely responsible for any emails sent or calendar events created by your agent</li>
              <li>You can revoke access at any time via Google Account settings</li>
              <li>We will not access your Google data beyond what you explicitly request through your agent</li>
            </ul>
          </section>

          <section>
            <h2>7. Third-Party Services</h2>
            <p>MySquad integrates with third-party services including Telegram, Terminal Africa, Groq, ElevenLabs, and Fal.ai. Your use of these services through MySquad is also subject to their respective terms. Orange Groups AI is not responsible for the availability or conduct of third-party services.</p>
          </section>

          <section>
            <h2>8. Your Content</h2>
            <p>You retain ownership of all business content you provide (catalogue, product descriptions, policies, etc.). By providing content, you grant Orange Groups AI a licence to use it to operate your AI agent and provide the service.</p>
            <p>You are responsible for ensuring that your business content does not infringe any third-party rights.</p>
          </section>

          <section>
            <h2>9. Disclaimer of Warranties</h2>
            <p>MySquad is provided "as is" without warranties of any kind. We do not guarantee that the service will be uninterrupted, error-free, or that AI agent responses will always be accurate. AI systems can make mistakes — always review important business decisions.</p>
          </section>

          <section>
            <h2>10. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, Orange Groups AI shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of MySquad, including but not limited to lost revenue, lost orders, or data loss.</p>
          </section>

          <section>
            <h2>11. Termination</h2>
            <p>You may close your account at any time by contacting <a href="mailto:hello@orangegroupsai.online">hello@orangegroupsai.online</a>. We may suspend or terminate your account if you violate these terms. Upon termination, your data will be deleted within 30 days.</p>
          </section>

          <section>
            <h2>12. Governing Law</h2>
            <p>These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes shall be resolved in the courts of Lagos State, Nigeria.</p>
          </section>

          <section>
            <h2>13. Changes</h2>
            <p>We may update these Terms from time to time. Material changes will be communicated via Telegram. Continued use of MySquad after changes constitutes acceptance of the updated Terms.</p>
          </section>

          <section>
            <h2>14. Contact</h2>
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
