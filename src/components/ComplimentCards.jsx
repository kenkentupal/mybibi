import React, { useState } from "react";

export function ComplimentCards({ compliments }) {
  const [revealedCards, setRevealedCards] = useState([]);

  function toggleCard(index) {
    setRevealedCards((current) =>
      current.includes(index)
        ? current.filter((card) => card !== index)
        : [...current, index],
    );
  }

  return (
    <div className="compliment-grid">
      {compliments.map((compliment, index) => {
        const isRevealed = revealedCards.includes(index);

        return (
          <button
            className={`compliment-card${isRevealed ? " is-revealed" : ""}`}
            key={compliment}
            type="button"
            onClick={() => toggleCard(index)}
            aria-pressed={isRevealed}
          >
            <span className="compliment-card__number" aria-hidden="true">
              0{index + 1}
            </span>
            <span className="compliment-card__content">
              {isRevealed ? compliment : "Tap to reveal"}
            </span>
            <span className="compliment-card__heart" aria-hidden="true">
              {isRevealed ? "♡" : "✧"}
            </span>
          </button>
        );
      })}
    </div>
  );
}
