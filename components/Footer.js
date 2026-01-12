export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <p className="text-gray-400">
              私たちは革新的なソリューションで
              <br />
              ビジネスの成長を支援します。
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">リンク</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  ホーム
                </a>
              </li>
              <li>
                <a href="/company" className="hover:text-white transition-colors">
                  会社概要
                </a>
              </li>
              <li>
                <a href="/business" className="hover:text-white transition-colors">
                  事業内容
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">お問い合わせ</h3>
            <ul className="space-y-2 text-gray-400">
              <li>〒100-0001</li>
              <li>東京都千代田区</li>
              <li>TEL: 03-1234-5678</li>
              <li>Email: info@company.co.jp</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2026 Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
