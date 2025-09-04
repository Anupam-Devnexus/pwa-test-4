import React from "react";
import { motion } from "framer-motion";
import { Plus, Minus, Trash2 } from "lucide-react";

const FoodCard = ({
  item = {},
  quantity = 0,
  onAdd,
  onRemove,
  onIncrease,
  onDecrease,
}) => {
  const fallbackImage = "/placeholder-food.jpg"; // 🔥 Replace with your fallback image
  const imageSrc = Array.isArray(item.images)
    ? item.images[0]
    : item.images || fallbackImage;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 12 }}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-4 flex flex-col"
    >
      {/* Image */}
      <img
        src={imageSrc}
        alt={item.name || "Food item"}
        className="w-full h-44 object-cover rounded-xl mb-4"
        onError={(e) => (e.currentTarget.src = fallbackImage)}
      />

      {/* Details */}
      <div className="flex-1">
        <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
          {item.name || "Unnamed Dish"}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mt-1">
          {item.description || "Delicious and freshly made!"}
        </p>
      </div>

      {/* Price & Actions */}
      <div className="mt-4 flex items-center justify-between">
        <p className="text-amber-700 font-semibold text-lg">
          ₹{item.price ?? "—"}
        </p>

        {quantity > 0 ? (
  <div className="flex items-center gap-2">
    {/* Decrease */}
    <button
      onClick={() => quantity > 1 && onDecrease?.(item.id)}
      disabled={quantity === 1}
      className={`p-2 rounded-lg transition ${
        quantity === 1
          ? "bg-gray-200 cursor-not-allowed"
          : "bg-amber-100 hover:bg-amber-200"
      }`}
    >
      <Minus className={`w-4 h-4 ${quantity === 1 ? "text-gray-400" : "text-amber-700"}`} />
    </button>

    <span className="font-semibold min-w-[20px] text-center">{quantity}</span>

    {/* Increase */}
    <button
      onClick={() => onIncrease?.(item.id)}
      className="bg-amber-100 hover:bg-amber-200 p-2 rounded-lg transition"
    >
      <Plus className="w-4 h-4 text-amber-700" />
    </button>

    {/* Remove */}
    <button
      onClick={() => onRemove?.(item.id)}
      className="bg-red-100 hover:bg-red-200 p-2 rounded-lg transition"
    >
      <Trash2 className="w-4 h-4 text-red-600" />
    </button>
  </div>
) : (
  <button
    onClick={() => onAdd?.(item)}
    className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 rounded-xl shadow transition"
  >
    Add
  </button>
)}

      </div>
    </motion.div>
  );
};

export default FoodCard;
