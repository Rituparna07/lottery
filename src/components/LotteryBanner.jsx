import React from "react";

const LotteryBanner = () => {
  return (
    <div className="w-full bg-gradient-to-tr from-yellow-400 via-rose-500 to-pink-500 text-white py-3">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Left: Text */}
        <div className="md:w-2/3">
          <h2 className="text-xs md:text-sm bg-white text-pink-600 inline-block font-bold px-3 py-1 rounded-full mb-2">
            Govt. Approved Lottery
          </h2>
          <h1 className="text-3xl md:text-4xl font-extrabold leading-snug drop-shadow">
            Win <span className="text-yellow-200">₹1 Crore</span> Everyday!
          </h1>
          <p className="mt-2 text-base font-medium">Nagaland State Lottery Draw Times:</p>
          <ul className="mt-1 text-sm md:text-base space-y-0.5">
            <li>🎯 <strong>1 PM</strong> – Dear Morning</li>
            <li>🎯 <strong>6 PM</strong> – Dear Day</li>
            <li>🎯 <strong>8 PM</strong> – Dear Night</li>
          </ul>
          <button className="mt-4 bg-white text-pink-600 px-5 py-1.5 rounded-full font-semibold shadow hover:bg-yellow-100 transition">
            Buy Tickets Now
          </button>
        </div>

        {/* Right: Prize Image */}
        <div className="md:w-1/3 w-full">
          <img
            src="https://thumbs.dreamstime.com/b/colorful-balloons-confetti-surrounding-lottery-tickets-festive-illustration-perfect-celebrating-wins-good-fortune-381555190.jpg"
            alt="Winning Cash Prize"
            className="w-full h-auto object-contain drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default LotteryBanner;
