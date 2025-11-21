import React from "react";
import { motion } from "framer-motion";

// Variants for heading animation
const headingVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 2,
      ease: "easeInOut",
    },
  },
};

// Variants for paragraph
const paragraphVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 2,
      delay: 0.3,
      ease: "easeInOut",
    },
  },
};

const Services = () => {
  const services = [
    {
      title: "Online Ticket Selection",
      emoji: "🎫",
      image: "https://images.pexels.com/photos/4386372/pexels-photo-4386372.jpeg",
      description:
        "Choose your lottery ticket online for the 1PM, 6PM, or 8PM draws with our simple and secure interface.",
    },
    {
      title: "Live Draw Timings",
      emoji: "⏰",
      image: "https://images.pexels.com/photos/3935701/pexels-photo-3935701.jpeg",
      description:
        "We offer three exciting draws daily at 1PM, 6PM, and 8PM. Stay updated in real-time!",
    },
    {
      title: "Instant Result Previews",
      emoji: "🏆",
      image: "https://images.pexels.com/photos/6809403/pexels-photo-6809403.jpeg",
      description:
        "See the winning ticket immediately after each draw, highlighted for your convenience.",
    },
    {
      title: "Safe & Secure System",
      emoji: "🔒",
      image: "https://images.pexels.com/photos/5380641/pexels-photo-5380641.jpeg",
      description:
        "Our lottery platform uses end-to-end encryption and is built with user trust and transparency in mind.",
    },
    {
      title: "Fully Responsive Design",
      emoji: "📱",
      image: "https://images.pexels.com/photos/2102416/pexels-photo-2102416.jpeg",
      description:
        "Enjoy a smooth experience whether you're using a mobile, tablet, or desktop device.",
    },
    {
      title: "Draw History & Records",
      emoji: "📃",
      image: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg",
      description:
        "Access previous draw results and historical data anytime you need.",
    },
  ];

  return (
    <div className="font-serif">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="relative px-4 py-20 text-center bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h1
            variants={headingVariants}
            initial="hidden"
            animate="visible"
            className="text-4xl font-extrabold text-indigo-700 md:text-5xl drop-shadow"
          >
            Our Lottery Services
          </motion.h1>

          <motion.p
            variants={paragraphVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl mx-auto mt-4 text-sm text-gray-700 md:text-base"
          >
            Everything you need for a smooth, secure, and transparent lottery experience.
          </motion.p>
        </div>

        {/* Decorative Emojis */}
        <div className="absolute text-4xl animate-bounce left-6 top-6">🎉</div>
        <div className="absolute text-4xl animate-pulse right-6 bottom-6">💸</div>
      </motion.div>

      {/* Services Grid */}
      <div className="px-4 py-12 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="overflow-hidden bg-white border border-gray-100 shadow-md group rounded-2xl"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.8,
                delay: index * 0.2,
                ease: "easeInOut",
              }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="object-cover w-full h-40"
              />
              <div className="p-6">
                <div className="mb-2 text-3xl text-indigo-500 transition-transform duration-500 group-hover:scale-110">
                  {service.emoji}
                </div>
                <h3 className="mb-2 text-xl font-bold text-gray-800">{service.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
