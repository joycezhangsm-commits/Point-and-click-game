"use client";

import { useState } from "react";
import StartingScreen from "./StartingScreen";
import Hallway from "./Hallway";

type Scene =
  | { kind: "start" }
  | {
      kind: "hallway";
      dialog: 0 | 1 | 2;
      activeClue: null | "door" | "skateboard" | "tile";
    };

export default function Game() {
  const [scene, setScene] = useState<Scene>({ kind: "start" });

  if (scene.kind === "start") {
    return (
      <StartingScreen
        onStart={() =>
          setScene({ kind: "hallway", dialog: 0, activeClue: null })
        }
      />
    );
  }

  return (
    <Hallway
      dialog={scene.dialog}
      activeClue={scene.activeClue}
      onAdvanceDialog={() => {
        if (scene.dialog === 0) {
          setScene({ ...scene, dialog: 1 });
        } else if (scene.dialog === 1) {
          setScene({ ...scene, dialog: 2 });
        }
      }}
      onSelectClue={(clue) => setScene({ ...scene, activeClue: clue })}
    />
  );
}
