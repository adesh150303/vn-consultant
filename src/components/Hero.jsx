import heroImage from "../assets/images/Hero.jpg";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center py-10">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-slate-950/70"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-20 md:pt-0 md:pb-0 text-white">

        <span className="text-amber-400 uppercase tracking-widest text-sm md:text-base">
          Structural Engineering & Consultancy
        </span>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mt-4 max-w-4xl leading-tight">
          Structural Engineering Excellence Since 2016
        </h1>

        <p className="mt-6 text-base md:text-lg text-slate-300 max-w-2xl leading-8">
          Providing structural design, retrofitting, strengthening, peer review, and engineering consultancy services for residential, commercial, industrial, and infrastructure projects across Maharashtra.
        </p>
        <p className="mt-4 text-slate-400">
          Led by Mr. Vaibhav L. Nimase (B.E. Civil, M.E. Structure)
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">

          <Link
            to="/contact"
            className="bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-lg font-semibold transition text-center"
          >
            Get Consultation
          </Link>

          <Link
            to="/projects"
            className="border border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-slate-900 transition text-center"
          >
            View Projects
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Hero;