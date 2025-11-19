import React from "react";
import cartImg from "../assets/images/musa.png"; // replace with your image

const ChaatSection = () => {
  return (
    <section className="relative w-full bg-[#d87acb] pt-32 pb-20 overflow-hidden">

      {/* TOP WAVE SCALLOP */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-28"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,120 300,120 450,0 C600,120 750,120 900,0 C1050,120 1200,120 1350,0 L1200 0 L0 0 Z"
            className="fill-black"
          ></path>
        </svg>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 container mx-auto px-8 md:px-20 flex flex-col md:flex-row items-center justify-between gap-10">

        {/* LEFT TEXT */}
        <div className="text-center md:text-left">
          <h2 className="text-black text-4xl md:text-5xl font-extrabold font-mono leading-tight">
            Makhana Chaat,<br /> Chalte chalte
          </h2>

          <p className="mt-3 text-black font-semibold opacity-80">
            Wholesome Makhana Chaat, On The Go!
          </p>

          <button className="mt-6 px-6 py-2 bg-blue-500 text-white font-semibold rounded-md shadow-lg hover:bg-blue-600 active:scale-95 transition">
            Connect Here
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <img
            src={cartImg}
            alt="Makhana Cart"
            className="w-[260px] md:w-[350px]"
          />
        </div>
      </div>
    </section>
  );
};

export default ChaatSection;
