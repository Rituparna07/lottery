import React, { useState } from "react";

const RetailersShop = () => {
  const shopData = [
    { id: 1, name: "Shop One", image: "/shop1.jpg", address: "Main Road" },
    { id: 2, name: "Shop Two", image: "/shop2.jpg", address: "City Center" },
    { id: 3, name: "Shop Three", image: "/shop3.jpg", address: "Old Street" },
    {
      id: 4,
      name: "Vaggalaxmi Lottery Center",
      image: "/Image/img 1.jpg",
      address: "Baruipur, 4No. Railway Platform (near Rickshaw stand)",
    },
    { id: 5, name: "Shop Five", image: "/shop5.jpg", address: "Market Area" },
  ];

  const [selectedShop, setSelectedShop] = useState(null);
  const [locationSearch, setLocationSearch] = useState("");
  const [showTypes, setShowTypes] = useState(false);
  const [selectedType, setSelectedType] = useState("All Types");
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [isListView, setIsListView] = useState(false); // 👈 New state for view toggle

  const shopTypes = ["Platinum", "Gold", "Silver", "Street"];

  const handleTypeClick = (type) => {
    setSelectedType(type);
    setShowTypes(false);
  };

  const drawData = [
    {
      label: "Draw 1 P.M (Morning)",
      bookingTime: "7:00 AM - 10:30 AM",
      buyTime: "9:00 AM - 12:15 PM",
    },
    {
      label: "Draw 6 P.M (Day)",
      bookingTime: "9:00 AM - 3:30 PM",
      buyTime: "9:00 AM - 5:15 PM",
    },
    {
      label: "Draw 8 P.M (Evening)",
      bookingTime: "9:00 AM - 5:30 PM",
      buyTime: "9:00 AM - 7:15 PM",
    },
    {
      label: "Bumper Draw",
      bookingTime: "9:00 AM - 5:15 PM",
      buyTime: "9:00 AM - 7:15 PM",
      date: "00/00/0000",
      time: "8:00 PM",
    },
  ];

  const allTickets = [
    "M5", "M10", "M25", "M50", "M100", "M200",
    "D5", "D10", "D25", "D50", "D100", "D200",
    "E5", "E10", "E25", "E50", "E100", "E200",
  ];

  const drawTicketsList = [
    { series: "90A-E", number: "14500-04", amount: "₹150.00" },
    { series: "90A-E", number: "14505-09", amount: "₹150.00" },
  ];

  const toggleTicket = (ticket) => {
    setSelectedTickets((prev) =>
      prev.includes(ticket)
        ? prev.filter((t) => t !== ticket)
        : [...prev, ticket]
    );
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="mb-8 text-3xl font-extrabold tracking-wide text-center text-blue-800 uppercase ml-[40%]">
          Retailer Shop
        </h2>

        <div className="relative flex flex-wrap gap-2 mb-8 ml-auto">
          <input
            type="text"
            placeholder="Location Search"
            value={locationSearch}
            onChange={(e) => setLocationSearch(e.target.value)}
            className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="px-3 py-1 text-white bg-blue-600 rounded hover:bg-blue-700">
            🔍
          </button>

          {/* Type Filter Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowTypes(!showTypes)}
              className="px-1 py-2 text-sm font-semibold text-gray-700 bg-gray-200 border border-gray-300 rounded hover:bg-gray-300"
            >
              {selectedType} ▼
            </button>

            {showTypes && (
              <div className="absolute z-10 w-40 mt-2 bg-white border border-gray-300 rounded shadow">
                {shopTypes.map((type, index) => (
                  <div
                    key={index}
                    onClick={() => handleTypeClick(type)}
                    className="px-4 py-2 text-sm cursor-pointer hover:bg-blue-100"
                  >
                    {type}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Short By Button */}
          <button
            onClick={() => setIsListView(!isListView)}
            className="px-1 py-1 text-sm font-semibold text-gray-700 bg-gray-200 rounded hover:bg-gray-300"
          >
            ☰ Short By
          </button>
        </div>
      </div>

      {/* Shop Cards */}
      <div
        className={`${
          isListView
            ? "flex flex-col gap-3 mb-6"
            : "grid h-40 grid-cols-2 gap-4 mb-6 sm:grid-cols-3 md:grid-cols-5"
        }`}
      >
        {shopData.map((shop) => (
          <div
            key={shop.id}
            className={`border rounded-lg cursor-pointer hover:shadow-md transition ${
              isListView ? "flex items-center gap-3 p-2" : ""
            } ${
              selectedShop?.id === shop.id
                ? "border-blue-600"
                : "border-gray-300"
            }`}
            onClick={() => setSelectedShop(shop)}
          >
            <img
              src={shop.image}
              alt={shop.name}
              className={`bg-gray-200 rounded ${
                isListView
                  ? "w-16 h-16"
                  : "object-cover w-full h-28 mb-2"
              }`}
            />
            <div className={isListView ? "" : "text-center"}>
              <h3 className="text-sm font-semibold">{shop.name}</h3>
              {isListView && (
                <p className="text-xs text-gray-500">{shop.address}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Shop Info */}
      {selectedShop && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: Shop Info */}
          <div className="p-4 bg-white rounded-lg shadow">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={selectedShop.image}
                alt={selectedShop.name}
                className="object-cover w-20 h-20 bg-gray-200 rounded-md"
              />
              <div>
                <h3 className="text-lg font-bold">{selectedShop.name}</h3>
                <p className="text-gray-600">{selectedShop.address}</p>
                <div className="flex gap-4 mt-3">
                  {["Cons", "2nd", "450"].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center text-sm font-semibold text-blue-800 border-2 border-blue-500 rounded-full w-14 h-14"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Draw Info */}
            <div className="space-y-3">
              {drawData.map((draw, idx) => (
                <div
                  key={idx}
                  className="p-3 border border-blue-300 rounded bg-blue-50"
                >
                  <h4 className="font-semibold text-blue-800">{draw.label}</h4>
                  {draw.date && (
                    <p className="text-sm text-gray-600">
                      <strong>Date:</strong> {draw.date}
                    </p>
                  )}
                  {draw.time && (
                    <p className="text-sm text-gray-600">
                      <strong>Draw Time:</strong> {draw.time}
                    </p>
                  )}
                  <p className="text-sm text-gray-700">
                    <strong>Booking:</strong> {draw.bookingTime}
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>Buy:</strong> {draw.buyTime}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Ticket Selection */}
          <div className="space-y-6">
            {/* Tickets */}
            <div className="p-4 bg-white rounded-lg shadow">
              <h4 className="mb-4 text-lg font-bold text-center text-blue-800">
                Select Tickets
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {allTickets.map((ticket, i) => (
                  <div
                    key={i}
                    onClick={() => toggleTicket(ticket)}
                    className={`cursor-pointer px-3 py-1 text-sm text-center rounded border
                      ${
                        selectedTickets.includes(ticket)
                          ? "bg-green-100 border-green-500 text-green-800 font-semibold"
                          : "border-gray-300 text-gray-700 hover:bg-gray-100"
                      }`}
                  >
                    {ticket}
                  </div>
                ))}
              </div>
            </div>

            {/* Today's Draws */}
            <div className="p-4 bg-white border-2 border-blue-400 rounded-lg shadow-md">
              <h4 className="mb-4 text-lg font-semibold text-blue-700">
                Today's Draw Tickets - Morning
              </h4>
              <div className="space-y-3">
                {drawTicketsList.map((ticket, i) => (
                  <div
                    key={i}
                    className="flex flex-wrap items-center gap-3 p-3 border border-gray-300 rounded"
                  >
                    <span className="px-2 py-1 text-sm font-semibold bg-gray-100 rounded">
                      {ticket.series}
                    </span>
                    <span className="px-2 py-1 text-sm bg-gray-100 rounded">
                      {ticket.number}
                    </span>
                    <span className="px-2 py-1 text-sm bg-gray-100 rounded">
                      {ticket.amount}
                    </span>
                    <button className="px-2 py-1 text-xs text-white bg-blue-500 rounded hover:bg-blue-600">
                      Booking Make
                    </button>
                    <button className="px-2 py-1 text-xs text-white bg-green-500 rounded hover:bg-green-600">
                      Buy Pay
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RetailersShop;
