import React, { useState } from "react";

export function LetterEnvelope({ paragraphs }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`letter${isOpen ? " is-open" : ""}`}>
      <button
        className="letter__envelope"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="christmas-letter"
      >
        <span className="letter__flap" aria-hidden="true" />
        <span className="letter__seal" aria-hidden="true">
          ♡
        </span>
        <span className="letter__action">
          {isOpen ? "Fold the letter" : "Open the letter"}
        </span>
      </button>
      <div
        className="letter__paper"
        id="christmas-letter"
        aria-hidden={!isOpen}
      >
        <div className="letter__copy">
          {paragraphs.map((paragraph, index) => (
            <p
              className={index === 0 ? "letter__salutation" : undefined}
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
