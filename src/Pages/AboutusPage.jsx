import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const AboutUs = () => {
    const [refAbout, inViewAbout] = useInView({ triggerOnce: true, threshold: 0.2 });
    const [readMore, setReadMore] = useState(false);

    const toggleReadMore = () => setReadMore(!readMore);

    return (
        <div>
            {/* Banner */}
            <h1 className="font-serif text-4xl font-bold text-center text-gray-800 md:text-5xl">
                About Us
            </h1>

            {/* Main Content */}
            <motion.div
                ref={refAbout}
                variants={fadeInUp}
                initial="hidden"
                animate={inViewAbout ? "visible" : "hidden"}
                className="max-w-6xl px-6 py-8 mx-auto"
            >
                <div className="grid items-center gap-10 md:grid-cols-2">
                    {/* Text Section */}
                    <div className="space-y-6 text-base leading-relaxed text-justify text-gray-500">
                       <p className="text-2xl font-bold text-blue-800 "><strong>Welcome to Forehead</strong></p>

                        <p>
                            Forehead is an online open platform for lottery ticket sales. Retailers can sell their
                            tickets directly to customers. If a customer wins a prize with a ticket purchased through
                            a retailer, the prize amount is delivered to the customer via Forehead Company.
                        </p>
                        <p>
                            Founded in 2025, Forehead originates from Baruipur in South 24 Parganas. The company's
                            primary goal is to ensure transparency and build trust so that customers receive their
                            full prize amount without hassle.
                        </p>

                        {readMore && (
                            <>
                                <p>
                                    Here, you can buy or sell all types of lottery tickets online with the trusted security of Forehead.
                                    We also offer lottery results, ticket search functionality, and even astrological insights
                                    — all under one reliable platform.
                                </p>
                                <p>
                                    Forehead also promotes responsible gaming and provides all necessary support to
                                    ensure a safe and satisfying experience for customers and retailers alike.
                                </p>
                                <p>
                                    With a growing network and transparent approach, we’re working every day to revolutionize the
                                    lottery experience in India. Thank you for being part of our journey.
                                </p>
                            </>
                        )}

                        {/* Read More / Read Less button without underline */}
                        <button
                            onClick={toggleReadMore}
                            className="text-lg font-semibold text-blue-600 transition-colors duration-200 hover:text-blue-800 focus:outline-none"
                        >
                            {readMore ? "Read Less ▲" : "Read More ▼"}
                        </button>
                    </div>

                    {/* Image Section */}
                    <div className="flex justify-center">
                        <img
                            src="https://img.freepik.com/free-vector/lottery-concept-illustration_114360-7304.jpg"
                            alt="About Forehead"
                            className="object-cover w-full max-w-md rounded-lg shadow-lg h-96"
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AboutUs;
