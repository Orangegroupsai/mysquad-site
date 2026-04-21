import './globals.css'

export const metadata = {
  title: 'MySquad — AI Business Agent by Orange Groups AI',
  description: 'MySquad gives Nigerian SMBs an AI agent that handles customer service, orders, payments, and delivery — 24/7 on Telegram.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
