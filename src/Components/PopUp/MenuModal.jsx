import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  MdCancel,
  MdOutlineRestaurantMenu,
  MdOutlineDone,
} from "react-icons/md";
import { FiShoppingCart } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { GiChiliPepper } from "react-icons/gi";
import { LuLeaf } from "react-icons/lu";
import Store from "../../Zustand/Store";

const MenuModal = ({ item, onClose }) => {
  if (!item) return null;

  const { cart, addToCart } = Store();

  // Check if the item already exists in cart
  const existingItem = cart.find((cartItem) => cartItem.id === item.id);
  const isInCart = !!existingItem;

  const settings = {
    dots: true,
    infinite: true,
    speed: 400,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 px-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Modal Content */}
          <motion.div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl p-6 md:p-8 relative flex flex-col sm:flex-row gap-6"
            initial={{ scale: 0.9, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 40 }}
            transition={{ duration: 0.25 }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition"
            >
              <MdCancel size={28} />
            </button>

            {/* Slider / Gallery */}
            <div className="w-full sm:w-1/3">
              <Slider {...settings}>
                {item.images.map((img, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center w-full"
                  >
                    <img
                      src={img}
                      alt={item.name}
                      className="w-full h-48 sm:h-40 md:h-56 object-cover rounded-xl shadow-md"
                    />
                  </div>
                ))}
              </Slider>
            </div>

            {/* Details Section */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-800">
                  {item.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                  {item.description}
                </p>

                {/* Meta info */}
                <div className="flex flex-wrap items-center gap-3 mt-4 text-sm text-gray-600">
                  {/* Cuisine */}
                  <span className="flex items-center gap-1">
                    <MdOutlineRestaurantMenu
                      size={16}
                      className="text-amber-500"
                    />
                    {item.cuisine}
                  </span>

                  {/* Spice */}
                  <span className="flex items-center gap-1">
                    <GiChiliPepper
                      size={16}
                      className={
                        item.spice_level === "Hot"
                          ? "text-red-500"
                          : item.spice_level === "Medium"
                          ? "text-orange-500"
                          : "text-green-500"
                      }
                    />
                    {item.spice_level}
                  </span>

                  {/* Veg / Non-Veg */}
                  {item.veg ? (
                    <span className="flex items-center gap-1 text-green-600 font-medium">
                      <LuLeaf size={16} /> Veg
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-red-600 font-medium">
                      <LuLeaf size={16} className="rotate-45" /> Non-Veg
                    </span>
                  )}

                  {/* Rating */}
                  <span className="flex items-center gap-1">
                    <FaStar size={14} className="text-yellow-500" />
                    {item.rating}
                  </span>

                  {/* Availability */}
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                      item.availability
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.availability ? "Available" : "Out of Stock"}
                  </span>
                </div>

                {/* Price */}
                <p className="text-xl font-semibold text-amber-600 mt-6">
                  ₹{item.price}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  disabled={!item.availability}
                  onClick={() => item.availability && addToCart(item)}
                  className={`flex items-center cursor-pointer justify-center gap-2 px-5 py-3 rounded-xl font-semibold shadow-md w-full sm:w-auto transition ${
                    item.availability
                      ? isInCart
                        ? "bg-green-500 text-white hover:bg-green-600"
                        : "bg-amber-500 text-white hover:bg-amber-600"
                      : "bg-gray-300 text-gray-600 cursor-not-allowed"
                  }`}
                >
                  {isInCart ? (
                    <>
                      <MdOutlineDone size={20} />
                      Added
                    </>
                  ) : (
                    <>
                      <FiShoppingCart size={20} />
                      Add to Cart
                    </>
                  )}
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-600 px-5 py-3 rounded-xl font-semibold shadow-md hover:border-amber-500 hover:text-amber-600 transition w-full sm:w-auto"
                >
                  <MdCancel size={20} />
                  Cancel
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuModal;
