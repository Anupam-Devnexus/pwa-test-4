import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Hero = ({ title, subtitle, backgroundImage }) => {
  // Track scroll
  const { scrollY } = useScroll();
  // Map scroll position to a parallax shift
  const y = useTransform(scrollY, [0, 500], [0, 150]); // adjust range for stronger/weaker effect

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center text-center text-white h-[80vh] overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed", // fallback for browsers without JS
        backgroundPositionY: y, // parallax effect
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center space-y-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Divider SVG */}
        <img src="/divider.svg" alt="divider" className="mb-4 w-32" />

        {/* Title */}
        <h1 className="text-3xl md:text-6xl font-bold text-gray-200">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl px-3 py-1 rounded-md mt-2">
          {subtitle}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Hero;
