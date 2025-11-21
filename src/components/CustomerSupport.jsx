import React, { useState } from "react";
import {
  FaTicketAlt,
  FaBoxOpen,
  FaMoneyBillWave,
  FaPhoneAlt,
  FaStore,
  FaCog,
  FaQuestionCircle,
} from "react-icons/fa";

const supportOptions = [
  { label: "Ticket Purchase Problem", icon: <FaTicketAlt /> },
  { label: "Product Purchase Problem", icon: <FaBoxOpen /> },
  { label: "Money Transaction Problem", icon: <FaMoneyBillWave /> },
  { label: "Call & Chat", icon: <FaPhoneAlt /> },
  { label: "Retail Shop Register", icon: <FaStore /> },
  { label: "Setting", icon: <FaCog /> },
  { label: "FAQ & Help", icon: <FaQuestionCircle /> },
];

const CustomerSupport = () => {
  const [selectedOption, setSelectedOption] = useState("");

  return (
    <div className="flex flex-col items-center w-full min-h-screen px-4 py-10 bg-gradient-to-b from-blue-100 to-white">
      {/* Header */}
      <h1 className="mb-10 text-4xl font-bold text-center text-blue-800">
        Customer Support
      </h1>

      {/* Buttons Area */}
      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
        {supportOptions.map((item, index) => (
          <button
            key={index}
            onClick={() => setSelectedOption(item.label)}
            className={`flex items-center gap-4 w-full px-5 py-4 rounded-lg shadow-md border transition-all duration-300 ${
              selectedOption === item.label
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-blue-900 border-blue-200 hover:bg-blue-100"
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-medium text-md">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Response Area */}
      <div className="w-full max-w-3xl p-6 mt-10 bg-white border border-gray-200 shadow-md rounded-xl">
        <h2 className="mb-4 text-xl font-semibold text-blue-700">
          {selectedOption || "Select an Option"}
        </h2>
        <p className="text-base leading-relaxed text-gray-700">
          {selectedOption
            ? `You selected "${selectedOption}". Please describe your issue or proceed to the support options related to this.`
            : "Please select a support option above to continue."}
        </p>
      </div>
    </div>
  );
};

export default CustomerSupport;
