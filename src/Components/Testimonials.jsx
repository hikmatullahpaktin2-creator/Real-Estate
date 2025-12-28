import {
  Star,
  Quote,
  BadgeCheck,
  Users,
  Trophy,
  TrendingUp,
  Heart,
} from "lucide-react";

const stats = [
  {
    icon: <Users className="w-6 h-6 text-white" />,
    value: "10K+",
    label: "Happy Clients",
    bg: "from-blue-500 to-indigo-500",
  },
  {
    icon: <Star className="w-6 h-6 text-white" />,
    value: "4.9",
    label: "Average Rating",
    bg: "from-yellow-400 to-orange-500",
  },
  {
    icon: <Trophy className="w-6 h-6 text-white" />,
    value: "50+",
    label: "Awards Won",
    bg: "from-purple-500 to-pink-500",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-white" />,
    value: "98%",
    label: "Success Rate",
    bg: "from-green-500 to-emerald-500",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "New York, NY",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=47",
    text: "Found my dream home through BuildEstate. The process was seamless and their team was incredibly helpful throughout the entire journey.",
  },
  {
    name: "Michael Chen",
    location: "San Francisco, CA",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=12",
    text: "Exceptional service! Their attention to detail and understanding of our needs made house hunting a breeze.",
  },
  {
    name: "Emily Rodriguez",
    location: "Miami, FL",
    rating: 4,
    image: "https://i.pravatar.cc/150?img=32",
    text: "Professional team that goes above and beyond. They helped us find the perfect property within our budget.",
  },
  {
    name: "David Wilson",
    location: "Chicago, IL",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=56",
    text: "BuildEstate's AI property recommendations were spot-on. I found exactly what I was looking for.",
  },
  {
    name: "Priya Patel",
    location: "Austin, TX",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=8",
    text: "The virtual tours saved me so much time. It was reassuring to work with a transparent and professional team.",
  },
  {
    name: "James Martinez",
    location: "Seattle, WA",
    rating: 4,
    image: "https://i.pravatar.cc/150?img=14",
    text: "What impressed me most was how responsive they were. Their support team was always available.",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-medium shadow">
            <Heart className="w-4 h-4" /> Client Testimonials
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-gray-900">
            What Our Clients <span className="text-blue-600">Are Saying</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mt-6 text-gray-600 text-lg">
            Discover why thousands of homeowners trust BuildEstate to find their
            perfect property.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:-translate-y-1 transition"
            >
              <div
                className={`mx-auto mb-4 w-12 h-12 rounded-xl bg-gradient-to-r ${s.bg} flex items-center justify-center shadow-md`}
              >
                {s.icon}
              </div>
              <h4 className="text-2xl font-bold">{s.value}</h4>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative bg-white rounded-3xl p-10 min-h-[360px] shadow-md hover:shadow-xl hover:-translate-y-1 transition flex flex-col justify-between"
            >
              <span className="absolute top-5 left-5 px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600 flex items-center gap-1">
                <BadgeCheck className="w-3 h-3" /> Verified
              </span>

              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-200" />

              <p className="mt-10 text-gray-800 font-semibold leading-relaxed min-h-[120px]">
                “{t.text}”
              </p>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.location}</p>
                  </div>
                </div>

                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < t.rating
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-slate-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg hover:scale-105 transition">
            Share Your Experience →
          </button>
          <p className="mt-3 text-sm text-gray-500">
            Join thousands of satisfied clients in our growing community
          </p>
        </div>
      </div>
    </section>
  );
}
