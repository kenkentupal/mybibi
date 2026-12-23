import React, { useEffect, useRef, useState } from "react";

const directions = [
  { x: 0, y: -1, rotation: -55 },
  { x: 0.7, y: -0.7, rotation: 40 },
  { x: 1, y: 0, rotation: 100 },
  { x: 0.7, y: 0.7, rotation: 160 },
  { x: 0, y: 1, rotation: 220 },
  { x: -0.7, y: 0.7, rotation: 280 },
  { x: -1, y: 0, rotation: 330 },
  { x: -0.7, y: -0.7, rotation: 385 },
];

export function TouchPetalBurst() {
  const [bursts, setBursts] = useState([]);
  const nextId = useRef(0);
  const timers = useRef(new Set());

  useEffect(() => {
    function createBurst(x, y) {
      const id = nextId.current++;
      setBursts((current) => [...current.slice(-2), { id, x, y }]);

      const timer = window.setTimeout(() => {
        setBursts((current) => current.filter((burst) => burst.id !== id));
        timers.current.delete(timer);
      }, 900);
      timers.current.add(timer);
    }

    function handlePointerDown(event) {
      if (
        event.pointerType !== "touch" ||
        !window.matchMedia("(max-width: 600px)").matches ||
        event.target.closest?.("[data-petal-burst]")
      ) {
        return;
      }

      createBurst(event.clientX, event.clientY);
    }

    function handlePetalBurst(event) {
      createBurst(event.detail.x, event.detail.y);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("gift:petal-burst", handlePetalBurst);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("gift:petal-burst", handlePetalBurst);
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current.clear();
    };
  }, []);

  return (
    <div className="touch-petal-burst" aria-hidden="true">
      {bursts.map((burst) => (
        <span className="touch-petal-burst__group" key={burst.id}>
          {directions.map((direction, index) => {
            const distance = index % 2 === 0 ? 34 : 43;

            return (
              <span
                className={`touch-petal-burst__petal touch-petal-burst__petal--${index % 2}`}
                key={index}
                style={{
                  left: `${burst.x}px`,
                  top: `${burst.y}px`,
                  "--burst-x": `${direction.x * distance}px`,
                  "--burst-y": `${direction.y * distance}px`,
                  "--burst-rotation": `${direction.rotation}deg`,
                  animationDelay: `${index * 18}ms`,
                }}
              />
            );
          })}
        </span>
      ))}
    </div>
  );
}
