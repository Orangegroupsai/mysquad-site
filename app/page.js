import Link from 'next/link'
import styles from './page.module.css'

export const metadata = {
  title: 'MySquad — AI Business Agent by Orange Groups AI',
  description: 'MySquad gives Nigerian SMBs an AI agent that handles customer service, orders, payments, and delivery — 24/7 on Telegram.',
}

export default function Home() {
  return (
    <main className={styles.main}>

      {/* NAV */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.logo}>MySquad<span className={styles.logoAccent}>.</span></span>
          <div className={styles.navLinks}>
            <Link href="/">Home</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <a href="mailto:hello@orangegroupsai.online" className={styles.navCta}>Contact Us</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroTag}>by Orange Groups AI</div>
        <h1 className={styles.heroTitle}>
          Your business,<br />
          <span className={styles.heroAccent}>always on.</span>
        </h1>
        <p className={styles.heroSub}>
          MySquad gives Nigerian SMBs an AI agent that handles customer service,
          orders, payments, and delivery — 24/7 on Telegram.
        </p>
        <div className={styles.heroActions}>
          <Link href="/" className={styles.btnPrimary}>Home</Link>
          <Link href="/privacy" className={styles.btnSecondary}>Privacy Policy</Link>
          <Link href="/terms" className={styles.btnSecondary}>Terms of Service</Link>
        </div>
        <div className={styles.heroDivider} />
      </section>

      {/* WHAT WE DO */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionLabel}>What We Do</div>
          <h2 className={styles.sectionTitle}>One agent.<br />Every customer touchpoint.</h2>
          <p className={styles.sectionBody}>
            MySquad deploys a dedicated AI agent for your business on Telegram.
            It takes orders, confirms payments, books deliveries, answers product
            questions, and sends daily summaries — all without you lifting a finger.
          </p>
          <div className={styles.features}>
            {[
              { icon: '🛒', title: 'Order Management', desc: 'Customers place and track orders directly with your agent.' },
              { icon: '💳', title: 'Payment Confirmation', desc: 'Customers send payment proof; your agent notifies you instantly.' },
              { icon: '🚚', title: 'Dispatch & Delivery', desc: 'Book couriers from 20+ carriers through Terminal Africa.' },
              { icon: '🎨', title: 'Media Generation', desc: 'Create product flyers, images, and promotional videos on demand.' },
              { icon: '🧠', title: 'Business Memory', desc: 'Your agent remembers your rules, catalogue, and preferences permanently.' },
              { icon: '📊', title: 'Daily Summaries', desc: 'Get a 9pm digest of orders, customers, and activity every day.' },
            ].map(f => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <div className={styles.featureTitle}>{f.title}</div>
                <div className={styles.featureDesc}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOOGLE SERVICES */}
      <section className={styles.sectionAlt}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionLabel}>Google Integration</div>
          <h2 className={styles.sectionTitle}>Connected to<br />your Google workspace.</h2>
          <p className={styles.sectionBody}>
            MySquad can connect to your Gmail and Google Calendar to help you
            read emails, schedule meetings, send messages, and manage your time —
            all through natural conversation with your agent.
          </p>
          <div className={styles.googleBlock}>
            <div className={styles.googleItem}>
              <strong>Gmail Access</strong>
              <span>Read, search, and send emails on your behalf. We never store email content.</span>
            </div>
            <div className={styles.googleItem}>
              <strong>Google Calendar</strong>
              <span>View, create, and update events. Schedule meetings with Google Meet links included.</span>
            </div>
            <div className={styles.googleItem}>
              <strong>Your Data, Your Control</strong>
              <span>You can revoke access at any time from your Google account settings. See our <Link href="/privacy">Privacy Policy</Link> for full details.</span>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionLabel}>The Company</div>
          <h2 className={styles.sectionTitle}>Built by Orange Groups AI</h2>
          <p className={styles.sectionBody}>
            Orange Groups AI is a Lagos-based technology company building AI-powered
            tools for African businesses. MySquad is our flagship product — designed
            from the ground up for Nigerian SMBs, with local payment systems, Pidgin
            language support, and Nigerian carrier integrations.
          </p>
        </div>
      </section>

      {/* POLICIES BANNER */}
      <section className={styles.policyBanner}>
        <div className={styles.policyBannerInner}>
          <p>Legal &amp; Compliance</p>
          <div className={styles.policyLinks}>
            <Link href="/" className={styles.policyBtn}>Home</Link>
            <Link href="/privacy" className={styles.policyBtn}>Privacy Policy</Link>
            <Link href="/terms" className={styles.policyBtn}>Terms of Service</Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerLeft}>
            <span className={styles.logo}>MySquad<span className={styles.logoAccent}>.</span></span>
            <span className={styles.footerBy}>by Orange Groups AI</span>
          </div>
          <div className={styles.footerRight}>
            <Link href="/">Home</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <a href="mailto:hello@orangegroupsai.online">hello@orangegroupsai.online</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} Orange Groups AI. All rights reserved.</span>
          <span>orangegroupsai.online</span>
        </div>
      </footer>

    </main>
  )
}
