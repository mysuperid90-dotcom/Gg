import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";
import { useT } from "./hooks";
import { BgMesh, Rain, SceneShell } from "./Layers";
import { Chip, WordReveal } from "./Text";
import { UmbrellaDraw } from "./Art";
import { Sfx } from "./Sfx";

export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useT();
  const breathe = 1 + Math.sin(frame / 40) * 0.008;
  const line = spring({ frame: frame - t(2.3), fps, config: theme.spring.smooth });
  return (
    <SceneShell bg={<><BgMesh colors={theme.colors.mesh.night} /><Rain time={frame} count={70} opacity={0.5} /></>}>
      <Sfx name="pop" at={t(0.1)} volume={0.25} />
      <Sfx name="whoosh" at={t(0.75)} volume={0.28} />
      <Sfx name="click" at={t(1.75)} volume={0.25} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center" }}>
        <Chip label="পর্ব ১ — প্রথম দেখা" delay={t(0.05)} />
      </div>
      <div
        style={{
          position: "absolute", left: 60, right: 60, top: 640, display: "flex", flexDirection: "column",
          alignItems: "center", gap: 28, transform: `scale(${breathe})`,
        }}
      >
        <WordReveal text="কিছু মানুষের সঙ্গে" size={64} weight={500} color={theme.colors.textDim} delay={t(0.25)} per={3} />
        <WordReveal text="প্রথম দেখাটাই" size={150} delay={t(0.75)} per={4} />
        <WordReveal text="জীবন বদলে দেয়" size={138} delay={t(1.5)} per={5} hero={[1]} />
      </div>
      <div
        style={{
          position: "absolute", left: 360, top: 1230, width: 360, height: 6, borderRadius: 3,
          background: theme.colors.accent, transformOrigin: "center",
          transform: `scaleX(${interpolate(line, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp })})`,
        }}
      />
      <div style={{ position: "absolute", left: 370, top: 1330 }}>
        <UmbrellaDraw size={340} delay={t(1.2)} />
      </div>
    </SceneShell>
  );
};
