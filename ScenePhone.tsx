import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "./theme";
import { useT } from "./hooks";
import { BgMesh, SceneShell } from "./Layers";
import { WordReveal } from "./Text";
import { Phone } from "./Art";
import { Sfx } from "./Sfx";

export const ScenePhone: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const ring = t(1.5);
  const glowO = interpolate(frame, [ring, ring + t(0.4)], [0.12, 0.4], { easing: theme.ease.out, ...theme.clamp });
  return (
    <SceneShell
      bg={
        <>
          <BgMesh colors={theme.colors.mesh.dark} />
          <div
            style={{
              position: "absolute", left: 90, top: 520, width: 900, height: 1100, borderRadius: "50%",
              background: `radial-gradient(circle, ${theme.colors.accent}, transparent 62%)`,
              opacity: glowO * (1 + Math.sin(frame / 18) * 0.08), filter: "blur(40px)",
            }}
          />
        </>
      }
    >
      <Sfx name="swipe" at={0} volume={0.25} />
      <Sfx name="whoosh" at={t(0.2)} volume={0.26} />
      <Sfx name="pop" at={t(0.5)} volume={0.25} />
      <Sfx name="ping" at={ring} volume={0.3} />
      <div style={{ position: "absolute", left: 40, right: 40, top: 270, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <WordReveal text="সেদিন রাতেই" size={64} weight={500} color={theme.colors.textDim} delay={t(0.2)} per={4} />
        <WordReveal text="রহস্যময় মেসেজ" size={116} delay={t(0.5)} per={5} hero={[0]} />
      </div>
      <Phone enterDelay={t(0.3)} ringAt={ring} />
    </SceneShell>
  );
};
