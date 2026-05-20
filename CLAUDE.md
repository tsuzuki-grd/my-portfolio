# My Portfolio — Claude Code ガイド

## プロジェクト概要

Next.js 15 + TypeScript + Tailwind CSS v4 で構築した個人ポートフォリオサイト。

| ページ | ルート | 説明 |
|--------|--------|------|
| トップ | `/` | ヒーロー・スキル・制作実績・CTA |
| 自己紹介 | `/about` | 職歴・学歴・趣味 |
| お問い合わせ | `/contact` | コンタクトフォーム（クライアントコンポーネント） |

## ディレクトリ構成

```
my-portfolio/
├── app/
│   ├── layout.tsx       # ルートレイアウト（Header / Footer を配置）
│   ├── globals.css      # Tailwind import + CSS変数
│   ├── page.tsx         # トップページ
│   ├── about/page.tsx   # 自己紹介ページ
│   └── contact/page.tsx # お問い合わせページ（"use client"）
├── components/
│   ├── Header.tsx       # ナビゲーション（スティッキー・モバイル対応）
│   └── Footer.tsx       # SNSリンク
├── CLAUDE.md
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
└── package.json
```

## 開発コマンド

```bash
npm install       # 依存パッケージのインストール
npm run dev       # 開発サーバー起動 (http://localhost:3000)
npm run build     # 本番ビルド
npm run lint      # ESLint 実行
```

## 技術スタック

- **フレームワーク**: Next.js 15 (App Router)
- **言語**: TypeScript 5
- **スタイリング**: Tailwind CSS v4
- **アイコン**: lucide-react
- **フォント**: Geist (next/font/google)

## コーディング規約

- コンポーネントは `components/` に配置（ページ固有でない限り）
- クライアントコンポーネントは `"use client"` を先頭に記載
- Tailwind のカスタムクラスより utility クラスを優先
- ダークモード対応: `dark:` variant を使用

## カスタマイズ箇所

コンテンツを実際の情報に置き換えてください:

- `app/page.tsx` — 名前・スキルレベル・制作実績
- `app/about/page.tsx` — 職歴・学歴・趣味・プロフィール画像
- `app/contact/page.tsx` — メールアドレス・所在地・送信処理（`handleSubmit`）
- `components/Footer.tsx` — SNSリンクのURL
- `app/layout.tsx` — `metadata` の title / description
