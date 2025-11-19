import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import planet1 from "../assets/images/planet5.png";
import planet2 from "../assets/images/planet2.png";
import planet3 from "../assets/images/planet3.png";
import planet7 from "../assets/images/planet7.png"

import stars from "../assets/images/stars.png";
import particles from "../assets/images/particles.png";

import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";

const Footer = () => {
  // scroll-based parallax effect for planets
  const { scrollYProgress } = useScroll();

  const slow = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const medium = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const fast = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <footer className="relative w-full bg-black text-white pt-32 pb-10 overflow-hidden">

      {/* ANIMATED STARS BACKGROUND */}
      <div
        className="absolute inset-0 z-0 animate-[starsAnim_8s_linear_infinite]"
        style={{
          backgroundImage: `url(${stars})`,
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
          opacity: 0.35,
        }}
      />

      {/* PARTICLES */}
      <div
        className="absolute inset-0 z-0 "
        style={{
          backgroundImage: `url(${particles})`,
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
          opacity: 0.25,
        }}
      />

      {/* FLOATING PLANETS */}
      <motion.img
        src={planet1}
        style={{ y: slow }}
        className="absolute top-12 left-10 w-40 opacity-40 z-0"
      />

      <motion.img
        src={planet2}
        style={{ y: medium }}
        className="absolute bottom-20 right-20 w-48 opacity-50 z-0"
      />

      <motion.img
        src={planet3}
        style={{ y: fast }}
        className="absolute top-[75%] right-[30%] w-32 opacity-70 z-0"
      />
      <motion.img
        src={planet7}
        style={{ y: fast }}
        className="absolute top-[45%] right-[50%] w-22 opacity-40 z-0"
      />

      {/* WAVE TOP BORDER */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          className="relative block w-full h-20"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,80 300,80 450,0 C600,80 750,80 900,0 C1050,80 1200,80 1350,0 L1200 0 L0 0 Z"
            className="fill-[#d87acb]"
          ></path>
        </svg>
      </div>

      {/* MAIN FOOTER CONTENT */}
      <div className="relative z-10 container mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-12 mt-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-wide mb-4">Hunger Bites</h2>
          <p className="text-gray-300 text-sm">
            Cosmic Crunch, Ultimate Taste.  
            Snack your way into flavour space!
          </p>

          <div className="flex gap-4 mt-5">
            <FaFacebookF className="text-xl cursor-pointer hover:text-pink-400 transition" />
            <FaInstagram className="text-xl cursor-pointer hover:text-pink-400 transition" />
            <FaTwitter className="text-xl cursor-pointer hover:text-pink-400 transition" />
            <FaYoutube className="text-xl cursor-pointer hover:text-pink-400 transition" />
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-bold mb-4">Quick Links</h3>
          <ul className="text-gray-300 flex flex-col gap-2 text-sm">
            <li className="hover:text-pink-400 cursor-pointer transition">Home</li>
            <li className="hover:text-pink-400 cursor-pointer transition">Shop</li>
            <li className="hover:text-pink-400 cursor-pointer transition">About</li>
            <li className="hover:text-pink-400 cursor-pointer transition">Contact</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-lg font-bold mb-4">Support</h3>
          <ul className="text-gray-300 flex flex-col gap-2 text-sm">
            <li className="hover:text-pink-400 cursor-pointer transition">FAQ</li>
            <li className="hover:text-pink-400 cursor-pointer transition">Privacy Policy</li>
            <li className="hover:text-pink-400 cursor-pointer transition">Terms & Conditions</li>
            <li className="hover:text-pink-400 cursor-pointer transition">Shipping Info</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-lg font-bold mb-4">Join the Snackverse</h3>
          <p className="text-gray-300 text-sm mb-4">
            Subscribe for offers & cosmic updates.
          </p>

          <div className="flex items-center bg-white rounded-full px-4 py-1">
            <input
              type="text"
              placeholder="Enter email"
              className="flex-grow bg-transparent text-black outline-none py-2"
            />
            <button className="bg-pink-500 p-2 rounded-full text-white hover:bg-pink-600 transition">
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-gray-500 text-sm mt-12 relative z-10">
        © {new Date().getFullYear()} Hunger Bites. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
