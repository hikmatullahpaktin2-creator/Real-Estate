"use client";

import { motion } from "framer-motion";
import { Search, Calendar, FileCheck, Sparkles, Star, Zap } from "lucide-react";
import { useState } from "react";

export default function HowItWorks() {
  const [active, setActive] = useState(1);

  return (
    <section className="relative w-full py-24 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 text-center">
        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium text-blue-600 bg-blue-100 shadow-sm">
          <Zap className="w-4 h-4" /> SIMPLE PROCESS{" "}
          <Sparkles className="w-4 h-4" />
        </span>

        <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-indigo-600">
          How It Works
        </h2>

        <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Finding your perfect property is easy with our{" "}
          <span className="text-blue-600 font-semibold">AI-powered</span>{" "}
          three-step process
        </p>

        {/* Stats */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Stat icon={<Star className="w-4 h-4" />} text="4.9 Rating" />
          <Stat
            icon={<Sparkles className="w-4 h-4" />}
            text="99% Success Rate"
          />
          <Stat icon={<Zap className="w-4 h-4" />} text="< 24h Avg. Response" />
        </div>
      </div>

      {/* Steps */}
      <div className="relative max-w-7xl mx-auto mt-24 px-4">
        {/* Animated Line */}
        <div className="hidden md:block absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-slate-200 rounded-full">
          <motion.div
            className="h-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
            initial={{ width: "0%" }}
            animate={{
              width: active === 1 ? "33%" : active === 2 ? "66%" : "100%",
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <Step
            number={1}
            active={active}
            setActive={setActive}
            icon={<Search className="w-10 h-10" />}
            title="Find Your Property"
            desc="Use our AI-powered search to discover properties matching your exact needs. Filter by location, price, amenities and more."
          />

          <Step
            number={2}
            active={active}
            setActive={setActive}
            icon={<Calendar className="w-10 h-10" />}
            title="Schedule a Visit"
            desc="Book an in-person viewing or take a virtual 3D tour of your selected properties at your convenience."
          />

          <Step
            number={3}
            active={active}
            setActive={setActive}
            icon={<FileCheck className="w-10 h-10" />}
            title="Close the Deal"
            desc="Complete paperwork digitally, get expert guidance from our agents, and secure your dream property with ease."
          />
        </div>
      </div>

      {/* CTA */}
      <div className="mt-24 text-center">
        <button className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-white font-semibold text-lg bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg hover:scale-105 transition">
          Start Your Journey →
        </button>
      </div>
    </section>
  );
}

function Stat({ icon, text }) {
  return (
    <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-white shadow-md text-sm font-medium text-gray-700">
      <span className="text-blue-600">{icon}</span>
      {text}
    </div>
  );
}

function Step({ number, icon, title, desc, active, setActive }) {
  const isActive = active >= number;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      onHoverStart={() => setActive(number)}
      className="relative text-center cursor-pointer"
    >
      {/* Number */}
      <div
        className={`absolute -top-12 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full text-white font-bold flex items-center justify-center shadow-md transition ${
          isActive
            ? "bg-gradient-to-r from-blue-600 to-purple-600"
            : "bg-slate-300"
        }`}
      >
        {number}
      </div>

      {/* Card */}
      <div
        className={`mx-auto w-28 h-28 rounded-3xl bg-white flex items-center justify-center shadow-md transition ${
          isActive ? "ring-2 ring-blue-500" : ""
        }`}
      >
        <span className={isActive ? "text-blue-600" : "text-slate-400"}>
          {icon}
        </span>
      </div>

      <h3 className="mt-8 text-xl font-bold text-gray-900">{title}</h3>
      <p className="mt-4 text-gray-600 max-w-sm mx-auto">{desc}</p>

      {/* Status */}
      <div className="mt-6 flex justify-center">
        <span
          className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
            isActive ? "bg-green-100" : "bg-slate-200"
          }`}
        >
          <span
            className={`w-5 h-5 rounded-full transition ${
              isActive ? "bg-green-500" : "bg-slate-400"
            }`}
          />
        </span>
      </div>
    </motion.div>
  );
}
