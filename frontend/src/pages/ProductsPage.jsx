import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { motion, useScroll, useTransform } from "framer-motion";

import Navbar from "../components/Navbar.jsx";

import stars from "../assets/images/stars.png";
import particles from "../assets/images/particles.png";
import planet1 from "../assets/images/planet1.png";
import planet2 from "../assets/images/planet2.png";
import planet3 from "../assets/images/planet3.png";
import planet6 from "../assets/images/planet6.png";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });

  // Parallax planets
  const slow = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const medium = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fast = useTransform(scrollYProgress, [0, 1], [0, -120]);

  useEffect(() => {
    axios
      .get("https://hungerbites-1.onrender.com/api/products")
      .then((res) => {
        setProducts(res.data.products || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
  <>
    <Navbar />
    <section
      ref={ref}
      className="relative bg-black min-h-screen text-white py-24 overflow-hidden px-6 md:px-16"
    >
      
      {/* STARS */}
      <div
        className="absolute inset-0 z-0 opacity-30 animate-[starsAnim_8s_linear_infinite]"
        style={{
          backgroundImage: `url(${stars})`,
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      />

      {/* PARTICLES */}
      <div
        className="absolute inset-0 z-0 opacity-40 animate-[particlesAnim_15s_linear_infinite]"
        style={{
          backgroundImage: `url(${particles})`,
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      />

      {/* PARALLAX PLANETS */}
      <motion.img
        src={planet1}
        style={{ y: slow }}
        className="absolute top-10 left-10 w-20 opacity-80"
      />
      <motion.img
        src={planet2}
        style={{ y: medium }}
        className="absolute top-20 right-20 w-48 opacity-80"
      />
      <motion.img
        src={planet3}
        style={{ y: fast }}
        className="absolute bottom-10 left-1/4 w-56 opacity-80"
      />

      <motion.img
        src={planet6}
        style={{ y: fast }}
        className="absolute bottom-0 left-[80%] w-20 opacity-80"
      />
      <motion.img
        src={planet6}
        style={{ y: fast }}
        className="absolute top-18 left-[40%] w-12 opacity-80"
      />

      {/* HEADING */}
      <div className="relative z-10 text-center mb-14">
        <h2 className="text-5xl font-extrabold">Our Products</h2>
        <p className="text-gray-300 text-lg mt-2">
          Discover cosmic flavors from the Snackverse
        </p>
      </div>

      {/* PRODUCT GRID */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
        {loading && (
          <div className="text-center col-span-full text-gray-400 text-xl">
            Loading products...
          </div>
        )}

        {!loading &&
          products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
      </div>
    </section>
    </>
  );
};

export default ProductsPage;
