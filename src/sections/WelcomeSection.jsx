import React from "react";

export function WelcomeSection({ chapter }) {
  return (
    <section className="chapter chapter--welcome" aria-labelledby="chapter-title">
      <div className="welcome-mark" aria-hidden="true">
        <span className="welcome-mark__heart">♡</span>
        <span className="welcome-mark__sparkle welcome-mark__sparkle--one">
          ✧
        </span>
        <span className="welcome-mark__sparkle welcome-mark__sparkle--two">
          ✧
        </span>
      </div>
      <p className="eyebrow">Chapter 01 · Welcome</p>
      <h1 className="chapter__title" id="chapter-title">
        {chapter.title}
      </h1>
      <p className="chapter__subtitle">{chapter.subtitle}</p>
      <p className="welcome__music-note">
        Tap the music button at the top right ♫
      </p>
    </section>
  );
}
