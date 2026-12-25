import type { Metadata } from "next";
import { GameView } from "@/components/pages/GameView";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { horsePedigreeInternational as game } from "@/lib/site";
const locale = "en";
const text = getContent(locale).games[game.id];
export const metadata: Metadata = pageMetadata(locale, game.route, {
  title: "Thoroughbred Pedigree Puzzle",
  description: text.metaDescription,
  image: process.env.INTERNATIONAL_OGP_URL || game.playUrl + "ogp.png",
});
export default function GamePage() {
  return <GameView game={game} locale={locale} />;
}
