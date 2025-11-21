import React, { useState, useEffect, useRef } from "react";
import {
  FaTicketAlt,
  FaMoneyBillWave,
  FaCartPlus,

  FaClipboardList,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

// ✅ Time-based open/close logic
const getDrawStatus = (drawType) => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const isBefore = (h, m) => currentHour < h || (currentHour === h && currentMinute <= m);

  switch (drawType) {
    case "morning":
      return isBefore(12, 15) ? "Open" : "Close";
    case "day":
      return isBefore(17, 15) ? "Open" : "Close";
    case "evening":
      return isBefore(19, 15) ? "Open" : "Close";
    case "bumper":
      return "Open";
    default:
      return "Close";
  }
};

const getDrawColor = (drawType) => {
  switch (drawType) {
    case "morning":
      return "bg-green-500";
    case "day":
      return "bg-yellow-400";
    case "evening":
      return "bg-red-500";
    case "bumper":
      return "bg-blue-500";
    default:
      return "bg-gray-300";
  }
};

const DrawTicketsPanel = () => {
  const [search, setSearch] = useState("");
  const [ticketFilter, setTicketFilter] = useState(null);
  const [showTicketDropdown, setShowTicketDropdown] = useState(false);
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [timeFilter, setTimeFilter] = useState(null);
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  const [expandedSections, setExpandedSections] = useState({});

  const dropdownRef = useRef(null);
  const timeDropdownRef = useRef(null);

  const drawSections = [
    {
      title: "Morning 5 Same | 1:00 PM",
      tickets: [
        { id: 1, series: "90A-E", number: "14500-04", amount: 150, code: "M5" },
        { id: 2, series: "90A-E", number: "14505-09", amount: 150, code: "M10" },
      ],
    },
    {
      title: "Day 5 Same | 6:00 PM",
      tickets: [
        { id: 5, series: "80B", number: "24500-12", amount: 50, code: "D5" },
        { id: 6, series: "80B", number: "24501-15", amount: 50, code: "D10" },
      ],
    },
    {
      title: "Evening 5 Same | 8:00 PM",
      tickets: [
        { id: 7, series: "85C", number: "34500-22", amount: 25, code: "E5" },
      ],
    },
    {
      title: "Bumper | 8:00 PM",
      tickets: [
        { id: 3, series: "90A", number: "94500-00", amount: 200, code: "M25" },
        { id: 4, series: "95A", number: "94600-00", amount: 250, code: "M50" },
      ],
    },
  ];

  const allTickets = [
    "M5", "M10", "M25", "M50", "M100", "M200",
    "D5", "D10", "D25", "D50", "D100", "D200",
    "E5", "E10", "E25", "E50", "E100", "E200",
  ];

  const formatAmount = (amt) => `₹${amt}`;

  const filteredSections = drawSections
    .map((section) => ({
      ...section,
      tickets: section.tickets.filter((ticket) => {
        const searchMatch = ticket.number.includes(search);
        const ticketCodeMatch = ticketFilter ? ticket.code === ticketFilter : true;
        const timeMatch = timeFilter ? ticket.code.startsWith(timeFilter) : true;
        return searchMatch && ticketCodeMatch && timeMatch;
      }),
    }))
    .filter((section) => section.tickets.length > 0);

  const handleSelectTicket = (ticket) => {
    if (!selectedTickets.find((t) => t.id === ticket.id)) {
      setSelectedTickets([...selectedTickets, ticket]);
    }
  };

  const toggleSection = (index) => {
    setExpandedSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowTicketDropdown(false);
      }
      if (timeDropdownRef.current && !timeDropdownRef.current.contains(e.target)) {
        setShowTimeDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen px-4 py-6 font-sans bg-gradient-to-br from-blue-50 via-white to-gray-100">
      <h1 className="mb-10 text-3xl font-extrabold tracking-wide text-center text-blue-800 uppercase">
        Draw Tickets 
      </h1>

      {/* Header Draw Info Cards */}
      <div className="grid grid-cols-1 gap-6 mb-10 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Morning Draw", time: "1:00 PM", type: "morning" },
          { title: "Day Draw", time: "6:00 PM", type: "day" },
          { title: "Evening Draw", time: "8:00 PM", type: "evening" },
          { title: "Bumper Draw", time: "Date: 00/00/0000 | 8:00 PM", type: "bumper" },
        ].map((item, idx) => (
          <div
            key={idx}
            className={`p-5 transition shadow-lg rounded-2xl hover:shadow-xl text-white ${getDrawColor(item.type)}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold">{item.title}</p>
                <p className="text-sm">{item.time}</p>
              </div>
              <button className="px-3 py-1 text-xs font-bold text-black bg-white rounded-full">
                {getDrawStatus(item.type)}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="relative flex flex-wrap items-center gap-4 mb-8" ref={dropdownRef}>
        <button
          onClick={() => setShowTicketDropdown(!showTicketDropdown)}
          className="relative px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          {ticketFilter || "Select Ticket ▼"}
          {ticketFilter && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                setTicketFilter(null);
              }}
              className="absolute top-0 right-0 px-1 text-xs font-bold text-red-600 cursor-pointer"
            >
              ×
            </span>
          )}
        </button>

        {showTicketDropdown && (
          <div className="absolute left-0 z-20 overflow-auto bg-white border rounded shadow w-28 max-h-48 top-10">
            {allTickets.map((val) => (
              <div
                key={val}
                className={`px-3 py-1 text-sm cursor-pointer hover:bg-blue-100 ${val === ticketFilter ? "bg-blue-200 font-semibold" : ""}`}
                onClick={() => {
                  setTicketFilter(val);
                  setShowTicketDropdown(false);
                  setSearch("");
                }}
              >
                {val}
              </div>
            ))}
            <div
              className="px-3 py-1 text-sm text-red-500 cursor-pointer hover:bg-red-100"
              onClick={() => {
                setTicketFilter(null);
                setShowTicketDropdown(false);
              }}
            >
              Clear
            </div>
          </div>
        )}

        <input
          type="text"
          placeholder="Search by Ticket Number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div ref={timeDropdownRef} className="relative">
          <button
            onClick={() => setShowTimeDropdown(!showTimeDropdown)}
            className="relative px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            {timeFilter || "Select Time ▼"}
            {timeFilter && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  setTimeFilter(null);
                }}
                className="absolute top-0 right-0 px-1 text-xs font-bold text-red-600 cursor-pointer"
              >
                ×
              </span>
            )}
          </button>

          {showTimeDropdown && (
            <div className="absolute left-0 z-20 mt-1 bg-white border rounded shadow w-28">
              {["M", "D", "E"].map((val) => (
                <div
                  key={val}
                  onClick={() => {
                    setTimeFilter(val);
                    setShowTimeDropdown(false);
                    setSearch("");
                  }}
                  className={`px-3 py-1 text-sm cursor-pointer hover:bg-blue-100 ${timeFilter === val ? "bg-blue-200 font-semibold" : ""}`}
                >
                  {val}
                </div>
              ))}
              <div
                onClick={() => {
                  setTimeFilter(null);
                  setShowTimeDropdown(false);
                }}
                className="px-3 py-1 text-sm text-red-500 cursor-pointer hover:bg-red-100"
              >
                Clear
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Selected Tickets */}
      <div className="p-6 mb-10 border border-yellow-300 rounded-lg bg-yellow-50">
        <h2 className="mb-4 text-2xl font-bold text-yellow-700">Selected Tickets (Retailer)</h2>
        {selectedTickets.length === 0 ? (
          <p className="italic text-yellow-600">No tickets selected yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {selectedTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex flex-col gap-2 p-4 bg-yellow-100 border border-yellow-300 rounded shadow"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold text-yellow-700">
                    <FaTicketAlt /> {ticket.series}
                  </span>
                  <span className="text-sm text-yellow-900">{ticket.number}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-sm font-medium text-yellow-800">
                    <FaMoneyBillWave /> {formatAmount(ticket.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Draw Sections with Dropdown Toggle */}
      <div className="space-y-10">
        {filteredSections.map((section, idx) => {
          const isOpen = expandedSections[idx] ?? true;

          return (
            <div
              key={idx}
              className="p-6 transition bg-white border border-blue-100 shadow-sm rounded-2xl hover:shadow-md"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-blue-700">{section.title}</h3>
                <button onClick={() => toggleSection(idx)}>
                  {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                </button>
              </div>

              {isOpen && (
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {section.tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="p-4 bg-gradient-to-r from-white to-blue-50 border border-blue-100 rounded-lg shadow-sm flex flex-col gap-2 transition hover:scale-[1.01]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm font-semibold text-blue-700">
                          <FaTicketAlt /> {ticket.series}
                        </span>
                        <span className="text-sm text-gray-600">{ticket.number}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 text-sm font-medium text-green-600">
                          <FaMoneyBillWave /> {formatAmount(ticket.amount)}
                        </span>
                      </div>
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleSelectTicket(ticket)}
                          className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-blue-500 rounded hover:bg-blue-600"
                        >
                          <FaClipboardList /> Book
                        </button>
                        <button
                          onClick={() => handleSelectTicket(ticket)}
                          className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-green-500 rounded hover:bg-green-600"
                        >
                          <FaCartPlus /> Pay
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DrawTicketsPanel;
