import React, { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import useMenu from "../Zustand/Menu";

const GlobalSearch = () => {
  const { data } = useMenu();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  // ✅ Flatten categories into searchable items
  const allItems = useMemo(() => {
    if (!Array.isArray(data?.restaurant?.menu)) return [];

    return data.restaurant.menu.flatMap((category) => {
      if (Array.isArray(category.items)) {
        if (!category.items[0]?.items) {
          return category.items; // flat
        }
        return category.items.flatMap((sub) => sub.items || []); // nested
      }
      return [];
    });
  }, [data]);

  // ✅ Filtered results
  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    return allItems.filter((item) =>
      item?.name?.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, allItems]);

  // Handle ESC to close
  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape") setOpen(false);
  }, []);

  useEffect(() => {
    if (open) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, handleKeyDown]);

  return (
    <div>
      {/* Floating Search Icon */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-amber-400 to-yellow-300 
                   text-black p-3 rounded-full shadow-lg cursor-pointer 
                   hover:scale-110 transition-transform z-50"
      >
        <FiSearch size={22} />
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex justify-center items-start p-6 z-50"
          >
            <motion.div
              initial={{ y: -100 }}
              animate={{ y: 0 }}
              exit={{ y: -100 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="bg-white rounded-2xl w-full max-w-3xl p-6 shadow-xl"
            >
              {/* Search Input */}
              <div className="flex items-center border-b border-gray-300 pb-2">
                <FiSearch className="text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Search for dishes, beverages..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full outline-none text-lg"
                  autoFocus
                />
                <button
                  onClick={() => setOpen(false)}
                  className="ml-4 text-gray-500 hover:text-gray-800"
                >
                  ✖
                </button>
              </div>

              {/* Search Results */}
              <div className="mt-4 max-h-[400px] overflow-y-auto space-y-2">
                {query && filtered.length > 0 ? (
                  filtered.map((item) => (
                    <motion.div
                      key={item.id}
                      onClick={() => {
                        const el = document.getElementById(`item-${item.id}`);
                        if (el) {
                          el.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }
                        setOpen(false);
                      }}
                      whileHover={{ scale: 1.02 }}
                      className="p-3 bg-gray-50 hover:bg-gray-100 rounded-lg cursor-pointer shadow-sm"
                    >
                      <h3 className="text-lg font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {item.description || "No description"}
                      </p>
                      <span className="text-sm text-blue-600 font-bold">
                        ${item.price}
                      </span>
                    </motion.div>
                  ))
                ) : query ? (
                  <div className="flex justify-center items-center h-40 text-gray-500">
                    ❌ No results found.
                  </div>
                ) : (
                  <div className="flex justify-center items-center h-40 text-gray-400">
                    🔍 Start typing to search menu...
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GlobalSearch;
