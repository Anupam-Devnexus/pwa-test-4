import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdClose } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Login = ({ isOpen = true, onClose, onNavigate, mode = "page" }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate()

  if (mode === "modal" && !isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Example API call
      localStorage.setItem("user", email, password)
      const response = await fetch("https://pwa-backend-7683.onrender.com/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.message || "Login failed");
      console.log(data)
      localStorage.setItem("token", data.refreshToken);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate('/cart')
      if (mode === "modal" && onClose) onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const cardContent = (
    <motion.div
      className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 flex flex-col gap-6 
      ${mode === "page" ? "mx-auto my-12" : ""}`}
      initial={{ y: 60, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: 60, opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
    >
      {/* Close button (only in modal) */}
      {mode === "modal" && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition"
        >
          <MdClose size={26} />
        </button>
      )}

      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-800 text-center">
        Welcome Back 👋
      </h2>
      <p className="text-gray-500 text-center text-sm">
        Login to continue exploring delicious food
      </p>

      {/* Error message */}
      {error && <p className="text-red-500 text-center text-sm">{error}</p>}

      {/* Form */}
      <form onSubmit={handleLogin} className="flex flex-col gap-4 mt-2">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
          required
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.95 }}
          disabled={loading}
          className="bg-amber-500 text-white py-3 rounded-xl font-semibold hover:bg-amber-600 transition disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </motion.button>
      </form>

      {/* Divider */}
      {/* <div className="flex items-center gap-3">
        <hr className="flex-1 border-gray-300" />
        <span className="text-sm text-gray-400">or</span>
        <hr className="flex-1 border-gray-300" />
      </div> */}

      {/* Social login */}
      {/* <div className="flex flex-col gap-3">
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-2 border py-3 rounded-xl hover:bg-gray-100 transition"
        >
          <FcGoogle size={20} /> Continue with Google
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-2 border py-3 rounded-xl hover:bg-gray-100 transition"
        >
          <FaFacebook size={20} className="text-blue-600" /> Continue with
          Facebook
        </motion.button>
      </div> */}

      {/* Navigation */}
      <p className="text-center text-gray-600 text-sm">
        Don’t have an account?{" "}
        <button
          onClick={() => navigate('/signup')}
          className="text-amber-600 font-semibold hover:underline"
        >
          Sign up
        </button>
      </p>
      <button
        onClick={() => navigate('/menu')}
        className="bg-green-600 text-white rounded-2xl cursor-pointer py-3 font-semibold hover:underline"
      >
        Back
      </button>
    </motion.div>
  );

  // Render modal or full page
  return mode === "modal" ? (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Background with parallax */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600")',
              backgroundAttachment: "fixed",
            }}
          ></div>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
          {cardContent}
        </motion.div>
      )}
    </AnimatePresence>
  ) : (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {cardContent}
    </div>
  );
};

export default Login;
