import React, { useState, useEffect } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { Link } from "react-router-dom";

const features = [
  {
    title: "Retailers Shop",
    icon: "https://img.icons8.com/color/96/shop.png",
    path: "/retailers",
  },
  {
    title: "Draw Tickets",
    icon: "https://img.icons8.com/color/96/time.png",
    path: "/drawtickets",
  },
  {
    title: "Results",
    icon: "https://img.icons8.com/color/96/trophy.png",
    path: "/results",
  },
  {
    title: "Tickets Search",
    icon: "https://img.icons8.com/color/96/search.png",
    path: "/search",
  },
  {
    title: "Lucky Charms",
    icon: "https://img.icons8.com/color/96/diamond--v1.png",
    path: "/charms",
  },
  {
    title: "Customer Support",
    icon: "https://img.icons8.com/color/96/technical-support.png",
    path: "/support",
  },
];

const sliderImages = [
  "https://images.pexels.com/photos/15925244/pexels-photo-15925244.jpeg",
  "https://images.pexels.com/photos/5550130/pexels-photo-5550130.jpeg",
  "https://images.pexels.com/photos/1048274/pexels-photo-1048274.jpeg",
  "https://images.pexels.com/photos/1048273/pexels-photo-1048273.jpeg"
];

const techImages = [
  "https://as1.ftcdn.net/jpg/01/69/97/72/1000_F_169977284_4zqA7en1WxUUd2HxFxt9d4eDGOJJFbSA.jpg",
  "https://dims.apnews.com/dims4/default/4029ae9/2147483647/strip/true/crop/3824x2550%2B0%2B0/resize/599x399%21/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2Fcb%2F76%2F0ce78a470469f275124b940fef1d%2F2e25921cc8f244078133c8654c72ddfd",
  "https://static.vecteezy.com/system/resources/previews/017/677/848/non_2x/realistic-3d-detailed-ball-lottery-banner-card-vector.jpg",
  "https://static.vecteezy.com/system/resources/previews/003/288/234/non_2x/lottery-drum-horizontal-banner-vector.jpg"
];

const HomePage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [techIndex, setTechIndex] = useState(0);

  // Auto-slide for sliderImages every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === sliderImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // change slide every 4 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? sliderImages.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
  };

  const prevTech = () => {
    setTechIndex((prev) => (prev === 0 ? techImages.length - 1 : prev - 1));
  };

  const nextTech = () => {
    setTechIndex((prev) => (prev === techImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="px-1 py-2 bg-gradient-to-b">
      {/* Slider Section */}
      <div className="relative mx-auto mb-6 overflow-hidden rounded-lg max-w-7xl h-72 md:h-80">
        <img
          src={sliderImages[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          className="object-cover w-full h-full"
        />

        {/* Navigation Arrows */}
        <div className="absolute flex space-x-2 top-4 right-4">
          <button
            onClick={nextSlide}
            className="flex items-center justify-center w-10 h-10 text-white transition bg-blue-600 rounded-full shadow hover:bg-blue-700"
            aria-label="Next Slide"
          >
            <HiChevronRight className="text-xl" />
          </button>
          <button
            onClick={prevSlide}
            className="flex items-center justify-center w-10 h-10 text-white transition bg-blue-600 rounded-full shadow hover:bg-blue-700"
            aria-label="Previous Slide"
          >
            <HiChevronLeft className="text-xl" />
          </button>
        </div>

        {/* Dots */}
        <div className="absolute flex space-x-4 transform -translate-x-1/2 bottom-4 left-1/2">
          {sliderImages.map((_, idx) => (
            <span
              key={idx}
              className={`w-3 h-3 rounded-full cursor-pointer ${
                idx === currentIndex ? "bg-gray-900" : "bg-gray-400"
              }`}
              onClick={() => setCurrentIndex(idx)}
            ></span>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid max-w-6xl grid-cols-1 gap-4 mx-auto sm:grid-cols-2 md:grid-cols-3 mb-14 min-h-[400px]">
        {features.map((item, index) => (
          <Link to={item.path} key={index}>
            <div className="flex flex-col items-center h-48 p-2 text-center transition duration-300 transform bg-white shadow-lg rounded-xl hover:shadow-2xl hover:-translate-y-1">
              <img src={item.icon} alt={item.title} className="w-24 h-24 mb-6" />
              <h3 className="text-base font-semibold text-gray-800">{item.title}</h3>
            </div>
          </Link>
        ))}
      </div>

      {/* Tech Image Slider */}
      <div className="relative w-full max-w-6xl mx-auto overflow-hidden rounded-lg shadow h-80">
        <img
          src={techImages[techIndex]}
          alt={`Tech ${techIndex + 1}`}
          className="object-cover w-full h-full transition-all duration-500"
        />

        {/* Tech Arrows */}
        <div className="absolute transform -translate-y-1/2 top-1/2 left-2">
          <button
            onClick={prevTech}
            className="p-2 text-white bg-blue-600 rounded-full shadow hover:bg-blue-700"
          >
            <HiChevronLeft />
          </button>
        </div>
        <div className="absolute transform -translate-y-1/2 top-1/2 right-2">
          <button
            onClick={nextTech}
            className="p-2 text-white bg-blue-600 rounded-full shadow hover:bg-blue-700"
          >
            <HiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
