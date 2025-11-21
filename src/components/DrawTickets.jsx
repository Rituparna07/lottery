import React, { useState } from "react";
import { motion } from "framer-motion";
import LotteryBanner from "./LotteryBanner";
import TicketSelector from "./TicketSelector";
import TicketCard from "./TicketCard";
import ResultPreview from "./ResultPreview";

const Home = () => {
  const [selectedTime, setSelectedTime] = useState("1PM");

  const ticketsByTime = {
    "1PM": [
      { id: 1, ticketNumber: "123456", prize: 10000 },
      { id: 2, ticketNumber: "654321", prize: 5000 },
    ],
    "6PM": [
      { id: 3, ticketNumber: "789012", prize: 7000 },
      { id: 4, ticketNumber: "210987", prize: 3000 },
    ],
    "8PM": [
      { id: 5, ticketNumber: "345678", prize: 9000 },
      { id: 6, ticketNumber: "876543", prize: 4000 },
    ],
  };

  const filteredTickets = ticketsByTime[selectedTime] || [];

  // Animation Variants
  const fromTop = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const fromBottom = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="px-4 mx-auto">
      {/* Top motion (Banner) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fromTop}
      >
        <LotteryBanner />
      </motion.div>

      {/* From bottom (Selector) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fromBottom}
      >
        <TicketSelector
          selectedTime={selectedTime}
          setSelectedTime={setSelectedTime}
        />
      </motion.div>

      {/* Ticket Cards (Bottom to top) */}
      <motion.div
        className="grid grid-cols-1 gap-4 mt-6 md:grid-cols-2"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fromBottom}
      >
        {filteredTickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </motion.div>

      {/* Result Preview (Top to bottom) */}
      {filteredTickets.length > 0 && (
        <motion.div
          className="mt-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fromTop}
        >
          <ResultPreview winner={filteredTickets[0]} />
        </motion.div>
      )}
    </div>
  );
};

export default Home;
