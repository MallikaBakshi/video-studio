import React from "react";
import { Composition } from "remotion";

// information / explainer (long-form)
import { AgentExplainer } from "./information/AgentExplainer";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AgentExplainer"
      component={AgentExplainer}
      durationInFrames={971}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
