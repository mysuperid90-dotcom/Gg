import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { theme } from "./theme";
import { timeline } from "./timeline";
import { PreviewAudio } from "./Sfx";
import { SceneHook } from "./SceneHook";
import { SceneCampus } from "./SceneCampus";
import { ScenePause } from "./ScenePause";
import { SceneSmile } from "./SceneSmile";
import { ScenePhone } from "./ScenePhone";
import { SceneWarning } from "./SceneWarning";

const scenes: Record<(typeof timeline)[number]["id"], React.FC> = {
  hook: SceneHook,
  campus: SceneCampus,
  pause: ScenePause,
  smile: SceneSmile,
  phone: ScenePhone,
  warning: SceneWarning,
};

export const Main: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: theme.art.black }}>
      <PreviewAudio />
      {timeline.map((s) => {
        const Scene = scenes[s.id];
        const from = Math.round(s.from * fps);
        const dur = Math.round(s.to * fps) - from;
        return (
          <Sequence key={s.id} from={from} durationInFrames={dur} name={s.id}>
            <Scene />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
