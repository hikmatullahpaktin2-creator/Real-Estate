import {
  ShieldCheck,
  CheckCircle,
  Clock,
  Home,
  Globe,
  Headphones,
  ListChecks,
} from "lucide-react";

export default function About() {
  return (
    <div className="w-full overflow-hidden">
      {/* HERO */}
      <section className="relative bg-[#6C7CFF] text-white py-24 px-4">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Building Your Future,
            <br /> One Home at a Time
          </h1>
          <p className="mt-4 text-sm md:text-base text-white/90 max-w-2xl mx-auto">
            We're more than just a property platform – we're your partner in
            finding the perfect place to call home.
          </p>
          <div className="w-12 h-1 bg-white mx-auto mt-6 rounded-full" />
        </div>
      </section>

      {/* OUR PURPOSE */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">Our Purpose</h2>
          <div className="w-10 h-1 bg-blue-600 mx-auto mt-2 rounded-full" />

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {[
              {
                title: "Our Mission",
                text: "To provide a transparent and efficient property rental experience for all users. We strive to make the process of finding your perfect home as seamless as possible.",
              },
              {
                title: "Our Vision",
                text: "Empowering millions of users to find their perfect home with ease and trust. We envision a future where property search is not just about finding a place to live.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-sm p-6 text-left"
              >
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">Our Values</h2>
          <p className="text-sm text-gray-500 mt-2">
            These core values guide everything we do at BuildEstate
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              {
                icon: ShieldCheck,
                title: "Trust",
                text: "We verify all property owners and renters to ensure a safe and reliable experience.",
              },
              {
                icon: CheckCircle,
                title: "Transparency",
                text: "Clear and honest property listings with accurate information and no hidden fees.",
              },
              {
                icon: Clock,
                title: "Efficiency",
                text: "Streamlined property search and listing process to save your time and effort.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow-sm text-left"
              >
                <item.icon className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET OUR TEAM */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">Meet Our Team</h2>
          <p className="text-sm text-gray-500 mt-2">
            The passionate individuals behind BuildEstate's success
          </p>

          <div className="grid sm:grid-cols-2 gap-8 mt-12">
            {[
              {
                name: "Nakul Lagad",
                role: "Founder & CEO",
                img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
              },
              {
                name: "Aayush Waghela",
                role: "Chief Technology Officer",
                img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm p-6">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 rounded-full mx-auto object-cover"
                />
                <h3 className="mt-4 font-semibold">{item.name}</h3>
                <p className="text-sm text-blue-600">{item.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">
            Why Choose BuildEstate?
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Experience the difference with our comprehensive property solutions
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {[
              { icon: Home, title: "Verified Properties" },
              { icon: Globe, title: "User-Friendly Platform" },
              { icon: Headphones, title: "24/7 Support" },
              { icon: ListChecks, title: "Comprehensive Listings" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm">
                <item.icon className="w-7 h-7 text-blue-600 mx-auto" />
                <h3 className="mt-4 font-medium">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">
            Our Journey So Far
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Milestones that mark our growth and success
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mt-10">
            {[
              { number: "5,000", label: "Properties Listed" },
              { number: "10,000", label: "Happy Clients" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm">
                <h3 className="text-3xl font-bold text-blue-600">
                  {item.number}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
