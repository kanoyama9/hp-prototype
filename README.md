# サービスLP型ウェブサイト（インパクト重視・ブラック基調）

## プロジェクト概要
問い合わせ獲得に特化した1ページ完結型ランディングページ

**特徴:**
- ブラック基調のモダンでダイナミックなデザイン
- ネオングラデーションとガラスモーフィズムエフェクト
- Framer Motionによる滑らかなアニメーション
- 完全レスポンシブ対応（モバイル/タブレット/デスクトップ）

## 技術スタック
- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS** (カスタムカラーパレット)
- **Framer Motion** (アニメーション)
- **Lucide React** (アイコン)

## セクション構成

1. **Header** - 固定ヘッダー（ガラスエフェクト）
2. **Hero** - 超大型タイポグラフィ + ネオングラデーション
3. **Problem** - 顧客の課題（4つのカード）
4. **Solution** - 解決策（4つのベネフィット）
5. **HowItWorks** - 3ステップの利用手順
6. **SocialProof** - 導入企業ロゴ
7. **FAQ** - アコーディオン形式のよくある質問
8. **ContactForm** - お問い合わせフォーム
9. **Footer** - シンプルなフッター

## セットアップ手順

### 1. 依存関係のインストール
```bash
npm install
```

### 2. 開発サーバーの起動
```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開いてください。

### 3. 本番ビルド
```bash
npm run build
npm start
```

## カスタマイズ

### コンテンツの変更
`data/siteContent.js` を編集してください。サイトのすべてのテキストコンテンツがここに集約されています。

### カラーの変更
`tailwind.config.js` の `colors` セクションでカスタムカラーを変更できます。

```javascript
colors: {
  'primary-black': '#0B0F19',
  'accent-blue': '#3B82F6',
  'accent-purple': '#A855F7',
  'neon-blue': '#06B6D4',
  'neon-pink': '#EC4899',
}
```

### ロゴの変更
`public/logo.svg` を任意の画像ファイルに置き換えてください（PNG、SVG等対応）。

## デザイン仕様

### カラーパレット
- **プライマリ背景**: #0B0F19 (ブラック)
- **アクセントブルー**: #3B82F6
- **アクセントパープル**: #A855F7
- **ネオンブルー**: #06B6D4
- **ネオンピンク**: #EC4899

### エフェクト
- **ガラスエフェクト**: `glass-effect` クラス
- **ネオングロー**: `neon-glow` クラス
- **グラデーションテキスト**: `text-gradient` クラス

## ディレクトリ構成
```
.
├── app/
│   ├── layout.js          # ルートレイアウト
│   ├── page.js            # メインページ
│   └── globals.css        # グローバルスタイル
├── components/            # 各セクションのコンポーネント
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Problem.jsx
│   ├── Solution.jsx
│   ├── HowItWorks.jsx
│   ├── SocialProof.jsx
│   ├── FAQ.jsx
│   ├── ContactForm.jsx
│   └── Footer.jsx
├── data/
│   └── siteContent.js     # サイトコンテンツデータ
├── public/
│   └── logo.svg           # ロゴ画像
├── tailwind.config.js     # Tailwind設定
├── postcss.config.js      # PostCSS設定
├── next.config.js         # Next.js設定
└── package.json
```

## デプロイ

### Vercelへのデプロイ（推奨）
```bash
# Vercel CLIをインストール
npm i -g vercel

# デプロイ
vercel
```

### 環境変数
必要に応じて `.env.local` ファイルを作成してください。

## 次のステップ

1. **フォームAPI連携** - ContactFormに実際のAPI接続を実装
2. **Analytics設定** - Google Analytics / Google Tag Managerの設定
3. **OGP画像** - ソーシャルメディア共有用の画像設定
4. **独自ドメイン** - カスタムドメインの設定

## ライセンス
© 2025 ビジネスソリューションPro All Rights Reserved.
