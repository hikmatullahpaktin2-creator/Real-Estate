import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import { properties } from "./data/properties";
// import Properties from "../Components/data/properties"
// IMPORTANT: make sure DATA is imported or defined
// import { DATA } from "../data/properties";

export default function Properties() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [purpose, setPurpose] = useState("All");
  const [sort, setSort] = useState("");

  const filtered = properties.filter((p) =>
    `${p.title} ${p.location}`.toLowerCase().includes(search.toLowerCase())
  )
    .filter((p) => (type === "All" ? true : p.type === type))
    .filter((p) => (purpose === "All" ? true : p.purpose === purpose))
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <section className="bg-slate-50 py-10">
      <div className="max-w-[1500px] mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2">
          Find Your Perfect Property
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Discover a curated collection of premium properties
        </p>

        {/* Filters */}
        <div className="bg-white p-4 rounded-xl shadow mb-8 flex flex-col lg:flex-row gap-4">
          <div className="flex items-center flex-1 border rounded-lg px-3">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input
              className="w-full py-2 outline-none text-sm"
              placeholder="Search by location, property type..."
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            onChange={(e) => setType(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm"
          >
            <option>All</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Commercial</option>
          </select>

          <select
            onChange={(e) => setPurpose(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm"
          >
            <option>All</option>
            <option>Buy</option>
            <option>Rent</option>
          </select>

          <select
            onChange={(e) => setSort(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm"
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filtered.map((p) => (
            <Link
              key={p.id}
              to={`/property/${p.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition block"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-64 w-full object-cover hover:scale-110 transition duration-500"
                />

                <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                  {p.type}
                </span>

                <span className="absolute top-4 right-4 bg-green-500 text-white text-xs px-3 py-1 rounded-full">
                  {p.purpose}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center text-gray-500 text-sm mb-1">
                  <MapPin className="w-4 h-4 mr-1" />
                  {p.location}
                </div>

                <h3 className="font-semibold text-gray-900 mb-2">{p.title}</h3>

                <p className="text-blue-600 font-bold mb-4">
                  ₹ {p.price.toLocaleString()}
                </p>

                <div className="flex justify-between border-t pt-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <BedDouble className="w-4 h-4" /> {p.beds}
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" /> {p.baths}
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" /> {p.size}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
