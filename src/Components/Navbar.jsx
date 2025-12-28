import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, Search, User, MessageCircle } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-4 py-3 rounded-lg cursor-pointer flex gap-2 items-center
     transform transition-all duration-200 hover:-translate-y-1
     ${
       isActive
         ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white"
         : "text-gray-600 hover:text-blue-500"
     }`;

  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-white/70">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <Home className="w-6 h-6 text-white" />
            </div>

            <div>
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent font-bold text-2xl">
                BuildEstate
              </span>
              <h1 className="text-[13px] mt-[-3px] text-gray-700">
                Premium Properties
              </h1>
            </div>
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            <NavLink to="/" className={linkClass}>
              <Home className="w-5 h-5" />
              <span className="text-[18px]">Home</span>
            </NavLink>

            <NavLink to="/properties" className={linkClass}>
              <Search className="w-5 h-5" />
              <span className="text-[18px]">Properties</span>
            </NavLink>

            <NavLink to="/about" className={linkClass}>
              <User className="w-5 h-5" />
              <span className="text-[18px]">About Us</span>
            </NavLink>

            <NavLink to="/contact" className={linkClass}>
              <MessageCircle className="w-5 h-5" />
              <span className="text-[18px]">Contact</span>
            </NavLink>
          </ul>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <NavLink
              to="/signin"
              className="text-sm font-medium text-gray-700 hover:text-blue-500 transition"
            >
              Sign in
            </NavLink>

            <NavLink
              to="/signup"
              className="px-7 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm"
            >
              Get Started
            </NavLink>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border text-xl"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden pb-4 space-y-4">
            <div className="flex flex-col gap-3 text-sm">
              <NavLink onClick={() => setOpen(false)} to="/" className="py-2">
                Home
              </NavLink>
              <NavLink
                onClick={() => setOpen(false)}
                to="/properties"
                className="py-2"
              >
                Properties
              </NavLink>
              <NavLink
                onClick={() => setOpen(false)}
                to="/about"
                className="py-2"
              >
                About Us
              </NavLink>
              <NavLink
                onClick={() => setOpen(false)}
                to="/contact"
                className="py-2"
              >
                Contact
              </NavLink>

              {/* MOBILE SIGN IN */}
              <NavLink
                onClick={() => setOpen(false)}
                to="/signin"
                className="py-2 font-medium"
              >
                Sign in
              </NavLink>
            </div>

            <div className="flex flex-col gap-2 pt-3">
              <NavLink
                to="/ai-hub"
                className="rounded-full border py-2 text-center"
              >
                AI Property Hub
              </NavLink>

              <NavLink
                to="/signup"
                className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 py-2 text-white text-center"
              >
                Get Started
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
