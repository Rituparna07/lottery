import React from "react";
import { FaMobileAlt, FaMoneyBillWave, FaTrophy } from "react-icons/fa";
import { motion } from "framer-motion";

const terms = [
  {
    icon: <FaMobileAlt className="text-2xl text-white" />,
    title: "Use of Forehead App",
    color: "bg-blue-600",
    content: (
      <>
        If lottery tickets are bought and sold through Forehead Company's official app
        <strong> “Forehead”</strong>, then the company will be liable for all customers and retailers.
        <br />
        In any other case, especially if tickets are bought or sold independently,
        <strong> the company holds no responsibility</strong>.
      </>
    ),
  },
  {
    icon: <FaMoneyBillWave className="text-2xl text-white" />,
    title: "Charges",
    color: "bg-green-600",
    content: (
      <>
        The app is <strong>completely free for customers</strong>.
        <br />
        If the prize amount exceeds <strong>₹25,000</strong>, a <strong>2% fee</strong> is charged per ticket:
        <ul className="mt-2 ml-4 text-sm list-disc list-inside">
          <li>1.5% transaction charge</li>
          <li>0.5% account maintenance charge</li>
        </ul>
      </>
    ),
  },
  {
    icon: <FaTrophy className="text-2xl text-white" />,
    title: "First Prize Ticket",
    color: "bg-yellow-600",
    content: (
      <>
        If a ticket wins the <strong>first prize</strong>, the owner must follow the ticket company's
        <strong> rules and regulations</strong>.
        <br />
        A representative from Forehead Company will be available to guide and assist throughout the process.
      </>
    ),
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const TermsConditions = () => {
  return (
    <div className="max-w-5xl px-6 py-3 mx-auto">
      <h2 className="mb-12 font-serif text-4xl font-bold text-center text-gray-800">
        Terms & Conditions
      </h2>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {terms.map((term, idx) => (
          <motion.div
            key={idx}
            custom={idx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUp}
            whileHover={{ scale: 1.03 }}
            className="relative p-6 transition-shadow duration-300 bg-white border border-gray-100 shadow-md rounded-xl"
          >
            <div
              className={`absolute -top-6 left-6 w-12 h-12 flex items-center justify-center rounded-full shadow-md ${term.color}`}
            >
              {term.icon}
            </div>
            <h3 className="mt-8 mb-3 text-lg font-semibold text-gray-800">
              {term.title}
            </h3>
            <div className="text-sm leading-relaxed text-gray-700">{term.content}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TermsConditions;
