import { motion, useScroll, useTransform } from "framer-motion";
import React, { useRef, useState } from "react";

import planet1 from "../assets/images/image1.png";
import planet2 from "../assets/images/image2.png";

import rocket1 from "../assets/images/rocket1.png";
import rocket2 from "../assets/images/rocket2.png";
import rocket3 from "../assets/images/rocket3.png";

import stars from "../assets/images/stars.png";
import particles from "../assets/images/particles.png";

const WaveSection = () => {
  const ref = useRef(null);

  // Scroll animations
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1 0"],
  });

  const rocketY = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const rocketRotate = useTransform(scrollYProgress, [0, 1], [0, -25]);

  const planetY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  // 3D Tilt States
  const [tiltLeft, setTiltLeft] = useState({});
  const [tiltRight, setTiltRight] = useState({});

  const handleTilt = (e, setTilt) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = -(y / 20);
    const rotateY = x / 20;

    setTilt({
      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`,
      transition: "0.1s",
    });
  };

  const resetTilt = (setTilt) => {
    setTilt({
      transform: "rotateX(0deg) rotateY(0deg) scale(1)",
      transition: "0.3s ease-out",
    });
  };

  return (
    <section
      ref={ref}
      className="relative w-full bg-black py-20 overflow-hidden"
    >
      {/* STARS */}
      <div
        className="absolute inset-0 z-0 animate-[starsAnim_8s_linear_infinite]"
        style={{
          backgroundImage: `url(${stars})`,
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      ></div>

      {/* PARTICLES */}
      <div
        className="absolute inset-0 z-0 animate-[particlesAnim_18s_linear_infinite]"
        style={{
          backgroundImage: `url(${particles})`,
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
          opacity: 0.4,
          pointerEvents: "none",
        }}
      ></div>


      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-fuchsia-700 to-pink-500 opacity-60"></div>

      {/* TITLE */}
      <div className="relative z-10 text-center mb-10">
        <h2 className="text-white text-4xl font-bold drop-shadow-xl">
          Launching you into flavour space.
        </h2>
      </div>

      {/* PLANETS & ROCKETS */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 px-10">

        {/* LEFT PLANET */}
        <motion.div
          style={{ y: planetY }}
          className="relative border border-lime-400 rounded-xl p-4 cursor-pointer perspective-1000"
          onMouseMove={(e) => handleTilt(e, setTiltLeft)}
          onMouseLeave={() => resetTilt(setTiltLeft)}
        >
          <motion.img
            style={tiltLeft}
            src={planet1}
            className="w-full rounded-xl transform-gpu"
          />

          {/* ROCKETS WITH DIFFERENT ANGLES */}
          <motion.img
            style={{ y: rocketY, rotate: rocketRotate }}
            src={rocket1}
            className="absolute -top-0 right-13 w-14 rotate-[-15deg]"
          />

          <motion.img
            style={{ y: rocketY, rotate: rocketRotate }}
            src={rocket3}
            className="absolute top-40 -left-0 w-28 rotate-[-10deg]"
          />

          <motion.img
            style={{ y: rocketY, rotate: rocketRotate }}
            src={rocket2}
            className="absolute -bottom-14 right-16 w-28 rotate-[30deg]"
          />
        </motion.div>

        {/* RIGHT PLANET */}
        <motion.div
          style={{ y: planetY }}
          className="relative border border-lime-400 rounded-xl p-4 cursor-pointer perspective-1000"
          onMouseMove={(e) => handleTilt(e, setTiltRight)}
          onMouseLeave={() => resetTilt(setTiltRight)}
        >
          <motion.img
            style={tiltRight}
            src={planet2}
            className="w-full rounded-xl transform-gpu"
          />

          {/* RIGHT SIDE ROCKETS */}
          <motion.img
            style={{ y: rocketY, rotate: rocketRotate }}
            src={rocket2}
            className="absolute -top-10 left-0 w-15 rotate-[20deg]"
          />

          <motion.img
            style={{ y: rocketY, rotate: rocketRotate }}
            src={rocket3}
            className="absolute bottom-10 right-14 w-24 rotate-[35deg]"
          />
          <motion.img
            style={{ y: rocketY, rotate: rocketRotate }}
            src={rocket1}
            className="absolute bottom-20 left-4 w-24 rotate-[-10deg]"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default WaveSection;
