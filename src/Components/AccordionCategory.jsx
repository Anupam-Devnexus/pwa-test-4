import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import ProductCard2 from "./ProductCard2";
import useMenu from "../Zustand/Menu";

// Accordion for Categories + Subcategories
const AccordionCategory = ({ category, scrollTo }) => {
  const [open, setOpen] = useState(false);

  return (
    <li className="ml-1">
      {/* Category */}
      <div
        className="cursor-pointer flex justify-between items-center font-semibold text-gray-800 hover:text-amber-600"
        onClick={() => setOpen(!open)}
      >
        <span>📂 {category.title}</span>
        <FiChevronDown
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </div>

      {/* Subcategories / Items */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="ml-4 mt-2 space-y-2"
          >
            {category.items.map((sub) =>
              sub.items ? (
                <AccordionSubCategory
                  key={sub.subcategory}
                  sub={sub}
                  scrollTo={scrollTo}
                />
              ) : (
                <li
                  key={sub.name}
                  className="cursor-pointer text-sm text-gray-600 hover:text-amber-600 ml-2"
                  onClick={() => scrollTo(sub.name)}
                >
                  🥗 {sub.name}
                </li>
              )
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

// Accordion for Subcategory
const AccordionSubCategory = ({ sub, scrollTo }) => {
  const [open, setOpen] = useState(false);

  return (
    <li>
      <div
        className="cursor-pointer flex justify-between items-center text-gray-700 hover:text-amber-600 font-medium"
        onClick={() => setOpen(!open)}
      >
        <span>🍴 {sub.subcategory}</span>
        <FiChevronDown
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="ml-4 mt-2 space-y-1"
          >
            {sub.items.map((item) => (
              <li
                key={item.name}
                className="cursor-pointer text-sm text-gray-600 hover:text-amber-600 ml-2"
                onClick={() => scrollTo(item.name)}
              >
                🥗 {item.name}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

export default function Menu() {
  const { menu, loading } = useMenu();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setDrawerOpen(false);
    }
  };

  if (loading) return <p className="text-center">Loading menu...</p>;

  return (
    <div className="p-6">
      {/* Menu Section */}
      {menu.map((cat) => (
        <section key={cat.title} id={cat.title} className="mb-10">
          <h2 className="text-2xl font-bold text-amber-700 mb-4">
            {cat.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cat.items.map((sub) =>
              sub.items ? (
                <React.Fragment key={sub.subcategory}>
                  <h3
                    id={sub.subcategory}
                    className="col-span-full text-lg font-semibold text-gray-800 mb-2"
                  >
                    {sub.subcategory}
                  </h3>
                  {sub.items.map((item) => (
                    <div id={item.name} key={item.name}>
                      <ProductCard2 product={item} />
                    </div>
                  ))}
                </React.Fragment>
              ) : (
                <div id={sub.name} key={sub.name}>
                  <ProductCard2 product={sub} />
                </div>
              )
            )}
          </div>
        </section>
      ))}

      {/* Floating Drawer Button */}
      <button
        className="fixed bottom-6 right-6 bg-amber-600 text-white p-4 rounded-full shadow-lg hover:bg-amber-700 transition"
        onClick={() => setDrawerOpen(true)}
      >
        <FiMenu size={24} />
      </button>

      {/* Drawer + Overlay */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setDrawerOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed bottom-0 right-0 w-full sm:w-96 h-[70vh] bg-white shadow-2xl z-50 rounded-t-2xl p-6 flex flex-col"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b pb-3 mb-4">
                <h2 className="text-lg font-semibold text-amber-700">Menu</h2>
                <button onClick={() => setDrawerOpen(false)}>
                  <FiX size={22} className="text-gray-600 hover:text-red-500" />
                </button>
              </div>

              {/* Scrollable links */}
              <ul className="space-y-3 overflow-y-auto pr-2">
                <li
                  className="cursor-pointer font-medium hover:text-amber-600"
                  onClick={() => scrollTo("All Products")}
                >
                  🍽️ All Products
                </li>

                {menu.map((cat) => (
                  <AccordionCategory
                    key={cat.title}
                    category={cat}
                    scrollTo={scrollTo}
                  />
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
