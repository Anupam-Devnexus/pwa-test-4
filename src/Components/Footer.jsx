import React from "react";
import { FaMapMarkerAlt, FaClock, FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { motion } from "framer-motion";

const Footer = () => {
  const socialIcons = [
    { icon: <FaFacebookF />, link: "#" },
    { icon: <FaInstagram />, link: "#" },
    { icon: <FaWhatsapp />, link: "#" },
    { icon: <HiOutlineMail />, link: "#" },
  ];

  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-12 px-6 md:px-16">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Address */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-amber-500" />
            <h3 className="font-semibold text-white">Address</h3>
          </div>
          <p>97845 Baker st. 567</p>
          <p>Los Angeles – US</p>
        </div>

        {/* Reservations */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <HiOutlineMail className="text-amber-500" />
            <h3 className="font-semibold text-white">Reservations</h3>
          </div>
          <p>+94 423-23-221</p>
          <p>reservations@Foores.com</p>
        </div>

        {/* Opening Hours */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <FaClock className="text-amber-500" />
            <h3 className="font-semibold text-white">Opening Hours</h3>
          </div>
          <p>Mon – Sat: 10am – 11pm</p>
          <p>Sunday: Closed</p>
        </div>

        {/* Keep in touch */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-white">Keep in touch</h3>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 rounded-l-md bg-gray-800 text-gray-300 focus:outline-none flex-1"
            />
            <button className="bg-amber-500 cursor-pointer px-4 py-2 rounded-r-md hover:bg-amber-600 transition-colors">
              Submit
            </button>
          </div>
          <div className="flex gap-4 mt-4">
            {socialIcons.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                target="_blank"
                whileHover={{ scale: 1.2, color: "#f59e0b" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-gray-300 text-xl"
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom text */}
      <div className="mt-10 text-center text-gray-500 text-sm">
        © Foores Restaurant – All rights reserved
      </div>

    </footer>
  );
};

export default Footer;
