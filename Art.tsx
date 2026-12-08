import React from "react";
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

const draw = (p: number) => 1 - Math.min(1, Math.max(0, p));

export const UmbrellaDraw: React.FC<{ size: number; delay: number }> = ({ size, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.slow });
  const off = draw(p);
  return (
    <svg
      width={size} height={size * 0.95} viewBox="0 0 200 190"
      style={{ overflow: "visible", transform: `translateY(${Math.sin(frame / 28) * 6}px) rotate(${Math.sin(frame / 40) * 2}deg)` }}
    >
      <g fill="none" stroke={theme.colors.accent} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 85 Q100 -25 190 85 Q165 66 145 85 Q123 66 100 85 Q77 66 55 85 Q35 66 10 85 Z" pathLength={1} strokeDasharray={1} strokeDashoffset={off} />
        <path d="M100 85 V150 Q100 175 76 170" pathLength={1} strokeDasharray={1} strokeDashoffset={off} />
      </g>
    </svg>
  );
};

export const Person: React.FC<{
  shirt: string; long?: boolean; height: number; walk: number; kurta?: boolean;
}> = ({ shirt, long = false, height, walk, kurta = false }) => {
  const frame = useCurrentFrame();
  const swing = Math.sin(frame / 5) * 18 * walk;
  const bob = Math.abs(Math.sin(frame / 5)) * 6 * walk;
  const torsoEnd = kurta ? 215 : 170;
  return (
    <svg width={(height * 120) / 300} height={height} viewBox="0 0 120 300" style={{ overflow: "visible", transform: `translateY(${-bob}px)` }}>
      <g transform={`rotate(${swing} 60 170)`}>
        <rect x={50} y={168} width={14} height={104} rx={7} fill={theme.art.trousers} />
        <ellipse cx={58} cy={276} rx={14} ry={7} fill={theme.art.hair} />
      </g>
      <g transform={`rotate(${-swing} 60 170)`}>
        <rect x={58} y={168} width={14} height={104} rx={7} fill={theme.art.trousers} />
        <ellipse cx={68} cy={276} rx={14} ry={7} fill={theme.art.hair} />
      </g>
      {long ? <rect x={32} y={26} width={56} height={118} rx={26} fill={theme.art.hair} /> : null}
      <path d={`M32 84 Q60 66 88 84 L92 ${torsoEnd} L28 ${torsoEnd} Z`} fill={shirt} />
      <line x1={34} y1={88} x2={24 + swing * 0.2} y2={150} stroke={shirt} strokeWidth={13} strokeLinecap="round" />
      <line x1={86} y1={88} x2={96 - swing * 0.2} y2={150} stroke={shirt} strokeWidth={13} strokeLinecap="round" />
      <circle cx={24 + swing * 0.2} cy={154} r={7} fill={theme.art.skin} />
      <circle cx={96 - swing * 0.2} cy={154} r={7} fill={theme.art.skin} />
      <rect x={53} y={66} width={14} height={14} fill={theme.art.skin} />
      <circle cx={60} cy={46} r={22} fill={theme.art.skin} />
      <path d="M37 46 Q38 18 60 18 Q84 18 83 46 Q70 30 60 33 Q46 30 37 46 Z" fill={theme.art.hair} />
    </svg>
  );
};

export const UmbrellaWalker: React.FC<{ height: number; dome: string; walk?: number }> = ({ height, dome, walk = 1 }) => {
  const frame = useCurrentFrame();
  const swing = Math.sin(frame / 6) * 14 * walk;
  return (
    <svg width={(height * 120) / 260} height={height} viewBox="0 0 120 260" style={{ overflow: "visible" }}>
      <g transform={`rotate(${swing} 60 200)`}><rect x={44} y={198} width={12} height={54} rx={6} fill={theme.art.silhouette} /></g>
      <g transform={`rotate(${-swing} 60 200)`}><rect x={64} y={198} width={12} height={54} rx={6} fill={theme.art.silhouette} /></g>
      <path d="M38 118 Q60 108 82 118 L86 202 H34 Z" fill={theme.art.silhouette} />
      <circle cx={60} cy={100} r={14} fill={theme.art.silhouette} />
      <rect x={58} y={60} width={4} height={50} fill={theme.art.silhouette} />
      <path d="M5 70 Q60 -12 115 70 Q98 60 87 70 Q73 60 60 70 Q47 60 33 70 Q20 60 5 70 Z" fill={dome} />
    </svg>
  );
};

