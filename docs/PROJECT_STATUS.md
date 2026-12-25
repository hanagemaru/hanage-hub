# Project status

## 2026-12-25: Thoroughbred Pedigree Puzzle international beta

- Independent English-language game: `https://hanage.app/games/horse-pedigree-international/play/`, release source branch `release/international-pedigree` in `hanagemaru/-family-tree-game`. 27 replay-validated puzzles, three regions and three levels. Personal bests are local; no online ranking or individual horse photographs.
- Separate Worker `horse-pedigree-international` and D1 `horse-pedigree-international-analytics` using optional consent and game-scoped IDs. No changes to the Japanese game or advertisement settings. Fixed content-hashed OGP and dynamic result cards, English X posting preview, real screenshot assets. Hub deploy is gated on live game asset and link verification.
- Japanese/English introductions and how-to pages, catalog tile, update entry, sitemap, canonical play path and www redirect. The workflow verifies the live game before listing it; deployment result is recorded in the release workflow. Photos and additional verified data are a subsequent project.

## 2026-12-22: 3ゲームの現行仕様との整合性レビュー

- 確認対象の main: ハブ `41c6bc6`、PUTT `fefb66f`、Multicolor Sweeper `1479076`、競走馬血統ならべ `afe0261`。各ゲームの公開URL・旧URL（PUTT/Sweeper）を維持。
- 3作品とも結果から画像付きX投稿プレビューに対応。血統ならべも実装済みで、12頭・最大4世代のv7出題を本番で確認（ランキングAPIのスコア版 `horse-score-v3-v7-12x4`）。旧資料の「結果共有未実装」は当時の記録。
- 血統ならべは「ギブアップ」で完成図を表示し、ランキングと自己ベストの対象外になる。ヒント+10秒、誤回答+15秒。旧自動配置+45秒の記述は現行仕様と異なる。
- ハブ紹介の更新案: 芝・血統図・実ゲームのタイトルロゴ（Senobi Gothic Bold、固定アウトライン）を組み合わせたB案アイコン、実画面、日英の共有・ルール説明、更新情報、個別OGメタデータ、PUTT表記、日英の起動リンク。実画面はローカルの現行コードで撮影。血統ならべはv7の実画面を再撮影（プレイ中7/10枚、完成図9/12枚が写真）。Commonsの撮影者・元ファイル・ライセンスを紹介ページ日英に掲載、著作者不明瞭な写真は不使用。写真の縮小・切り抜きを明記。PUTT/Sweeperの結果はプレビュー用サンプルスコア。
- 最新D1集計、X投稿の実表示、AdSense審査結果の追加確認は今回の範囲外。ハブの変更はPRで確認後にマージ。本番のドメイン・広告・DBは変更しない。

## 2026-12-10: SNS共有・集客記録の同期（当時の記録）

- 公開中は Putt・Multicolor Sweeper・競走馬血統ならべの3作品。正式プレイURLはそれぞれ `https://hanage.app/games/<slug>/play/`（slug: putt / multicolor-sweeper / horse-pedigree）。Putt/Sweeperの旧URLも維持し、作品ごとのランキングD1を共用する。
- **結果共有は2作品のみ公開済み**（Putt #116、Sweeper #53、2026-10-23）。結果画面の「結果をシェア」1ボタンから端末の共有メニューにPNG・簡潔な結果文・リンクを渡す。画像は端末内生成。ハッシュタグ・挑戦文・専用Xボタンは現行仕様に含めない。非対応時の画像/文章表示を用意。共有リンクは11/25に正式プレイURLへ変更（`utm_source=share&utm_medium=share` 維持、Putt #119 / Sweeper #57）。
- **OGPは3作品とも公開済み**（12/4、Putt #120 / Sweeper #60 / 血統ならべ #19）。1200×630の固定ゲーム紹介画像であり、個々の結果画像とは別。Xでのカード表示、変更後の共有文・URL・画像の実機動作、共有経由の計測は未確認。
- **血統ならべの結果共有は未実装**。文面案は難易度・補正タイム・ヒント/ミス（馬名なし）。画像なしの「Xでポスト」追加、共通部品化、投稿インセンティブ、週間チャレンジ/報酬は検討段階。新たな仕様決定はしていない。
- 計測: Puttは訪問/初打/ホール完了/ラウンド完了、Sweeperは訪問/初回開封（新旧URL別）。血統ならべは訪問/開始/完了を実装済み、mainの `wrangler.hub.jsonc` で production 設定を確認。血統ならべの本番D1受信・最新集計値は今回未確認。永続訪問者IDを使わないため翌日/翌週再訪率は未計測。
- 最新の確認済みD1集計は11/24（Putt 66訪問・19初打、Sweeper 173訪問・93初回開封、共有経由0件）。訪問はタブ単位で人数ではない。12/10時点の実績に読み替えない。Search Console・Cloudflare Web Analyticsの最新数値、実際のインデックス登録は未確認。
- AdSenseは11/24に3回目否認（有用性の低いコンテンツ）。直ちに同条件で再申請せず、実利用・流入を増やして判断する。集客の目的は無料流入と継続利用の増加。少額広告は認知・共有・再訪の起点と位置付ける。
- 記録の優先順位: 本ファイルの最新節 → [AI_HANDOFF.md](AI_HANDOFF.md) → 個別リポジトリの最新実装/検証。日付付きの旧集客計画は当時の履歴。今回の同期は文書のみで、実装変更、本番DB再集計、実機確認は行っていない。

## 2026-12-04: 3ゲームのリンクプレビュー画像（OGP）を設定・本番反映（当時の記録）

