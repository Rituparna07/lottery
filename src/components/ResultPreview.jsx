import React from 'react';
import { Trophy } from 'lucide-react'; // Optional: use icon from lucide-react (install if not already)

const ResultPreview = ({ winner }) => {
  if (!winner) return null;

  return (
    <div className=" bg-gradient-to-r from-yellow-200 via-yellow-100 to-yellow-50 border border-yellow-300 shadow-xl rounded-2xl p-6 text-center animate-pulse">
      {/* Trophy Icon */}
      <div className="flex justify-center mb-4">
        <Trophy className="w-10 h-10 text-yellow-600" />
      </div>

      {/* Winner Title */}
      <h2 className="text-2xl font-bold text-yellow-800 tracking-wide uppercase">
        🎉 Winner Announcement 🎉
      </h2>

      {/* Ticket Number */}
      <p className="mt-3 text-lg font-medium text-yellow-700">
        Ticket No: <span className="font-bold text-yellow-900">{winner.ticketNumber}</span>
      </p>

      {/* Prize Money */}
      <p className="mt-2 text-3xl font-extrabold text-green-700">
        ₹{winner.prize.toLocaleString()}
      </p>

      {/* Message */}
      <p className="mt-3 text-sm text-gray-700 italic">
        Congratulations to the lucky winner!
      </p>
    </div>
  );
};

export default ResultPreview;
