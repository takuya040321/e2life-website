# e2life-website

個人 Web サイト (Vercel 標準サブドメイン `e2life-website.vercel.app` で運用)。Next.js 16 + Vercel。

## 技術スタック

| レイヤー          | 技術                                  |
| ----------------- | ------------------------------------- |
| フレームワーク    | Next.js 16 (App Router)               |
| 言語              | TypeScript                            |
| スタイリング      | Tailwind CSS                          |
| UI コンポーネント | shadcn/ui                             |
| アニメーション    | Framer Motion                         |
| フォーム          | React Hook Form + reCAPTCHA v3        |
| テスト            | Vitest + Testing Library + Playwright |
| ホスティング      | Vercel                                |

## ドキュメント

### 常時参照

- docs/coding-standards.md
- docs/architecture.md

### 作る・直す前に参照

- docs/PRODUCT.md（ページや文言を足す・直す・消すとき。目的と、やめたもの。requirements.md と食い違ったらこちらを優先）
- docs/DESIGN.md（見た目に触るとき）
- docs/safety-notes.md（公開する内容・フォーム・外部サービス・鍵に触るとき、安全面を点検するとき）

### 実装時に参照

- docs/requirements.md
- docs/api.md
- docs/data-models.md

### テスト時に参照

- docs/testing.md

### デプロイ・運用時に参照

- docs/deploy.md
- docs/operations.md
- docs/env-vars.md

## 絶対ルール

- 個人情報・具体的事業判断をコードやコンテンツに含めない
- secret を commit しない（.env、API キー、トークン等）
- 実装時にテストコードも同時に生成する
- 職務経歴は匿名化する（顧客名・契約金額を含めない）

## git

- Conventional Commits 準拠（`<type>(<scope>): <subject>`）
- main 直 push OK（個人 site で 1 人作業のため、PR 必須を 2026-06-01 に廃止）
- **commit → push → Vercel デプロイまで確認なしで自走 OK**（2026-06-13。自社サイト・1 人運用のため、本リポに限り対外公開ゲートの本人確認を撤廃）
  - 前提条件 1: push 前ローカル品質ゲート（format / lint / 型 / test / build / E2E）が green
    - 別リポジトリ（PA 等）のセッションから push する場合は Hooks が発火しないため、同じコマンドを手で実行してから push する
    - push 後は GitHub Actions が format / lint / 型 / test を再実行するので、結果を確認する
  - 前提条件 2: コンテンツ追加・変更時は機密スキャン（顧客名 / 金額 / サービス名 / 個人情報の混入チェック）を実施
  - 禁止維持: secret / 個人情報 / 具体的事業判断の混入（「絶対ルール」のとおり）
  - 経緯: PA repo `decisions/website/2026-06-13-deploy-self-drive.md`

## コード品質基準

このリポは public。ソースコード自体がポートフォリオとして評価される。

- ESLint + Prettier を厳密に設定し、一貫したコードスタイルを維持する
- TypeScript strict mode + any 禁止
- コンポーネントは責務を明確に分離する（UI / ロジック / データ取得）
- ディレクトリ構成は App Router のベストプラクティスに沿う
- commit message に「なぜこう作ったか」の設計判断を記録する
- README.md はアーキテクチャ・セットアップ手順・テスト戦略を網羅する
- 品質ゲートは二層構成にする（詳細と切り分けの基準: `docs/testing.md`「品質ゲート (二層構成)」）
  - ローカル Claude Hooks (`.claude/settings.json` の PreToolUse): `git push` 前に format / lint / 型チェック / unit test / build / E2E / Lighthouse を直列実行する
  - GitHub Actions (`.github/workflows/ci.yml`): main への push と pull request で format / lint / 型チェック / unit test を実行する（push の出所を問わず必ず走る層）

## 開発フロー

- main 直 push で開発する（PR なし、個人 site で 1 人作業のため）
- commit title は Conventional Commits 形式（`feat: ...`、`fix: ...`）
- commit message に変更の目的・設計判断・テスト結果を記録する
- commit log が開発ストーリーとして読めるように意識する

## Claude への指摘・改善記録

本リポは記録層を持たない（公開リポ保護 MUST により 2026-06-03 に PA repo へ全件移行済み）。
指摘・改善記録は PA repo の `claude-behavior/` に記録する。

## 注意

- claude-assets-public 未整備のため、現在ルールは直書き。整備後に symlink に切り替える

## PA repo との接続

`.claude/about-me` は PA repo の `about-me/` を指すローカル symlink（本リポでは追跡対象外）。
本人の判断軸を読み込むために `@import` する。clone 環境では解決されない。

@.claude/about-me/README.md
