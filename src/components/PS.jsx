import React from "react";
import TrueFocus from "./TrueFocus";
import GradientText from "./GradientText";
import ElectricBorder from "./ElectricBorder";
import ChromaGrid from "./ChromaGrid";
import Chats from "../assets/chats.png";
import Event from "../assets/event.png";
import Hire from "../assets/hire.png";

const PS = () => {
  const items = [
    {
      image: Chats,
      title: "Sarah Johnson",
      subtitle: "Frontend Developer",
      handle: "@sarahjohnson",
      borderColor: "#3B82F6",
      gradient: "linear-gradient(145deg, #3B82F6, #000)",
      url: "https://github.com/sarahjohnson",
    },
    {
      image: Event,
      title: "Mike Chen",
      subtitle: "Backend Engineer",
      handle: "@mikechen",
      borderColor: "#10B981",
      gradient: "linear-gradient(180deg, #10B981, #000)",
      url: "https://linkedin.com/in/mikechen",
    },
    {
      image: Hire,
      title: "Mike Chen",
      subtitle: "Backend Engineer",
      handle: "@mikechen",
      borderColor: "#10B981",
      gradient: "linear-gradient(180deg, #10B981, #000)",
      url: "https://linkedin.com/in/mikechen",
    },
  ];
  return (
    <div>
      <TrueFocus
        sentence="PROBLEM SECTION"
        manualMode={false}
        blurAmount={5}
        borderColor="red"
        animationDuration={2}
        pauseBetweenAnimations={1}
      />

      <GradientText
        colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
        animationSpeed={3}
        showBorder={false}
        className="custom-class"
      >
        Your Instagram DMs Are Killing Your Productivity.
      </GradientText>

      <div>
        <div
          className="text-blue-100 p-6"
          style={{ margin: "6px 0 0", opacity: 0.8 }}
        >
          <div style={{ position: "relative" }}>
            <ElectricBorder
              color="#7df9ff"
              speed={1}
              chaos={0.5}
              thickness={2}
              style={{ borderRadius: 16, margin:"auto" }}
            >
              <ChromaGrid
                items={items}
                radius={300}
                damping={0.45}
                fadeOut={0.6}
                ease="power3.out"
              />
            </ElectricBorder>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PS;
