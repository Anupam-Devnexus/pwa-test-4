import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HomeSlider from "../Components/HomeSlider";
import SomeWords from "../Components/SomeWords";
import Banner from "../Components/Banner";
import useMenu from "../Zustand/Menu";
import Celebrate from "../Components/Celebrate";
import Hero from "../Components/Hero";
import Reserve from "../Components/Reserve";

const Home = () => {
  const navigate = useNavigate();
  const { data, error, loading, fetchMenu } = useMenu();

  useEffect(() => {
    fetchMenu();
  }, []);
  // console.log(data)
  // console.log("Menu data:", data?.restaurant?.menu);

  // Reusable ImageBox component
  const ImageBox = ({ img, heading, desc, to }) => {
    return (
      <div
        onClick={() => navigate(to)}
        className="relative flex flex-col items-center justify-center h-[250px] cursor-pointer group overflow-hidden rounded-2xl shadow-lg"
        style={{
          backgroundImage: `url(${img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-all"></div>
        <div className="relative z-10 text-center px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
            {heading}
          </h2>
          <p className="mt-2 text-sm md:text-base bg-black/50 p-2 rounded-md text-gray-100 font-semibold opacity-90 max-w-sm mx-auto">
            {desc}
          </p>
          <button className="mt-4 cursor-pointer px-5 py-2 bg-amber-600 hover:bg-amber-700 rounded-lg text-white font-semibold text-sm md:text-base shadow-md">
            Explore →
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      {/* Hero Slider */}
      <Hero
        title="Welcome to Gourmet Haven"
        subtitle="Exquisite flavors, unforgettable experiences."
        backgroundImage="/bg.jpg"
      />
      {/* <HomeSlider data={data} loading={loading} error={error} /> */}

      {/* Navigation Image Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 md:px-16 py-8">
        <ImageBox
          img="/bg.jpg"
          heading="Our Menu"
          desc="Discover delicious meals crafted with love."
          to="/menu"
        />
        <ImageBox
          img="/bg.jpg"
          heading="Shop With Us"
          desc="Get the best ingredients & essentials right here."
          to="/shop"
        />
      </div>

      {/* Some Words Section */}
      <SomeWords />

      {/* Daily Menu Section */}
      <section className="w-full py-12 px-4 md:px-16 bg-gradient-to-b from-amber-50 via-white to-amber-100">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                Our Daily Menu
              </span>
            </h2>
            <p className="mt-2 text-gray-600 text-base md:text-lg">
              Freshly prepared dishes, served with love every day.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-amber-100">
            <Banner />
          </div>
        </div>
      </section>



      <Reserve />
      <Celebrate />
      {/* */}
    </div>
  );
};

export default Home;
