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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">

      <div className="max-w-7xl mx-auto px-4 md:px-6">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="transition hover:opacity-90"
          >
            <img
              src={logo}
              alt="VN Consulting Engineers"
              className="h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">

            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `relative font-medium transition duration-300 ${
                    isActive
                      ? "text-amber-500"
                      : "text-slate-700 hover:text-amber-500"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    <span
                      className={`absolute left-0 -bottom-2 h-[2px] bg-amber-500 transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

          </nav>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-4">

            <a
              href="tel:+919970024034"
              className="flex items-center gap-2 bg-slate-100 hover:bg-amber-50 px-4 py-2 rounded-full transition"
            >
              <Phone
                size={16}
                className="text-amber-500"
              />

              <span className="text-sm font-medium text-slate-700">
                +91 99700 24034
              </span>

            </a>

            <Link
              to="/contact"
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition"
            >
              Request Consultation
            </Link>

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-slate-800"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen
            ? "max-h-screen border-t border-slate-200"
            : "max-h-0"
        }`}
      >
        <div className="bg-white px-6 py-6 space-y-5 overflow-y-auto max-h-[calc(100vh-80px)]">

          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "block text-amber-500 font-semibold text-lg"
                  : "block text-slate-700 hover:text-amber-500 transition text-lg"
              }
            >
              {item.name}
            </NavLink>
          ))}

          {/* Phone */}
          <a
            href="tel:+919970024034"
            className="flex items-center gap-3 bg-slate-100 hover:bg-slate-200 rounded-xl px-4 py-4 transition"
          >
            <Phone
              size={20}
              className="text-amber-500"
            />

            <span className="font-medium text-slate-700">
              +91 99700 24034
            </span>
          </a>

          {/* CTA */}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-xl font-semibold shadow-lg transition"
          >
            Request Consultation
          </Link>

        </div>
      </div>

    </header>
  );
}

export default Navbar;