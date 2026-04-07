import React from "react";
// import FloatingLines from "./FloatingLines";
import Orb from "./Orb";
import HeroContent from "./HeroContent";

const handleAnimationComplete = () => {
  console.log("All letters have animated!");
};

const Hero = () => {
  return (
    <div className="bg-black h-screen w-screen relative">
      {/* <div>
        <FloatingLines
          enabledWaves={["top", "middle", "bottom"]}
          // Array - specify line count per wave; Number - same count for all waves
          lineCount={[10, 15, 20]}
          // Array - specify line distance per wave; Number - same distance for all waves
          lineDistance={[8, 6, 4]}
          bendRadius={5.0}
          bendStrength={-0.5}
          interactive={true}
          parallax={true}
        />
      </div> */}
      <div className="w-screen h-screen absolute z-0 ">
        <Orb
          hoverIntensity={0.5}
          rotateOnHover={true}
          hue={0}
          forceHoverState={false}
        />
      </div>
      <HeroContent />
    </div>
  );
};

export default Hero;
