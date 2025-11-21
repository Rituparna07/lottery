import React from "react";

const TicketSelector = ({ selectedTime, setSelectedTime }) => {
  const times = ["1PM", "6PM", "8PM"];

  return (
    <div className="flex justify-center gap-4 my-6">
      {times.map((time) => (
        <button
          key={time}
          onClick={() => setSelectedTime(time)}
          className={`px-4 py-2 rounded-full font-semibold transition ${
            selectedTime === time
              ? "bg-red-600 text-white shadow"
              : "bg-gray-200 text-gray-800 hover:bg-red-400 hover:text-white"
          }`}
        >
          {time}
        </button>
      ))}
    </div>
  );
};

export default TicketSelector; // ✅ This line is required
