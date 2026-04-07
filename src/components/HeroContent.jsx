import React from "react";
import BlurText from "./BlurText";
import StarBorder from "./StarBorder";
import ShinyText from "./ShinyText";
import ImageTrail from "./ImageTrail";

const handleAnimationComplete = () => {
  console.log("Animation completed!");
};

const HeroContent = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="relative text max-w-3/4 text-blue-100 px-20 py-10  text-center backdrop--xl rounded-full">
        <div className="absolute z-10 h-full w-full">
          <ImageTrail
            key={1}
            items={[
              "https://picsum.photos/id/287/300/300",
              "https://picsum.photos/id/1001/300/300",
              "https://picsum.photos/id/1025/300/300",
              "https://picsum.photos/id/1026/300/300",
              "https://picsum.photos/id/1027/300/300",
              "https://picsum.photos/id/1028/300/300",
              "https://picsum.photos/id/1029/300/300",
              "https://picsum.photos/id/1030/300/300",
              // ...
            ]}
            variant={1}
          />
        </div>

        <BlurText
          text="AI Employee, That Chats & Sells ...  No more Customer Loosing for Late Replies"
          delay={150}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="text-2xl mb-8"
        />

        <br />
        <StarBorder
          as="button"
          className="custom-class cursor-pointer"
          color="cyan"
          speed="6s"
        >
          Try for FREE +
        </StarBorder>
        <br />

        <ShinyText
          text="Scroll For More....."
          disabled={false}
          speed={3}
          className="custom-class"
        />
      </div>
    </div>
  );
};

export default HeroContent;
