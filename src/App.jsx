import React, { useCallback, useEffect, useRef, useState } from "react";
import giftMusic from "../Perfect-(Mr-Jat.in).mp3";
import { AmbientPetals } from "./components/AmbientPetals.jsx";
import { MusicControl } from "./components/MusicControl.jsx";
import { TouchPetalBurst } from "./components/TouchPetalBurst.jsx";
import { chapters } from "./data/giftContent.js";
import { ChapterSection } from "./sections/ChapterSection.jsx";

function App() {
  const audioRef = useRef(null);
  const hasStartedRef = useRef(false);
  const playPendingRef = useRef(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || playPendingRef.current) return;

    playPendingRef.current = true;
    audio.play().then(
      () => {
        playPendingRef.current = false;
        hasStartedRef.current = true;
        setIsPlaying(true);
      },
      () => {
        playPendingRef.current = false;
        setIsPlaying(false);
      },
    );
  }, []);

  useEffect(() => {
    playMusic();
  }, [playMusic]);

  function startAfterFirstInteraction(event) {
    if (
      !hasStartedRef.current &&
      !event.target.closest?.(".music-control")
    ) {
      playMusic();
    }
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio || playPendingRef.current) return;

    if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
    }
  }

  function goToChapter(index) {
    setChapterIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToNextChapter() {
    goToChapter((chapterIndex + 1) % chapters.length);
  }

  function goToPreviousChapter() {
    goToChapter(Math.max(0, chapterIndex - 1));
  }

  return (
    <div
      className="gift-app"
      onPointerDownCapture={startAfterFirstInteraction}
      onKeyDownCapture={startAfterFirstInteraction}
    >
      <AmbientPetals />
      <TouchPetalBurst />
      <audio
        ref={audioRef}
        className="audio"
        src={giftMusic}
        autoPlay
        loop
        preload="none"
        onPlay={() => {
          hasStartedRef.current = true;
          playPendingRef.current = false;
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        aria-label="Background music"
      />
      <MusicControl isPlaying={isPlaying} onToggle={toggleMusic} />

      <main className="main-content" id="gift">
        <div className="page-frame" key={chapters[chapterIndex].id}>
          <ChapterSection
            chapterIndex={chapterIndex}
            onNext={goToNextChapter}
            onPrevious={chapterIndex > 0 ? goToPreviousChapter : undefined}
          />
        </div>
      </main>

    </div>
  );
}

export default App;
