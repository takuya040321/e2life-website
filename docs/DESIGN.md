# 見た目の決まり

和モダン (墨と朱)。画面を作る・直すときに読む。値そのものは `src/app/globals.css` が正。

- 決めた記録: PA repo `decisions/website/2026-06-04-japanese-modern-design.md`。色と配色の考え方はこの記録と `src/app/globals.css`、文字・飾り・配置・動きで出典の無い項目は今の実装から読んだもの
- 作ったときの計画: `docs/implementation-plan-2026-06-04-japanese-modern.md` (当時の記録。今の構成とは違う)

## 目指す印象

- 信頼感・余白・読みやすさ。演出で驚かせるより、品質と構造が伝わることを取る
- 和紙の生成りに墨の文字、朱を少しだけ。主役はライトモード

選ばなかった方向: 暗い AI 風、白だけのミニマル、ブルータリスト、すりガラス風。流行に寄せてこちらへ戻さない。

## 色

| 役割           | 変数         | ライト    | ダーク    |
| -------------- | ------------ | --------- | --------- |
| 地 (和紙 / 墨) | `background` | `#f5f0e6` | `#0d0a08` |
| 文字           | `foreground` | `#1a1a1a` | `#f5f0e6` |
| 朱             | `accent`     | `#c8331e` | `#d94a35` |
| 金             | `gold`       | `#c9a87c` | `#d9b88c` |
| 罫線           | `border`     | `#d4c4a8` | `#3a3128` |
| カード         | `card`       | `#fbf8f1` | `#15110e` |

- 色はコードに直接書かず、変数 (`bg-accent` など) を使う。変えるときはライトとダークの両方を直す
- 朱は主のボタンと小さな強調だけ。面を塗ったり、見出し全体を朱にしたりしない。金は細い輪や線に使う
- グラデーションと光る縁取りは使わない。`src/components/ui/glow.tsx` と `gradient-text.tsx` は前のデザインの残りで、どのページも使っていない。見本にしない

## 文字

- 見出しと象徴的な箇所は明朝 (`font-serif`、Noto Serif JP)。本文は Geist Sans
- `font-mono` は番号と小さな英字ラベルに使う
- 日本語の見出しと説明文は `JapaneseLineBreak` を通し、語の途中で折り返さないようにする

## 和の飾り

飾りは少ないほどよい。場所は次で固定し、ほかへ広げない。

| 飾り                                   | 置く場所                                                        |
| -------------------------------------- | --------------------------------------------------------------- |
| 大きな円相 (`EnsoAnimation`)           | トップのヒーローだけ                                            |
| 落款 (`public/` の `hanko-e2life.png`) | ヘッダー・フッター・`/about`・`/contact`                        |
| 和紙の地 (`bg-washi`)                  | `layout.tsx` の `body` で全ページに効く。ページごとには重ねない |

番号は、今のコードでは `01`・`02` (`src/app/(detail)/about/page.tsx`)。2026-06-06 に採用した漢数字 (壱・弐・参) を外した了承の記録は未確認。

`/about` に円相や新しい墨の素材を足す案は、飾りが本文より前に出るため見送った (本人の裁定、2026-06-06、PA repo `decisions/website/2026-06-05-about-page-new.md`)。寂しく見えたら、飾りより余白と文を見直す。

## 配置と動き

- 幅は `max-w-5xl`、左右は `px-6`。角は小さく (`--radius: 0.25rem`)
- 動きは、ふわっと出る 1 回だけ。中身は 0.6 秒、円相は 1.2 秒。`useReducedMotion` で、動きを減らす設定の人には止める (`src/components/sections/hero-animation.tsx`)
- 主のボタンは朱の塗り、ほかは墨の線 (`src/components/sections/hero-section.tsx`)

## 図と画像

- 仕組みの図は、生成した画像ではなくコード (SVG / HTML) で描く。文字を直せて、ダークモードにも追従するため (PA repo `learnings/website/diagram-and-deploy-notes.md`)
- Claude Design の生成物 (HTML 直書き) はそのまま使わず、仕様として参照し、Next.js + Tailwind + shadcn/ui のコンポーネントで作り直す

## 出す前に見ること

- ライトとダーク、スマホの幅で、実際の画面を見る
- 新しいページは `src/e2e/dark-mode.spec.ts` の `darkModePages` に足す

## 未決定

- 日本語の見出しに英字ラベルを付けるかどうかの基準。今は付いている節と付いていない節がある
- 使っていない `glow.tsx` と `gradient-text.tsx` を消すか