- Putt・Multicolor Sweeper・競走馬血統ならべの各ゲームのページに、1200×630のカード画像（`ogp.png`）と `og:` / `twitter:card=summary_large_image` のタグを追加。Xなどにリンクを貼ると大きなプレビューが出る。画像URLは3つとも `https://hanage.app/games/<slug>/play/ogp.png`（旧URL側のページも同じ画像を参照）。
- PR: [Putt #120](https://github.com/hanagemaru/putt/pull/120)、[Sweeper #60](https://github.com/hanagemaru/multicolor-sweeper/pull/60)、[血統ならべ #19](https://github.com/hanagemaru/-family-tree-game/pull/19)。各ゲームのビルド・テスト成功。2026-12-04に本番HTTPでタグと画像（`image/png`）を確認。
- 画像は、ゲームの実画面から作成（Puttは「むずかしい・ドッグレッグ・PAR 5」の池と木のホール、Sweeperは3色で爆弾と旗を両方見せた盤面、血統ならべは大きなカードと手札）。**Sweeperの盤面は、失敗後の盤面の爆弾の一部をゲームの旗の絵に差し替えた宣伝用の合成**で、実プレイでそのまま出る表示ではない。血統ならべのカードには実在の馬名が出ている。デザインはドット絵に合わせ、グラデーションを使わず硬い枠線にした（ゲーム画面から測った色）。
- **未確認:** Xの投稿画面でリンクカードが実際に出るか（ユーザーの端末で確認する）。Xは見たURLの情報をしばらく保存するため、出ない場合は時間を置いて再確認。
- 計測への影響: 画像作成のために、本番の各ゲームページを自動ブラウザで数回開いた。各ゲームの訪問計測に数件入っている可能性がある（人数分析への影響は小さい）。Sweeperの爆弾画面は手元の開発サーバーで撮影し、本番には触れていない。
- 運用: 内蔵のGitHub用ツール（MCP）が廃止され、PR作成・マージは `gh api` で行う。本番に出るマージは、ユーザーの許可を得て実行した。
- 競走馬血統ならべの「結果をシェア」は未実装（文面案: `競走馬血統ならべ｜中級` / `血統図完成 2:41.3（ヒントなし・ミス0）`、馬名は出さない）。

## 2026-11-24: AdSense審査が3回目も否認

- ユーザーが2026-11-24に管理画面のスクリーンショットを提示。`hanage.app`は「サイトは広告を表示できない状態です」。所有権確認は完了、「ポリシー違反が見つかりました」の内訳は**「有用性の低いコンテンツ」**。2026-09-19、2026-11-13に続く**3回連続で同じ理由**。
- 画面の説明は「独自の価値を提供し、ウェブ上で一貫したプレゼンスを確立し、商業広告パートナーシップを維持できるレベルのユーザーの関心を集めている必要がある」。確認項目は、信頼できる高品質な情報・ツール・サービス／継続的なキュレーションと構造のメンテナンス／ユーザーの純粋な関心の引き出しと維持。特定ページの個別違反は示されていない。
- 2026-11-15申請（ゲーム本体を`hanage.app`配下へ移行済み）でも理由は変わらなかった。URL統合だけでは評価は変わらなかったと見られる。アクセス数が原因とは断定できない（Googleは基準値を公表していない）。
- **方針:** 同じ内容での即時再申請はしない。Search Consoleのインデックス状況、検索流入、再訪、プレイ深度を実測し、実利用者を増やしてから再判断する。AdSense収益は引き続き前提にしない。
- 次の再申請日、Search Console/計測の数値は未確認。

## 2026-11-25: 結果シェアのリンクをhanage.app配下へ変更・本番反映

- 両ゲームの「結果をシェア」で、共有リンクが旧サブドメイン固定だった（`putt.hanage.app` / `mcsweeper.hanage.app`）。**新URL（`hanage.app/games/putt/play/` と `hanage.app/games/multicolor-sweeper/play/`）に変更**。`utm_source=share&utm_medium=share` は維持。共有画像の下部のURL表記は `hanage.app`。
- 反映: [Putt #119](https://github.com/hanagemaru/putt/pull/119)、[Sweeper #57](https://github.com/hanagemaru/multicolor-sweeper/pull/57)。Puttは本番のJSに新リンクが入ったことをHTTPで確認。Sweeperは下記2件の修正後に反映（hub側の本番JSで確認）。
- **Sweeperのデプロイが2回失敗**（どちらもデプロイ前の段階で、本番は未変更）：
  1. プライバシーページの文言確認が、競走馬血統ならべ追加で変わった文を探していた → 変わりにくい語句（`一時的な訪問ID` / `temporary visit ID`）に変更（[#58](https://github.com/hanagemaru/multicolor-sweeper/pull/58)）。
  2. `ubuntu-latest` がUbuntu 26.04になり、Playwright 1.56.1がChromiumを入れられなかった → デプロイ設定の実行環境を `ubuntu-24.04` に固定（[#59](https://github.com/hanagemaru/multicolor-sweeper/pull/59)）。Sweeperの他のワークフローは未変更。
- **未確認:** 共有画面の文章とリンク、共有画像のURL表記の実機確認。共有リンク経由の訪問が `social_share` として記録されるか（これまで本番に共有経由の訪問は0件）。
- 共有リンクが長い点（`?lang=…&utm_source=share&utm_medium=share`）は、Xが投稿後に短縮表示するため今回は変更しない。短くする場合は計測の判定も両ゲームで直す必要がある。
- ゲーム本体の画像付き共有（`navigator.share`）に加え、画像なしの「Xでポスト」ボタンは未実装（検討中）。ゲームのプレイページの Open Graph タグ（リンクのプレビュー画像）は、2026-12-04に追加して解消（上の節）。

## 2026-11-24: 本番D1のゲーム計測を実測

- 本番D1の集計SELECTだけを一時ワークフローで実行（書き込みなし、集計のみ）。単位は人数ではなく**タブごとの訪問（セッション）**。Sweeperの計測は30日超で自動削除されるため、古いデータは残らない。
- **Putt**（記録は2026-10-26〜）: 訪問66（直接62、X 2、ハブ1、検索1）、初打19、ホール完了16、ラウンド完了9。週ごとの訪問は10/26週21、11/2週13、11/9週26、11/16週5。ランキングはプレイヤー44人・記録69件。新旧URLを区別する列はなく、URL別内訳は不明。
- **Multicolor Sweeper**（記録は2026-10-25〜）: 訪問173、最初のマス開封93（約54%）。週ごとの訪問は10/26週74、11/2週28、11/9週31、11/16週32。ランキングはプレイヤー60人・記録98件。
- **Sweeperの新旧URL別**: 旧URL（mcsweeper.hanage.app）は訪問154・開封88、新URL（hanage.app配下、2026-11-15〜）は訪問19・開封5。**Xからの流入（54）はすべて旧URL**（広告リンクが旧URLのため）。新URLの19は直接アクセスで、ユーザー自身の実機確認を含む可能性がある。
- **読み取り:** 規模は1日数件〜10件ほど。10/26週のX広告期間以降は横ばい〜減少で、検索流入はほぼゼロ（各ゲーム1件）。プレイ開始率は悪くなく、不足しているのは流入の量。AdSenseの否認理由（ユーザーの関心の維持）とも矛盾しない。
- **未実施:** Cloudflare Web Analytics（ハブ・ホスト別）とSearch Consoleの数値は未確認。競走馬血統ならべの計測は実装中。
- 一時ワークフロー用ブランチは両リポジトリで削除済み。

## 2026-11-15: AdSense審査を3回目として再申請（結果は2026-11-24に否認）

- ユーザーが **2026-11-15に `hanage.app` のGoogle AdSense審査を再申請した**と報告。**通算3回目の申請**で、結果はまだ未通知。
- 申請直前のAdSense管理画面では、サイトの所有権確認が完了、広告掲載は不可、前回までの不承認理由は**「有用性の低いコンテンツ」**。この表示は今回の再申請結果ではない。
- 前回までの審査からの主な変更：PuttとMulticolor Sweeperのゲーム本体を`hanage.app/games/.../play/`で直接公開。旧URLは維持しランキングDB共用、ハブ紹介・遊び方・ゲーム本体のリンクを整備。双方のiPhone Safari実機動作とランキング表示をユーザーが確認済み。
- Search Consoleで両新ゲームURLのインデックス登録をリクエスト済み。Puttのライブ検査で登録可能を確認。**実際のインデックス登録の完了は未確認**。
- **現在の状態：AdSense審査結果待ち。** 申請ボタンの再操作や審査結果の確定を記録していない。
- ユーザーは**審査結果が届いたら共有する予定**。通知内容を一次情報として確認し、承認なら広告設定、否認なら具体的な理由に基づいて次の改善を検討する。
- 新しいオリジナルアプリは完成度を確認できれば審査中も追加可能という方針。**この段階で新アプリが公開済みとは記録しない**。


## 2026-11-15: 両ゲームのSearch Consoleインデックス登録リクエスト完了（当時の記録）

- ユーザーが2026-11-15に、`https://hanage.app/games/putt/play/`および`https://hanage.app/games/multicolor-sweeper/play/`の**双方についてSearch Consoleでインデックス登録をリクエストした**ことを報告。
- Puttは2026-11-15のSearch Consoleライブテスト画像で「URLはGoogleに登録できます」「ページをインデックスに登録可能です」と表示され、技術的なインデックス登録可能性を確認済み。
- サイトマップ`https://hanage.app/sitemap.xml`はSearch Consoleで「成功しました」。画像の最終読み込みは2026-11-12で、新ゲームURLの公開（11月14日）より前。サイトマップ再送信は不要。
- **注意:** リクエスト送信済みはGoogleインデックス登録済みを意味しない。実際の登録・検索結果への掲載は未確認。Sweeperのライブテスト結果画面そのものは本会話では受領していない。
- **次:** AdSense側の審査ステータスを確認し、`hanage.app`の再申請を判断する。再申請済みとは記録しない。

## 2026-11-15: 両ゲームのiPhone Safari実機確認完了（当時の記録）

- ユーザーが**PuttとMulticolor Sweeperの両方**で、ハブの「遊ぶ」から**別タブ**で新ゲームが開き、**プレイとランキング表示**が正常であることを報告。
- 両ゲームのハブ配下移行は公開と実機での主要画面・導線確認まで完了。旧URL、既存ランキングD1、各URLの匿名ID独立の方針は維持。
- **未確認・次の段階:** 新URLのSearch Consoleでのインデックス状況／URL検査、AdSense審査・再申請状況。ホーム画面PWAのすべての起動条件、異なるオリジンからの新規記録登録の実機検証は今回の報告の範囲外。
- 以下2026-11-14節の「ユーザーによるiPhone実機確認待ち」は当時の状況を示す履歴。本節を最新の正本とする。

## 2026-11-14: Putt / Multicolor Sweeper両方をハブ内で本番公開（当時の記録）

- **公開済み:** https://hanage.app/games/putt/play/ と https://hanage.app/games/multicolor-sweeper/play/ 。既存の `putt.hanage.app` と `mcsweeper.hanage.app` は双方とも稼働継続。
- ハブの両ゲーム紹介ページの「遊ぶ」はハブ配下の新URLを**別タブ**で開く。作品の紹介文・制作ノート・画像は維持。新ゲームから紹介へ戻るリンクは同タブ、遊び方は別タブ。
- ランキングは作品ごとに既存D1を新旧2つのWorkerから共用。両ゲームとも全ランキング部門が新旧で一致することを本番で確認。各URLの匿名プレイヤーIDとローカル自己ベストは独立。手動引き継ぎ機能は提供しない。
- 旧サブドメインのゲームに新URL案内と「ランキング共通、プレイヤーID・自己ベストはURLごとに別管理」を表示。旧URLから引き続きプレイ・登録可能。
- **計測:** Puttは旧新とも訪問・初打・ホール完了・ラウンド完了を同一D1へ保存（現在のデータではURL別内訳なし）。Sweeperは旧新とも訪問・最初のマス開封を同一D1へ保存。Sweeperには`site_variant`（legacy/hub）を導入し、URL別に集計可能。新URLの合成イベント記録・確認・削除まで本番で成功。
- 両ゲームの正規play URLをsitemapに登録。wwwの各ゲームplayサブパスだけapexへ302/no-store転送。その他のwwwページは維持。
- [Putt新URL検証](https://github.com/hanagemaru/putt/actions/runs/43603881560)、[Sweeper新URLと計測検証](https://github.com/hanagemaru/multicolor-sweeper/actions/runs/43608035207)、[ハブの両新URL導線・www転送](https://github.com/hanagemaru/hanage-hub/actions/runs/43608440293)、[Sweeper旧URL案内検証](https://github.com/hanagemaru/multicolor-sweeper/actions/runs/43608605304)。
- **次:** ユーザーのiPhoneで新Sweeperのプレイ・ランキング表示を実機確認、Search Consoleで新しいplay URLを検査し、AdSense再申請を判断。iPhoneのホーム画面PWAのすべてのパターンは未検証。
- 以下の「Sweeper未移行」「本番未反映」は過去の準備段階の履歴であり、**この節が現行の正本**。


## 2026-11-14: Puttをhanage.app配下で本番公開（当時の記録）

- **公開済み:** https://hanage.app/games/putt/play/。既存 https://putt.hanage.app/ も引き続き利用可能。新Worker`putt-hub`はPuttの専用パスのみに割り当て、ハブ本体のWorkerを残した。
- ハブのPutt紹介ページの**「遊ぶ」は新URLを別タブで開く**。既存紹介文・制作ノート・画像は変更していない。新Puttの「ゲーム紹介に戻る」は同タブ、「遊び方」は別タブ。
- 新旧Puttは**本番の同一D1 `putt-ranking`**を使い、4コースのランキング行が一致。旧URLは新URLへのリンクと「ランキングは共通、プレイヤーIDと自己ベストはURLごとに別」という説明を掲示済み。手動の記録引き継ぎ機能は提供しない。
- ハブsitemapに新PuttゲームURLを追加し、Putt本体のcanonicalは新URL。 `www.hanage.app/games/putt/play/*`はapexへ302/no-store転送。
- 2026-11-14の実デプロイとHTTP検証はすべて成功：[Puttの新Routeと共通D1](https://github.com/hanagemaru/putt/actions/runs/43603881560)、[ハブの新URL/新タブ/www転送](https://github.com/hanagemaru/hanage-hub/actions/runs/43604204732)、[旧Puttの案内実ブラウザ検証](https://github.com/hanagemaru/putt/actions/runs/43604379355)。
- **Sweeperは未移行。** 既存URL・既存D1のままで、Puttで確立した旧URL維持＋共通D1方式を次に展開する予定。
- **今後:** ユーザーによるiPhone Safari/PWAの新ゲーム実機確認、Search Consoleで新URLのインデックス状況確認、AdSense審査を評価。Search Console・AdSenseの結果はまだ未確認。
- 以下の同日過去セクションにある「本番未反映」「新URLは404」「同タブ起動」などは**公開前の履歴**で、本項が最新状況。


## 2026-11-14: ハブとゲームの往復導線・SEOを最小限整備（本番未反映）

- ハブの既存説明文・画像・制作ノート・ゲーム一覧の構造は維持。`GameView`の「遊ぶ」は新URL公開フラグOFFなら旧URLを別タブで開き、ONなら`hanage.app`配下のゲームを**同じタブ**で開く。Putt/Sweeper共通の方式。
- Puttの新パスのトップメニューへ紹介ページへの戻り導線を追加。「遊び方」「プライバシー」も本番hanage.app同一オリジンなら同タブ、旧Puttは従来の別タブ導線を維持。狭い画面はリンクを折り返す。
- 新Putt HTMLに`canonical=https://hanage.app/games/putt/play/`を出力。旧Puttは新サイト案内の明示ビルド変数が有効になった**後だけ**canonicalを新URLへ向ける。プレビューはnoindexを継続。
- `sitemap.xml`は新URLを本番公開した場合だけ追加。旧URLへのリンクはフラグOFFなら変わらない。ハブの両フラグ・リンク・サイトマップのCIテスト成功。
- **本番URLの新Route追加、Putt旧URL・ハブの本番デプロイ、D1への書き込みは未実施**。公開前のドラフトPRまで。


## 2026-11-14: www用Putt限定リダイレクトも準備・検証済み

- 実HTTP監査で`www.hanage.app`はrootへ自動リダイレクトせず、`/games/putt/play/`は404と確認。
- `hanage-game-www-redirect`という別Worker（`src/workers/game-www-redirect.ts`）で、**wwwのPuttプレイパスだけ**rootの`hanage.app`へ302/no-storeで転送する案を実装。ほかのwwwパスは対象外。
- Wranglerの2つのwww Routeのdry-runと、URL/クエリ保持・他パスの非影響・書込み拒否のテスト成功：[Actions](https://github.com/hanagemaru/hanage-hub/actions/runs/43596320442)。**実Zoneには追加していない**。
- 公開・切り戻しを含む最新手順: [PUTT_HUB_RELEASE_GATE_2026-11-14.md](PUTT_HUB_RELEASE_GATE_2026-11-14.md)。

## 2026-11-14: Puttの本番Route事前監査・実ランキングDB共用成功

- Cloudflare Zone監査：`hanage.app`のWorker Routesは現在0件、新Putt用URLは404で未使用。Custom Domainsの現行配置も確認。
- Putt専用Worker`putt-hub`の2Routeと既存D1`putt-ranking`バインドをWrangler dry-run検証。**Routeの本番作成は未実施**。
- 本番D1に別のread-only Workerから実接続し、旧Puttの4コースランキング（35/16/8/10件）との一致・書き込み拒否・Worker削除を確認。
- ハブのゲーム導線とsitemapをビルドフラグにより公開後のみ切替える実装を追加。無効時は旧URL維持、有効時はPutt新URLを追加し架空の`/en/games/putt/play/`を作らない。GitHub Actionsで双方のビルドが成功。
- 本番公開ゲート・巻き戻し: [PUTT_HUB_RELEASE_GATE_2026-11-14.md](PUTT_HUB_RELEASE_GATE_2026-11-14.md)。
- 証跡：[Route監査](https://github.com/hanagemaru/putt/actions/runs/43594376873)、[実DB共用](https://github.com/hanagemaru/putt/actions/runs/43595040164)、[ハブフラグ](https://github.com/hanagemaru/hanage-hub/actions/runs/43595585443)。
- **本番`hanage.app`・`putt.hanage.app`・`mcsweeper.hanage.app`・D1・本番各mainは変更していない。** 本番Route作成は別途判断。

## 2026-11-14: 既存URLを維持するPutt/Sweeperの並行公開方式を採用

- **正本:** [Putt/Sweeper共通の並行公開計画](GAME_URL_AND_PLAYER_MIGRATION_2026-11-14.md)。
- Putt/Sweeperの旧サブドメインは引き続きプレイ可能なまま維持、`hanage.app/games/.../play/`に新URLを追加する。即時リダイレクトしない。
- 作品ごとに**旧新URLでランキングの本番D1を共用**する。一方、プレイヤーID/認証鍵と端末の自己ベストはURLごとに独立するので、旧スコアが新URLで「自分のスコア」にはならず、両方で登録すれば2プレイヤー扱いになり得る。その制限を旧サイトに明記する。
- **手動の旧→新の記録引き継ぎ機能は不採用**。Puttで以前作った引き継ぎ試作は作業ブランチから削除済み。
- Puttでは旧サイトの案内リンクをビルドフラグ付きで実装し、Chromium/WebKitで案内・新URL・旧サイト継続・localStorage分離を確認。既存のローカル専用D1でランキングAPIの旧新経路も検証成功。 [Actions](https://github.com/hanagemaru/putt/actions/runs/43593549252)。
- **本番`hanage.app`・`putt.hanage.app`・`mcsweeper.hanage.app`・各D1・`main`は未変更。** Puttの本番Route・D1共用を確認してから公開、次にSweeperへ同じルールを展開する。

## 2026-11-13: AdSense再否認とPuttハブ内プレイ検証

- AdSense再審査は再び「有用性の低いコンテンツ」で否認（運営者から管理画面を提示）。2026-11-04の「審査結果待ち」記述は履歴として維持するが、**現在の状態は否認**。
- `hanage.app/games/putt/play/` でのPutt本体提供を検証する方針を採用。サブドメインが審査対象外だったことは確認できておらず、承認を保証しない。
- フェーズ0〜2: `hanage-hub` の `plan/putt-hub-path-20261113` と `putt` の `feature/hub-path-putt-20261113` で設計・独立プレビュー・URL対応を実施。**Puttの自動検証成功**（[Actions実行結果](https://github.com/hanagemaru/putt/actions/runs/43437337388)、[検証URL](https://putt-hub-preview.jibunnha.workers.dev/games/putt/play/)）。その後ユーザーがゲームとモックランキングを実機で確認済み。本番公開は別フェーズ。
- 詳細正本: [HUB_GAME_PATH_MIGRATION_2026-11-13.md](HUB_GAME_PATH_MIGRATION_2026-11-13.md)。
- **本番 `main`、`hanage.app`ルート、既存 `putt.hanage.app`、本番D1は変更しない。**


Last updated: 2026-11-04

## AdSense再審査の申請（2026-11-04）

- **状態：再審査申請済み、結果待ち。** 2026-11-04に運営者から `hanage.app` のGoogle AdSense再審査申請完了の報告があった。承認済みではない。
- 前回は2026-09-19に「有用性の低いコンテンツ」を理由に否認。以降、ゲーム紹介・遊び方・サイト紹介・更新情報の拡充と、制作ノート2本の公開を実施した。
- 2026-11-04に[文章の修正と更新情報の箇条書き化（PR #40）](https://github.com/hanagemaru/hanage-hub/pull/40)を `main` にマージし、本番反映済み（運営者による確認）。
- 再申請前にSearch ConsoleのURL検査で、以下の2ページがともに「URLはGoogleに登録されています」と表示されることを運営者のスクリーンショットで確認した。
  - https://hanage.app/notes/putt-origin/
  - https://hanage.app/notes/from-gradient-sweeper/ （Gradient Sweeperの試作から現行Multicolor Sweeperへの制作経緯）
- 次の判断はAdSenseの審査結果を確認してから行う。承認された場合も広告が配信されるまで、広告実装済み・広告収益発生とは扱わない。



## Current state

- Repository: https://github.com/hanagemaru/hanage-hub
- Hosting: Cloudflare Workers (Static Assets)
- Production branch: `main`
- Primary public URL: https://hanage.app/
- Additional custom domain: https://www.hanage.app/
- Worker URL: https://hanage-hub.jibunnha.workers.dev/
- Netlify project: `hanage-hub` remains available at https://hanage-hub.netlify.app/ for rollback; its custom domains are detached
- Cloudflare deployment: Repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are registered, and `CLOUDFLARE_DEPLOY=true`
- Access analytics: Cloudflare Web Analytics (cookie-less), live since 2026-09-06. The site was added with **Manual setup** — automatic injection does not apply because the hub is served through a Workers custom domain. The beacon is rendered by `src/components/WebAnalytics.tsx` only when the build-time variable `NEXT_PUBLIC_CF_BEACON_TOKEN` is set, which `deploy.yml` fills from the repository variable `CF_BEACON_TOKEN`. That variable is set, and the first build carrying the beacon was the manual `Deploy` run on 2026-09-06. No token is stored in the repository.
- Status: the catalog lists Multicolor Sweeper and Putt. The hub is live on Cloudflare and was verified on the root, `www`, and `workers.dev` URLs on 2026-09-05
- Multicolor Sweeper is live at `https://mcsweeper.hanage.app/`; the custom domain was added to its Cloudflare Worker and verified on iPhone on 2026-09-05. hanage-hub PR #10 switched `GAME_URLS.multicolorSweeper` to this URL.
- Putt is live at `https://putt.hanage.app/`; its Cloudflare Worker (`putt.jibunnha.workers.dev`) was deployed and the custom domain verified on iPhone on 2026-09-06. `GAME_URLS.putt` now points at this URL. The Putt repository still deploys to GitHub Pages (`https://hanagemaru.github.io/putt/`) in parallel as a fallback; that workflow is retired only after a settling period.

### Visual design refresh (in production since 2026-09-12)

PR #23 (merge commit `9dcdde5`) landed the exterior change described under Design direction in `docs/SITE_PLAN.md`, and it was verified against the live site on 2026-09-12:

- Rounded corners and shadows are gone; `--radius` and `--shadow` no longer exist. The production stylesheet contains no `border-radius` and no `box-shadow`.
- Line weight carries meaning in three steps: `--frame` (3px) only on game artwork, `--rule` (1px) on containers for text, and nothing on pressable things, which are shown by colour alone.
- Body type is M PLUS 1p, self-hosted as subsets at `public/fonts/m-plus-1p-{400,700,900}.woff2`. No Google Fonts request is made. All three weights serve as `font/woff2` and are byte-identical to the files in the repository.
- The yellow 「公開中」 badge is gone. `GameText.status` is `string | null`, and a label is set only for something that is *not* published; both current games carry `null`.
- The subsets cover 821 codepoints against the 493 distinct characters the 20 published pages actually render, so no character falls back to another face mid-sentence. Re-check this headroom when adding page copy.

Three defects found during that verification were fixed the same day:

- The primary button and the blue link text failed WCAG AA. `--blue` was `#3878f2`, giving 4.09:1 for white on the button (16px/900, so the 4.5:1 threshold applies) and 3.71:1 for link text on `--paper`. It is now `#2b64d8`: 5.36:1 and 4.86:1.
- The language switch was a 16% white wash on the header, only 1.63:1 against it, so the control did not read as a surface. It is now a solid `--mark-ink` chip with `--ink` text at 14.86:1, which is also what "pressable things are shown by colour" asks for.
- Tile descriptions could drop a lone `ー` onto the last line at narrow widths. `.tileMeta p` now sets `line-break: strict` and `text-wrap: balance`.

Verification note: screenshots were taken against a local build of the same commit, because Chromium could not complete a TLS handshake through the session's egress proxy even after `hanage.app` itself became reachable by `curl`. That substitution is sound only because the production stylesheet hashed identically to the local build's, the font files matched by checksum, and the served HTML differed only by the AdSense and Cloudflare Analytics script tags. Check those three things before trusting the same shortcut again.

### Domain and DNS (updated 2026-09-05)

- `hanage.app` is registered at Onamae.com and is an active Cloudflare zone (Free plan).
- Nameservers were changed at the registrar to `cecelia.ns.cloudflare.com` / `dean.ns.cloudflare.com`.
  The domain registration itself stays at Onamae.com; only DNS moved.
- The old Netlify records were removed:
  - `hanage.app` A record pointing to `75.2.60.5`
  - `www.hanage.app` CNAME pointing to `hanage-hub.netlify.app`
- Cloudflare Workers Custom Domains now connect both `hanage.app` and `www.hanage.app` directly to the `hanage-hub` Worker.
- `mcsweeper.hanage.app` is connected as a Custom Domain to the `multicolor-sweeper` Worker and is live.
- The `hanage.app` TXT `google-site-verification=...` record was kept for Search Console and AdSense.
- Two records were intentionally not carried over during Phase A: the `sweeper.hanage.app` CNAME and the Netlify
  subdomain ownership TXT. `sweeper.hanage.app` therefore no longer resolves.
- No API token values or account IDs are stored in repository files.

## Decisions made

- Keep the hub in its own repository, separate from individual games.
- Use a tile-based catalog layout inspired by the pre-renewal Nintendo store.
- Design mobile-first while supporting tablet and desktop layouts.
- Host individual games separately and link to them from the hub.
- **Publish Multicolor Sweeper and Putt. Do not publish Gradient Sweeper** (its pages, tile, and `sweeper.hanage.app` link were removed on 2026-09-04).
- **Host the hub and games on Cloudflare.** The hub moved to Cloudflare Workers Static Assets on 2026-09-05.
- **Monetize with Google AdSense and H5 Games Ads**, shown only at natural breaks inside the games. Shared rules are maintained in `docs/ADVERTISING_POLICY.md`; nothing is implemented yet.
- Keep every game URL in `src/lib/site.ts` (`GAME_URLS`) so custom domains are a one-place change.
- URL structure:
  - Hub: `hanage.app` (live)
  - Hub alias: `www.hanage.app` (live, directly attached to the same Worker)
  - Multicolor Sweeper: `mcsweeper.hanage.app` (live)
  - Putt: `putt.hanage.app` (live)
  - `sweeper.hanage.app` (earlier Gradient Sweeper plan) was retired on 2026-09-05 and no longer resolves
- Use GitHub pull requests for review. Netlify Deploy Previews may remain available until Netlify is retired.
- Continue supporting both Codex and Claude Code through shared repository instructions.

## Implemented foundation

- Next.js and TypeScript static site
- Home and supporting routes
- Responsive tile-style catalog with per-game artwork
- Introduction and how-to-play pages for Multicolor Sweeper and Putt
- Cloudflare Workers Static Assets production deployment
- GitHub Actions deployment from `main`
- SEO-oriented routes and metadata files
- Shared advertising and consent policy in `docs/ADVERTISING_POLICY.md`
- Public privacy policy covering current ranking data, hosting providers, deletion requests, and the fact that advertising is planned but not yet in use
- Multicolor Sweeper's settings screen links to `https://hanage.app/privacy/` and provides self-service deletion of its display name and online ranking records; the public privacy policy documents that flow
- Shared agent instructions via `AGENTS.md` and `CLAUDE.md`

## Migration and monetization plan

Phase A (owner, account work — nothing in this repository) — done on 2026-09-05

1. ~~Point `hanage.app` nameservers at Cloudflare.~~
2. ~~Give the Cloudflare API token Workers Scripts: Edit **and** Workers D1: Edit.~~

Phase B (hosting)

3. ~~Serve the hub from Cloudflare Workers Static Assets and attach `hanage.app`.~~ Done on 2026-09-05.
   `www.hanage.app` is also attached to the same Worker.
4. ~~Attach `mcsweeper.hanage.app` to the Multicolor Sweeper Worker and switch the hub link to it.~~ Done on 2026-09-05.
5. ~~Move Putt off GitHub Pages to `putt.hanage.app`.~~ Done on 2026-09-06.
6. ~~Update Putt's `GAME_URLS` entry when its custom domain is ready.~~ Done on 2026-09-06.
   Still pending: stop Putt's GitHub Pages workflow after its settling period, and retire the Netlify deployment after the rollback period.

Phase C (hub content) — done on 2026-09-04

7. ~~Remove Gradient Sweeper, add Multicolor Sweeper and Putt, refresh privacy/terms/contact.~~

Phase D (advertising)

8. ~~Apply for AdSense once `hanage.app` serves the finished hub and the published games are in a stable, playable state.~~ **Requested on 2026-09-10, rejected on 2026-09-19 for 有用性の低いコンテンツ (low-value content). Re-application is blocked on content, not on anything technical.** The AdSense account existed from an earlier attempt and had been deactivated for inactivity, so it was reactivated rather than replaced — Google allows only one account per person, and a second one risks losing both. The site registered at the time was `gradient-minesweeper.web.app` (Gradient Sweeper, which this project decided not to publish); it was removed and `hanage.app` added in its place. Ownership was verified by Google on 2026-09-10 against the live site, which is the only end-to-end confirmation that PR #19's script is serving — at the time, the agent environment's egress policy blocked `hanage.app`; that restriction was lifted and production was checked directly on 2026-09-12 (see the design refresh section under Current state). **Putt cleared its own side on 2026-09-10**: its review-readiness milestone (P0-1 to P0-3 in the Putt repository's `RELEASE_PLAN.md` and `PROJECT_STATUS.md`) is met and device-verified, so nothing in Putt blocks listing it.
    The rejection named exactly the ground this item predicted, and nothing else. Ownership verification stayed green, so PR #19's script is confirmed working; the account is neither banned nor suspended, and the site can be resubmitted any number of times. The rejection does not identify individual pages. Thin catalog copy is a working hypothesis, not a confirmed cause; ordinary subdomains are managed with their parent domain in AdSense, so do not assume the games were excluded from review. The English pages are translations of the Japanese ones, so 22 pages read closer to 11. Measured against the content files, only the two how-to-play pages carry real body text: each game detail page is one or two sentences plus a spec table, `/updates/` is three one-line entries, and `/about/` is a few lines.
    Do not tick 「問題を修正しました」 and resubmit until the site has actually changed; an unchanged resubmission fails the same way and repeated ones are worth avoiding. Leave the AdSense script in place meanwhile — it is what the reviewer looks for. See item 18 under Next likely tasks for what to add before resubmitting.
    On approval, check whether **auto ads** are on before anything else. Left on, Google inserts ads on its own — ignoring the placement rules in `docs/ADVERTISING_POLICY.md` and each game's spec, and making the privacy policy's advertising paragraph false the moment one renders (item 8 under Next likely tasks). Turn it off, then place ads deliberately.
9. ~~Add visible `https://hanage.app/privacy/` links to each game.~~ Done: Multicolor Sweeper on 2026-09-05, Putt on 2026-09-09. Since 2026-09-10 both games build the URL from the in-game language (see item 13), so English players reach `/en/privacy/`.
10. Set up a certified consent management platform and publish `ads.txt`. Both wait on approval: `ads.txt` carries the publisher ID (place it at `public/ads.txt`, served at `/ads.txt`), and Funding Choices only lets an approved account author a message.
11. Define Multicolor Sweeper's game-specific ad timing, then implement H5 Games Ads in Multicolor Sweeper and Putt after the required approvals.

## Next likely tasks

1. Set repository variable `HUB_SMOKE_URL` to `https://hanage.app/` so future deployments verify the public URL.
2. Confirm that Cloudflare Web Analytics is recording page views for `hanage.app` (allow up to about 30 minutes after the first visit).
3. Verify the hub and Multicolor Sweeper on iPhone/iPad and confirm the PWA install/startup flow before public-release QA is closed.
4. ~~Add a Putt deletion path to the privacy policy's 保存期間・削除 section once Putt ships online rankings.~~ Done on 2026-09-08: the section now describes ranking-bearing titles in general instead of naming Multicolor Sweeper, so no edit is needed when Putt ships rankings.
5. ~~After the hub and published games pass release QA, apply for AdSense without waiting for every planned Putt feature.~~ Done on 2026-09-10; rejected on 2026-09-19 for low-value content. See Phase D item 8 and item 18 below.
6. After a short rollback period, stop the Netlify build; remove `netlify.toml` in a separate PR once rollback is no longer needed.
7. Define Multicolor Sweeper's ad timing before any ad implementation.
8. On the day ads first serve, replace the privacy policy's 「本ページの最終更新時点で……広告を配信していません」 paragraph with the services actually in use. The sentence is accurate today and during review — the AdSense script has loaded on every page since 2026-09-10, but no ad unit renders — and becomes false the moment one does.
    Write the replacement so it does not need dating. The current wording is of the form 「as of now we do not do X, but we plan to」, which is guaranteed to go stale at an unpredictable moment and is why this item exists; `docs/ADVERTISING_POLICY.md` only ever required disclosure at introduction time, so the promise was never needed. Describe what the site does in terms that stay true whether or not an ad is currently rendering, and this item can be closed for good rather than re-armed.
9. ~~Decide the contact SNS handle, then fill `OWNER.social` in `src/lib/site.ts`.~~ Done on 2026-09-09: X `@hanageapp` (https://x.com/hanageapp).
10. Re-capture Putt screenshots after the next UI pass. The three now in `putt.shots` were re-taken on 2026-09-09 against `abf77d6` and are current, but Putt's UI is still being adjusted.
11. ~~Review the redrawn Multicolor Sweeper and Putt PWA icons on a device home screen.~~ Merged to `main` in both repositories on 2026-09-09; still worth a look on a real home screen.
12. The hub is bilingual as of 2026-09-09. English pages are under `/en/`; Japanese paths are unchanged. See the Languages section under URL structure in `docs/SITE_PLAN.md`.
13. Both games already ship Japanese and English in-game (`src/i18n.ts` in each). Two follow-ups once the hub's English pages are live:
    - ~~Putt's `HOW_TO_URL` and `PRIVACY_URL` (`src/entry.ts`) and Multicolor Sweeper's privacy link (`src/App.tsx`) point at the Japanese hub pages regardless of the in-game language.~~ Done on 2026-09-09: both games now build hub URLs from the in-game language through a single `hubUrl()` helper, so English sends players to `/en/`. Putt's `externalPageNote: '(Japanese)'` is gone.
    - ~~The three Putt screenshots in `putt.shots` predate PR #70.~~ Re-captured on 2026-09-09 from the current build (風の丘 HOLE 1/9, seed 553).
14. ~~Putt names the overhead view two ways: the button says 「マップ」/`MAP` while the notice says 「ホールマップ」/`Hole map`.~~ Settled on 2026-09-09: Putt uses 「マップ」/`MAP` everywhere, including source comments that said 「コースマップ」. The hub already used that word, so no hub copy changed.
15. ~~`putt.specs.content` is 「3コース × 9ホール」.~~ Changed on 2026-09-09 to 「9ホール ストロークプレー」/`9-hole stroke play`: it states the scale of one round and how you compete, and stays true when a fourth tour set is added to `TOUR_SETS`.
16. `howToPlay.putt` still says 「3つのコースから1つ選び、9ホールを回ります。」/"Pick one of three courses…". Same inventory count as item 15, in the how-to-play body rather than a spec tag. Left as-is for now; reword when a fourth tour set lands, or sooner if the sentence reads fine without the number.

17. The self-hosted fonts are served with `cache-control: public, max-age=0, must-revalidate`, so every page load revalidates them, and no `<link rel="preload">` is emitted for them. Neither is a regression and both are cheap to live with, but a long `max-age` on these immutable files plus a preload would remove the brief fallback flash that `font-display: swap` allows. Both are hosting-configuration changes and need the owner's approval first.

18. **Thicken `hanage.app` before resubmitting to AdSense** (Phase D item 8). Detailed content policy, concrete article candidates, and the 2026-09-22 small-browser-game-site research are recorded in [`docs/ADSENSE_CONTENT_PLAN.md`](./ADSENSE_CONTENT_PLAN.md). The current decision is to **skip strategy/攻略 articles and generic SEO writing**, keep the copy concise, and center the expansion on first-hand development notes plus small improvements to the game pages, `/updates/`, and `/about/`. The gap is original writing that lives on the reviewed domain, not page count, and not anything on the game subdomains. In rough order of weight:
    - **Development notes.** First-hand material no one else can write, and the strongest single asset here: rolling the ball without a physics engine, how swipe speed is measured (and why `swipe-test` exists), making the heightmap the one source of truth for both rendering and physics, why the bombs are coloured and what changes between three and four colours, why Gradient Sweeper was dropped and rebuilt. The source material is already in each repository's `TASKS.md`, `docs/spec.md`, and commit history.
    - ~~**Strategy writing**, one level past the how-to-play pages.~~ **Dropped on 2026-09-22.** Do not add攻略記事 just to thicken the site; use first-hand development notes instead.
    - `/updates/` currently holds three one-line entries. Give each a date and a few sentences of what actually changed.
    - `/about/` is a few lines. Who runs this, why, and on what terms.
    Practical constraints: do not change or remove any existing URL, add the new section under a fresh path, Japanese first with English translations following, and allow two to four weeks after publishing for Google to recrawl before ticking 「問題を修正しました」.
    **Revised on 2026-09-27 and implemented on branch `claude/determined-turing-57aih2`.** The owner narrowed the plan: write for players, not developers, in a short, blunt voice; no technical deep dives. What landed: a `/notes/` section (two notes: why Putt was made; Gradient Sweeper → Multicolor Sweeper), a 「作者のことば」 block on each game page linking to its note, a body for `/about/`, seven `/updates/` entries, and a designed 404 (`src/app/global-not-found.tsx`, bilingual because the URL does not tell the language). The four technical notes listed in `ADSENSE_CONTENT_PLAN.md` were not written. Owner-editable prose now lives in `content/<locale>/` as Markdown (see README); rebuild the font subset after any text change. After merging: resubmit the sitemap in Search Console, request indexing for the new URLs, and resubmit to AdSense only once they show as indexed.

## 競走馬血統ならべ公開（2026-11-15）

- [game PR #13](https://github.com/hanagemaru/-family-tree-game/pull/13) を main にマージ。v6の12頭×3難易度、生年872頭、利用条件を確認した写真371頭、補正タイムランキング
- [本番Cloudflareデプロイ #43700964775](https://github.com/hanagemaru/hanage-hub/actions/runs/43700964775)：専用Worker `horse-pedigree-hub`、独立D1 `horse-pedigree-ranking`、署名secret設定。v6の実際の問題でランキング登録・改ざん拒否・削除まで本番検証完了
- ハブ紹介・遊び方（日英）・ゲーム一覧・更新情報・プライバシー文言を公開する。詳細 [リリース記録](HORSE_PEDIGREE_RELEASE_2026-11-15.md)
- ホームとゲーム一覧の「遊ぶ」は同一オリジン `https://hanage.app/games/horse-pedigree/play/` を別タブで開く。他ゲームのURL/Worker/DBを変えない

Update this file whenever a major task is completed or a decision changes.

## 集客準備の更新（2026-09-20）

- Puttの遊び方を現行の4コースとランキングに合わせ、練習の進め方を日英で追記。
- Puttランキングの保存内容・打ち出し記録・削除導線を日英のプライバシーポリシーに反映。レート制限の削除は実装どおり「24時間超の行を次の登録時に削除」と記載（下書きの厳密な24時間破棄とは異なる）。
- 再審査前の内容改善と、Xでの無料集客・計測確認を並行する。有料集客の拡大は継続利用と広告収益を実測した後。
- 両ゲームの解析PR（Putt #85 / Sweeper #50）を本番ドメイン限定に修正。各サイトの `CF_BEACON_TOKEN` 設定・配信後の受信確認が必要。PVはプレイ開始・終了・再訪の指標ではなく、ゲーム内イベント計測は別途必要。
- X投稿そのもの・有料広告の購入・AdSense再申請はまだ行っていない。

## 集客・収益化の更新（2026-09-29）

- X `@hanageapp` には Putt / Multicolor Sweeper の日本語版・英語版の計4投稿を公開済み。
- 2026-09-27 18:00 JSTから、既存4投稿を使ったX広告テスト `Putt/Sweeper_1st` を開始。4広告グループを各1,000円（500円/日、2日間）、リンククリック最適化・CPC・自動入札で比較している。Puttは `Sports / Golf`、Sweeperは適切なPuzzle系カテゴリが無いため詳細ターゲティングなし。
- PuttランキングD1の2026-09-29集計では、登録プレイヤー27人のうち24人が広告開始後に作成。広告開始後のランキング送信は33件・ユニーク20人。広告開始後に記録が更新された20人のうち8人（40%）は2コース以上、2人（10%）は3コース以上、1人（5%）は4コースすべてに記録がある。
- 上記はランキング登録まで到達した利用者の深さを見るデータであり、全訪問者の完走率やX広告の直接コンバージョン率ではない。流入元とゲーム開始・途中離脱を結ぶイベント計測は未実装。
- ゲーム内広告はまだ実装しない。現在規模での収益はまず月数百〜数千円程度という粗い作業仮説に留め、AdSense再承認、無料流入、ゲーム内イベント実測の後に再判断する。
- 集客テストの設定、実測値、収益化の判断履歴は [`docs/MONETIZATION_NOTES.md`](./MONETIZATION_NOTES.md) に集約する。確定した広告表示・同意ルールは引き続き `docs/ADVERTISING_POLICY.md` を正とする。

## 集客改善の実装着手（2026-10-22）

- 最新コードとhanage-ideasを確認した [実装状況・優先順位](GROWTH_PLAN_2026-10-22.md) を作成。
- 最初はPuttの最小イベント計測（PR #113、未マージ/既定無効）。公開説明・DB移行・有効化・本番確認後に実測開始。次は結果画面のX共有。詳細・制限は同計画へ集約。
- AdSense再申請、広告購入、ゲーム内広告導入は実施していない。

## Putt計測の公開説明（2026-10-22）

所有者確認済みの短い一文をプライバシー日英のアクセス解析へ追加。一時的な訪問ID・流入元分類・進行状況・時刻と改善目的を記載。Puttの計測有効化に先立って公開する。

## Gameplay analytics disclosure (2026-10-23)

The existing short Japanese/English gameplay analytics sentence now covers both Putt and Multicolor Sweeper. No extra public paragraphs are added. Publish before enabling Sweeper first-cell-open analytics in production (multicolor-sweeper PR #54).

## 競走馬血統ならべのプレイ数計測の公開説明（2026-11-24）

プライバシー日英の既存の計測文に「競走馬血統ならべ」を追加（新しい段落は増やしていない）。ゲーム側の計測は既定無効で、本番有効化（`GAMEPLAY_ANALYTICS_MODE=production`）はこの文言の公開後に行う。仕様は `-family-tree-game` の `docs/gameplay-analytics-2026-11-24.md`。
