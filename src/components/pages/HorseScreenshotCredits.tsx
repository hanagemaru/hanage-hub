import type { Locale } from "@/lib/i18n";

const photos = [
  {
    "name": "ダノンデサイル",
    "artist": "nakashi from Chofu, Tokyo, JAPAN",
    "filePage": "https://commons.wikimedia.org/wiki/File:11R_Tokyo_Yushun_(Japanese_Derby)_(G1,_3yo)_Turf_2400m_at_Tokyo_racecourse_(53746995861).jpg",
    "filename": "11R Tokyo Yushun (Japanese Derby) (G1, 3yo) Turf 2400m at Tokyo racecourse (53746995861).jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
  },
  {
    "name": "エピファネイア",
    "artist": "Nadaraikon",
    "filePage": "https://commons.wikimedia.org/wiki/File:Epiphaneia_Kobe_Shimbun_Hai_2013(IMG1).jpg",
    "filename": "Epiphaneia Kobe Shimbun Hai 2013(IMG1).jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  {
    "name": "サークルオブライフ",
    "artist": "Nadaraikon",
    "filePage": "https://commons.wikimedia.org/wiki/File:Circle_of_Life_Hanshin_Juvenile_Fillies_2021(IMG1).jpg",
    "filename": "Circle of Life Hanshin Juvenile Fillies 2021(IMG1).jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  {
    "name": "ステレンボッシュ",
    "artist": "Nadaraikon",
    "filePage": "https://commons.wikimedia.org/wiki/File:Stellenbosch_Oka_Sho_2024(IMG3).jpg",
    "filename": "Stellenbosch Oka Sho 2024(IMG3).jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  {
    "name": "シーザリオ",
    "artist": "TRJN",
    "filePage": "https://commons.wikimedia.org/wiki/File:Cesario-2005-4-10.jpg",
    "filename": "Cesario-2005-4-10.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  {
    "name": "リオンディーズ",
    "artist": "Nadaraikon",
    "filePage": "https://commons.wikimedia.org/wiki/File:Leontes_Asahi_Hai_Futurity_Stakes_2015(IMG1).jpg",
    "filename": "Leontes Asahi Hai Futurity Stakes 2015(IMG1).jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  {
    "name": "ブエナビスタ",
    "artist": "Cake6 ( talk )",
    "filePage": "https://commons.wikimedia.org/wiki/File:Buena-Vista-horse20111225.jpg",
    "filename": "Buena-Vista-horse20111225.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  {
    "name": "シンボリクリスエス",
    "artist": "TRJN",
    "filePage": "https://commons.wikimedia.org/wiki/File:2003-6-29-SymboliKrisS.jpg",
    "filename": "2003-6-29-SymboliKrisS.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  {
    "name": "モンテクリスエス",
    "artist": "TRJN",
    "filePage": "https://commons.wikimedia.org/wiki/File:MonteKrisS-2013-4-7.jpg",
    "filename": "MonteKrisS-2013-4-7.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  }
];

/** Credits for every Commons photo visible in the two static game screenshots. */
export function HorseScreenshotCredits({ locale }: { locale: Locale }) {
  const ja = locale === "ja";
  return (
    <details className="horseScreenshotCredits">
      <summary>{ja ? "スクリーンショットの写真出典・ライセンス" : "Screenshot photo credits and licenses"}</summary>
      <p>{ja ? "写真はWikimedia Commonsから。カード内で縮小・切り抜きをしています。写真部分は各リンク先のライセンスに従い、加工された写真を含むスクリーンショットはCC BY-SA 4.0で提供します（ゲームのプログラムは対象外）。" : "Photos from Wikimedia Commons, resized and cropped within the cards. The photos retain their listed licenses; screenshots containing the adapted photographs are available under CC BY-SA 4.0 (excluding the game software)." }{" "}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>
      <ul>
        {photos.map((photo) => (
          <li key={photo.filePage}><a href={photo.filePage}>{ja ? photo.name : photo.filename}</a>{" — "}{photo.artist} · <a href={photo.licenseUrl}>{photo.license}</a></li>
        ))}
      </ul>
    </details>
  );
}
