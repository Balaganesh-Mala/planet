import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import planet1 from "../assets/images/planet1.png";
import planet2 from "../assets/images/planet2.png";
import planet3 from "../assets/images/planet3.png";
import planet4 from "../assets/images/planet4.png";
import planet5 from "../assets/images/planet5.png"; 
import planet6 from "../assets/images/planet6.png";
import planet7 from "../assets/images/planet7.png"
import moon1 from "../assets/images/moon1.png";
import moon2 from "../assets/images/moon2.png";
import planetBG from "../assets/images/planetbg.png";

const SnackverseSection = () => {
  const ref = useRef(null);

  // Parallax animations
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1 0"],
  });

  // Different depth speeds
  const planetSlow = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const planetMedium = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const planetFast = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <section
      ref={ref}
      className="relative w-full h-[900px] bg-black overflow-hidden flex items-center justify-center"
    >
      {/* PLANETS — BACKGROUND DECORATIONS */}

      {/* left top planet */}
      <motion.img
        src={planet1}
        style={{ y: planetSlow }}
        className="absolute top-15 left-10 w-60 opacity-90"
      />

      {/* right top planet */}
      <motion.img
        src={planet2}
        style={{ y: planetMedium }}
        className="absolute top-20 right-20 w-44 opacity-90"
      />

      {/* left middle moon */}
      <motion.img
        src={moon1}
        style={{ y: planetFast }}
        className="absolute top-[45%] left-80 w-24 opacity-80"
      />

      {/* right mid planet */}
      <motion.img
        src={planet3}
        style={{ y: planetSlow }}
        className="absolute top-[40%] right-70 w-52 opacity-90"
      />

      {/* bottom left yellow planet */}
      <motion.img
        src={planet4}
        style={{ y: planetMedium }}
        className="absolute bottom-10 left-16 w-52 opacity-90"
      />

      {/* bottom right red planet */}
      <motion.img
        src={planet5}
        style={{ y: planetFast }}
        className="absolute bottom-5 right-16 w-52 opacity-90"
      />

      {/* small moon floating */}
      <motion.img
        src={moon2}
        style={{ y: planetMedium }}
        className="absolute bottom-[35%] right-[45%] w-20 opacity-70"
      />
      <motion.img
        src={planet6}
        style={{ y: planetMedium }}
        className="absolute bottom-[85%] right-[65%] w-20 opacity-70"
      />
      <motion.img
        src={planet6}
        style={{ y: planetMedium }}
        className="absolute bottom-[55%] right-[45%] w-10 opacity-70"
      />
      <motion.img
        src={planet7}
        style={{ y: planetMedium }}
        className="absolute bottom-[65%] right-[32%] w-30 opacity-70"
      />
      <motion.img
        src={planet6}
        style={{ y: planetMedium }}
        className="absolute bottom-[0%] right-[50%] w-18 opacity-70"
      />


      {/* MAIN TEXT CONTENT */}
      <div className="relative text-center z-10">
        <h2 className="text-white text-4xl md:text-5xl font-extrabold tracking-wide mb-4">
          VIP Access to the Snackverse
        </h2>

        <p className="text-white opacity-80 mb-6 font-semibold">
          Be a member for Exclusive Offers and Giveaways
        </p>

        <button className="px-8 py-3 bg-pink-400 text-black font-bold rounded-lg hover:bg-pink-500 shadow-xl active:scale-95 transition">
          Subscribe
        </button>
      </div>
    </section>
  );
};

export default SnackverseSection;
