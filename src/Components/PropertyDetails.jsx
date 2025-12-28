import { useParams } from "react-router-dom";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
} from "lucide-react";
import { properties} from "../Components/data/properties";
// 👆 IMPORT SAME DATA SOURCE YOU USE IN PROPERTIES

export default function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find((p) => p.id === Number(id));

  // ✅ SAFETY CHECK (VERY IMPORTANT)
  if (!property) {
    return (
      <div className="text-center py-20 text-xl font-semibold">
        Property not found
      </div>
    );
  }

  // ✅ ALWAYS HAVE IMAGES ARRAY
  const images = property.images?.length ? property.images : [property.image]; // fallback to single image

  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <section className="bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* SLIDER */}
        <div className="relative rounded-2xl overflow-hidden mb-8">
          <img
            src={images[index]}
            alt={property.title}
            className="w-full h-[260px] md:h-[420px] object-cover"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full"
              >
                <ChevronLeft />
              </button>

              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full"
              >
                <ChevronRight />
              </button>
            </>
          )}

          <span className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
            {index + 1} / {images.length}
          </span>
        </div>

        {/* DETAILS */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h1 className="text-2xl font-bold mb-1">{property.title}</h1>

          <div className="flex items-center text-gray-500 text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            {property.location}
          </div>

          <p className="text-2xl font-bold text-blue-600 mb-6">
            ₹ {property.price.toLocaleString()}
          </p>

          <div className="grid grid-cols-3 gap-4">
            <Stat icon={<BedDouble />} label={`${property.beds} Beds`} />
            <Stat icon={<Bath />} label={`${property.baths} Baths`} />
            <Stat icon={<Maximize />} label={property.size} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, label }) {
  return (
    <div className="flex flex-col items-center bg-slate-100 p-4 rounded-xl">
      <span className="text-blue-600 mb-1">{icon}</span>
      <span className="text-sm">{label}</span>
    </div>
  );
}
