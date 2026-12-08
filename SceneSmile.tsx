import React from "react";
import { random, useCurrentFrame } from "remotion";
import { theme } from "./theme";
import { useT } from "./hooks";
import { BgMesh, SceneShell } from "./Layers";
import { Entrance, WordReveal } from "./Text";
import { Eye, Pulse } from "./Art";
import { Sfx } from "./Sfx";

export const SceneSmile: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const zoom = 1 + (frame / t(5.5)) * 0.08;
  const bokeh = Array.from({ length: 9 }).map((_, i) => ({
    x: random(`bx${i}`) * 1080,
    y: random(`by${i}`) * 1500 + 150,
    r: 70 + random(`br${i}`) * 110,
    c: i % 2 === 0 ? theme.colors.hero : theme.colors.accent,
    s: 0.5 + random(`bs${i}`),
  }));
  return (
    <SceneShell
      bg={
        <>
          <BgMesh colors={theme.colors.mesh.warm} />
          {bokeh.map((b, i) => (
            <div
              key={i}
              style={{
                position: "absolute", left: b.x - b.r + Math.sin(frame / (40 * b.s) + i) * 30,
                top: b.y - b.r + Math.cos(frame / (55 * b.s) + i) * 24, width: b.r * 2, height: b.r * 2,
                borderRadius: "50%", background: `radial-gradient(circle, ${b.c}, transparent 70%)`,
                opacity: 0.14, filter: "blur(18px)",
              }}
            />
          ))}
        </>
      }
    >
      <Sfx name="swipe" at={0} volume={0.28} />
      <Sfx name="pop" at={t(0.2)} volume={0.25} />
      <Sfx name="whoosh" at={t(1.4)} volume={0.26} />
      <Sfx name="click" at={t(2.6)} volume={0.25} />
      <div style={{ position: "absolute", left: 160, top: 500, transform: `scale(${zoom})` }}>
        <Eye width={760} delay={t(0.1)} blinkAt={t(3.3)} />
      </div>
      <div style={{ position: "absolute", left: 140, top: 1000 }}>
        <Pulse width={800} delay={t(0.9)} periodSec={1.4} />
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 1190, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <Entrance delay={t(1.2)}>
          <WordReveal text="মেয়েটির হাসি" size={72} weight={500} color={theme.colors.textDim} delay={t(1.2)} per={4} />
        </Entrance>
        <WordReveal text="অদ্ভুত এক অনুভূতি" size={112} delay={t(1.9)} per={5} hero={[2]} />
      </div>
    </SceneShell>
  );
};
