"use client";

import { useEffect, useState } from "react";
import { ACCENT } from "../accent";

const INTERVAL_MS = 2800;

export default function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <span
      key={index}
      style={{
        display: "inline-block",
        fontStyle: "italic",
        color: ACCENT,
        animation: `nb-word ${INTERVAL_MS / 1000}s ease-in-out both`,
      }}
    >
      {words[index]}
    </span>
  );
}
