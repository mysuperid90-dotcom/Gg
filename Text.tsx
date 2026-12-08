import React from "react";
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

export const Entrance: React.FC<React.PropsWithChildren<{ delay?: number; y?: number }>> = ({
  delay = 0, y = 40, children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  return (
    <div
      style={{
        opacity: interpolate(p, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp }),
        transform: `translateY(${interpolate(p, [0, 1], [y, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
      }}
    >
      {children}
    </div>
  );
};

type WordProps = {
  text: string;
  size: number;
  delay?: number;
  per?: number;
  weight?: 500 | 700;
  color?: string;
  hero?: number[];
  heroColor?: string;
};

// Bengali-safe: animates whole words only (split on spaces), never characters.
export const WordReveal: React.FC<WordProps> = ({
  text, size, delay = 0, per = 3, weight = 700, color = theme.colors.text,
  hero = [], heroColor = theme.colors.hero,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div
      style={{
        display: "flex", flexWrap: "wrap", justifyContent: "center",
        columnGap: Math.round(size * 0.3), rowGap: Math.round(size * 0.08),
        fontFamily: theme.fonts.display, fontSize: size, fontWeight: weight,
        lineHeight: theme.type.lineHeight, letterSpacing: 0, color, textAlign: "center",
      }}
    >
      {words.map((w, i) => {
        const start = frame - delay - i * per;
        const p = spring({ frame: start, fps, config: theme.spring.snappy });
        const sweep = spring({ frame: start - 5, fps, config: theme.spring.smooth });
        const isHero = hero.includes(i);
        return (
          <span
            key={i}
            style={{
              position: "relative", display: "inline-block",
              opacity: interpolate(p, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp }),
              transform: `translateY(${interpolate(p, [0, 1], [44, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`,
              filter: `blur(${interpolate(p, [0, 1], [10, 0], { easing: theme.ease.out, ...theme.clamp })}px)`,
              color: isHero ? heroColor : color,
              textShadow: isHero ? `0 0 40px ${heroColor}88` : undefined,
            }}
          >
            {isHero ? (
              <span
                style={{
                  position: "absolute", left: -10, right: -10, bottom: Math.round(size * 0.1),
                  height: Math.max(6, Math.round(size * 0.07)), borderRadius: 8,
                  background: heroColor, opacity: 0.35, transformOrigin: "left center",
                  transform: `scaleX(${interpolate(sweep, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp })})`,
                }}
              />
            ) : null}
            {w}
          </span>
        );
      })}
    </div>
  );
};

export const Chip: React.FC<{ label: string; delay: number; size?: number; color?: string }> = ({
  label, delay, size = 44, color = theme.colors.accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.bouncy });
  return (
    <div
      style={{
        opacity: interpolate(p, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp }),
        transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        padding: "10px 30px", borderRadius: 999, border: `2px solid ${color}`,
        background: theme.art.chipBg, color: theme.colors.text,
        fontFamily: theme.fonts.display, fontSize: size, fontWeight: 500,
        lineHeight: theme.type.lineHeight, letterSpacing: 0, whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};

// Whole-word glitch (RGB split) for the hook line. No per-character animation.
export const GlitchWord: React.FC<{ text: string; size: number; delay: number }> = ({ text, size, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - delay;
  const p = spring({ frame: local, fps, config: theme.spring.bouncy });
  const glitching = local >= 0 && local < Math.round(fps * 0.45);
  const jx = glitching ? (random(`gx${local}`) - 0.5) * 44 : 0;
  const jy = glitching ? (random(`gy${local}`) - 0.5) * 12 : 0;
  const settleShake =
    local > 0 ? Math.sin(frame * 1.7) * 1.6 * Math.max(0, 1 - local / (fps * 1.5)) : 0;
  const base: React.CSSProperties = {
    fontFamily: theme.fonts.display, fontSize: size, fontWeight: 700,
    lineHeight: theme.type.lineHeight, letterSpacing: 0, whiteSpace: "nowrap",
  };
  return (
    <div
      style={{
        position: "relative",
        opacity: interpolate(p, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp }),
        transform: `translateX(${settleShake}px) scale(${interpolate(p, [0, 1], [1.18, 1])})`,
      }}
    >
      {glitching ? (
        <div style={{ ...base, position: "absolute", left: -jx, top: -jy, color: theme.colors.accent, opacity: 0.75 }}>
          {text}
        </div>
      ) : null}
      {glitching ? (
        <div style={{ ...base, position: "absolute", left: jx, top: jy, color: theme.colors.text, opacity: 0.5 }}>
          {text}
        </div>
      ) : null}
      <div style={{ ...base, position: "relative", color: theme.colors.hero, textShadow: `0 0 60px ${theme.colors.glow}, 0 0 120px ${theme.colors.glow}` }}>
        {text}
      </div>
    </div>
  );
};
