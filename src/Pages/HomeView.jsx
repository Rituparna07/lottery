import React from "react";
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
    path: "/draw-tickets",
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

const HomePage = () => {
  return (
    <div className="px-1 py-10 bg-gradient-to-b from-blue-50 via-white to-white">
      {/* Top Section with Right Arrow Box and Dots */}
      <div className="relative max-w-6xl mx-auto mb-8">
        <div className="absolute right-0 flex flex-col items-center justify-center w-10 h-16 bg-white border rounded-md shadow -top-14">
          <HiChevronRight className="text-lg text-gray-700" />
          <HiChevronLeft className="text-lg text-gray-700" />
        </div>

        <div className="flex justify-center mt-6">
          <div className="flex gap-1">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="w-2 h-2 bg-gray-400 rounded-full"></span>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto sm:grid-cols-2 md:grid-cols-3 mb-14 min-h-[500px]">
        {features.map((item, index) => (
          <Link to={item.path} key={index}>
            <div className="flex flex-col items-center p-6 text-center transition duration-300 transform bg-white shadow-lg rounded-2xl hover:shadow-2xl hover:-translate-y-1">
              <img
                src={item.icon}
                alt={item.title}
                className="w-32 h-32 mb-10"
              />
              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {/* Info Section */}
      <div className="max-w-4xl p-8 mx-auto space-y-6 bg-white border border-gray-200 shadow-lg rounded-2xl">
        <h2 className="pb-3 text-2xl font-bold text-center text-blue-800 border-b">
          Gallery
        </h2>

        <div className="space-y-2">
          <div>
            <h3 className="font-semibold text-gray-800">About Us</h3>
            <p className="text-gray-600">
              Welcome to{" "}
              <span className="font-bold text-blue-600">Forehead</span>. It is
              an online lottery ticket selling platform built to serve
              customers across India with secure, fast, and transparent results.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800">Contact Us</h3>
            <p className="text-gray-600">
              Barripur Station Road (Milon), 24 PGS(S), W-B, 149
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800">
              Terms & Conditions
            </h3>
            <p className="text-gray-600">
              Users must follow lottery rules set by the legal authorities.
              Violations can result in account suspension.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800">FAQs & Help</h3>
            <p className="text-gray-600">
              For any help or queries, visit the help section or contact
              support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
