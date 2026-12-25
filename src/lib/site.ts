export type GameArtworkKind = "sweeper" | "putt" | "horse" | "horseInternational";

/** 作品の識別子。文章側もこのキーで引く */
export type GameId = "multicolorSweeper" | "putt" | "horsePedigree" | "horsePedigreeInternational";

/**
 * 紹介ページに並べる実画面。ファイルは public/shots/ に置く。
 *
 * 代替テキストは言語ごとに変わるのでここには持たない。`screenshots()` で合わせる。
 */
export type ShotSource = {
  src: string;
  /** 読み込み前に場所を確保するための実寸。縦横比がずれると表示が飛ぶ */
  width: number;
  height: number;
};

export type Screenshot = ShotSource & { alt: string };

/**
 * 作品の、言語によって変わらない部分。
 *
 * 題名・説明・タグの文言は `content` 側にある。
 */
export type Game = {
  id: GameId;
  /** URL とアートワークの識別子 */
  slug: string;
  /** 題名の改行位置。紹介ページの大見出しで使う。題名自体は訳さない */
  titleLines: string[];
  /** 言語を含まないルート */
  route: string;
  howToPlayRoute: string;
  /** ゲーム本体のURL */
  playUrl: string;
  shots: ShotSource[];
  artwork: GameArtworkKind;
  /** 不具合報告の宛先 */
  issuesUrl: string;
};

/**
 * ゲーム本体の公開URL。既存のサブドメインは維持する。
 * 新URLを実際に公開・確認した後、作品ごとのビルド変数を明示的に有効化する。
 * 未設定（既定）は必ず既存URLのままにし、404へ誘導しない。
 * 同じ変数をサイトマップにも使用し、未公開URLを登録しない。
 */
export const HUB_PLAY_ROUTES = {
  multicolorSweeper: "/games/multicolor-sweeper/play/",
  putt: "/games/putt/play/",
  horsePedigree: "/games/horse-pedigree/play/",
  horsePedigreeInternational: "/games/horse-pedigree-international/play/",
} as const;

export const HUB_PLAY_ENABLED = {
  multicolorSweeper: process.env.NEXT_PUBLIC_SWEEPER_HUB_PLAY_ENABLED === "true",
  putt: process.env.NEXT_PUBLIC_PUTT_HUB_PLAY_ENABLED === "true",
  horsePedigree: process.env.NEXT_PUBLIC_HORSE_PEDIGREE_PLAY_ENABLED === "true",
  horsePedigreeInternational: process.env.NEXT_PUBLIC_HORSE_PEDIGREE_INTERNATIONAL_PLAY_ENABLED === "true",
} as const;

export const GAME_URLS = {
  multicolorSweeper: HUB_PLAY_ENABLED.multicolorSweeper
    ? `https://hanage.app${HUB_PLAY_ROUTES.multicolorSweeper}`
    : "https://mcsweeper.hanage.app/",
  putt: HUB_PLAY_ENABLED.putt
    ? `https://hanage.app${HUB_PLAY_ROUTES.putt}`
    : "https://putt.hanage.app/",
  horsePedigree: `https://hanage.app${HUB_PLAY_ROUTES.horsePedigree}`,
  horsePedigreeInternational: `https://hanage.app${HUB_PLAY_ROUTES.horsePedigreeInternational}`,
} as const;

/** 運営者情報。about と contact はここを参照する */
export const OWNER = {
  /** 表に出す名前。Xの表示名・ハンドルと揃える */
  handle: "@hanageapp",
  social: { label: "X", handle: "@hanageapp", url: "https://x.com/hanageapp" },
  siteIssuesUrl: "https://github.com/hanagemaru/hanage-hub/issues",
} as const;

export const multicolorSweeper: Game = {
  id: "multicolorSweeper",
  slug: "multicolor-sweeper",
  titleLines: ["Multicolor", "Sweeper"],
  route: "/games/multicolor-sweeper/",
  howToPlayRoute: "/games/multicolor-sweeper/how-to-play/",
  playUrl: GAME_URLS.multicolorSweeper,
  shots: [
    { src: "/shots/mcs-board.jpg", width: 720, height: 722 },
    { src: "/shots/mcs-blast.jpg", width: 720, height: 720 },
    { src: "/shots/mcs-review.jpg", width: 720, height: 722 },
    { src: "/shots/mcs-result.jpg", width: 420, height: 840 },
  ],
  artwork: "sweeper",
  issuesUrl: "https://github.com/hanagemaru/multicolor-sweeper/issues",
};

export const putt: Game = {
  id: "putt",
  slug: "putt",
  titleLines: ["PUTT"],
  route: "/games/putt/",
  howToPlayRoute: "/games/putt/how-to-play/",
  playUrl: GAME_URLS.putt,
  shots: [
    { src: "/shots/putt-aim.jpg", width: 333, height: 720 },
    { src: "/shots/putt-low.jpg", width: 333, height: 720 },
    { src: "/shots/putt-map.jpg", width: 333, height: 720 },
    { src: "/shots/putt-result.jpg", width: 420, height: 840 },
  ],
  artwork: "putt",
  issuesUrl: "https://github.com/hanagemaru/putt/issues",
};

