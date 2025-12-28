import {
  MessageSquare,
  ShieldCheck,
  Home,
  Users,
  Award,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

const features = [
  {
    id: "01",
    title: "Direct Communication",
    desc: "Get instant responses from our experienced agents through our real-time chat system.",
    icon: MessageSquare,
  },
  {
    id: "02",
    title: "Verified Properties",
    desc: "Every property is thoroughly inspected and verified to ensure quality and authenticity.",
    icon: ShieldCheck,
  },
  {
    id: "03",
    title: "Quality First",
    desc: "We maintain high standards for all properties, ensuring you get the best value.",
    icon: Home,
  },
  {
    id: "04",
    title: "Family Focused",
    desc: "Find homes that perfectly match your family needs and lifestyle preferences.",
    icon: Users,
  },
];

export default function WhyChooseExcellence() {
  return (
    <section className="w-full bg-[#f8fbff] py-24">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold text-sm shadow">
          ✨ OUR PREMIUM FEATURES ✨
        </div>

        {/* Heading */}
        <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900">
          Why Choose{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Excellence
          </span>
        </h2>

        {/* Divider */}
        <div className="w-24 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

        {/* Subtitle */}
        <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600">
          Experience unparalleled service with our innovative approach to
          finding your{" "}
          <span className="text-blue-600 font-semibold">perfect home</span>
        </p>

        {/* Stats */}
        <div className="mt-10 flex flex-wrap justify-center gap-8 text-slate-600">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" />
            Award Winning Service
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            98% Success Rate
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            Trusted by 10K+ Families
          </div>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.id}
              className="
                relative bg-white rounded-3xl p-8 text-left
                shadow-lg
                transition-all duration-300 ease-out
                hover:-translate-y-3
                hover:shadow-[0_25px_60px_-15px_rgba(59,130,246,0.45)]
              "
            >
              {/* Number */}
              <span className="absolute top-6 right-6 text-sm font-semibold text-slate-400">
                {item.id}
              </span>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center shadow-inner">
                <item.icon className="w-8 h-8 text-blue-600" />
              </div>

              {/* Title */}
              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-slate-600 leading-relaxed">{item.desc}</p>

              {/* Link */}
              <button className="mt-8 inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all">
                Explore Feature →
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative rounded-[28px] bg-white p-8 md:p-10 shadow-[0_35px_100px_-30px_rgba(0,0,0,0.22)]">
            {/* Icon */}
            <div className="mx-auto w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 17l6-6 4 4 8-8"
                />
              </svg>
            </div>

            {/* Heading */}
            <h2 className="mt-6 text-center text-2xl md:text-3xl font-extrabold text-slate-900">
              Ready to Find Your{" "}
              <span className="text-blue-600">Dream Home?</span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-2xl mx-auto text-center text-base md:text-lg text-slate-600 leading-relaxed">
              Join thousands of satisfied customers who found their perfect home
              with our premium features and personalized service.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-white font-semibold shadow-md hover:shadow-[0_18px_45px_-15px_rgba(59,130,246,0.6)] transition">
                Browse Properties
                <span className="group-hover:translate-x-1 transition">→</span>
              </button>

              <button className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-slate-700 font-semibold shadow hover:shadow-md transition">
                Contact Expert →
              </button>
            </div>

            {/* Divider */}
            <div className="mt-10 h-px w-full bg-slate-200" />

            {/* Stats */}
            <div className="mt-6 flex flex-wrap justify-center gap-8 text-sm md:text-base text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                10,000+ Happy Families
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                5-Star Average Rating
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                24/7 Premium Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
