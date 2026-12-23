import React from "react";
import {
  chapterContent,
  chapters,
  christmasLetter,
  compliments,
  finalMessage,
} from "../data/giftContent.js";
import { ComplimentCards } from "../components/ComplimentCards.jsx";
import { ChapterControls } from "../components/ChapterControls.jsx";
import { LetterEnvelope } from "../components/LetterEnvelope.jsx";
import { MediaGallery } from "../components/MediaGallery.jsx";
import { WelcomeSection } from "./WelcomeSection.jsx";

export function ChapterSection({ chapterIndex, onNext, onPrevious }) {
  const chapter = chapters[chapterIndex];

  if (chapter.id === "welcome") {
    return (
      <>
        <WelcomeSection chapter={chapter} />
        <ChapterControls nextLabel="Open your gift" onNext={onNext} />
      </>
    );
  }

  const content =
    chapter.id === "memories"
      ? chapterContent.memories
      : chapter.id === "player-two"
        ? chapterContent.playerTwo
        : chapter.id === "admiration"
          ? chapterContent.admiration
          : chapter.id === "beyond-the-screen"
            ? chapterContent.beyondTheScreen
            : null;

  return (
    <section
      className={`chapter chapter--${chapter.id}`}
      aria-labelledby="chapter-title"
    >
      <header className="chapter__heading">
        <p className="eyebrow">
          Chapter {String(chapterIndex + 1).padStart(2, "0")}
        </p>
        <h1 className="chapter__title" id="chapter-title">
          {chapter.title}
        </h1>
        {chapter.subtitle && (
          <p className="chapter__subtitle">{chapter.subtitle}</p>
        )}
      </header>

      {content?.paragraphs && (
        <div className="chapter__copy">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}

      {content?.gallery && (
        <MediaGallery
          items={content.gallery}
          label={`${chapter.title} gallery`}
        />
      )}

      {chapter.id === "admiration" && (
        <>
          <h2 className="chapter__subheading">
            {chapterContent.admiration.cardsTitle}
          </h2>
          <ComplimentCards compliments={compliments} />
        </>
      )}

      {chapter.id === "letter" && (
        <LetterEnvelope paragraphs={christmasLetter} />
      )}

      {chapter.id === "final" && (
        <>
          <div className="chapter__copy chapter__copy--final">
            {finalMessage.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="finale-ornament" aria-hidden="true">
            <span>♡</span>
            <span>✿</span>
            <span>♡</span>
          </div>
        </>
      )}

      <ChapterControls
        nextLabel={
          chapter.id === "letter"
            ? "Keep this close"
            : chapter.id === "final"
              ? "Begin again"
              : "Next"
        }
        onNext={onNext}
        onPrevious={onPrevious}
      />
    </section>
  );
}
