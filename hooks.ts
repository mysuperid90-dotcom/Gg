import { useVideoConfig } from "remotion";

// seconds -> frames, always derived from the composition fps
export const useT = () => {
  const { fps } = useVideoConfig();
  return (sec: number) => Math.round(sec * fps);
};
