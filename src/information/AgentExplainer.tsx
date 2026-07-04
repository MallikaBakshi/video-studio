import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Audio } from "@remotion/media";
import { Scene1 } from "./Scene1";
import { Scene2 } from "./Scene2";
import { Scene3 } from "./Scene3";
import { Scene4 } from "./Scene4";
import { Scene5 } from "./Scene5";

// Scene durations matched to voiceover audio lengths + 5-frame buffer
// Audio: 181 + 194 + 225 + 178 + 211 = 989 frames
// With buffer: 186 + 200 + 230 + 185 + 218 = 1019 frames
// Transitions: 12 × 4 = 48
// Total: 1019 - 48 = 971 frames ≈ 32.4s
const TRANSITION_FRAMES = 12;

const SCENE_DURATIONS = [186, 200, 230, 185, 218];

const transition = (
  <TransitionSeries.Transition
    presentation={fade()}
    timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
  />
);

const scenes = [Scene1, Scene2, Scene3, Scene4, Scene5];

// Compute start frames for audio (accounting for transitions)
const sceneStartFrames: number[] = [];
let runningStart = 0;
for (let i = 0; i < SCENE_DURATIONS.length; i++) {
  sceneStartFrames.push(runningStart);
  if (i < SCENE_DURATIONS.length - 1) {
    runningStart += SCENE_DURATIONS[i] - TRANSITION_FRAMES;
  }
}

export const AgentExplainer: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Visual scenes with transitions */}
      <TransitionSeries>
        {scenes.map((SceneComp, i) => (
          <React.Fragment key={i}>
            {i > 0 && transition}
            <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS[i]}>
              <SceneComp />
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}
      </TransitionSeries>

      {/* Voiceover audio — one per scene, delayed to match scene start */}
      {[1, 2, 3, 4, 5].map((num, i) => (
        <Sequence key={`vo-${num}`} from={sceneStartFrames[i]} premountFor={30}>
          <Audio
            src={staticFile(`audio/scene${num}.mp3`)}
            volume={0.95}
          />
        </Sequence>
      ))}

      {/* Background music — full duration, low volume */}
      <Audio
        src={staticFile("audio/bg-music.mp3")}
        volume={0.08}
        loop
      />
    </AbsoluteFill>
  );
};