export const Building: React.FC = () => (
  <svg width={1080} height={760} viewBox="0 0 1080 760">
    <polygon points="40,200 540,20 1040,200" fill={theme.art.buildingDark} />
    <rect x={60} y={200} width={960} height={560} fill={theme.art.building} />
    <path d="M460 760 V470 Q540 400 620 470 V760 Z" fill={theme.art.buildingDark} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2, 3, 4, 5, 6, 7].map((c) => {
        if (c === 3 || c === 4) return null;
        const lit = random(`w${r}-${c}`) > 0.62;
        return (
          <rect key={`${r}-${c}`} x={100 + c * 115} y={250 + r * 160} width={70} height={100} rx={8}
            fill={lit ? theme.art.windowLit : theme.art.windowDark} opacity={lit ? 0.55 : 1} />
        );
      })
    )}
  </svg>
);

export const PuddleRipples: React.FC<{ points: { x: number; y: number }[] }> = ({ points }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {points.map((pt, i) => {
        const ph = (frame * 0.025 + i * 0.37) % 1;
        const e = interpolate(ph, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp });
        return (
          <div key={i} style={{
            position: "absolute", left: pt.x - e * 70, top: pt.y - e * 18, width: e * 140, height: e * 36,
            borderRadius: "50%", border: `2px solid ${theme.colors.accent}`, opacity: (1 - e) * 0.5,
          }} />
        );
      })}
    </>
  );
};

export const Ripples: React.FC<{ cx: number; cy: number; delay: number; count?: number; gap: number }> = ({
  cx, cy, delay, count = 5, gap,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const p = spring({ frame: frame - delay - i * gap, fps, config: theme.spring.slow });
        const r = interpolate(p, [0, 1], [60, 620 + i * 40]);
        return (
          <div key={i} style={{
            position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%",
            border: `2px solid ${theme.colors.text}`,
            opacity: interpolate(p, [0, 0.15, 1], [0, 0.35, 0.05], { easing: theme.ease.out, ...theme.clamp }),
          }} />
        );
      })}
    </>
  );
};

export const Globe: React.FC<{ size: number; delay: number; stopAt: number }> = ({ size, delay, stopAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const spin = interpolate(frame, [delay, stopAt], [0, 540], { easing: theme.ease.out, ...theme.clamp });
  const lats = [-55, -25, 0, 25, 55];
  return (
    <svg
      width={size} height={size} viewBox="-110 -110 220 220"
      style={{
        opacity: interpolate(enter, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp }),
        transform: `scale(${interpolate(enter, [0, 1], [0.7, 1])})`,
      }}
    >
      <g fill="none" stroke={theme.colors.text} strokeWidth={2.5}>
        <circle r={100} />
        {[0, 60, 120].map((k) => (
          <ellipse key={k} rx={Math.abs(Math.cos(((spin + k) * Math.PI) / 180)) * 100} ry={100} opacity={0.7} />
        ))}
        {lats.map((l) => (
          <ellipse key={l} cx={0} cy={100 * Math.sin((l * Math.PI) / 180)}
            rx={100 * Math.cos((l * Math.PI) / 180)} ry={100 * Math.cos((l * Math.PI) / 180) * 0.18} opacity={0.5} />
        ))}
      </g>
    </svg>
  );
};

export const Eye: React.FC<{ width: number; delay: number; blinkAt: number }> = ({ width, delay, blinkAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const fillO = interpolate(d, [0.55, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp });
  const lx = Math.sin(frame / 36) * 7;
  const ly = Math.cos(frame / 50) * 3;
  const blink = interpolate(frame, [blinkAt, blinkAt + 3, blinkAt + 8], [1, 0.08, 1], { easing: theme.ease.inOut, ...theme.clamp });
  const almond = "M20 100 Q150 5 280 100 Q150 195 20 100 Z";
  return (
    <svg width={width} height={(width * 200) / 300} viewBox="0 0 300 200" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="irisG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={theme.art.irisInner} />
          <stop offset="100%" stopColor={theme.art.irisOuter} />
        </radialGradient>
        <linearGradient id="lidG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={theme.art.lidShadow} />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </linearGradient>
        <clipPath id="almondC"><path d={almond} /></clipPath>
      </defs>
      <g transform={`translate(150 100) scale(1 ${blink}) translate(-150 -100)`}>
        <g opacity={fillO}>
          <path d={almond} fill={theme.art.sclera} />
          <g clipPath="url(#almondC)">
            <circle cx={150 + lx} cy={100 + ly} r={50} fill="url(#irisG)" />
            <circle cx={150 + lx} cy={100 + ly} r={22} fill={theme.art.pupil} />
            <circle cx={150 + lx - 14} cy={100 + ly - 16} r={9} fill={theme.colors.text} opacity={0.95} />
            <circle cx={150 + lx + 16} cy={100 + ly + 14} r={4} fill={theme.colors.text} opacity={0.6} />
            <rect x={0} y={0} width={300} height={80} fill="url(#lidG)" />
          </g>
        </g>
        <path d={almond} fill="none" stroke={theme.art.lash} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={draw(d)} />
        <path d="M20 100 Q150 5 280 100" fill="none" stroke={theme.art.lash} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(d)} />
      </g>
    </svg>
  );
};

