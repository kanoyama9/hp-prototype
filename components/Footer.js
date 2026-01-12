import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Company
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              私たちは革新的なソリューションで
              <br />
              ビジネスの成長を支援します。
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">リンク</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  ホーム
                </Link>
              </li>
              <li>
                <Link href="/company" className="text-muted-foreground hover:text-foreground transition-colors">
                  会社概要
                </Link>
              </li>
              <li>
                <Link href="/business" className="text-muted-foreground hover:text-foreground transition-colors">
                  事業内容
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="text-muted-foreground hover:text-foreground transition-colors">
                  実績
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">お問い合わせ</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>〒100-0001</li>
              <li>東京都千代田区</li>
              <li>TEL: 03-1234-5678</li>
              <li>Email: info@company.co.jp</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 Company. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
