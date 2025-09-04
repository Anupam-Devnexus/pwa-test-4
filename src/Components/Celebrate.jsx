import React from 'react'
import { useNavigate } from 'react-router-dom'

const Celebrate = () => {
    const navigate = useNavigate()
  return (
    <section 
      className="relative w-full h-[500px] bg-cover bg-center bg-fixed flex items-center justify-center"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content Box */}
      <div className="relative bg-white/90 backdrop-blur-md rounded-xl px-4 py-8 max-w-lg text-center shadow-lg">
        <h1 className="text-4xl font-bold text-amber-600 mb-2">Celebrate!</h1>
        <h2 className="text-md font-semibold text-gray-700 mb-4">Moments Worth Remembering</h2>
        <p className="text-gray-600">
          Join us in making every moment magical. Explore events, parties, and special occasions that bring joy and memories to last a lifetime.
        </p>
      <button
          className="bg-amber-400 mx-auto cursor-pointer w-full max-w-xs mt-6 md:max-w-sm text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-amber-500 transition-transform duration-300 transform hover:scale-105"
      onClick={() => navigate('/shop')}
      >
        Contact Us
      </button>
      </div>

    </section>
  )
}

export default Celebrate
