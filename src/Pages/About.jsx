import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const imageFade = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const RevealOnScroll = ({ children, variant }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <motion.div
      ref={ref}
      variants={variant}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
};

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="relative px-6 py-24 text-center text-white bg-gradient-to-tr from-yellow-200 via-red-200 to-pink-300">
        <div className="max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl font-extrabold text-blue-800 drop-shadow-lg"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-2xl mx-auto mt-4 text-sm text-gray-700 md:text-base"
          >
            Welcome to Forehead — The Transparent, Trusted & Thrilling Lottery Platform
          </motion.p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl px-6 py-12 mx-auto">
        <div className="grid items-center gap-8 md:grid-cols-2">
          {/* Text Content */}
          <div className="space-y-6 text-lg leading-relaxed text-justify text-gray-800">
            <RevealOnScroll variant={fadeInUp}>
              <p className="text-2xl font-semibold text-gray-800">
                <strong>Welcome to Forehead.</strong>
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant={fadeInUp}>
              <p>
                Forehead is an online lottery selling open platform. Where the Retailers sell
                their own shop tickets to customers. If there is a prize on the customer's ticket
                purchased from the retailer, the prize money will reach the customer through the Forehead Company.
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant={fadeInUp}>
              <p>
                This company was founded in 2025. It originated from the city of Baruipur in South 24 Parganas.
                The main premise of this company is to ensure and provide confidence to every customer to get the
                full prize money of the ticket purchased.
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant={fadeInUp}>
              <p>
                Here you can buy or sell all types of tickets online, with the security and trust of Forehead company.
                In addition, lottery ticket results, ticket searching, and various astronomical techniques and elements
                to unlock your destiny — are provided by Forehead Company with trust and confidence.
              </p>
            </RevealOnScroll>
          </div>

          {/* Image */}
          <RevealOnScroll variant={imageFade}>
            <div className="flex justify-center">
              <img
                src="https://img.freepik.com/free-vector/lottery-concept-illustration_114360-7304.jpg"
                alt="About Forehead"
                className="object-cover w-full max-w-md rounded-lg shadow-lg"
              />
            </div>
          </RevealOnScroll>
        </div>

        {/* Why Choose Forehead Section */}
        <div className="mt-20">
          <RevealOnScroll variant={fadeInUp}>
            <h2 className="mb-10 text-3xl font-bold text-center text-blue-800">
              Why Choose Forehead?
            </h2>
          </RevealOnScroll>

          <div className="grid gap-6 md:grid-cols-2">
            <RevealOnScroll variant={fadeInUp}>
              <div className="p-6 transition-shadow bg-white border rounded-lg shadow-sm hover:shadow-md">
                <div className="flex items-start gap-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h4l3 8 4-16 3 8h4"
                    />
                  </svg>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800">
                      Buy From Trusted Retailers
                    </h4>
                    <p className="mt-1 text-gray-600">
                      Purchase tickets from home with access to multiple verified vendors near you.
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant={fadeInUp}>
              <div className="p-6 transition-shadow bg-white border rounded-lg shadow-sm hover:shadow-md">
                <div className="flex items-start gap-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2 20h20M4 4h16M4 4l4 8m12-8l-4 8"
                    />
                  </svg>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800">
                      Pan-West Bengal Access
                    </h4>
                    <p className="mt-1 text-gray-600">
                      Buy tickets across any region in West Bengal, regardless of your location.
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant={fadeInUp}>
              <div className="p-6 transition-shadow bg-white border rounded-lg shadow-sm hover:shadow-md">
                <div className="flex items-start gap-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8 text-yellow-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 17h5l-1.405-1.405M4 6h16M4 10h16M4 14h16"
                    />
                  </svg>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800">
                      Instant Win Notifications
                    </h4>
                    <p className="mt-1 text-gray-600">
                      Get notified instantly if your ticket wins. Winnings are transferred directly to your bank.
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant={fadeInUp}>
              <div className="p-6 transition-shadow bg-white border rounded-lg shadow-sm hover:shadow-md">
                <div className="flex items-start gap-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-6.364 6.364M6.343 17.657l6.364-6.364M8 21h8M12 3v1"
                    />
                  </svg>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800">
                      Dedicated Support Team
                    </h4>
                    <p className="mt-1 text-gray-600">
                      Our expert team is here to help you with any issues — anytime you need us.
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
