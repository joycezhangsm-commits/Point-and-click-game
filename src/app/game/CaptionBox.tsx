type Props = {
  location: string;
  speaker: string;
  text: string;
};

// Positioning matches Figma frame coordinates (1512x982).
// Location label at x=31, y=754.
// Dark bottom band at x=0, y=793, w=1512, h=189.
// Caption rectangle at x=31, y=793, w=1451, h=162.
// Speaker "JJ" at x=52, y=814 (within rectangle).
// Body text at x=52, y=861 (within rectangle).

export default function CaptionBox({ location, speaker, text }: Props) {
  return (
    <>
      {/* Dark bottom band overlaying the image vignette */}
      <div
        className="absolute bg-neutral-900"
        style={{
          left: 0,
          top: `${(793 / 982) * 100}%`,
          width: "100%",
          height: `${(189 / 982) * 100}%`,
        }}
      />

      {/* Location label (sits just above the caption rectangle) */}
      <p
        className="absolute text-neutral-100 text-[clamp(0.7rem,1.4vw,1rem)]"
        style={{
          left: `${(31 / 1512) * 100}%`,
          top: `${(754 / 982) * 100}%`,
        }}
      >
        Location: {location}
      </p>

      {/* Caption rectangle */}
      <div
        className="absolute border border-neutral-500/70 rounded-sm"
        style={{
          left: `${(31 / 1512) * 100}%`,
          top: `${(793 / 982) * 100}%`,
          width: `${(1451 / 1512) * 100}%`,
          height: `${(162 / 982) * 100}%`,
        }}
      >
        <p
          className="absolute text-neutral-100 text-[clamp(0.7rem,1.4vw,1rem)]"
          style={{ left: `${(21 / 1451) * 100}%`, top: `${(21 / 162) * 100}%` }}
        >
          {speaker}
        </p>
        <p
          className="absolute text-neutral-100 text-[clamp(0.75rem,1.5vw,1.05rem)] leading-snug pr-12"
          style={{
            left: `${(21 / 1451) * 100}%`,
            top: `${(68 / 162) * 100}%`,
            right: `${(21 / 1451) * 100}%`,
          }}
        >
          {text}
        </p>
        <span
          className="absolute text-neutral-400"
          style={{ right: `${(21 / 1451) * 100}%`, bottom: `${(14 / 162) * 100}%` }}
        >
          &gt;
        </span>
      </div>
    </>
  );
}
