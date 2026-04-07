import React from "react";
import Hero from "../components/Hero";
import Nav from "../components/Nav";
import S1 from "../components/S1";
import S2 from "../components/S2";
import Problem from "../components/Problem";
import FamilierCard from "../components/FamilierCard";
import ProbSolved from "../components/ProbSolved";
import Solution from "../components/Solution";

const Landing = () => {
  return (
    <div className="relative bg-blue-50 max-w-screen overflow-hidden">
      <Hero />
      <div className="nav text-white relative">
        <Nav />
      </div>
      <div className="s1 bg-blue-50 pt-16 pb-12">
        <S1 />
      </div>
      <div className="s2 p-22 h-screen ">
        <S2 />
      </div>
      <div className="prb">
        <Problem />
      </div>
      <div className="familier bg-black py-23">
        <FamilierCard />
      </div>
      <div className="bg-black">
        <ProbSolved />
      </div>
      <div className="solution bg-black">
        <Solution />
      </div>
    </div>
  );
};

export default Landing;
