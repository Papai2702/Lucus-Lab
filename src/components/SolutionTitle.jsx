import React from "react";
import SpotlightCard from "./SpotlightCard";
import StarBorder from "./StarBorder";
import SolutionCards from "./SolutionCards";

const SolutionTitle = () => {
  return (
    <div className="w-full h-fit absolute top-0 left-1/2 -translate-x-1/2 p-5 ">
      <StarBorder
        as="button"
        className="text-3xl border border-black w-fit ml-[50%] -translate-x-1/2 text-center"
        color="magenta"
        speed="5s"
      >
        Solution
      </StarBorder>
      <h2 className="text-4xl text-slate-50 font-bold text-center mt-4">
        Meet Your AI Employee
      </h2>
      <SpotlightCard
        className="custom-spotlight-card w-3/4 m-auto mt-12 h-fit"
        spotlightColor="rgba(0, 229, 255, 0.2)"
      >
        <SolutionCards />
      </SpotlightCard>
    </div>
  );
};

export default SolutionTitle;
