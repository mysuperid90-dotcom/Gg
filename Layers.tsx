import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

export const BgMesh: React.FC<{ colors: readonly [string, string] | readonly string[] }> = ({ colors }) => {
  const frame = useCurrentFrame();
  const d1 = Math.sin(frame / 55) * 70;
  const d2 = Math.cos(frame / 70) * 60;
  return (
    <AbsoluteFill
      style={{ background: `linear-gradient(180deg, ${theme.colors.bg} 0%, ${theme.colors.bgAlt} 100%)` }}
    >
      <div
        style={{
          position: "absolute", width: 1500, height: 1500, borderRadius: "50%",
          top: -520 + d2, left: -420 + d1, filter: "blur(70px)",
          background: `radial-gradient(circle, ${colors[0]}AA, transparent 62%)`,
        }}
      />
      <div
        style={{
          position: "absolute", width: 1300, height: 1300, borderRadius: "50%",
          bottom: -560 - d2, right: -420 - d1, filter: "blur(80px)",
          background: `radial-gradient(circle, ${colors[1]}AA, transparent 65%)`,
        }}
      />
    </AbsoluteFill>
  );
};

// `time` is a virtual clock (frames) so a scene can slow the rain down.
export const Rain: React.FC<{ time: number; count?: number; opacity?: number }> = ({
  time, count = 70, opacity = 0.6,
}) => {
  const { height } = useVideoConfig();
  const span = height + 400;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity, overflow: "hidden" }}>
      {Array.from({ length: count }).map((_, i) => {
        const x = random(`rx${i}`) * 1200 - 60;
        const len = 50 + random(`rl${i}`) * 110;
        const sp = 22 + random(`rs${i}`) * 20;
        const off = random(`ro${i}`) * span;
        const y = ((time * sp + off) % span) - 200;
        const o = 0.15 + random(`ra${i}`) * 0.35;
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: x, top: y, width: 3, height: len, borderRadius: 2,
              opacity: o, transform: "rotate(10deg)",
              background: `linear-gradient(180deg, transparent, ${theme.colors.accent})`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ backgroundColor: theme.colors.hero, mixBlendMode: "soft-light", opacity: 0.14 }} />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.18), transparent 28%, transparent 72%, rgba(0,0,0,0.28))",
      }}
    />
  </AbsoluteFill>
);

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none", backgroundImage: noise, backgroundSize: "220px",
        backgroundPosition: `${(frame * 7) % 220}px ${(frame * 13) % 220}px`,
        opacity: 0.07, mixBlendMode: "overlay",
      }}
    />
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: "radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.42) 100%)",
    }}
  />
);

// 5-layer stack: bg mesh -> assets/graphics/type (children) -> grade -> grain -> vignette.
export const SceneShell: React.FC<
  React.PropsWithChildren<{ bg: React.ReactNode; exitSec?: number; fadeBg?: boolean }>
> = ({ bg, children, exitSec = 0.33, fadeBg = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const exitFrames = Math.round(exitSec * fps);
  const settle = interpolate(frame, [0, Math.round(fps * 0.6)], [1.06, 1], {
    easing: theme.ease.out, ...theme.clamp,
  });
  const exitP = interpolate(frame, [durationInFrames - exitFrames, durationInFrames - 1], [0, 1], {
    easing: theme.ease.in, ...theme.clamp,
  });
  return (
    <AbsoluteFill style={{ backgroundColor: theme.art.black }}>
      <AbsoluteFill style={{ transform: `scale(${settle})`, opacity: fadeBg ? 1 - exitP : 1 }}>{bg}</AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: 1 - exitP,
          transform: `translateY(${-exitP * 50}px) scale(${1 + exitP * 0.03})`,
          filter: `blur(${exitP * 8}px)`,
        }}
      >
        {children}
      </AbsoluteFill>
      <Grade />
      <Grain />
      <Vignette />
    </AbsoluteFill>
  );
};
