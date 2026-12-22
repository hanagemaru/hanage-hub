# ゲームユーザー分析（JST）
各ゲームの D1（putt-ranking / multicolor-sweeper-ranking / horse-pedigree-ranking）で active-users.sql を読み取り専用で実行する。取得するのは集計値のみ。日次データは本リリースから蓄積されるため過去のユニーク数は復元不可。

- DAU/WAU/MAU: 実際のプレイイベントを送信したブラウザ。今日・直近7日・直近30日（日本時間）。同日何回プレイしても1。
- 再訪率: 直近7日にプレイしたブラウザのうち、その前にもプレイした割合（最大90日間の観測期間内）。D1/D7は初回観測プレイから1日/7日後の再プレイ率。未完了の日を対象にしない。分母も確認する。
- ランキングと無関係なランダムID、ゲーム・オリジン単位。複数端末・旧新URLは別ブラウザ扱い。localStorageを使えない場合は既存セッション計測のみ。IDは90日で更新されるため観測上の新規となる場合あり。
- X公式投稿リンク: `?utm_source=x&utm_medium=organic_social` (x_organic)
- X結果共有リンク: 動的OGP経由で自動付与 (x_share)。シェアリンクを別サービスで開いてもx_share。
- X広告: `?utm_source=x&utm_medium=cpc` (x_ads)
- Xからリンクされたが分類できないもの: x_other。従来の汎用share/social_shareや過去の記録は再分類しない。
- 開発者自身の除外: 自分の各ブラウザで https://hanage.app/games/putt/play/?analytics=off を1回開く。同一オリジンの3作品に共通。旧URLも使用する場合 https://putt.hanage.app/?analytics=off 、https://mcsweeper.hanage.app/?analytics=off をそれぞれ開く。通常URLからも除外される。再開は analytics=on。既存の記録は消去しない。Cloudflare Web Analyticsは別集計。
- 公開順: ハブのプライバシー開示先行 → 各作品の追加マイグレーション → 各作品リリース。各本番デプロイは新しい開示文をチェックする。
