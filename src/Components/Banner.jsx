import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate()
  return (
    <div
      className="relative w-full h-[300px] p-3 overflow-hidden flex items-center justify-center"
      style={{
        backgroundImage:
          'url("https://plus.unsplash.com/premium_photo-1678715022988-417bbb94e3df?q=80&w=1200&auto=format&fit=crop")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-white px-6 md:px-12 flex flex-col md:flex-row items-center md:items-start justify-between w-full"
      >
        {/* Left Section */}
        <div className="text-center md:text-left max-w-lg">
          <p className="text-sm uppercase tracking-widest text-amber-300 font-medium">
            Special Offer
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">
            Burger Menu <span className="text-amber-400">$18</span> only
          </h2>
          <p className="mt-3 text-gray-200 text-sm sm:text-base">
            Hamburger, Chips, Mix Sausages, Beer, Muffin
          </p>
          <button
          onClick={()=> navigate('/shop')}
          className="mt-5 cursor-pointer bg-amber-500 hover:bg-amber-600 px-6 py-3 rounded-lg text-sm sm:text-base font-semibold shadow-lg transition">
            Reserve Now
          </button>
        </div>

        {/* Right Section */}
        <div className="mt-6 md:mt-0 text-center md:text-right">
          <p className="italic text-amber-300 text-lg">Monday</p>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-wider">
            HAPPY HOUR
          </h3>
          <p className="text-gray-200 mt-2 text-sm sm:text-base">
            5PM till 9PM
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Banner;
