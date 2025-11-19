import React from "react";
import video from "../assets/videos/video1.mp4";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={video} // Put your video in public/videos/hero.mp4
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/0"></div>
    </section>
  );
};

export default HeroSection;
