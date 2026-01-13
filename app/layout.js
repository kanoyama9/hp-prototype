import './globals.css'

export const metadata = {
  title: 'ビジネスソリューションPro - 業務効率を3倍にするクラウド統合ツール',
  description: 'たった3ステップで始められる。チーム全体の生産性を最大化するクラウド統合ツール。',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
