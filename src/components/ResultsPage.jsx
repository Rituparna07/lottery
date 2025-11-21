import React, { useState } from "react";
import {
  FaRegFilePdf,
  FaTrophy,
  FaHistory,
  FaChartBar,
} from "react-icons/fa";
import { MdLiveTv } from "react-icons/md";
import { GiPodiumWinner } from "react-icons/gi";
import { BsStars } from "react-icons/bs";

const drawData = [
  {
    name: "Forehead",
    times: [
      { time: "Draw 1 P.M", file: "forehead-1pm.pdf" },
      { time: "Draw 6 P.M", file: "forehead-6pm.pdf" },
      { time: "Draw 8 P.M", file: "forehead-8pm.pdf" },
    ],
    options: [
      { label: "Old Results", icon: <FaHistory /> },
      { label: "Live Draw", icon: <MdLiveTv /> },
      { label: "1st Prize", icon: <GiPodiumWinner /> },
      { label: "2nd Prize", icon: <FaTrophy /> },
      { label: "Bumper Result", icon: <BsStars /> },
      { label: "Result Analysis", icon: <FaChartBar /> },
    ],
  },
  {
    name: "Dhan Kesari",
    times: [
      { time: "Draw 2 P.M", file: "dhan-2pm.pdf" },
      { time: "Draw 7 P.M", file: "dhan-7pm.pdf" },
    ],
    options: [
      { label: "Old Results", icon: <FaHistory /> },
      { label: "Live Draw", icon: <MdLiveTv /> },
      { label: "1st Prize", icon: <GiPodiumWinner /> },
      { label: "2nd Prize", icon: <FaTrophy /> },
    ],
  },
  {
    name: "Lottery Sambad",
    times: [
      { time: "Draw 12 P.M", file: "sambad-12pm.pdf" },
      { time: "Draw 8 P.M", file: "sambad-8pm.pdf" },
    ],
    options: [
      { label: "Old Results", icon: <FaHistory /> },
      { label: "Bumper Result", icon: <BsStars /> },
      { label: "Result Analysis", icon: <FaChartBar /> },
    ],
  },
];

const ResultsPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDraw = drawData[activeIndex];

  return (
    <div className="px-4 py-4 ">
      <div >
        {/* Header */}
        <div className="flex items-center justify-center py-4 mb-8 text-center">
          <h2 className="text-3xl font-extrabold text-blue-800">
            Lottery Results 
          </h2>
        </div>

        {/* Draw Buttons */}
        <div className="mb-10">
          <h3 className="mb-3 text-xl font-semibold text-gray-700">Select Draw Category:</h3>
          <div className="flex flex-wrap gap-3">
            {drawData.map((draw, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`px-5 py-2 font-semibold rounded-lg shadow transition-all ${index === activeIndex
                    ? "bg-blue-600 text-white"
                    : "bg-blue-100 text-blue-800 hover:bg-blue-200"
                  }`}
              >
                {draw.name}
              </button>
            ))}
          </div>
        </div>

        {/* Active Draw Details */}
        <div className="mb-10">
          <h3 className="mb-4 text-2xl font-bold text-gray-800">{activeDraw.name} Draw Results</h3>

          {/* Draw Timings */}
          {activeDraw.times.length > 0 ? (
            <div className="space-y-4">
              {activeDraw.times.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 border rounded-lg shadow-sm bg-gray-50"
                >
                  <div className="text-lg font-medium text-gray-700">{item.time}</div>
                  <a
                    href={`/pdfs/${item.file}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 font-semibold text-white transition bg-red-600 rounded hover:bg-red-700"
                  >
                    <FaRegFilePdf /> Download PDF
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <p className="italic text-gray-500">No draw timings available.</p>
          )}

          {/* Action Buttons */}
          {activeDraw.options.length > 0 && (
            <div className="grid grid-cols-2 gap-4 mt-8 sm:grid-cols-3">
              {activeDraw.options.map((opt, idx) => (
                <button
                  key={idx}
                  className="flex items-center justify-center gap-2 px-4 py-3 font-medium text-gray-800 transition bg-white border border-gray-300 rounded-lg shadow hover:bg-blue-50"
                >
                  {opt.icon}
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
