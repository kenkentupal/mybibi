import React from "react";

export function MusicControl({ isPlaying, onToggle }) {
  return (
    <button
      className="music-control"
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Pause background music" : "Play background music"}
      aria-pressed={isPlaying}
    >
      <span className="music-control__icon" aria-hidden="true">
        {isPlaying ? "Ⅱ" : "♪"}
      </span>
      <span className="music-control__label">
        {isPlaying ? "Music on" : "Music off"}
      </span>
    </button>
  );
}
