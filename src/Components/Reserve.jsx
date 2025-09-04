import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaChair,
  FaClock,
  FaClipboardList,
  FaCheckCircle,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";

const inputStyle =
  "w-full border border-gray-200 p-3 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition";

const initialForm = {
  date: "",
  table: "",
  time: "",
  people: "",
  customPeople: "",
  name: "",
  email: "",
  additionalInfo: "",
  terms: false,
  otp: "",
  otpVerified: false,
};

const stepVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
};

const steps = [
  { id: 1, label: "Date", icon: <FaCalendarAlt /> },
  { id: 2, label: "Table", icon: <FaChair /> },
  { id: 3, label: "Time & People", icon: <FaClock /> },
  { id: 4, label: "Email & OTP", icon: <FaClipboardList /> },
  { id: 5, label: "Confirm", icon: <FaCheckCircle /> },
];

const Reserve = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const validateStep = async () => {
    if (step === 1 && !form.date) return toast.error("📅 Please select a date.");
    if (step === 2 && !form.table) return toast.error("🪑 Please select a table.");
    if (step === 3 && (!form.time || (!form.people && !form.customPeople)))
      return toast.error("⏰ Select time and number of people.");
    if (step === 4 && !form.otpVerified)
      return toast.error("🔐 Please verify OTP before proceeding.");
    nextStep();
  };

  // Request OTP
  const handleGetOtp = async () => {
    if (!form.email) return toast.error("📧 Enter email first.");
    try {
      const res = await fetch("https://pwa-backend-7683.onrender.com/api/get-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.email, otp: form.otp }),
        });
      const data = await res.json().catch(() => ({}));
      if (res.ok) toast.success(`🔢 OTP sent to ${form.email}`);
      else toast.error(data.message || "❌ Failed to send OTP");
    } catch (err) {
      toast.error("🚨 Network error while sending OTP");
    }
  };

  // Verify OTP
  const handleSubmitOtp = async () => {
    if (!form.otp) return toast.error("🔐 Enter OTP to verify.");
    try {
      const res = await fetch("https://pwa-backend-7683.onrender.com/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, otp: form.otp }),

      });
      const data = await res.json().catch(() => ({
      }));
        console.log("Failed to parse JSON response",res)

      if (res.ok) {
        setForm({ ...form, otpVerified: true });
        toast.success("✅ OTP verified!");
      } else toast.error(data.message || "❌ OTP verification failed");
    } catch (err) {
      toast.error("🚨 Network error during OTP verification");
    }
  };

  // Final Submit
  const handleSubmitBooking = async () => {
    if (!form.terms) return toast.error("⚠️ Please accept Terms & Conditions");
    console.log("Submitting booking:", form);
    try {
      const res = await fetch("https://pwa-backend-7683.onrender.com/api/book-table", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("✅ Booking confirmed!");
        setForm(initialForm);
        setStep(1);
      } else toast.error(data.message || "❌ Booking failed");
    } catch (err) {
      toast.error("🚨 Network error while booking table");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-indigo-200 p-4">
      <Toaster position="top-right" />
      <div className="max-w-4xl w-full bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
        {/* Left */}
        <div className="hidden md:flex md:w-1/2 items-center justify-center">
          <img src="/pwa-192x192.png" alt="Chef" className="rounded-2xl object-cover w-2/3" />
        </div>

        {/* Right */}
        <div className="w-full md:w-1/2 p-8 lg:p-12">
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2 mb-2">
            <FaClipboardList className="text-indigo-500" /> Reserve a Table
          </h2>
          <p className="text-gray-500 mb-6">
            Or Call us at <span className="font-semibold text-gray-800">+91 999888 7777</span>
          </p>

          {/* Stepper */}
          <div className="flex justify-between mb-8">
            {steps.map((s) => (
              <div
                key={s.id}
                className={`flex flex-col items-center text-sm ${step >= s.id ? "text-indigo-600" : "text-gray-400"
                  }`}
              >
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-full border-2 mb-1 transition ${step >= s.id
                    ? "bg-indigo-500 border-indigo-500 text-white"
                    : "border-gray-300 bg-white"
                    }`}
                >
                  {s.icon}
                </div>
                {s.label}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="step1" variants={stepVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 0.4 }} className="space-y-4">
                  <h3 className="text-lg font-semibold">📅 Choose your date</h3>
                  <input type="date" name="date" value={form.date} onChange={handleChange} className={inputStyle} />
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" variants={stepVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 0.4 }} className="space-y-4">
                  <h3 className="text-lg font-semibold">🪑 Select your table</h3>
                  <select name="table" value={form.table} onChange={handleChange} className={inputStyle}>
                    <option value="">-- Select Table --</option>
                    <option value="Table 1">Table 1</option>
                    <option value="Table 2">Table 2</option>
                    <option value="Table 3">Table 3</option>
                    <option value="VIP Lounge">VIP Lounge</option>
                  </select>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="step3" variants={stepVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 0.4 }} className="space-y-4">
                  <h3 className="text-lg font-semibold">⏰ Time & People</h3>
                  <input type="time" name="time" value={form.time} onChange={handleChange} className={inputStyle} />
                  <input type="number" min="1" name="people" placeholder="No. of People" value={form.people} onChange={handleChange} className={inputStyle} />
                </motion.div>
              )}

              {step === 4 && (
                <motion.div key="step4" variants={stepVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 0.4 }} className="space-y-4">
                  <h3 className="text-lg font-semibold">📧 Email & OTP</h3>
                  <div className="flex gap-2">
                    <input type="email" name="email" placeholder="Enter Email" value={form.email} onChange={handleChange} className={inputStyle} />
                    {!form.otpVerified && (
                      <button type="button" onClick={handleGetOtp} className="px-4 py-2 bg-indigo-500 text-white rounded-xl">
                        Get OTP
                      </button>
                    )}
                  </div>
                  {!form.otpVerified && (
                    <div className="flex gap-2 mt-2">
                      <input type="text" name="otp" placeholder="Enter OTP" value={form.otp} onChange={handleChange} className={inputStyle} />
                      <button type="button" onClick={handleSubmitOtp} className="px-4 py-2 bg-green-500 text-white rounded-xl">
                        Submit OTP
                      </button>
                    </div>
                  )}
                  {form.otpVerified && <p className="text-green-600 font-semibold">✅ OTP Verified</p>}
                </motion.div>
              )}

              {step === 5 && (
                <motion.div key="step5" variants={stepVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 0.4 }} className="space-y-4">
                  <h3 className="text-lg font-semibold">👤 Your Details</h3>
                  <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className={inputStyle} />
                  <textarea name="additionalInfo" placeholder="Special Request (Optional)" value={form.additionalInfo} onChange={handleChange} className={inputStyle} />
                  <label className="flex items-center gap-2 text-gray-600">
                    <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} /> I agree to the Terms & Conditions
                  </label>
                  <button onClick={handleSubmitBooking} className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl flex items-center gap-2 transition mt-2">
                    <FaCheckCircle /> Confirm Booking
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button onClick={prevStep} className="px-6 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl flex items-center gap-2 transition">
                <FaArrowLeft /> Back
              </button>
            )}
            {step < steps.length && (
              <button onClick={validateStep} className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl flex items-center gap-2 transition ml-auto">
                Next <FaArrowRight />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reserve;
