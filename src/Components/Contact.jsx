import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full overflow-hidden">
      {/* HERO */}
      <section className="relative mx-4 mt-6 rounded-2xl overflow-hidden bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500">
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />

        <div className="relative py-20 px-6 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-bold">
            Get in Touch With Us
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm md:text-base text-white/90">
            Have questions about our properties? Need assistance with finding
            your perfect home? Our team is here to help you every step of the
            way.
          </p>
          <div className="w-12 h-1 bg-white mx-auto mt-6 rounded-full" />
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* FORM */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-6">Send Us a Message</h2>

            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium">Name *</label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Email *</label>
                <input
                  type="email"
                  className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Phone Number (Optional)
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Message *</label>
                <textarea
                  rows="4"
                  className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg transition"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>

          {/* OFFICE INFO */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-6">Our Office</h2>

            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  title: "Phone",
                  value: "+1 (234) 567-890",
                },
                {
                  icon: Mail,
                  title: "Email",
                  value: "support@buildestate.com",
                },
                {
                  icon: MapPin,
                  title: "Address",
                  value: "123 Main Street, City, Country",
                },
                {
                  icon: Clock,
                  title: "Working Hours",
                  value: "Mon–Fri: 9 AM – 6 PM",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
