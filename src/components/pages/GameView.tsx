import { Fragment } from "react";
import Link from "next/link";
import { GameArtwork } from "@/components/GameArtwork";
import { Markdown } from "@/components/Markdown";
import { HorseScreenshotCredits } from "@/components/pages/HorseScreenshotCredits";
import { Screenshots } from "@/components/Screenshots";
import { getContent, screenshots, specList } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";
import { HUB_PLAY_ENABLED, localizedPlayUrl, type Game } from "@/lib/site";
import { getGameNote, noteRoute } from "@/lib/writing";

export function GameView({ game, locale, titleLines = game.titleLines }: { game: Game; locale: Locale; titleLines?: readonly string[] }) {
  const t = getContent(locale);
  const text = t.games[game.id];
  const maker = getGameNote(locale, game);
  return (
    <main>
      <section className="gameIntro pageWidth">
        <GameArtwork kind={game.artwork} detail />
        <div className="gameIntroCopy">
          <h1>
            {titleLines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 ? <br /> : null}
                {line}
              </Fragment>
            ))}
          </h1>
          <p className="gameLead">{text.description}</p>
          <div className="tagList" aria-label={t.gameDetail.specsLabel}>
            {specList(text.specs).map((spec) => (
              <span className="tag" key={spec}>
                {spec}
              </span>
            ))}
          </div>
          <div className="buttonRow">
            {(game.id === "horsePedigree" && !HUB_PLAY_ENABLED.horsePedigree) || (game.id === "horsePedigreeInternational" && !HUB_PLAY_ENABLED.horsePedigreeInternational) ? (
              <span className="buttonSecondary">公開準備中</span>
            ) : (
            <a
              className="buttonPrimary"
              href={localizedPlayUrl(game, locale)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {text.playLabel}
            </a>
            )}
            <Link
              className="buttonSecondary"
              href={localePath(locale, game.howToPlayRoute)}
            >
              {t.gameDetail.howToPlayLabel}
            </Link>
          </div>
          {game.shots.length > 0 ? <Screenshots label={text.shotsLabel} shots={screenshots(game, text)} /> : null}
          {game.id === "horsePedigree" ? <HorseScreenshotCredits locale={locale} /> : null}
        </div>
      </section>
      <section className="contentSection pageWidth" aria-labelledby="maker-note-title">
        <div className="contentCard makerNote">
          <h2 id="maker-note-title">{t.gameDetail.makerNoteHeading}</h2>
          <div className="prose">
            <Markdown blocks={maker.blocks} />
          </div>
          {maker.note ? (
            <Link className="makerNoteLink" href={localePath(locale, noteRoute(maker.note.slug))}>
              <span>{t.gameDetail.readNoteLabel}</span>
              <strong>{maker.note.title}</strong>
              <span className="newsArrow" aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      </section>
    </main>
  );
}
