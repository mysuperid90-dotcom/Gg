import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";
import { useT } from "./hooks";
import { BgMesh, Rain, SceneShell } from "./Layers";
import { Chip, Entrance, WordReveal } from "./Text";
import { Building, Person, PuddleRipples, UmbrellaWalker } from "./Art";
import { Sfx } from "./Sfx";

const FEET = 1330;
const FIG_H = 400;

export const SceneCampus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useT();

  const ax = interpolate(frame, [0, t(3)], [-150, 330], { easing: theme.ease.inOut, ...theme.clamp });
  const walk = interpolate(frame, [t(2.3), t(3.2)], [1, 0], { easing: theme.ease.out, ...theme.clamp });
  const mayaIn = spring({ frame: frame - t(2.3), fps, config: theme.spring.smooth });
  const mayaX = 800;
  const headY = FEET - FIG_H + 64;
  const gaze = spring({ frame: frame - t(3), fps, config: theme.spring.slow });
  const glow = 1 + Math.sin(frame / 14) * 0.06;

  const pan = interpolate(frame, [0, t(5.5)], [0, -90], { easing: theme.ease.inOut, ...theme.clamp });
  const walkers = [0, 1, 2, 3, 4].map((i) => ({
    x: ((i * 330 + frame * (1.2 + i * 0.15)) % 1700) - 300,
    dome: theme.art.umbrellas[i],
    h: 250 + (i % 2) * 20,
  }));

  return (
    <SceneShell
      bg={
        <>
          <BgMesh colors={theme.colors.mesh.rain} />
          <div style={{ position: "absolute", left: 0, top: 360, transform: `translateX(${pan * 0.3}px)` }}>
            <Building />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1120, bottom: 0, background: `linear-gradient(180deg, ${theme.art.ground}, ${theme.art.black})` }} />
          <PuddleRipples points={[{ x: 200, y: 1400 }, { x: 560, y: 1460 }, { x: 900, y: 1390 }, { x: 420, y: 1520 }]} />
          {walkers.map((w, i) => (
            <div key={i} style={{ position: "absolute", left: w.x, top: 1250 - w.h }}>
              <UmbrellaWalker height={w.h} dome={w.dome} />
            </div>
          ))}
          <Rain time={frame} count={80} opacity={0.55} />
        </>
      }
    >
      <Sfx name="swipe" at={0} volume={0.28} />
      <Sfx name="pop" at={t(1.3)} volume={0.25} />
      <Sfx name="chime" at={t(2.4)} volume={0.3} />

      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center" }}>
        <Entrance delay={t(0.15)}>
          <div style={{ fontFamily: theme.fonts.display, fontSize: 72, fontWeight: 700, lineHeight: theme.type.lineHeight, letterSpacing: 0, color: theme.colors.text }}>
            বৃষ্টিভেজা কলেজ
          </div>
        </Entrance>
      </div>

      <div style={{ position: "absolute", left: ax - (FIG_H * 120) / 300 / 2, top: FEET - FIG_H }}>
        <Person shirt={theme.art.ariyanShirt} height={FIG_H} walk={walk} />
      </div>
      <div style={{ position: "absolute", left: ax, top: FEET - FIG_H - 100, transform: "translateX(-50%)" }}>
        <Chip label="আরিয়ান" delay={t(1.3)} />
      </div>

      <div
        style={{
          position: "absolute", left: mayaX - 300, top: FEET - FIG_H / 2 - 300, width: 600, height: 600, borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.colors.glow}, transparent 65%)`,
          opacity: interpolate(mayaIn, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp }),
          transform: `scale(${glow})`,
        }}
      />
      <div
        style={{
          position: "absolute", left: mayaX - (FIG_H * 120) / 300 / 2, top: FEET - FIG_H,
          opacity: interpolate(mayaIn, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp }),
          transform: `translateY(${interpolate(mayaIn, [0, 1], [40, 0])}px) scale(${interpolate(mayaIn, [0, 1], [0.94, 1])})`,
        }}
      >
        <Person shirt={theme.art.mayaKurta} height={FIG_H} walk={0} long kurta />
      </div>
      <div style={{ position: "absolute", left: mayaX, top: FEET - FIG_H - 100, transform: "translateX(-50%)" }}>
        <Chip label="মায়া" delay={t(2.4)} color={theme.colors.hero} />
      </div>

      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <path
          d={`M${ax + 40} ${headY} Q${(ax + mayaX) / 2} ${headY - 90} ${mayaX - 40} ${headY}`}
          fill="none" stroke={theme.colors.accent} strokeWidth={3} strokeLinecap="round"
          pathLength={1} strokeDasharray={1}
          strokeDashoffset={1 - Math.min(1, Math.max(0, gaze))} opacity={0.7}
        />
      </svg>

      <div style={{ position: "absolute", left: 60, right: 60, top: 1480, display: "flex", justifyContent: "center" }}>
        <WordReveal text="প্রথম মায়াকে দেখেছিল আরিয়ান" size={80} delay={t(1.6)} per={t(0.5)} heroColor={theme.colors.accent} hero={[1]} />
      </div>
    </SceneShell>
  );
};
