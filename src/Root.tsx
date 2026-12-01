import React from "react";
import { Composition } from "remotion";
import { Final, FPS, MAIN_FRAMES, OUTRO_FRAMES } from "./Final";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Final"
      component={Final}
      durationInFrames={MAIN_FRAMES + OUTRO_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
