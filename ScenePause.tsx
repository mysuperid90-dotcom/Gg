import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "./theme";
import { useT } from "./hooks";
import { BgMesh, Rain, SceneShell } from "./Layers";
import { Entrance, WordReveal } from "./Text";
import { Globe, Ripples } from "./Art";
import { Sfx } from "./Sfx";

export const ScenePause: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useT();
  // Rain slows to almost nothing: "his world stopped".
  const vt = interpolate(frame, [0, t(1.7), t(4.5)], [0, 30, 36], { easing: theme.ease.out, ...theme.clamp });
  const breathe = 1 + Math.sin(frame / 34) * 0.012;
  return (
    <SceneShell bg={<><BgMesh colors={theme.colors.mesh.dream} /><Rain time={vt} count={60} opacity={0.4} /></>}>
      <Sfx name="swipe" at={0} volume={0.28} />
      <Sfx name="whoosh" at={t(0.3)} volume={0.26} />
      <Sfx name="click" at={t(1.7)} volume={0.25} />
      <Ripples cx={540} cy={770} delay={t(0.2)} gap={t(0.2)} count={5} />
      <div style={{ position: "absolute", left: 330, top: 560, transform: `scale(${breathe})` }}>
        <Globe size={420} delay={t(0.1)} stopAt={t(1.7)} />
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 1090, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <Entrance delay={t(0.3)}>
          <WordReveal text="এক মুহূর্তের জন্য" size={64} weight={500} color={theme.colors.textDim} delay={t(0.3)} per={3} />
        </Entrance>
        <WordReveal text="থেমে গিয়েছিল" size={128} delay={t(0.9)} per={4} />
        <WordReveal text="তার পৃথিবী" size={150} delay={t(1.5)} per={5} hero={[1]} />
      </div>
    </SceneShell>
  );
};
