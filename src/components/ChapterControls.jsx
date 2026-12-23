import React from "react";

function handleControlClick(event, action) {
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
  const isKeyboardActivation = event.detail === 0;

  document.dispatchEvent(
    new CustomEvent("gift:petal-burst", {
      detail: {
        x: isKeyboardActivation ? left + width / 2 : event.clientX,
        y: isKeyboardActivation ? top + height / 2 : event.clientY,
      },
    }),
  );
  action();
}

export function ChapterControls({ nextLabel, onNext, onPrevious }) {
  return (
    <div className="chapter-controls">
      {onPrevious ? (
        <div className="chapter-controls__action chapter-controls__action--previous">
          <button
            className="chapter-controls__button"
            type="button"
            onClick={(event) => handleControlClick(event, onPrevious)}
            data-petal-burst
            aria-label="Previous chapter"
            title="Previous chapter"
          >
            <span aria-hidden="true">←</span>
          </button>
          <span className="chapter-controls__label">Previous</span>
        </div>
      ) : (
        <span aria-hidden="true" />
      )}
      <span className="chapter-controls__ornament" aria-hidden="true">
        ♡
      </span>
      <div className="chapter-controls__action chapter-controls__action--next">
        <span className="chapter-controls__label">{nextLabel}</span>
        <button
          className="chapter-controls__button chapter-controls__button--primary"
          type="button"
          onClick={(event) => handleControlClick(event, onNext)}
          data-petal-burst
          aria-label={nextLabel}
          title={nextLabel}
        >
          <span aria-hidden="true">{nextLabel === "Begin again" ? "↺" : "→"}</span>
        </button>
      </div>
    </div>
  );
}
