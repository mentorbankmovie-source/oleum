import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";

export const FPS = 25;
export const MAIN_FRAMES = 754; // public/main.mp4: 30.16s
export const OUTRO_FRAMES = 375; // public/outro.mp4: 15s info page

// Main ad followed by the info page ("안내페이지").
export const Final: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "white" }}>
      <Sequence durationInFrames={MAIN_FRAMES}>
        <OffthreadVideo src={staticFile("main.mp4")} />
      </Sequence>
      <Sequence from={MAIN_FRAMES} durationInFrames={OUTRO_FRAMES}>
        <OffthreadVideo src={staticFile("outro.mp4")} />
      </Sequence>
    </AbsoluteFill>
  );
};
