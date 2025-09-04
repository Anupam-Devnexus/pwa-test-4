import React from "react";

const MenuItem = ({ item, onClick }) => {
  return (
    <div
      className="flex items-start gap-3 py-3 cursor-pointer group"
      onClick={() => onClick(item)}
    >
      <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
        <img
          src={item.images?.[0]}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="flex-1 border-b border-dotted border-gray-300 pb-2">
        <div className="flex justify-between items-center">
          <h3 className="text-base font-semibold text-gray-800 group-hover:text-amber-600 transition-colors">
            {item.name}
          </h3>
          <span className="text-sm font-bold text-gray-900">₹{item.price}</span>
        </div>
        <p className="text-sm italic text-gray-500 mt-0.5">
          {item.cuisine}, {item.spice_level}, {item.veg ? "Veg" : "Non-Veg"}
        </p>
      </div>
    </div>
  );
};

export default MenuItem;
