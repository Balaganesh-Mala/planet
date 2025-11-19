import React, { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Aarav M.",
    message: "These makhana snacks are absolutely delicious! Perfect crunch and amazing flavors.",
    image: "https://i.pravatar.cc/150?img=1",
    rating: 5
  },
  {
    name: "Saanvi R.",
    message: "Loved the cosmic theme packaging and the taste is out of this world!",
    image: "https://i.pravatar.cc/150?img=2",
    rating: 4
  },
  {
    name: "Kabir S.",
    message: "Healthy and tasty — finally a snack I can enjoy without guilt!",
    image: "https://i.pravatar.cc/150?img=3",
    rating: 5
  },
  {
    name: "Meera K.",
    message: "The flavor explosion is unreal. Hunger Bites is now my go-to snack!",
    image: "https://i.pravatar.cc/150?img=4",
    rating: 4
  },
  {
    name: "Rohit Y.",
    message: "Best snack experience. The flavours are too good!",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 5
  },
];

// Duplicate items for infinite loop
const infiniteReviews = [...reviews, ...reviews, ...reviews];

const ReviewsCarousel = () => {
  const carouselRef = useRef(null);
  const controls = useAnimation();
  const [flipIndex, setFlipIndex] = useState(null);

  // Auto-scroll animation
  useEffect(() => {
    controls.start({
      x: -1000,
      transition: {
        repeat: Infinity,
        ease: "linear",
        duration: 15,
      },
    });
  }, []);

  return (
    <section className="bg-black text-white py-24 overflow-hidden">

      <div className="container mx-auto px-6 text-center mb-12">
        <h2 className="text-4xl font-extrabold mb-2">
          What Our Customers Say
        </h2>
        <p className="opacity-70">Swipe, Drag, Hover, Flip… everything works!</p>
      </div>

      {/* CAROUSEL CONTAINER */}
      <div className="overflow-hidden relative">
        <motion.div
          ref={carouselRef}
          className="flex gap-8 px-10"
          drag="x"
          dragConstraints={{ left: -1200, right: 0 }}
          dragElastic={0.2}
          animate={controls}
        >
          {infiniteReviews.map((review, i) => {
            const isCenter = i % reviews.length === 2; // center zoom effect

            return (
              <motion.div
                key={i}
                className={`min-w-[280px] md:min-w-[350px] h-[350px] relative cursor-pointer`}
                style={{ perspective: "1000px" }}
                onClick={() => setFlipIndex(flipIndex === i ? null : i)}
              >
                <motion.div
                  className="w-full h-full rounded-2xl bg-[#181818] border border-pink-500/20 shadow-xl p-6"
                  whileHover={{ scale: 1.1, rotateY: "5deg", rotateX: "5deg" }}
                  animate={{ scale: isCenter ? 1.15 : 1 }}
                  transition={{ type: "spring", stiffness: 150 }}
                  style={{
                    transformStyle: "preserve-3d",
                    rotateY: flipIndex === i ? 180 : 0,
                  }}
                >
                  {/* FRONT SIDE */}
                  <div className="absolute inset-0 backface-hidden">
                    <img
                      src={review.image}
                      className="w-20 h-20 mx-auto rounded-full border-2 border-pink-400 mb-4"
                    />

                    {/* Stars */}
                    <div className="flex justify-center mb-2">
                      {[...Array(review.rating)].map((_, idx) => (
                        <FaStar key={idx} className="text-yellow-400" />
                      ))}
                    </div>

                    <p className="opacity-90 text-center italic">
                      “{review.message}”
                    </p>

                    <h4 className="mt-4 font-bold text-pink-400 text-center">
                      {review.name}
                    </h4>
                  </div>

                  {/* BACK SIDE */}
                  <div
                    className="absolute inset-0 flex items-center justify-center bg-[#232323] rounded-2xl p-6 text-sm opacity-90 backface-hidden"
                    style={{ transform: "rotateY(180deg)" }}
                  >
                    <p className="leading-relaxed">
                      Thank you for your feedback!  
                      Hunger Bites always appreciates customers like you. ❤️  
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
