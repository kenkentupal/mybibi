import React from "react";

const petals = [
  { left: "7%", delay: "-7s", duration: "23s", size: "13px" },
  { left: "18%", delay: "-18s", duration: "27s", size: "10px" },
  { left: "31%", delay: "-12s", duration: "25s", size: "15px" },
  { left: "43%", delay: "-21s", duration: "29s", size: "11px" },
  { left: "56%", delay: "-4s", duration: "24s", size: "14px" },
  { left: "68%", delay: "-15s", duration: "28s", size: "9px" },
  { left: "81%", delay: "-10s", duration: "26s", size: "12px" },
  { left: "94%", delay: "-23s", duration: "30s", size: "10px" },
];

export function AmbientPetals() {
  return (
    <div className="ambient" aria-hidden="true">
      {petals.map((petal, index) => (
        <span
          className={`ambient__petal ambient__petal--${index % 4}`}
          key={petal.left}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: `calc(${petal.size} * 1.55)`,
          }}
        />
      ))}
      <span className="ambient__heart ambient__heart--one">♡</span>
      <span className="ambient__heart ambient__heart--two">✿</span>
    </div>
  );
}
