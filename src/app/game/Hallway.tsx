"use client";

import Image from "next/image";
import CaptionBox from "./CaptionBox";
import Hotspot from "./Hotspot";

type Clue = "door" | "skateboard" | "tile";

type Props = {
  dialog: 0 | 1 | 2;
  activeClue: Clue | null;
  onAdvanceDialog: () => void;
  onSelectClue: (clue: Clue) => void;
};

const DIALOG_LINES: Record<0 | 1 | 2, string> = {
  0: "I could always hear them yelling, even through the door.",
  1: "WJ never noticed though. He has always been a deep sleeper.",
  2: "",
};

const CLUE_TEXT: Record<Clue, string> = {
  door: "Wu Jie lives right across the hall.",
  skateboard:
    "I remember we used to play with this so often, Wei Jie sucked at it though, I remember he fell and cut open his knee so bad",
  tile: "…",
};

// Hotspot rects in the 1512x982 frame coordinate space (from Figma vectors).
const HOTSPOTS: Array<{
  clue: Clue;
  label: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}> = [
  {
    clue: "door",
    label: "Door",
    leftPct: (620 / 1512) * 100,
    topPct: (29 / 982) * 100,
    widthPct: (189 / 1512) * 100,
    heightPct: (440 / 982) * 100,
  },
  {
    clue: "skateboard",
    label: "Skateboard",
    leftPct: (802 / 1512) * 100,
    topPct: (531 / 982) * 100,
    widthPct: (145 / 1512) * 100,
    heightPct: (81 / 982) * 100,
  },
  {
    clue: "tile",
    label: "Broken tile",
    leftPct: (701.5 / 1512) * 100,
    topPct: (597.5 / 982) * 100,
    widthPct: (135.5 / 1512) * 100,
    heightPct: (105 / 982) * 100,
  },
];

export default function Hallway({
  dialog,
  activeClue,
  onAdvanceDialog,
  onSelectClue,
}: Props) {
  const interactive = dialog === 2;

  const captionText =
    dialog < 2
      ? DIALOG_LINES[dialog]
      : activeClue
        ? CLUE_TEXT[activeClue]
        : "";

  return (
    <div
      onClick={() => {
        if (!interactive) onAdvanceDialog();
      }}
      className="flex-1 min-h-screen w-full flex items-center justify-center bg-neutral-900 select-none"
    >
      <div
        className="relative w-full max-w-[1512px] aspect-[1512/982]"
        style={{ cursor: interactive ? "default" : "pointer" }}
      >
        {/* Hallway background image (sits at x 52..1461, y 0..793 within the frame) */}
        <div
          className="absolute"
          style={{
            left: `${(52 / 1512) * 100}%`,
            top: "0%",
            width: `${(1409 / 1512) * 100}%`,
            height: `${(793 / 982) * 100}%`,
          }}
        >
          <Image
            src="/hallway.png"
            alt="Hallway"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        {/* Hotspots positioned in the 1512x982 coordinate space */}
        {HOTSPOTS.map((h) => (
          <Hotspot
            key={h.clue}
            leftPct={h.leftPct}
            topPct={h.topPct}
            widthPct={h.widthPct}
            heightPct={h.heightPct}
            interactive={interactive}
            label={h.label}
            onClick={() => onSelectClue(h.clue)}
          />
        ))}

        <CaptionBox location="Hallway" speaker="JJ" text={captionText} />
      </div>
    </div>
  );
}
