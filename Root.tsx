import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";
import { DURATION_SEC, FPS, HEIGHT, WIDTH } from "./config";

export const RemotionRoot: React.FC = () => (
  <Composition id="Main" component={Main} durationInFrames={DURATION_SEC * FPS} fps={FPS} width={WIDTH} height={HEIGHT} />
);
