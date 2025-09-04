import React from "react";

const SomeWords = () => {
  const data = [
    {
      image: "/pwa-192x192.png",
      title: "Some words about us",
      subTitle: "Cum doctus civibus efficiantur in imperdiet deterruisset.",
      desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      desc2: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
  ];

  return (
    <section className="w-full py-12 px-6 md:px-16 bg-gradient-to-r from-amber-100 via-white to-amber-50">
      {data.map((item, index) => (
        <div
          key={index}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
        >
          {/* Left Image */}
          <div className="flex justify-center md:justify-start">
            <img
              src={item.image}
              alt={item.title}
              className="w-40 h-40 md:w-56 md:h-56 object-contain rounded-2xl shadow-lg"
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col gap-4 text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900">
              {item.title}
            </h2>
            <p className="text-lg text-amber-700 font-medium">
              {item.subTitle}
            </p>
            <p className="text-gray-700 leading-relaxed">{item.desc}</p>
            <p className="text-gray-600 leading-relaxed">{item.desc2}</p>

            <button className="self-center md:self-start mt-4 px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg shadow-md transition">
              Learn More →
            </button>
          </div>
        </div>
      ))}
    </section>
  );
};

export default SomeWords;
