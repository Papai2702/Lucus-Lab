import React from "react";
import LightRays from "./LightRays";
import SolutionTitle from "./SolutionTitle";
import SolutionCards from "./SolutionCards";

const Solution = () => {
  return (
    <div>
      <div style={{ width: "100%", position: "relative" }}className="h-[90vh]">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0}
          className="custom-rays"
          pulsating={false}
          fadeDistance={1}
          saturation={1}
        />
        <SolutionTitle />
      </div>
    </div>
  );
};

export default Solution;
