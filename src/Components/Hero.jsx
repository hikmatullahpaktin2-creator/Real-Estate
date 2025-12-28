import { Home, Search, Filter, User, Star, CheckCircle } from "lucide-react";
import { useState } from "react";
import heroBg from "../assets/Hero/hero-bg.png";

export function Hero() {
  const [activeBtn, setActiveBtn] = useState("Apartments");

  return (
    <section
      className="relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white shadow mb-6 border border-blue-600">
          <span className="text-sm sm:text-base text-blue-500">
            ⭐ Trusted by 50,000+ families
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold leading-tight">
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Find Your Perfect
          </span>
          <br />
          <span className="text-black/80">Dream Home</span>
        </h1>

        {/* Description */}
        <p className="mt-4 max-w-2xl mx-auto text-gray-800 text-base sm:text-lg md:text-2xl">
          Discover exceptional properties in prime locations with AI-powered
          search and expert guidance.
        </p>

        {/* Search Card */}
        <div className="mt-10 bg-white shadow-xl rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {["Apartments", "Home", "Villas", "Studios"].map((item) => (
              <button
                key={item}
                onClick={() => setActiveBtn(item)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-lg font-medium
                  border shadow-sm transition-all
                  ${
                    activeBtn === item
                      ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white border-blue-500"
                      : "bg-gray-100 text-gray-800 border-gray-200"
                  }`}
              >
                <Home className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">{item}</span>
              </button>
            ))}
          </div>

          {/* Search Inputs */}
          <div className="flex flex-col md:flex-row gap-3">
            <input
              className="flex-1 border rounded-xl px-4 py-3 outline-none text-sm sm:text-base"
              placeholder="Enter city, locality, or landmark"
            />

            <button className="px-5 py-3 flex items-center justify-center gap-2 rounded-xl border hover:shadow-md transition">
              <Filter className="w-5 h-5" />
              <span>Filters</span>
            </button>

            <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-md transition">
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 px-2 sm:px-6 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: <User className="w-7 h-7 text-blue-500" />,
                title: "50K+",
                subtitle: "Happy Customers",
                bg: "bg-blue-100",
              },
              {
                icon: <Home className="w-7 h-7 text-green-500" />,
                title: "25K+",
                subtitle: "Properties",
                bg: "bg-green-100",
              },
              {
                icon: <Star className="w-7 h-7 text-orange-400" />,
                title: "4.9",
                subtitle: "Rating",
                bg: "bg-orange-100",
              },
              {
                icon: <CheckCircle className="w-7 h-7 text-purple-500" />,
                title: "100%",
                subtitle: "Verified",
                bg: "bg-purple-100",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-md py-8 text-center transition hover:-translate-y-1"
              >
                <div className="flex justify-center mb-3">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${item.bg}`}
                  >
                    {item.icon}
                  </div>
                </div>
                <div className="text-lg sm:text-xl font-bold">{item.title}</div>
                <p className="text-sm text-gray-500 mt-1">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
