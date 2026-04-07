import React from "react";
import CurvedLoop from "./CurvedLoop";

const S2 = () => {
  return (
    <div>
      <CurvedLoop
        marqueeText="Focus on Growing Business ✦ AI Handles Sells & DM's ✦ Set up in 10 minutes ✦ Go Live Instantly ✦ No Customer Looses ✦"
        speed={3.5}
        curveAmount={500}
        direction="right"
        interactive={true}
        className="text-black mix-blend-difference p-12 "
      />
    </div>
  );
};

export default S2;
