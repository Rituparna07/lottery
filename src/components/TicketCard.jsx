import React from 'react';

const TicketCard = ({ ticket }) => {
  if (!ticket) return null;

  // Get current date and time
  const now = new Date();
  const formattedDate = now.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const formattedTime = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <div className="relative overflow-hidden rounded-2xl border border-yellow-300 shadow-lg bg-gradient-to-br from-[#fff7e6] via-[#fff0f6] to-[#ffeef3] p-6 transition-transform duration-300 hover:scale-105">
      {/* Ticket Number Badge */}
      <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
        #{ticket.ticketNumber}
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center text-center">
        <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">
          Lottery Ticket
        </h3>
        <p className="mt-2 text-2xl font-extrabold text-blue-700">
          {ticket.ticketNumber}
        </p>

        <div className="mt-4">
          <p className="text-gray-700 text-sm">🎁 Winning Prize</p>
          <p className="text-3xl text-green-600 font-bold mt-1">
            ₹{ticket.prize.toLocaleString()}
          </p>
        </div>

        {/* Auto Date & Time */}
        <div className="mt-6 text-sm text-gray-600">
          <p>📅 {formattedDate}</p>
          <p>⏰ {formattedTime}</p>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
