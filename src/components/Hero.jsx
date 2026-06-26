import heroImage from "../assets/images/Hero.jpg";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-slate-950/75"></div>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto w-full px-6 py-28">

        <div className="max-w-3xl">

          {/* Small Heading */}
          <span className="inline-flex items-center bg-amber-500/10 border border-amber-400/30 text-amber-400 px-4 py-2 rounded-full uppercase tracking-[0.25em] text-xs font-semibold">
            Structural Engineering & Consultancy
          </span>

          {/* Main Heading */}
          <h1 className="mt-8 text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Engineering Safe,
            <br />
            Strong &
            <span className="text-amber-400"> Sustainable</span>
            <br />
            Structures Since 2016
          </h1>

          {/* Description */}
          <p className="mt-8 text-lg text-slate-300 leading-8 max-w-2xl">
            VN Consulting Engineers provides structural design consultancy,
            structural audits, retrofitting, strengthening, steel structure
            design, and engineering solutions for residential, commercial,
            industrial, and infrastructure projects across Maharashtra.
          </p>

          <p className="mt-5 text-slate-400">
            Led by <span className="text-white font-semibold">Mr. Vaibhav L. Nimase</span>
            {" "}• B.E. Civil • M.E. Structure
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Get Consultation
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 border border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white hover:text-slate-900 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300"
            >
              View Projects
            </Link>

          </div>

          {/* Contact */}
          <div className="mt-12 flex items-center gap-4 text-slate-300">

            <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center">
              <Phone size={20} className="text-white" />
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Need Engineering Consultation?
              </p>

              <a
                href="tel:+919970024034"
                className="text-xl font-semibold text-white hover:text-amber-400 transition"
              >
                +91 9970024034
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">

        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-amber-400 rounded-full mt-2 animate-bounce"></div>
        </div>

      </div>

    </section>
  );
}

export default Hero;