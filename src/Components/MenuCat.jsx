import React, { useState } from "react";
import MenuListItem from "./MenuItem";
import MenuModal from "./PopUp/MenuModal";

const MenuCat = ({ title = "Starters", subtitle, menu = [] }) => {
  const [selectedItem, setSelectedItem] = useState(null);

  // ✅ Extract emoji safely
  const extractEmoji = (text = "") => {
    if (!text) return null;
    const match = text.match(
      /^(\p{Emoji_Presentation}|\p{Extended_Pictographic})/u
    );
    return match ? match[0] : null;
  };

  // ✅ Check for subcategories more reliably
  const hasSubcategories =
    Array.isArray(menu) && menu.some((m) => Array.isArray(m?.items));

  return (
    <div className="py-10 px-6 md:px-12">
      {/* Section Title */}
      <div className="flex items-center justify-center">
        <img src="/divider.svg" alt="divider" className="mb-4 w-28" />
      </div>

      <h2 className="text-3xl font-bold text-center mb-2 text-amber-700">
        {title}
      </h2>
      {subtitle && (
        <p className="text-center text-gray-500 mb-8">{subtitle}</p>
      )}

      {/* Render subcategories if available */}
      {hasSubcategories ? (
        menu.map((subcat, idx) => {
          const emoji = extractEmoji(subcat.subcategory || "");
          const cleanTitle = (subcat.subcategory || "").replace(
            /^(\p{Emoji_Presentation}|\p{Extended_Pictographic})\s*/u,
            ""
          );

          return (
            <div key={subcat._id || idx} className="mb-12">
              {subcat.subcategory && (
                <h3 className="text-2xl font-semibold mb-6 flex items-center justify-center gap-2 text-gray-800">
                  {emoji && <span className="text-3xl">{emoji}</span>}
                  {cleanTitle}
                </h3>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {subcat.items?.map((item) => (
                  <MenuListItem
                    key={item._id || item.id || item.name}
                    item={item}
                    onClick={() => setSelectedItem(item)}
                  />
                ))}
              </div>
            </div>
          );
        })
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menu.map((item) => (
            <MenuListItem
              key={item._id || item.id || item.name}
              item={item}
              onClick={() => setSelectedItem(item)}
            />
          ))}
        </div>
      )}

      {/* Modal (render only when item selected) */}
      {selectedItem && (
        <MenuModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  );
};

export default MenuCat;
