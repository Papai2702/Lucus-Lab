import React from "react";
import BorderGlow from "./BorderGlow";
import { Sparkles } from "lucide-react";

const FamilierCard = () => {
  return (
    <div>
      <BorderGlow
        edgeSensitivity={30}
        glowColor="40 80 80"
        backgroundColor="#060010"
        borderRadius={28}
        glowRadius={40}
        glowIntensity={1}
        coneSpread={25}
        animated={false}
        colors={["#c084fc", "#f472b6", "#38bdf8"]}
      >
        <div
          className="w-fit text-white text-center flex flex-col gap-6"
          style={{ padding: "2em" }}
        >
          <h2 className="text-4xl">
            <Sparkles />
            Sound Familiar?
          </h2>
          <p className="text-xl text-slate-400">
            You're not alone. Thousands of businesses struggle with the same DM
            chaos.
          </p>
        </div>
      </BorderGlow>
    </div>
  );
};

export default FamilierCard;
