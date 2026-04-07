import React from "react";
import Threads from "./Threads";
import ShinyText from "./ShinyText";
import GradientText from "./GradientText";

const ProbSolved = () => {
  return (
    <div className="bg-black h-fit w-screen">
      <div
        style={{ width: "100%", height: "480px", position: "relative" }}
        className="relative text-center"
      >
        <Threads amplitude={1} distance={0} enableMouseInteraction />
        <ShinyText
          text="✨ PROBLEM CLOSE:"
          className="absolute top-0 left-1/2 translate-x-[-50%] text-4xl font-bold text-gray-600"
          speed={2}
          delay={0}
          color="#b5b5b5"
          shineColor="#ffffff"
          spread={120}
          direction="left"
          yoyo={false}
          pauseOnHover={false}
          disabled={false}
        />
        <GradientText
          colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
          animationSpeed={8}
          showBorder={false}
          position="absolute"
          className="absolute top-0 text-gray-600  min-w-2/3 p-4 left-1/2 translate-x-[-50%] mt-22 m-auto  text-4xl font-extralight text-center"
        >
          You know you need to reply faster. You want to scale{" "}
          <span className="font-semibold text-slate-400"> without hiring chaos.</span> But every existing solution is
          <span className="font-light text-slate-500"> either too expensive, too slow, or too complicated.</span>
        </GradientText>
      </div>
    </div>
  );
};

export default ProbSolved;