export const Pulse: React.FC<{ width: number; delay: number; periodSec: number }> = ({ width, delay, periodSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = interpolate(frame, [delay, delay + Math.round(fps * 0.4)], [0, 1], { easing: theme.ease.out, ...theme.clamp });
  const loop = Math.round(periodSec * fps);
  const ph = (Math.max(0, frame - delay) % loop) / loop;
  const d = "M0 60 H250 L285 60 L310 15 L345 105 L372 60 H520 L545 60 L570 25 L595 95 L615 60 H800";
  return (
    <svg width={width} height={(width * 120) / 800} viewBox="0 0 800 120" style={{ opacity: enter }}>
      <path d={d} fill="none" stroke={theme.colors.accent} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.25} />
      <path d={d} fill="none" stroke={theme.colors.accent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"
        pathLength={1} strokeDasharray="0.25 1" strokeDashoffset={0.25 - ph * 1.25} />
    </svg>
  );
};

export const Phone: React.FC<{ enterDelay: number; ringAt: number }> = ({ enterDelay, ringAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - enterDelay, fps, config: theme.spring.smooth });
  const y = interpolate(enter, [0, 1], [420, 0]);
  const op = interpolate(enter, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp });
  const since = frame - ringAt;
  const shakeLen = Math.round(fps * 0.5);
  const shake = since >= 0 && since < shakeLen ? Math.sin(since * 2.4) * 10 * (1 - since / shakeLen) : 0;
  const card = spring({ frame: since, fps, config: theme.spring.bouncy });
  const cardY = interpolate(card, [0, 1], [-220, 0]);
  const cardO = interpolate(card, [0, 1], [0, 1], { easing: theme.ease.out, ...theme.clamp });
  const breathe = 1 + Math.sin(frame / 26) * 0.008;
  const shimmerX = ((frame * 5) % 520) - 100;
  return (
    <div
      style={{
        position: "absolute", left: 280, top: 560, width: 520, height: 1040, opacity: op,
        transform: `translate(${shake}px, ${y}px) scale(${breathe})`,
      }}
    >
      <div style={{ width: 520, height: 1040, borderRadius: 76, background: theme.art.phoneBody, padding: 14, boxSizing: "border-box", boxShadow: "0 60px 120px -30px rgba(0,0,0,0.7)" }}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 64, overflow: "hidden", background: `linear-gradient(180deg, ${theme.art.screenTop}, ${theme.art.screenBottom})` }}>
          <div style={{ position: "absolute", top: 22, left: 170, width: 150, height: 36, borderRadius: 18, background: theme.art.black }} />
          <div style={{ position: "absolute", top: 120, left: 150, width: 200, height: 64, borderRadius: 14, background: theme.art.barDim }} />
          <div style={{ position: "absolute", top: 196, left: 190, width: 120, height: 20, borderRadius: 10, background: theme.art.barDim }} />
          <div
            style={{
              position: "absolute", top: 290, left: 28, right: 28, height: 170, borderRadius: 36,
              background: theme.art.cardBg, border: `2px solid ${theme.colors.accent}`,
              opacity: cardO, transform: `translateY(${cardY}px)`, overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", left: 24, top: 40, width: 90, height: 90, borderRadius: 45, background: theme.art.barMid, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 56, color: theme.colors.text }}>
              ?
            </div>
            <div style={{ position: "absolute", left: 134, top: 48, width: 230, height: 22, borderRadius: 11, background: theme.art.barMid, filter: "blur(5px)" }} />
            <div style={{ position: "absolute", left: 134, top: 92, width: 160, height: 22, borderRadius: 11, background: theme.art.barDim, filter: "blur(5px)" }} />
            <div style={{ position: "absolute", top: 0, bottom: 0, left: shimmerX, width: 90, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)", transform: "skewX(-18deg)" }} />
          </div>
          <div style={{ position: "absolute", top: 490, left: 28, right: 28, height: 20, borderRadius: 10, background: theme.art.barDim }} />
          <div style={{ position: "absolute", top: 530, left: 28, width: 300, height: 20, borderRadius: 10, background: theme.art.barDim }} />
        </div>
      </div>
    </div>
  );
};
