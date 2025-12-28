import {
  Search,
  Calendar,
  Clock,
  TrendingUp,
  Bookmark,
  Share2,
} from "lucide-react";

const categories = [
  "All",
  "Buying",
  "Selling",
  "Investment",
  "Tips",
  "Market Trends",
];

const articles = [
  {
    title: "First-Time Home Buyer's Guide",
    desc: "Everything you need to know about purchasing your first home, from financing to closing.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
    date: "March 15, 2024",
    read: "1 min read",
    views: "182",
  },
  {
    title: "Current Real Estate Market Trends",
    desc: "Analysis of the latest market trends and what they mean for buyers and sellers.",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607",
    date: "March 12, 2024",
    read: "1 min read",
    views: "920",
  },
  {
    title: "Essential Moving Day Tips",
    desc: "Make your moving day stress-free with these professional tips and tricks.",
    image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6",
    date: "March 10, 2024",
    read: "1 min read",
    views: "442",
  },
];

export default function ExpertInsights() {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-medium shadow">
            Latest Real Estate Insights
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-gray-900">
            <span className="text-blue-600">Expert Insights</span> & Market
            Updates
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mt-6 text-gray-600 text-lg">
            Stay ahead of the market with our curated collection of expert
            advice, market trends, and insider tips for your real estate
            journey.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              placeholder="Search articles, topics, tips..."
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat, i) => (
              <button
                key={i}
                className={`px-5 py-2 rounded-full text-sm font-medium shadow-sm transition ${
                  i === 0
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                    : "bg-white text-gray-700 hover:bg-blue-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((a, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl shadow-md hover:shadow-xl transition overflow-hidden flex flex-col"
            >
              <div className="relative">
                <img
                  src={a.image}
                  alt={a.title}
                  className="h-56 w-full object-cover"
                />

                <span className="absolute top-4 left-4 px-3 py-1 text-xs rounded-full bg-blue-600 text-white">
                  Real Estate
                </span>

                <div className="absolute top-4 right-4 flex gap-2">
                  <span className="flex items-center gap-1 text-xs bg-black/60 text-white px-2 py-1 rounded-full">
                    👁 {a.views}
                  </span>
                  <button className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                    <Bookmark className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> {a.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {a.read}
                  </span>
                  <span className="flex items-center gap-1 text-orange-500">
                    <TrendingUp className="w-4 h-4" /> Trending
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-gray-900">
                  {a.title}
                </h3>
                <p className="mt-3 text-gray-600 flex-1">{a.desc}</p>

                <a
                  href="#"
                  className="mt-6 text-blue-600 font-medium hover:underline"
                >
                  Continue Reading →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <button className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-white font-semibold bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg hover:scale-105 transition">
            Explore All Articles →
          </button>
        </div>
      </div>
    </section>
  );
}
