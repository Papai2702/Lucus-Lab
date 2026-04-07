import React from "react";
import TiltedCard from "./TiltedCard";

const SolutionCards = () => {
  return (
    <div className="flex items-center justify-around h-fit">
      <div className="relative h-fit text-center w-fit bg-black/20 border rounded-lg border-gray-500 p-1">
        <TiltedCard
          imageSrc="https://i.pinimg.com/736x/14/be/2a/14be2adf3752d7ab5784c20fbf28a58b.jpg"
          altText="Connect & Upload"
          captionText="Connect -- Upload"
          containerHeight="400px"
          containerWidth="300px"
          imageHeight="400px"
          imageWidth="300px"
          rotateAmplitude={12}
          scaleOnHover={1.05}
          showMobileWarning={false}
          showTooltip
          displayOverlayContent
          overlayContent={
            <div className="solutionCardContnt  text-slate-100 p-4 h-full ">
              <h3 className="text-2xl text-center flex justify-around items-center">
                <span className="text-4xl">1.</span>
                <span>Connect & Upload</span>
              </h3>
              <ul className="p-2 list-disc text-blue-300 bg-black/50 rounded-lg text-xl">
                <li>Your Instagram</li>
                <li>Your Products</li>
                <li>Your Menu, Policies, FAQs—Anything</li>
              </ul>
              <h3 className="text-2xl text-center text-slate-50 bg-black/50 rounded-lg  p-2">
                Setup:10 minutes
              </h3>
            </div>
          }
        />
      </div>
      <div className="relative h-fit text-center w-fit bg-black/20 border rounded-lg border-gray-500 p-1">
        <TiltedCard
          imageSrc="https://i.pinimg.com/736x/52/4b/76/524b76d0e1f24fc23abc92759cbc0762.jpg"
          altText="AI Chats & Sells"
          captionText="AI Chats -- Sells"
          containerHeight="400px"
          containerWidth="300px"
          imageHeight="400px"
          imageWidth="300px"
          rotateAmplitude={12}
          scaleOnHover={1.05}
          showMobileWarning={false}
          showTooltip
          displayOverlayContent
          overlayContent={
            <div className="solutionCardContnt  text-slate-100 p-4 h-full ">
              <h3 className="text-2xl text-center flex justify-around items-center">
                <span className="text-4xl">2.</span>
                <span>AI Chats & Sells</span>
              </h3>
              <ul className="p-2 list-disc text-blue-300 bg-black/50 rounded-lg">
                <li>Replies in 2 seconds with your personality</li>
                <li>You get notified for escalations only</li>
                <li>Shows products instantly</li>
                <li>Generates payment links & closes deals in chat</li>
                <li>Human takeover? One click</li>
              </ul>
              <h3 className="text-2xl text-center text-slate-50 bg-black/50 rounded-lg  p-2">
                24/7 Employee Availabe
              </h3>
            </div>
          }
        />
      </div>
      <div className="relative h-full text-center w-fit bg-black/20 border rounded-lg border-gray-500 p-1">
        <TiltedCard
          imageSrc="https://i.pinimg.com/736x/6d/04/84/6d048455ee5b7b8ccadb505c330f622b.jpg"
          altText="Connect & Upload"
          captionText="Connect -- Upload"
          containerHeight="400px"
          containerWidth="300px"
          imageHeight="400px"
          imageWidth="300px"
          rotateAmplitude={12}
          scaleOnHover={1.05}
          showMobileWarning={false}
          showTooltip
          displayOverlayContent
          overlayContent={
            <div className="solutionCardContnt  text-slate-100 p-4 h-full ">
              <h3 className="text-2xl text-center flex justify-around items-center">
                <span className="text-4xl">3.</span>
                <span>ADD TO YOUR BANK</span>
              </h3>
              <ul className="p-2 list-disc text-blue-300 bg-black/50 rounded-lg text-xl w-full">
                <li>₹50,000 – ₹2,00,000 / Month</li>
                <li>Extra Revenue Captured</li>
              </ul>
              <h3 className="text-2xl text-center text-slate-50 bg-black/50 rounded-lg  p-2">
                While you:
              </h3>
                <ul className="bg-black/50 rounded-lg text-violet-300 text-xl">
                    <li>-- sleep</li>
                    <li>-- travel</li>
                    <li>-- focus on growth</li>
                </ul>
              <button className="bg-black px-5 py-2 rounded-full m-auto text-center mt-4 items-center align-middle">start receiving revenue</button>
            </div>
          }
        />
      </div>
    </div>
  );
};

export default SolutionCards;
