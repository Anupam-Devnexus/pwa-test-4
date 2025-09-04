import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import useMenu from "../Zustand/Menu";
import useCartStore from "../Zustand/Store";

// 🟢 Menu Card
const MenuItemCard = ({ item, cartItem, addToCart, increaseQty, decreaseQty, removeFromCart }) => (
  <motion.div
    whileHover={{ y: -6, scale: 1.02 }}
    transition={{ duration: 0.25 }}
    className="rounded-2xl shadow-lg bg-white/80 backdrop-blur-md overflow-hidden flex flex-col"
  >
    {item.images?.[0] && (
      <img
        src={item.images[0]}
        alt={item.name}
        className="w-full h-44 object-cover rounded-t-2xl"
      />
    )}

    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>

      {/* Price + Tags */}
      <div className="flex items-center justify-between">
        <p className="text-lg font-semibold text-amber-600">₹ {item.price}</p>
        <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
          {item.veg ? "Veg 🌱" : "Non-Veg 🍗"}
        </span>
      </div>
      <p className="text-yellow-500 text-sm mt-1">⭐ {item.rating}</p>

      {/* Cart Controls */}
      <div className="mt-auto pt-4">
        {!cartItem ? (
          <button
            onClick={() => addToCart(item)}
            className="w-full bg-amber-500 text-white py-2 rounded-lg font-semibold hover:bg-amber-600 transition"
          >
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center justify-between bg-gray-100 rounded-lg px-3 py-2">
            <button
              onClick={() =>
                cartItem.quantity > 1 ? decreaseQty(item.id) : removeFromCart(item.id)
              }
              className="bg-red-500 text-white w-8 h-8 rounded-full"
            >
              -
            </button>
            <span className="font-bold text-gray-800">{cartItem.quantity}</span>
            <button
              onClick={() => increaseQty(item.id)}
              className="bg-green-500 text-white w-8 h-8 rounded-full"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

export default function MenuComponent() {
  const { data, error, loading, fetchMenu } = useMenu();
  const { cart, addToCart, removeFromCart, increaseQty, decreaseQty } = useCartStore();

  const [activeCategory, setActiveCategory] = useState(0);
  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  const getCartItem = useCallback((id) => cart.find((c) => c.id === id), [cart]);

  const filteredItems = useCallback(
    (items) =>
      items
        .filter((item) => {
          const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
          const matchesVeg = !vegOnly || item.veg === true;
          return matchesSearch && matchesVeg;
        })
        .sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price)),
    [search, vegOnly, sortOrder]
  );

  if (loading) {
    return <div className="p-6 text-center text-lg animate-pulse">⏳ Loading menu...</div>;
  }
  if (error) {
    return <div className="p-6 text-red-600 text-center">❌ Error: {error}</div>;
  }
  if (!data?.restaurant?.menu?.length) {
    return <div className="p-6 text-gray-600 text-center">No menu available 🍽</div>;
  }

  const cartActions = { addToCart, removeFromCart, increaseQty, decreaseQty };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-amber-600 via-yellow-500 to-orange-500 text-transparent bg-clip-text">
          Our Menu
        </h1>
        <p className="mt-2 text-gray-600 text-lg">Fresh, tasty & made for you 🍴</p>
      </div>

      {/* Sticky Filters */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-md mb-8 flex flex-col md:flex-row items-center gap-4">
        {/* Search */}
        <div className="flex items-center border rounded-lg px-3 py-2 w-full md:w-1/3 shadow-sm bg-white">
          <FiSearch className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none w-full"
          />
        </div>

        {/* Veg Filter */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => setVegOnly(e.target.checked)}
            className="w-5 h-5 accent-green-600"
          />
          <span className="font-medium text-gray-700">Veg only 🌱</span>
        </label>

        {/* Sort */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow-sm bg-white cursor-pointer"
        >
          <option value="asc">Price: Low → High</option>
          <option value="desc">Price: High → Low</option>
        </select>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6">
        {data.restaurant.menu.map((category, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCategory(idx)}
            className={`px-5 py-2 rounded-full font-medium whitespace-nowrap transition ${activeCategory === idx
                ? "bg-amber-500 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      {/* Active Category Items */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.restaurant.menu[activeCategory].items.flatMap((sub) =>
          filteredItems(sub.items).map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              cartItem={getCartItem(item.id)}
              {...cartActions}
            />
          ))
        )}
      </div>
    </div>
  );
}
