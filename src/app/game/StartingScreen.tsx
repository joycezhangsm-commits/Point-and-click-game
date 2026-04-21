"use client";

type Props = {
  onStart: () => void;
};

export default function StartingScreen({ onStart }: Props) {
  return (
    <div
      onClick={onStart}
      className="flex-1 min-h-screen w-full flex flex-col items-center justify-center cursor-pointer select-none bg-neutral-900"
    >
      <div className="text-center text-neutral-100 text-2xl leading-relaxed px-8">
        <p>Mother has died in prison.</p>
        <p>The court has ordered the flat to be cleared.</p>
      </div>
      <p className="mt-6 text-amber-500 text-lg">Click anywhere to start.</p>
    </div>
  );
}
