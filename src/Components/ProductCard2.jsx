import React from "react";
import { motion } from "framer-motion";
import { FaLeaf, FaPepperHot, FaStar, FaTrash } from "react-icons/fa";
import { MdRestaurantMenu } from "react-icons/md";
import useCartStore from "../Zustand/Store";

const ProductCard2 = ({ product }) => {
  const {
    cart,
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCartStore();

  // Check if product already exists in cart
  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
    >
      {/* Image Section */}
      <div className="relative h-48 w-full overflow-hidden">
        <motion.img
          src={product.images?.[0] || "/placeholder.png"}
          alt={product.name}
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />

        {/* Veg/Non-Veg Badge */}
        <div className="absolute top-2 left-2 flex gap-2">
          {product.veg ? (
            <span className="flex items-center gap-1 px-2 py-1 bg-green-600 text-white text-xs rounded-lg shadow">
              <FaLeaf /> Veg
            </span>
          ) : (
            <span className="flex items-center gap-1 px-2 py-1 bg-red-600 text-white text-xs rounded-lg shadow">
              <MdRestaurantMenu /> Non-Veg
            </span>
          )}
        </div>

        {/* Out of Stock Badge */}
        {!product.availability && (
          <span className="absolute top-2 right-2 px-2 py-1 bg-gray-500 text-white text-xs rounded-lg shadow">
            Out of Stock
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2">
        {/* Title & Price */}
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">
            {product.name}
          </h3>
          <span className="text-orange-600 font-bold">₹{product.price}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2">
          {product.description}
        </p>

        {/* Cuisine & Rating */}
        <div className="flex justify-between items-center mt-1 text-sm text-gray-500">
          <span>{product.cuisine}</span>
          <span className="flex items-center text-yellow-500 font-medium">
            <FaStar className="mr-1" /> {product.rating}
          </span>
        </div>

        {/* Spice Level + Cart Actions */}
        <div className="flex justify-between items-center mt-3">
          <span className="flex items-center gap-1 text-sm text-red-500 font-medium">
            <FaPepperHot /> {product.spice_level}
          </span>

          {/* Cart Controls */}
          {cartItem ? (
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => decreaseQty(product.id)}
                className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                -
              </motion.button>
              <span className="px-2">{cartItem.qty}</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => increaseQty(product.id)}
                className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                +
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => removeFromCart(product.id)}
                className="text-red-500 hover:text-red-700"
              >
                <FaTrash />
              </motion.button>
            </div>
          ) : (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => addToCart(product)}
              className={`px-4 py-1 text-sm rounded-xl transition ${
                product.availability
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
              disabled={!product.availability}
            >
              {product.availability ? "Add to Cart" : "Unavailable"}
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard2;
