import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import logo from "../assets/images/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Navbar */}
        <div className="h-20 md:h-24 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-4"
          >
            <img
              src={logo}
              alt="V N Consultant"
              className="h-16 md:h-24 w-auto object-contain"
            />

          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">

            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-amber-500 font-semibold"
                    : "text-slate-700 hover:text-amber-500 font-medium transition"
                }
              >
                {item.name}
              </NavLink>
            ))}

          </div>

          {/* Right Section */}
          <div className="hidden lg:flex items-center gap-6">

            <a
              href="tel:+919970024034"
              className="hidden xl:flex items-center gap-2 text-slate-700 hover:text-amber-500 transition"
            >
              <Phone size={18} />

              <span className="font-medium">
                +91 9970024034
              </span>
            </a>

            <Link
              to="/contact"
              className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition duration-300"
            >
              Request Consultation
            </Link>

          </div>

          {/* Mobile Button */}
          <button
            className="lg:hidden text-slate-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-slate-200 py-5 bg-white">

            <div className="flex flex-col gap-5">

              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-amber-500 font-semibold"
                      : "text-slate-700 hover:text-amber-500 font-medium transition"
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <a
                href="tel:+919970024034"
                className="text-slate-700 font-medium"
              >
                📞 +91 9970024034
              </a>

              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-3 rounded-xl font-semibold text-center transition"
              >
                Request Consultation
              </Link>

            </div>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;