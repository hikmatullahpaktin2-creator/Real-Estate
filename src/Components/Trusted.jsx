// Trusted.jsx
import React from "react";
import { User, Star, Award, TrendingUp } from "lucide-react";

import googleLogo from "../assets/Trusted/google.png";
import bookingLogo from "../assets/Trusted/amazon.png";
import airbnbLogo from "../assets/Trusted/booking.png";
import microsoftLogo from "../assets/Trusted/airbnb.png";
import amazonLogo from "../assets/Trusted/microsoft.png";

const stats = [
  {
    icon: <User className="w-6 h-6 text-white" />,
    value: "200+",
    label: "Trusted Partners",
    bg: "bg-blue-500",
  },
  {
    icon: <Star className="w-6 h-6 text-white" />,
    value: "4.9",
    label: "Average Rating",
    bg: "bg-blue-500",
  },
  {
    icon: <Award className="w-6 h-6 text-white" />,
    value: "50M+",
    label: "Properties Listed",
    bg: "bg-blue-500",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-white" />,
    value: "98%",
    label: "Success Rate",
    bg: "bg-blue-500",
  },
];

const brands = [
  { name: "Google", logo: googleLogo },
  { name: "Booking.com", logo: bookingLogo },
  { name: "Airbnb", logo: airbnbLogo },
  { name: "Microsoft", logo: microsoftLogo },
  { name: "Amazon", logo: amazonLogo },
];

const Trusted = () => {
  return (
    <section className="bg-gradient-to-b from-gray-100 to-gray-50 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 text-center">
      {/* Badge */}
      <span className="inline-block bg-blue-100 text-blue-700 text-xs sm:text-sm font-bold px-6 py-2 rounded-full">
        Trusted Worldwide
      </span>

      {/* Heading */}
      <h2 className="mt-6 text-3xl sm:text-4xl lg:text-6xl font-bold">
        Trusted by <span className="text-blue-600">Industry Leaders</span>
      </h2>

      {/* Description */}
      <p className="text-gray-600 text-base sm:text-lg lg:text-2xl mt-4 max-w-3xl mx-auto mb-12">
        Join thousands of successful companies that rely on our platform for
        their real estate needs
      </p>

      {/* Stats */}
      <div className="flex flex-wrap justify-center gap-6 mb-16">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center 
                       w-full sm:w-60 md:w-64 lg:w-72"
          >
            <div className={`p-3 rounded-full mb-4 ${stat.bg}`}>
              {stat.icon}
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold">{stat.value}</h3>
            <p className="text-gray-700 font-semibold text-sm sm:text-base text-center">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Brands Box */}
      <div className="bg-white p-6 sm:p-10 lg:p-16 rounded-3xl shadow-lg mb-12 max-w-7xl mx-auto">
        <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
          Powering Success for Global Brands
        </h3>

        <p className="text-gray-500 mb-10 text-base sm:text-lg">
          From startups to Fortune 500 companies, we're the trusted choice
        </p>

        {/* Logos */}
        <div className="flex flex-wrap justify-center gap-6">
          {brands.map((brand, idx) => (
            <div
              key={idx}
              className="bg-gray-50 p-4 rounded-lg shadow-md
                         flex items-center justify-center
                         w-36 sm:w-44 md:w-52 h-24 sm:h-28
                         transition-transform duration-300 hover:scale-105"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-w-full max-h-full object-contain
                           grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 text-sm sm:text-base mt-10 font-semibold">
          <span>• Enterprise Security</span>
          <span>• 24/7 Support</span>
          <span>• 99.9% Uptime</span>
          <span>• GDPR Compliant</span>
        </div>
      </div>

      {/* CTA */}
      <div className="flex justify-center">
        <button
          className="bg-blue-600 text-white font-semibold px-10 py-4 rounded-2xl 
                           hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          Join Our Network
          <TrendingUp />
        </button>
      </div>

      <p className="text-gray-500 text-sm mt-4">
        Start your journey with industry-leading companies today
      </p>
    </section>
  );
};

export default Trusted;
