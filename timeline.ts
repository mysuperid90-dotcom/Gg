// Scene boundaries in seconds (from the 3 script cues: 0-10 / 10-20 / 20-30).
// Replace with exact SRT / ElevenLabs timestamps to fine-tune.
export const timeline = [
  { id: "hook", from: 0, to: 4.5 },
  { id: "campus", from: 4.5, to: 10 },
  { id: "pause", from: 10, to: 14.5 },
  { id: "smile", from: 14.5, to: 20 },
  { id: "phone", from: 20, to: 24.5 },
  { id: "warning", from: 24.5, to: 30 },
] as const;
