import React from "react";
import companyLogo from "../assets/logos/logo.png";

const LogoSlider = () => {
  const logos = [
    {companyLogo},
    {companyLogo},
    {companyLogo},
    {companyLogo},
    {companyLogo},
  ];

  return (
    <div className="w-full bg-black py-10 overflow-hidden">
      <div className="flex w-max animate-[scrollLeft_20s_linear_infinite]">

        {/* Duplicate logos twice for seamless loop */}
        {[...logos, ...logos].map((logo, index) => (
          <img
            key={index}
            src={logo}
            className="w-40 mx-10 opacity-80 invert"
            alt="company-logo"
          />
        ))}

      </div>
    </div>
  );
};

export default LogoSlider;
