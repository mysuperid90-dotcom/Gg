import React from "react";
import { Audio, Sequence, getRemotionEnvironment, staticFile } from "remotion";
import { PREVIEW_VOICEOVER, SFX_ENABLED } from "./config";

export type SfxName = "whoosh" | "swipe" | "pop" | "click" | "chime" | "ping" | "hit";

// `at` = the frame where the visual lands; the sound starts 3 frames earlier.
export const Sfx: React.FC<{ name: SfxName; at: number; volume?: number }> = ({ name, at, volume = 0.3 }) => {
  if (!SFX_ENABLED) return null;
  return (
    <Sequence from={Math.max(0, at - 3)} layout="none">
      <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
    </Sequence>
  );
};

// Studio preview only. Rendered MP4 never contains the voiceover.
export const PreviewAudio: React.FC = () => {
  const { isStudio } = getRemotionEnvironment();
  if (!PREVIEW_VOICEOVER || !isStudio) return null;
  return <Audio src={staticFile("voiceover.mp3")} volume={1} onError={() => undefined} />;
};
