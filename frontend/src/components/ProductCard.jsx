import React, { useState } from "react";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => {
  const [tilt, setTilt] = useState({});

  const handleTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    setTilt({
      transform: `rotateX(${-(y / 15)}deg) rotateY(${x / 15}deg) scale(1.08)`,
      transition: "0.1s",
    });
  };

  const resetTilt = () => {
    setTilt({
      transform: "rotateX(0deg) rotateY(0deg) scale(1)",
      transition: "0.3s ease-out",
    });
  };

  return (
    <motion.div
      className="bg-[#0f0f0f] border border-pink-500/20 rounded-xl p-5 shadow-lg cursor-pointer
                 hover:shadow-[0_0_25px_rgba(255,0,255,0.4)] transition"
      onMouseMove={handleTilt}
      onMouseLeave={resetTilt}
      style={tilt}
      whileHover={{ scale: 1.04 }}
    >
      <div className="w-full h-48 bg-black rounded-lg overflow-hidden flex items-center justify-center mb-3">
        <img
          src={product.images?.[0]?.url || ""}
          alt={product.name}
          className="w-full h-full object-contain"
        />
      </div>

      <h3 className="text-white font-semibold text-lg">{product.name}</h3>
      <p className="text-pink-400 font-bold mt-1">₹ {product.price}</p>
      <p className="text-gray-400 text-sm">{product.category?.name}</p>

      <button className="mt-4 w-full bg-pink-500 text-black py-2 rounded-lg font-semibold 
                         hover:bg-pink-600 active:scale-95 transition">
        Add to Cart
      </button>
    </motion.div>
  );
};

export default ProductCard;
