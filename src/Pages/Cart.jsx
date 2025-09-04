import React, { useState, useEffect } from "react";
import Hero from "../Components/Hero";
import useCartStore from "../Zustand/Store";
import Login from "../Pages/Login";
import { useNavigate } from "react-router-dom";
import RazorpayButton from "../Components/RazorpayButton";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
    getTotalItems,
    getTotalPrice,
  } = useCartStore();

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [token, setToken] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const handleCheckout = () => {
    if (!token) {
      navigate("/login"); // ✅ Navigate to login page
    } else {
      window.location.href = "https://www.google.com"; // replace with your checkout url
    }
  };


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Hero
        title={"Your Orders"}
        subtitle={"Order food with home delivery or take away"}
        backgroundImage={"/bg.jpg"}
      />

      {/* Cart Content */}
      <div className="max-w-5xl mx-auto p-6">
        {cart.length === 0 ? (
          <p className="text-center text-lg text-gray-500 py-12">
            🛒 Your cart is empty
          </p>
        ) : (
          <div className="space-y-6">
            {/* Items */}
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white shadow-md rounded-xl p-4"
              >
                {/* Left - Product Info */}
                <div className="flex items-center space-x-4">
                  <img
                    src={item.images?.[0] || "/placeholder.png"}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-500">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Right - Actions */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border rounded-lg overflow-hidden">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 cursor-pointer text-lg bg-gray-100 hover:bg-gray-200"
                    >
                      -
                    </button>
                    <span className="px-4">{item.qty}</span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 cursor-pointer text-lg bg-gray-100 hover:bg-gray-200"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 cursor-pointer hover:text-red-700"
                  >
                    ✖
                  </button>
                </div>
              </div>
            ))}

            {/* Summary */}
            <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
              <h2 className="text-xl font-bold mb-4">Cart Summary</h2>
              <p className="text-gray-600">
                Total Items:{" "}
                <span className="font-semibold">{getTotalItems()}</span>
              </p>
              <p className="text-gray-600">
                Total Price:{" "}
                <span className="font-semibold">
                  ${getTotalPrice().toFixed(2)}
                </span>
              </p>

              <div className="mt-6 flex justify-between">
  <button
    onClick={clearCart}
    className="px-5 py-2 bg-red-500 cursor-pointer text-white rounded-lg hover:bg-red-600"
  >
    Clear Cart
  </button>

  {token ? (
    // ✅ Show Razorpay button if user has token
    <RazorpayButton
      amountUSD={getTotalPrice().toFixed(2)}
      product={{ items: cart, totalPrice: getTotalPrice().toFixed(2) }}
    />
  ) : (
    // ❌ Show Checkout button if no token (redirects to login)
    <button
      onClick={handleCheckout}
      className="px-5 py-2 bg-green-600 cursor-pointer text-white rounded-lg hover:bg-green-700"
    >
      Checkout
    </button>
  )}
</div>

            </div>
          </div>
        )}
      </div>


    </div>
  );
};

export default Cart;
