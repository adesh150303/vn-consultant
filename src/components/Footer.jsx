import { Mail, Phone, MapPin } from "lucide-react";
import logo from "../assets/images/logo.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company */}
          <div>

            <p className="text-amber-500 mt-3 font-medium">
              V N Structural Consultant
            </p>

            <p className="text-slate-400 mt-4 leading-7 text-sm">
              VN Consulting Engineers (est. 2016) is a structural design &
              civil engineering consultancy based in Ahilyanagr & Pune,
              delivering safe, economical and optimized engineering solutions
              across residential, commercial and industrial projects.
            </p>

          </div>

          {/* Services */}
          <div>

            <h4 className="text-xl font-semibold mb-5">
              Services
            </h4>

            <ul className="space-y-2 text-slate-400 text-sm leading-6">

              <li>Structural Design Consultancy</li>
              <li>RCC Design & Analysis</li>
              <li>Retrofitting & Strengthening</li>
              <li>Structural Audit & Peer Review</li>
              <li>Industrial & Commercial Structures</li>
              <li>Site Inspection & Quality Control</li>

            </ul>

          </div>

          {/* Expertise / Domains */}
          <div>

            <h4 className="text-xl font-semibold mb-5">
              Project Types
            </h4>

            <ul className="space-y-2 text-slate-400 text-sm leading-6">

              <li>Residential Buildings & Towers</li>
              <li>Commercial & Office Buildings</li>
              <li>Industrial Structures</li>
              <li>Hospitals & Educational Buildings</li>
              <li>Steel Structures & Trusses</li>
              <li>Retrofitting Works</li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h4 className="text-xl font-semibold mb-5">
              Contact
            </h4>

            <div className="space-y-4 text-slate-400 text-sm">

              <div className="flex gap-3">
                <MapPin size={18} className="text-amber-500 mt-1" />
                <span>
                  Devgiri Heights, Nagar-Kalyan Road,
                  Ahmednagar - 414001
                </span>
              </div>

              <div className="flex gap-3">
                <Phone size={18} className="text-amber-500" />
                <a href="tel:+919970024034" className="hover:text-white">
                  +91 9970024034
                </a>
              </div>

              <div className="flex gap-3">
                <Mail size={18} className="text-amber-500" />
                <span>vnconsultant@rediffmail.com</span>
              </div>


            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-6 text-center">

          <p className="text-slate-500 text-xs">
            © 2026 VN Consulting Engineers. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;