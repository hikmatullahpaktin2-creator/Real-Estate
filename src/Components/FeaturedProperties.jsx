import { Heart, MapPin, Bed, Bath, Maximize2 } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredproperties } from "./data/featuredproperties";


export default function FeaturedProperties() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Small badge */}
        <p className="text-blue-600 font-semibold text-sm tracking-wide">
          EXPLORE PROPERTIES
        </p>

        {/* Heading */}
        <h2 className="mt-2 text-4xl md:text-5xl font-extrabold text-slate-900">
          Featured Properties
        </h2>

        {/* Divider */}
        <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />

        {/* Subtitle */}
        <p className="mt-6 text-slate-600 max-w-2xl mx-auto">
          Discover our handpicked selection of premium properties designed to
          match your lifestyle needs
        </p>

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {["All Properties", "Apartments", "Villas", "Houses"].map(
            (tab, i) => (
              <button
                key={i}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition
                ${
                  i === 0
                    ? "bg-blue-600 text-white shadow"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredproperties.map((item, i) => (
            <div
              key={i}
              className="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-56 w-full object-cover"
                />

                {/* Tags */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                  <span className="bg-purple-600 text-white text-xs px-3 py-1 rounded-full">
                    For buy
                  </span>
                </div>

                {/* Heart */}
                <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
                  <Heart className="w-4 h-4 text-slate-500" />
                </button>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <Link
                    to={`/property/${item.id}`}
                    className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200"
                  >
                    View Details
                  </Link>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 text-left">
                <h3 className="font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                  <MapPin className="w-4 h-4" />
                  {item.location}
                </p>

                {/* Details */}
                <div className="mt-4 flex justify-between text-sm text-slate-600">
                  <span className="flex items-center gap-1">
                    <Bed className="w-4 h-4" /> {item.beds} Beds
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="w-4 h-4" /> {item.baths} Baths
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize2 className="w-4 h-4" /> {item.sqft}
                  </span>
                </div>

                {/* Price */}
                <div className="mt-5 flex items-center justify-between">
                  <p className="text-blue-600 font-extrabold text-lg">
                    {item.price}
                  </p>

                  <button className="text-sm text-blue-600 font-semibold hover:underline">
                    Purchase
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom button */}
        <div className="mt-16">
          <button className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-3 rounded-full font-semibold shadow hover:bg-blue-700 transition">
            Browse All Properties →
          </button>
          <p className="mt-5 text-gray-600">
            Discover our Complete Premium properties
          </p>
        </div>
      </div>
    </section>
  );
}
