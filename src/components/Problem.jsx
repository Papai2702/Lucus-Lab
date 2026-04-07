import React from "react";
import Squares from "./Squares";
import PS from "./PS";

const Problem = () => {
  return (
    <div className="relative">
      <Squares
        speed={0.5}
        squareSize={50}
        direction="diagonal" // up, down, left, right, diagonal
        borderColor="#11698C"
        hoverFillColor="#9081D9"
      />
      <div className="content mix-blend-difference p-6">
        <PS />
      </div>
    </div>
  );
};

export default Problem;
