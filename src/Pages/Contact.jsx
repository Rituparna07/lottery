import React, { useState } from "react";
import { FiSend, FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Motion Variants
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted! (Replace with backend logic)");
    setForm({ name: "", email: "", message: "" });
  };

  const [formRef, inViewForm] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [infoRef, inViewInfo] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div className="min-h-screen text-gray-800 bg-gray-50">
      {/* Header */}
      <div className="px-6 py-24 text-center bg-gradient-to-r from-indigo-200 via-purple-300 to-pink-300">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-5xl font-extrabold text-blue-900 drop-shadow-md"
        >
          Contact Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-xl mx-auto mt-4 text-base text-gray-700"
        >
          Have questions, feedback or suggestions? We'd love to hear from you.
        </motion.p>
      </div>

      {/* Main Section */}
      <main className="max-w-6xl px-6 py-16 mx-auto">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Contact Form */}
          <motion.div
            ref={formRef}
            variants={container}
            initial="hidden"
            animate={inViewForm ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.h2
              variants={fadeInUp}
              className="mb-8 font-serif text-2xl font-semibold text-gray-800"
            >
              Send us a message
            </motion.h2>
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-5"
              variants={container}
              initial="hidden"
              animate={inViewForm ? "visible" : "hidden"}
            >
              <motion.div variants={fadeInUp}>
                <label htmlFor="name" className="block mb-1 text-sm font-medium">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </motion.div>

              <motion.div variants={fadeInUp}>
                <label htmlFor="email" className="block mb-1 text-sm font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </motion.div>

              <motion.div variants={fadeInUp}>
                <label htmlFor="message" className="block mb-1 text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </motion.div>

              <motion.button
                type="submit"
                variants={fadeInUp}
                className="inline-flex items-center px-6 py-3 mt-2 text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                <FiSend className="mr-2" />
                Send Message
              </motion.button>
            </motion.form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            ref={infoRef}
            variants={container}
            initial="hidden"
            animate={inViewInfo ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="mb-8 font-serif text-2xl font-semibold">
                Contact Information
              </h3>

              <div className="flex items-start gap-3">
                <FiPhone className="mt-1 text-xl text-blue-500" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-gray-600">+91 8013881718</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiMail className="mt-1 text-xl text-blue-500" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-gray-600">forehead2025info@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiMapPin className="mt-1 text-xl text-blue-500" />
                <div>
                  <p className="text-sm font-medium">Head Office</p>
                  <p className="text-sm text-gray-600">
                    Forehead Company, Baruipur,<br />
                    Station Road (Canning Road),<br />
                    South 24 PGS, W.B, Kol-144
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
              <iframe
                title="Forehead Company Map"
                src="https://www.google.com/maps?q=Baruipur,Station+Road+South+24+Parganas+West+Bengal+India&output=embed"
                width="100%"
                height="250"
                frameBorder="0"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
