import React, { useState } from "react";
import {
  FaTrophy,
  FaListOl,
  FaHashtag,
  FaBullseye,
  FaBarcode,
  FaListUl,
  FaRedo,
  FaSearch,
  FaTimes
} from "react-icons/fa";

const TicketSearch = () => {
  const [modalContent, setModalContent] = useState(null); // null or "last4" or "middle"

  // State for form inputs in modal
  const [digitInput, setDigitInput] = useState("");
  const [dateInput, setDateInput] = useState(() => {
    // Default to today's date in yyyy-mm-dd format
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [timeInput, setTimeInput] = useState("13"); // 13 = 1 PM, 18 = 6 PM, 20 = 8 PM

  const openModal = (type) => {
    setModalContent(type);
    // Reset inputs when modal opens
    setDigitInput("");
    setDateInput(new Date().toISOString().split("T")[0]);
    setTimeInput("13");
  };

  const closeModal = () => {
    setModalContent(null);
  };

  const handleCheck = () => {
    console.log("Searching with values:");
    console.log("Digits:", digitInput);
    console.log("Date:", dateInput);
    console.log("Time:", timeInput);
    alert(`Searching for ${modalContent === "last4" ? "Last 4 Digit" : "Middle Numbers"}\nDigits: ${digitInput}\nDate: ${dateInput}\nTime: ${timeInput === "13" ? "1 PM" : timeInput === "18" ? "6 PM" : "8 PM"}`);
    // Here you can add your actual search logic
  };

  const sections = [
    {
      title: "Check Your Prize",
      buttons: [
        {
          label: "Check Your Prize",
          icon: <FaTrophy />,
          color: "bg-blue-600 hover:bg-blue-700",
          action: () => console.log("Checking your prize..."),
        },
        {
          label: "First Prize Winners (AI)",
          icon: <FaTrophy />,
          color: "bg-purple-600 hover:bg-purple-700",
          action: () => console.log("Searching AI first prize winners..."),
        },
        {
          label: "Repeat Numbers (AI)",
          icon: <FaRedo />,
          color: "bg-purple-600 hover:bg-purple-700",
          action: () => console.log("Checking repeat numbers..."),
        }
      ]
    },
    {
      title: "Ticket Number Search",
      buttons: [
        {
          label: "Middle Numbers",
          icon: <FaListOl />,
          color: "bg-indigo-600 hover:bg-indigo-700",
          action: () => openModal("middle"),  // Open modal for Middle Numbers
        },
        {
          label: "Last 4 Digit",
          icon: <FaHashtag />,
          color: "bg-indigo-600 hover:bg-indigo-700",
          action: () => openModal("last4"),  // Open modal for Last 4 Digit
        },
        {
          label: "Target Numbers",
          icon: <FaBullseye />,
          color: "bg-indigo-600 hover:bg-indigo-700",
          action: () => console.log("Searching target numbers..."),
        },
        {
          label: "Scan Ticket",
          icon: <FaBarcode />,
          color: "bg-indigo-600 hover:bg-indigo-700",
          action: () => console.log("Scanning ticket..."),
        }
      ]
    },
    {
      title: "Your Ticket List",
      buttons: [
        {
          label: "View Your Ticket List",
          icon: <FaListUl />,
          color: "bg-green-600 hover:bg-green-700",
          action: () => console.log("Opening ticket list..."),
        }
      ]
    }
  ];

  return (
    <div className="relative min-h-screen px-4 py-10 bg-gradient-to-r from-gray-100 to-white sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="flex items-center justify-center gap-3 mb-2 text-3xl font-bold text-blue-800 sm:text-4xl">
            <FaSearch className="text-blue-500" />
            Ticket Search
          </h1>
          <p className="text-gray-600 text-md">Quickly explore and manage all your tickets.</p>
        </div>

        {/* Sections */}
        <div className="space-y-16">
          {sections.map((section, index) => (
            <div key={index}>
              <h2 className="pb-2 mb-6 text-2xl font-bold text-gray-800 border-b">
                {section.title}
              </h2>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                {section.buttons.map((btn, i) => (
                  <button
                    key={i}
                    onClick={btn.action}
                    className={`${btn.color} text-white px-5 py-3 rounded-xl shadow-md flex items-center gap-3 text-base font-semibold transition-all duration-200 hover:scale-105`}
                  >
                    {btn.icon}
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {modalContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="relative w-full max-w-lg p-6 bg-white shadow-lg rounded-xl">
            <button
              onClick={closeModal}
              className="absolute text-gray-500 top-4 right-4 hover:text-gray-700"
              aria-label="Close modal"
            >
              <FaTimes size={24} />
            </button>

            {/* Modal header */}
            <h3 className="mb-4 text-xl font-bold">
              Search by {modalContent === "last4" ? "Last 4 Digits" : "Middle Numbers"}
            </h3>

            {/* Digit input */}
            <input
              type="text"
              maxLength={modalContent === "last4" ? 4 : 10} // example max length for middle numbers
              placeholder={modalContent === "last4" ? "Enter last 4 digits" : "Enter middle numbers"}
              value={digitInput}
              onChange={(e) => setDigitInput(e.target.value.replace(/\D/g, ""))} // only numbers allowed
              className="w-full px-3 py-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />

            {/* Date picker */}
            <label className="block mb-1 font-semibold">Select Date</label>
            <input
              type="date"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="w-full px-3 py-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />

            {/* Time selection */}
            <label className="block mb-1 font-semibold">Select Time</label>
            <div className="flex gap-6 mb-6">
              {["13", "18", "20"].map((time) => (
                <label key={time} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="time"
                    value={time}
                    checked={timeInput === time}
                    onChange={() => setTimeInput(time)}
                    className="cursor-pointer"
                  />
                  {time === "13" ? "1 PM" : time === "18" ? "6 PM" : "8 PM"}
                </label>
              ))}
            </div>

            {/* Check button */}
            <button
              className="w-full px-4 py-2 text-white bg-indigo-600 rounded hover:bg-indigo-700"
              onClick={handleCheck}
              disabled={digitInput.length === 0}
              title={digitInput.length === 0 ? "Please enter digits first" : ""}
            >
              Check
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketSearch;
