import React, { useEffect, useState } from "react";

function getSlidesPerView(itemCount) {
  if (window.matchMedia("(max-width: 600px)").matches) return 1;
  if (itemCount <= 3 || window.matchMedia("(max-width: 900px)").matches) {
    return 2;
  }
  return 3;
}

function groupItems(items, groupSize) {
  const groups = [];

  for (let index = 0; index < items.length; index += groupSize) {
    groups.push(items.slice(index, index + groupSize));
  }

  return groups;
}

export function MediaGallery({ items, label }) {
  const [slidesPerView, setSlidesPerView] = useState(() =>
    getSlidesPerView(items.length),
  );
  const [currentSlide, setCurrentSlide] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const pages = groupItems(items, slidesPerView);
  const extendedPages = [pages[pages.length - 1], ...pages, pages[0]];
  const pageCount = pages.length;
  const displayedPage = ((currentSlide - 1 + pageCount) % pageCount) + 1;

  useEffect(() => {
    function updateSlidesPerView() {
      setSlidesPerView(getSlidesPerView(items.length));
    }

    window.addEventListener("resize", updateSlidesPerView);
    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, [items.length]);

  useEffect(() => {
    setCurrentSlide(1);
    setIsResetting(true);
    const frame = window.requestAnimationFrame(() => setIsResetting(false));
    return () => window.cancelAnimationFrame(frame);
  }, [slidesPerView]);

  useEffect(() => {
    if (
      isPaused ||
      pageCount < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setCurrentSlide((current) => current + 1);
      }
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isPaused, pageCount]);

  function handleTransitionEnd(event) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") {
      return;
    }

    if (currentSlide === pageCount + 1 || currentSlide === 0) {
      setIsResetting(true);
      setCurrentSlide(currentSlide === 0 ? pageCount : 1);
      window.requestAnimationFrame(() => setIsResetting(false));
    }
  }

  function goToNext() {
    setCurrentSlide((current) => (current > pageCount ? 1 : current + 1));
  }

  function goToPrevious() {
    setCurrentSlide((current) => (current < 1 ? pageCount : current - 1));
  }

  function resumeAfterBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsPaused(false);
    }
  }

  return (
    <section
        className="gallery"
        role="region"
        aria-label={label}
        aria-roledescription="carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={resumeAfterBlur}
      >
        <div className="gallery__viewport">
          <div
            className={`gallery__track${isResetting ? " is-resetting" : ""}`}
            style={{ transform: `translate3d(-${currentSlide * 100}%, 0, 0)` }}
            onTransitionEnd={handleTransitionEnd}
            aria-live="off"
          >
            {extendedPages.map((page, pageIndex) => {
              const isClone = pageIndex === 0 || pageIndex === extendedPages.length - 1;
              const isActive = pageIndex === currentSlide;

              return (
                <div
                  className={`gallery__page${page.length < slidesPerView ? " is-partial" : ""}`}
                  key={`page-${pageIndex}`}
                  style={{ "--gallery-columns": slidesPerView }}
                  role="group"
                  aria-label={`Slide ${((pageIndex - 1 + pageCount) % pageCount) + 1} of ${pageCount}`}
                  aria-hidden={isClone || !isActive}
                >
                  {page.map((item) => (
                    <figure className="gallery__item" key={item.src}>
                      {item.type === "video" ? (
                        <video
                          className="gallery__video"
                          src={item.src}
                          controls
                          preload="metadata"
                          aria-label={item.alt}
                          tabIndex={isActive && !isClone ? 0 : -1}
                        />
                      ) : (
                        <div className="gallery__image-frame">
                          <img
                            className="gallery__image"
                            src={item.src}
                            alt={item.alt}
                            loading="lazy"
                            decoding="async"
                          />
                          {item.label && (
                            <span className="gallery__badge">{item.label}</span>
                          )}
                        </div>
                      )}
                      <figcaption className="sr-only">
                        {item.type === "video" ? "Video" : "Photo"}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <div className="gallery__controls">
          <button
            className="gallery__arrow"
            type="button"
            onClick={goToPrevious}
            aria-label="Previous group of photos"
          >
            <span aria-hidden="true">←</span>
          </button>
          <span className="gallery__count" aria-live="off">
            {String(displayedPage).padStart(2, "0")}
            <span aria-hidden="true"> / </span>
            {String(pageCount).padStart(2, "0")}
          </span>
          <button
            className="gallery__arrow"
            type="button"
            onClick={goToNext}
            aria-label="Next group of photos"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
  );
}
