import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import useCartStore from "../Zustand/Store";

const Payment = () => {
  const [method, setMethod] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const { getTotalItems, getTotalPrice, clearCart } = useCartStore();

  // ✅ Load user details from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!method) {
      toast.error("⚠️ Please select a payment method!");
      return;
    }

    if (method === "Cash") {
      toast.success("✅ Order placed successfully with Cash on Delivery!");
      clearCart(); // optional: clear cart after order
      setTimeout(() => navigate("/"), 1500); // delay to show toast
    } else {
      toast("💳 Redirecting to online payment...", { icon: "⏳" });
      // Here you could integrate your payment gateway
      setTimeout(()=>{

        navigate("/cart"); // redirect to cart or payment gateway
      },500)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <Toaster position="top-center" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Payment Details
        </h2>

        {/* ✅ Order & User Info */}
        {user && (
          <div className="bg-gray-50 rounded-xl p-4 mb-6 text-gray-700 space-y-1">
            <p className="font-semibold">
              👤 Name: <span className="font-normal">{user.name}</span>
            </p>
            <p className="font-semibold">
              📧 Email: <span className="font-normal">{user.email}</span>
            </p>
            <p className="font-semibold">
              📞 Phone: <span className="font-normal">{user.phone}</span>
            </p>
            <p className="font-semibold">
              📍 Address:{" "}
              <span className="font-normal">
                {user.address}, {user.pincode}
              </span>
            </p>
            <p className="font-semibold">
              🛒 Items: <span className="font-normal">{getTotalItems()}</span>
            </p>
            <p className="font-semibold">
              💰 Total:{" "}
              <span className="font-normal">₹{getTotalPrice()}</span>
            </p>
          </div>
        )}

        {/* ✅ Payment Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Cash Option */}
          <label
            className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${
              method === "Cash"
                ? "border-indigo-500 bg-indigo-50"
                : "border-gray-300"
            }`}
          >
            <input
              type="radio"
              name="payment"
              value="Cash"
              checked={method === "Cash"}
              onChange={(e) => setMethod(e.target.value)}
              className="w-5 h-5 text-indigo-600"
            />
            <span className="text-gray-700 font-medium">Cash on Delivery</span>
          </label>

          {/* Online Option */}
          <label
            className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${
              method === "Online"
                ? "border-indigo-500 bg-indigo-50"
                : "border-gray-300"
            }`}
          >
            <input
              type="radio"
              name="payment"
              value="Online"
              checked={method === "Online"}
              onChange={(e) => setMethod(e.target.value)}
              className="w-5 h-5 text-indigo-600"
            />
            <span className="text-gray-700 font-medium">Online Payment</span>
          </label>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Confirm Payment
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Payment;
