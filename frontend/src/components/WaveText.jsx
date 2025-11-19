import React from "react";

const WaveText = () => {
  const text =
    " WARNING: MAY CAUSE AN IRRESISTIBLE URGE TO SNACK ALL THE TIME • ";

  const repeatedText = text.repeat(20).split("");

  return (
    <div className="relative overflow-hidden bg-black py-10">

      {/* Scrolling container */}
      <div className="whitespace-nowrap flex animate-[scrollInfinite_12s_linear_infinite]">

        {repeatedText.map((char, i) => (
          <span
            key={i}
            className="text-yellow-400 text-4xl font-bold inline-block mx-1"
            style={{
              animation: `waveMotion 1.5s ease-in-out infinite`,
              animationDelay: `${i * 0.06}s`, // <-- DELAY CREATES THE WAVE
            }}
          >
            {char}
          </span>
        ))}

      </div>
    </div>
  );
};

export default WaveText;
