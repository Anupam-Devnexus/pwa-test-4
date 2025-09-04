import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import GlobalSearch from "./GlobalSearch";
import useMenu from "../Zustand/Menu";
import Login from "../Pages/Login"

// 🔹 Icons
import { CiSearch, CiMenuFries } from "react-icons/ci";
import { IoBagHandleOutline } from "react-icons/io5";
import { MdHome, MdFastfood } from "react-icons/md";
import { GiFruitBowl, GiMeat, GiCakeSlice, GiWineBottle, GiHotMeal } from "react-icons/gi";
import Store from "../Zustand/Store"

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);

  const { data, error, loading, fetchMenu } = useMenu()
  const {cart} = Store()
  const cartCount = cart.length;

  useEffect(() => {
    fetchMenu()
  }, [])
  // console.log(data?.restaurant?.name)
  const Name = data?.restaurant?.name;

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleSelect = (item) => {
    // navigate or scroll to item section
    document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navdata = [
    { label: "Home", path: "/", icon: <MdHome /> },
    { label: "Menu", path: "/menu", icon: <MdFastfood /> },
    // {label:"Reservation" , path:"/reservations" },
    { label: "Shop", path: "/shop" },
    // { label: "Login", path: "/login" }

  ];

  return (
    <motion.nav
      initial={{ backgroundColor: "rgba(255,255,255,0)" }}
      animate={{ backgroundColor: scrolled ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)" }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 w-full z-50 ${scrolled ? "backdrop-blur-md" : ""}`}
    >
      <div className={`max-w-7xl ${scrolled ? "text-amber-500" : "text-gray-100"} mx-auto flex items-center justify-between px-6 py-4`}>
        {/* Logo */}
        <div
          className="flex items-center gap-2 font-bold text-xl cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src="/pwa-192x192.png" alt="Logo" className="w-8 h-8" />
          {Name}
        </div>



        {/* Right - Search + Cart */}
        <div className="flex items-center gap-4">
          {/* Desktop Nav */}
          <ul className="hidden md:flex gap-8 items-center font-medium">
            {navdata.map((item) =>
              item.submenu ? (
                <li
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setSubmenuOpen(true)}
                  onMouseLeave={() => setSubmenuOpen(false)}
                >
                  <span className="cursor-pointer text-white hover:text-amber-600 flex items-center gap-1">
                    {item.label}
                  </span>
                  <AnimatePresence>
                    {submenuOpen && (
                      <motion.ul
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg overflow-hidden z-50"
                      >
                        {item.submenu.map((sub) => (
                          <li
                            key={sub.label}
                            onClick={() => navigate(sub.path)}
                            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                          >
                            {sub.icon} {sub.label}
                          </li>
                        ))}
                      </motion.ul>
                    )}

                  </AnimatePresence>

                </li>
              ) : (
                <li
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  className="cursor-pointer hover:text-amber-600"
                >
                  {item.label}
                </li>

              )
            )}


          </ul>
           {/* <GlobalSearch onSelect={handleSelect} /> */}
          <div className="relative cursor-pointer" onClick={() => navigate("/cart")}>
            <IoBagHandleOutline size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            <CiMenuFries size={26} />
          </button>
        </div>
      </div>


      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setMobileOpen(false)} // close when clicking outside
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 left-0 h-screen w-3/4 
                   bg-gradient-to-b from-amber-500 to-orange-400 
                   text-white shadow-2xl z-50 p-6 rounded-r-2xl"
            >
              {/* Header inside Drawer */}
              <div className="flex items-center justify-between mb-6">
                <div
                  className="flex items-center gap-2 font-bold text-lg cursor-pointer"
                  onClick={() => {
                    navigate("/");
                    setMobileOpen(false);
                  }}
                >
                  <img src="/pwa-192x192.png" alt="Logo" className="w-8 h-8" />
                  FORES <span className="font-light">Restaurant</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="text-2xl">
                  ✕
                </button>
              </div>

              {/* Navigation Links */}
              <ul className="space-y-4">
                {navdata.map((item) =>
                  item.submenu ? (
                    <li key={item.label}>
                      <details className="group">
                        <summary className="cursor-pointer font-medium text-lg flex justify-between items-center">
                          {item.label}
                          <span className="text-sm opacity-70 group-open:rotate-90 transition-transform">›</span>
                        </summary>
                        <ul className="ml-4 mt-2 space-y-2 text-sm text-orange-100">
                          {item.submenu.map((sub) => (
                            <li
                              key={sub.label}
                              onClick={() => {
                                navigate(sub.path);
                                setMobileOpen(false);
                              }}
                              className="cursor-pointer hover:text-white"
                            >
                              {sub.label}
                            </li>
                          ))}
                        </ul>
                      </details>
                    </li>
                  ) : (
                    <li
                      key={item.label}
                      onClick={() => {
                        navigate(item.path);
                        setMobileOpen(false);
                      }}
                      className="cursor-pointer font-medium text-lg hover:text-yellow-200"
                    >
                      {item.label}
                    </li>
                  )
                )}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>


    </motion.nav>
  );
};

export default Navigation;
