import { useState } from "react";
import {
  Home,
  Twitter,
  Facebook,
  Github,
  Mail,
  MapPin,
  Phone,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Heart,
  Star,
  Clock,
  Shield,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ---------------- Animations ---------------- */

const floatingAnimation = {
  y: [-2, 2, -2],
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
};

const glowAnimation = {
  boxShadow: [
    "0 0 20px rgba(59,130,246,0.3)",
    "0 0 40px rgba(59,130,246,0.5)",
    "0 0 20px rgba(59,130,246,0.3)",
  ],
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
};

/* ---------------- Mobile Section ---------------- */

const MobileFooterSection = ({ title, children, icon: Icon }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white/60 backdrop-blur rounded-xl border p-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <Icon className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-gray-800">{title}</h3>
        </div>
        <ChevronDown
          className={`w-5 h-5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mt-4"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ---------------- Footer Link ---------------- */

const FooterLink = ({ href, children, icon: Icon }) => (
  <a
    href={href}
    className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition py-1"
  >
    <ChevronRight className="w-3 h-3 text-blue-500" />
    {Icon && <Icon className="w-4 h-4 text-blue-500" />}
    <span>{children}</span>
  </a>
);

/* ---------------- Newsletter ---------------- */

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail("");
  };

  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border shadow">
      <div className="flex items-center gap-2 mb-4">
        <motion.div
          className="p-2 bg-blue-600 rounded-lg"
          animate={floatingAnimation}
        >
          <Mail className="w-4 h-4 text-white" />
        </motion.div>
        <h3 className="font-bold text-lg text-gray-800">Stay Updated</h3>
      </div>

      <p className="text-sm text-gray-600 mb-4">
        Subscribe to get updates and offers.
      </p>

      <form onSubmit={submit} className="space-y-3">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold">
          Subscribe
        </button>
      </form>

      {done && (
        <p className="mt-3 text-green-600 text-sm font-medium">
          ✅ Thanks for subscribing!
        </p>
      )}
    </div>
  );
};

/* ---------------- Data ---------------- */

const companyLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Properties", href: "/properties", icon: MapPin },
  { name: "About Us", href: "/about", icon: Star },
  { name: "Contact", href: "/contact", icon: Mail },
];

const helpLinks = [
  { name: "Support", href: "/", icon: Heart },
  { name: "FAQs", href: "/", icon: Sparkles },
  { name: "Privacy Policy", href: "/", icon: Shield },
  { name: "Terms", href: "/", icon: Clock },
];

const socials = [
  {
    icon: Twitter,
    href: "https://x.com/ibrahimkhail52",
    label: "Twitter",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com",
    label: "Facebook",
  },
  {
    icon: Github,
    href: "https://github.com/ibrahimkhail52",
    label: "GitHub",
  },
];

/* ---------------- Footer ---------------- */

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-50 to-blue-50 pt-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Brand */}
        <div className="flex items-center gap-4 mb-12">
          <motion.div
            className="p-3 bg-blue-600 rounded-xl"
            animate={glowAnimation}
          >
            <Home className="w-7 h-7 text-white" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">BuildEstate</h2>
            <p className="text-sm text-gray-500">Premium Real Estate</p>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden lg:grid grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {companyLinks.map((l) => (
                <FooterLink key={l.name} {...l}>
                  {l.name}
                </FooterLink>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <div className="space-y-2">
              {helpLinks.map((l) => (
                <FooterLink key={l.name} {...l}>
                  {l.name}
                </FooterLink>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 flex items-center justify-center rounded-xl bg-white shadow cursor-pointer hover:bg-blue-50 transition"
                >
                  <Icon className="w-5 h-5 text-gray-700 hover:text-blue-600 transition" />
                </motion.a>
              ))}
            </div>
          </div>

          <Newsletter />
        </div>

        {/* Mobile */}
        <div className="lg:hidden space-y-4">
          <MobileFooterSection title="Quick Links" icon={Home}>
            {companyLinks.map((l) => (
              <FooterLink key={l.name} {...l}>
                {l.name}
              </FooterLink>
            ))}
          </MobileFooterSection>

          <MobileFooterSection title="Support" icon={Heart}>
            {helpLinks.map((l) => (
              <FooterLink key={l.name} {...l}>
                {l.name}
              </FooterLink>
            ))}
          </MobileFooterSection>

          <Newsletter />
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 bg-gray-900 text-gray-300 py-6 text-center">
        © {new Date().getFullYear()} BuildEstate — Made with ❤️
      </div>
    </footer>
  );
};

export default Footer;