export const horsePedigree: Game = {
  id: "horsePedigree",
  slug: "horse-pedigree",
  titleLines: ["競走馬血統ならべ"],
  route: "/games/horse-pedigree/",
  howToPlayRoute: "/games/horse-pedigree/how-to-play/",
  playUrl: GAME_URLS.horsePedigree,
  shots: [
    { src: "/shots/horse-board.jpg", width: 420, height: 840 },
    { src: "/shots/horse-answer.jpg", width: 420, height: 840 },
  ],
  artwork: "horse",
  issuesUrl: "https://github.com/hanagemaru/-family-tree-game/issues",
};

export const horsePedigreeInternational: Game = {
  id: "horsePedigreeInternational",
  slug: "horse-pedigree-international",
  titleLines: ["Thoroughbred", "Pedigree Puzzle"],
  route: "/games/horse-pedigree-international/",
  howToPlayRoute: "/games/horse-pedigree-international/how-to-play/",
  playUrl: GAME_URLS.horsePedigreeInternational,
  shots: [
    { src: GAME_URLS.horsePedigreeInternational + "home.jpg", width: 420, height: 840 },
    { src: GAME_URLS.horsePedigreeInternational + "board.jpg", width: 420, height: 840 },
    { src: GAME_URLS.horsePedigreeInternational + "answer.jpg", width: 420, height: 840 },
  ],
  artwork: "horseInternational",
  issuesUrl: "https://github.com/hanagemaru/-family-tree-game/issues",
};

/** 新しいゲームは専用Workerの本番配信と必要なAPI確認後だけ掲載。 */
export const games: Game[] = [multicolorSweeper, putt, ...(HUB_PLAY_ENABLED.horsePedigree?[horsePedigree]:[]), ...(HUB_PLAY_ENABLED.horsePedigreeInternational?[horsePedigreeInternational]:[])];

/** 題名。改行位置から組み立てるので、二重に持たない */
export function gameTitle(game: Game): string {
  return game.titleLines.join(" ");
}

/** ページの言語を、日英対応ゲームの初回起動にも渡す。公開URLの切替フラグは維持。 */
export function localizedPlayUrl(game: Game, locale: "ja" | "en"): string {
  if (game.id === "horsePedigree" || game.id === "horsePedigreeInternational") return game.playUrl;
  const url = new URL(game.playUrl);
  url.searchParams.set("lang", locale);
  return url.toString();
}

export type UpdateKind = "GAME" | "UPDATE" | "SITE";

/**
 * 更新情報の識別子。
 *
 * 直和型にしてあるので、項目を足すと両方の言語に文章を書くまでビルドが通らない。
 * 片方の言語だけ更新される事故を防ぐための仕掛け。
 */
export type UpdateId =
  | "horse-pedigree-international-release"
  | "putt-x-share"
  | "horse-pedigree-v7"
  | "sweeper-x-share"
  | "horse-pedigree-release"
  | "putt-ranking"
  | "putt-four-courses"
  | "bgm"
  | "putt-putters"
  | "putt-release"
  | "mcs-release"
  | "site-start";

/** 更新情報の、言語によって変わらない部分。文言は `content` 側 */
export type UpdateMeta = {
  /** 文章と対応づけるための識別子 */
  id: UpdateId;
  /** YYYY-MM-DD */
  date: string;
  kind: UpdateKind;
};

/**
 * 更新情報。新しい順に並べて書く。
 * トップページの1件も更新情報ページも、ここだけを見る。
 */
export const updates: UpdateMeta[] = [
  ...(HUB_PLAY_ENABLED.horsePedigreeInternational ? [{ id: "horse-pedigree-international-release", date: "2026-12-25", kind: "GAME" } as const] : []),
  { id: "putt-x-share", date: "2026-12-18", kind: "UPDATE" },
  { id: "horse-pedigree-v7", date: "2026-12-16", kind: "UPDATE" },
  { id: "sweeper-x-share", date: "2026-12-15", kind: "UPDATE" },
  { id: "horse-pedigree-release", date: "2026-11-15", kind: "GAME" },
  { id: "putt-ranking", date: "2026-09-20", kind: "UPDATE" },
  { id: "putt-four-courses", date: "2026-09-19", kind: "UPDATE" },
  { id: "bgm", date: "2026-09-12", kind: "UPDATE" },
  { id: "putt-putters", date: "2026-09-09", kind: "UPDATE" },
  { id: "putt-release", date: "2026-09-06", kind: "GAME" },
  { id: "mcs-release", date: "2026-09-04", kind: "GAME" },
  { id: "site-start", date: "2026-08-13", kind: "SITE" },
];

/** 2026-09-06 → 2026.09.06 */
export function formatDate(date: string): string {
  return date.replaceAll("-", ".");
}
