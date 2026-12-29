# このサイトは何のためにあるか

ページや文言を足す・直す・消すときの判断の土台。`requirements.md` などの設計文書は 2026-06-13 の方針変更より前の内容を含む。食い違ったら、本書と実際のコードを正とする。

出典の `decisions/` は、本人の判断を残している別の非公開リポ (PA repo) のパス。

## 目的

- AI をどう使い、どう設計しているかを見せる自社サイト。個人で開発を受ける相談の入口も兼ねる。受ける条件・単価・スキルシートは載せず、`/contact` で話を聞く (`decisions/website/2026-06-13-self-company-site-repositioning.md`、`decisions/se/2026-09-05-reopen-external-channels.md`)
- 検索から人を集めない。URL を直接渡した相手が読む。検索順位を上げる改修は目的に合わない (`docs/operations.md`「公開ポリシー」)
- 公開リポなので、コードも作品として読まれる (`CLAUDE.md`「コード品質基準」)

## 読む人に伝えること

- 判断の負荷を、役割を分けた AI と記録の仕組みで下げられること (`src/components/sections/hero-section.tsx`)
- 相談の窓口はひとつ、AI は組織のように分業する、最後に決めるのは人 (`src/lib/data/harness-topics.ts`)
- 書き手の人柄は `/about`。経歴は仕事上の判断のつながりとして書き、仕事に関係しない個人の事情は書かない (`decisions/website/2026-06-05-about-page-new.md`)

## ページの役割

| パス                             | 役割                                       | 具体的なツール名 |
| -------------------------------- | ------------------------------------------ | ---------------- |
| `/`                              | 全体の入口。`/ai` と `/harness` へ送る     | -                |
| `/ai`、`/ai/[slug]`              | 実際の使い方を、流れが追える細かさで見せる | 書く             |
| `/harness`、`/harness/[harness]` | 役割の分け方と考え方を見せる               | 伏せる           |
| `/about`                         | 人柄と大事にしている軸                     | -                |
| `/contact`                       | 唯一の連絡口                               | -                |

出典: `src/lib/data/ai-topics.ts` と `harness-topics.ts` の冒頭コメント、`decisions/website/2026-06-13-self-company-site-repositioning.md`

## 迷ったときに優先すること

1. **本当のことだけを書く。** 裏付けの無い数値や実績のカードは載せない。埋まらない欄は、作り話で埋めずに欄ごと外す (`decisions/website/2026-05-31-ai-pages-content-scope.md`)
2. **具体より一般化。** 実際の取り組みは、一般化した枠組みに直して載せる。顧客・社内の固有名、判断の中身・内輪の用語は、伝わりやすくなるとしても載せない (`decisions/website/2026-05-31-ai-pages-content-scope.md`)
3. **読み手の分かりやすさ。** 初めての人に、組織のたとえで平易に説明する。一人称は「わたし」、名前は「たくや」(`src/lib/data/harness-topics.ts` 冒頭、`src/lib/data/site.ts`)
4. **足すより絞る。** 相手ごとに別に渡すもの (スキルシートなど) は、サイトに固定で置かない (`decisions/website/2026-06-13-self-company-site-repositioning.md`)

## 言葉の決まり

- 組織の単位は「部門」、一般的な意味の「ビジネス」は「組織」と書き、「事業」とは書かない。会社の中の役割分担という見せ方にそろえるため。対象の読み手を指す「小規模事業」「個人事業主」は、今のトップページでも使っている (`decisions/website/2026-06-13-self-company-site-repositioning.md`、`src/components/sections/hero-section.tsx`)

## やめたもの (戻さない)

| やめたもの                                  | 理由                                                                                            |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `/skills`、`/career`                        | スキルシートは案件ごとに別に出すため (2026-06-13)                                               |
| スキルシートの PDF                          | 別に管理する意味が薄いため (2026-06-05)                                                         |
| スキル・職歴データの外部 API からの自動同期 | コンテンツは `src/lib/data/` を手で直す (`decisions/website/2026-05-31-drop-data-auto-sync.md`) |
| `/about` の「働き方の前提」                 | 自分のサイトに要らないため (`decisions/website/2026-06-05-about-page-new.md`)                   |

`requirements.md` や `.lighthouserc.json` に残る `/skills`・`/career`・PDF の記述は、作り忘れではなく、消し忘れ。

## 未決定

- サイトがうまくいっているかを何で測るか。`operations.md` に見る指標の表はあるが、目標の値は決まっていない
- `/ai` の題材を増やすか、今の数に絞るか
