# AIアシスタント向けの引き継ぎ（ChatGPT・Claudeなど共通）

最終更新: 2026-12-14。どのAIでも、作業の前にこのファイルと `docs/PROJECT_STATUS.md` の**先頭の節**を読むこと。古い計画書は、後の実装で内容が変わっていることがある。**迷ったら `PROJECT_STATUS.md` の新しい節を正とする。**

## 読む順番

1. [AGENTS.md](../AGENTS.md) … 作業ルール（本番ドメイン・広告設定を無断で変えない、秘密情報を置かない、など）。
2. [docs/PROJECT_STATUS.md](./PROJECT_STATUS.md) … 現在地。上の節ほど新しい。
3. [docs/SITE_PLAN.md](./SITE_PLAN.md) … サイト構成の方針。
4. 目的に応じて: [ADSENSE_CONTENT_PLAN.md](./ADSENSE_CONTENT_PLAN.md)（AdSense）、[GROWTH_PLAN_2026-10-22.md](./GROWTH_PLAN_2026-10-22.md)（集客の当初計画・履歴。最新状況はPROJECT_STATUS）、[MONETIZATION_NOTES.md](./MONETIZATION_NOTES.md)、[WRITING_STYLE.md](./WRITING_STYLE.md)（文章）。

## リポジトリ（すべて公開）

| 役割 | リポジトリ | 本番URL |
|---|---|---|
| ハブ（カタログ・紹介・プライバシー） | `hanagemaru/hanage-hub` | https://hanage.app/ |
| Putt | `hanagemaru/putt` | https://hanage.app/games/putt/play/ （旧: putt.hanage.app） |
| Multicolor Sweeper | `hanagemaru/multicolor-sweeper` | https://hanage.app/games/multicolor-sweeper/play/ （旧: mcsweeper.hanage.app） |
| 競走馬血統ならべ | `hanagemaru/-family-tree-game`（先頭にハイフン） | https://hanage.app/games/horse-pedigree/play/ |

`main` へのマージは本番へ自動デプロイされる。マージ前に、所有者の許可を得ること。

## 現在地（2026-12-14）

- **AdSense**: 3回連続で否認（2026-09-19、11-13、11-24）。理由はすべて「有用性の低いコンテンツ」。個別ページの違反指摘はなく、サイト全体の評価。**承認済みと推測しない。** 方針は、実利用者と流入を増やしてから再申請を判断する。
- **規模（本番D1の実測、2026-11-24時点）**: 訪問（タブ単位。人数ではない）はPutt 66、Sweeper 173。Xの広告流入はすべて旧URL。検索流入はほぼゼロ。1日あたり数件〜10件ほど。
- **実装済み**: SweeperのX専用共有・動的OGP・ゲーム直接遷移（#62/#63、本番検証成功）、Puttの従来の端末標準共有、3作品の固定OGPと訪問・プレイ計測コード。血統ならべの本番D1受信・集計は未確認。
- **試作中・本番未反映**: Putt [#122](https://github.com/hanagemaru/putt/pull/122) のX・動的OGP、血統ならべ [#22](https://github.com/hanagemaru/-family-tree-game/pull/22) UI刷新と [#23](https://github.com/hanagemaru/-family-tree-game/pull/23) のX・動的OGP。#23は#22を土台にする。独立プレビューで確認し、所有者の許可前にmainへマージしない。
- **未確認**: 最新の流入・共有効果、Search Console・Cloudflare Web Analytics、Putt/血統ならべのX実機、Worker CPU消費。日付付きの検証ログと本番/試作の区別を維持する。

## 数字の見方・取り方

- **ページ単位**: Cloudflare Web Analytics（ホスト別）。ゲーム内の動きは出ない。
- **ゲーム内**: 各ゲームのD1の `gameplay_events` 表。Puttは訪問・初打・ホール完了・ラウンド完了、Sweeperは訪問・最初のマス開封（`site_variant` で新旧URLを区別）、血統ならべは訪問・開始・完了。**1件はタブ内の訪問で、人数ではない。** Sweeperの計測は30日で自動削除される。
- 本番D1の確認は、集計のSELECTだけを使う。書き込み、表示名・認証情報の読み取りは行わない。実行方法は、一時的なGitHub Actionsのワークフローを別ブランチに置いて結果をログで読み、確認後にブランチを削除した（2026-11-24）。

## 気をつけること

- 「ない」「できない」と言う前に、複数の方法で確認する。確認していないことは「推測」と書く。過去に、古い資料だけで判断して誤った例がある。
- 画面の文章は日英をそろえる。ゲームの挙動を、実際より良く書かない。
- 認証情報、広告ID、トークン、個人のメールアドレスなどは、コードにも文書にも書かない。
- 自動ブラウザで本番のゲームを開くと、計測に数件入る。画像作成などで使う場合は、記録に残す。
- Claude Codeの環境では、内蔵のGitHub用ツールが廃止された（セッションで通知を受けたのは2026-12-01）。GitHub操作は `gh api`（REST）で行う。
- 提出前に `npm run lint` と `npm run build` を通す（ハブ）。ゲームのリポジトリは、各 `CLAUDE.md` / `README` に従う。

## ChatGPTに渡すとき

ChatGPTのチャットでは、次の2つの公開URLを渡して、読んでもらう。

- https://github.com/hanagemaru/hanage-hub/blob/main/docs/AI_HANDOFF.md
- https://github.com/hanagemaru/hanage-hub/blob/main/docs/PROJECT_STATUS.md

URLを開けない場合は、`PROJECT_STATUS.md` の先頭の節をコピーして貼る。
