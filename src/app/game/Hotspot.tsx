"use client";

import { MouseEvent } from "react";

type Props = {
  // Position within the 1512x982 frame, expressed as percentages.
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  interactive: boolean;
  label: string;
  onClick: () => void;
};

export default function Hotspot({
  leftPct,
  topPct,
  widthPct,
  heightPct,
  interactive,
  label,
  onClick,
}: Props) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (interactive) onClick();
  };

  return (
    <button
      type="button"
      aria-label={label}
      onClick={handleClick}
      className={`hotspot ${interactive ? "hotspot-interactive" : "pointer-events-none"}`}
      style={{
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
      }}
    />
  );
}
