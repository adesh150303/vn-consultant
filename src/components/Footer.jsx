import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company */}
          <div>

            <h3 className="text-2xl font-bold">
              VN Consultant
            </h3>

            <p className="text-amber-500 mt-2 font-medium">
              Structural Consulting Engineers
            </p>

            <p className="mt-5 text-slate-400 leading-7 text-sm">
              Established in 2016, VN Consultant provides structural
              engineering consultancy for residential, commercial,
              industrial and infrastructure projects with a commitment
              to safety, quality and technical excellence.
            </p>

          </div>

          {/* Services */}
          <div>

            <h4 className="text-xl font-semibold mb-5">
              Our Services
            </h4>

            <ul className="space-y-3 text-slate-400 text-sm">

              <li>Structural Design Consultancy</li>

              <li>Retrofitting & Strengthening</li>

              <li>Structural Peer Review</li>

              <li>Value Engineering</li>

              <li>Structural Health Monitoring</li>

              <li>Site Inspection & Quality Control</li>

            </ul>

          </div>

          {/* Quick Links */}
          <div>

            <h4 className="text-xl font-semibold mb-5">
              Quick Links
            </h4>

            <div className="flex flex-col gap-3 text-sm">

              <Link
                to="/"
                className="text-slate-400 hover:text-amber-500 transition"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="text-slate-400 hover:text-amber-500 transition"
              >
                About
              </Link>

              <Link
                to="/services"
                className="text-slate-400 hover:text-amber-500 transition"
              >
                Services
              </Link>

              <Link
                to="/projects"
                className="text-slate-400 hover:text-amber-500 transition"
              >
                Projects
              </Link>

              <Link
                to="/careers"
                className="text-slate-400 hover:text-amber-500 transition"
              >
                Careers
              </Link>

              <Link
                to="/contact"
                className="text-slate-400 hover:text-amber-500 transition"
              >
                Contact
              </Link>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h4 className="text-xl font-semibold mb-5">
              Contact Us
            </h4>

            <div className="space-y-5 text-sm">

              <div className="flex gap-3">

                <MapPin
                  size={18}
                  className="text-amber-500 mt-1 shrink-0"
                />

                <a
                  href="https://maps.app.goo.gl/Bq1UZpyDt62XAJrx7"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-white transition leading-6"
                >
                  Devgiri Heights,
                  <br />
                  Nagar-Kalyan Road,
                  <br />
                  Ahilyanagar - 414001,
                  Maharashtra
                </a>

              </div>

              <div className="flex gap-3">

                <Phone
                  size={18}
                  className="text-amber-500 shrink-0"
                />

                <a
                  href="tel:+919970024034"
                  className="text-slate-400 hover:text-white transition"
                >
                  +91 99700 24034
                </a>

              </div>

              <div className="flex gap-3">

                <Mail
                  size={18}
                  className="text-amber-500 shrink-0"
                />

                <a
                  href="mailto:vnconsultant@rediffmail.com"
                  className="text-slate-400 hover:text-white transition break-all"
                >
                  vnconsultant@rediffmail.com
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-800 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">

          <p>
            © 2026 VN Consultant. All Rights Reserved.
          </p>

          <p className="mt-3 md:mt-0">
            Designed & Developed by Adesh Nimase
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;