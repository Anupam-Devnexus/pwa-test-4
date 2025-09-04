import React, { useEffect, useState, useRef } from "react";
import { IoFastFoodOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiArrowLeft } from "react-icons/fi";
import useMenu from "../Zustand/Menu";
import FoodCard from "../Components/FoodCard";
import Banner from "../Components/Banner";
import Hero from "../Components/Hero";
import useCartStore from "../Zustand/Store";

const Menu = () => {
  const { data, loading, error, fetchMenu } = useMenu();
  const { cart, addToCart, removeFromCart, increaseQty, decreaseQty } =
    useCartStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const refs = useRef({});

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  // States
  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-b from-amber-50 to-white">
        <p className="text-xl text-amber-600 font-medium animate-pulse">
          Loading menu...
        </p>
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center h-screen bg-red-50">
        <p className="text-lg text-red-600 font-semibold">
          ⚠️ Failed to load menu. Please try again.
        </p>
      </div>
    );

  const response = Array.isArray(data?.restaurant?.menu)
    ? data.restaurant.menu
    : [];

  const filterItems = (items = []) =>
    items.filter((item) =>
      item?.name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const getQuantity = (id) => {
    const found = cart.find((c) => c.id === id);
    return found ? found.qty : 0;
  };

  const renderCategory = (category, idx) => {
    if (!category) return null;

    // return (
    //   <motion.section
    //     key={category.title || idx}
    //     ref={(el) => (refs.current[category.title] = el)}
    //     initial={{ opacity: 0, y: 30 }}
    //     whileInView={{ opacity: 1, y: 0 }}
    //     viewport={{ once: true }}
    //     transition={{ duration: 0.4, delay: idx * 0.1 }}
    //     className="mb-16"
    //   >
    //     {/* Section Title */}
    //     <div className="relative mb-10">
    //       <h2 className="text-3xl font-extrabold text-amber-800 inline-block relative">
    //         {category.title}
    //       </h2>
    //       <div className="h-1 w-16 bg-amber-500 rounded-full mt-2"></div>
    //     </div>

    //     {/* Items */}
    //     {filterItems(category.items).length > 0 ? (
    //       <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
    //         {filterItems(category.items).map((item) => (
    //           <motion.div
    //             key={item.id}
    //             ref={(el) => (refs.current[item.name] = el)}
    //             whileHover={{ scale: 1.02 }}
    //           >
    //             <FoodCard
    //               item={item}
    //               quantity={getQuantity(item.id)}
    //               onAdd={addToCart}
    //               onRemove={removeFromCart}
    //               onIncrease={increaseQty}
    //               onDecrease={decreaseQty}
    //             />
    //           </motion.div>
    //         ))}
    //       </div>
    //     ) : (
    //       <p className="text-gray-400 italic">
    //         No items found in this category.
    //       </p>
    //     )}
    //   </motion.section>
    // );
  };

  const allProducts = response.flatMap((cat) =>
    cat.items.flatMap((sub) => (sub.items ? sub.items : cat.items))
  );

  const scrollTo = (key) => {
    setDrawerOpen(false);
    setTimeout(() => {
      refs.current[key]?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  };

  return (
    <div className="bg-gradient-to-b from-amber-50 via-white to-amber-50 min-h-screen relative">
      {/* Hero */}
      <Hero
        title="🍽️ Our Signature Menu"
        subtitle="Taste the difference in every bite"
        backgroundImage="/bg.jpg"
      />

      {/* Banner */}
      <div className="p-6 md:px-12 lg:px-20">
        <Banner />
      </div>

      {/* Sticky Topbar */}
      <div className="sticky mb-3 top-16 z-40 bg-white/90 backdrop-blur shadow-md px-6 md:px-12 lg:px-20 py-4 flex items-center gap-3">
        <IoFastFoodOutline className="text-amber-600 text-2xl" />
        <input
          type="text"
          placeholder="Search for your favorite dish..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* All Products */}
      <section
        className="px-6 md:px-12 lg:px-20 pb-12"
        ref={(el) => (refs.current["All Products"] = el)}
      >
        <h2 className="text-3xl font-extrabold text-amber-800 mb-8">
          🍴 All Products
        </h2>
        {filterItems(allProducts).length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filterItems(allProducts).map((item) => (
              <motion.div
                key={item.id}
                ref={(el) => (refs.current[item.name] = el)}
                whileHover={{ scale: 1.02 }}
              >
                <FoodCard
                  item={item}
                  quantity={getQuantity(item.id)}
                  onAdd={addToCart}
                  onRemove={removeFromCart}
                  onIncrease={increaseQty}
                  onDecrease={decreaseQty}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No products available.
          </p>
        )}
      </section>

      {/* Categories */}
      <div className="px-6 md:px-12 lg:px-20 pb-16">
        {response.length > 0 ? (
          response.map((category, idx) => renderCategory(category, idx))
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No menu items available.
          </p>
        )}
      </div>

      {/* Floating Menu Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 bg-amber-600 text-white p-4 rounded-full shadow-lg hover:bg-amber-700 transition z-50"
        onClick={() => setDrawerOpen(true)}
      >
        <FiMenu size={24} />
      </motion.button>

      {/* Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 right-0 w-80 h-full bg-white shadow-2xl z-50 p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-amber-700">Menu</h2>
              <button
                onClick={() => {
                  setDrawerOpen(false);
                  setActiveCategory(null);
                }}
              >
                <FiX size={24} />
              </button>
            </div>

            {!activeCategory ? (
              <ul className="space-y-4">
                <li
                  className="cursor-pointer hover:text-amber-600 font-medium"
                  onClick={() => scrollTo("All Products")}
                >
                  🍽️ All Products
                </li>
                {response.map((cat) => (
                  <li
                    key={cat.title}
                    className="cursor-pointer p-3 rounded-lg bg-amber-50 hover:bg-amber-100 transition"
                    onClick={() => setActiveCategory(cat)}
                  >
                    📂 {cat.title}
                  </li>
                ))}
              </ul>
            ) : (
              <div>
                <button
                  className="flex items-center gap-2 text-sm text-gray-600 mb-4 hover:text-amber-600"
                  onClick={() => setActiveCategory(null)}
                >
                  <FiArrowLeft /> Back to Categories
                </button>

                <h3 className="text-lg font-semibold text-amber-800 mb-4">
                  {activeCategory.title}
                </h3>

                {activeCategory.items[0]?.items ? (
                  activeCategory.items.map((sub) => (
                    <div key={sub.subcategory} className="mb-6">
                      <h4
                        className="text-md font-medium text-gray-700 mb-2 cursor-pointer hover:text-amber-600"
                        onClick={() => scrollTo(sub.subcategory)}
                      >
                        🍴 {sub.subcategory}
                      </h4>
                      <ul className="ml-4 space-y-2">
                        {sub.items.map((item) => (
                          <li
                            key={item.name}
                            className="cursor-pointer text-sm text-gray-600 hover:text-amber-600"
                            onClick={() => scrollTo(item.name)}
                          >
                            🥗 {item.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))
                ) : (
                  <ul className="space-y-2">
                    {activeCategory.items.map((item) => (
                      <li
                        key={item.name}
                        className="cursor-pointer p-2 rounded-lg hover:bg-amber-100 transition"
                        onClick={() => scrollTo(item.name)}
                      >
                        🥗 {item.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Menu;
