import office1 from "../assets/office/Office1.jpg";
import office2 from "../assets/office/Office2.jpg";
import office3 from "../assets/office/Office3.jpg";
import office4 from "../assets/office/Office4.jpg";
import founder from "../assets/images/founder.png";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="bg-white text-slate-900">

      {/* HERO */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">

          <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
            About VN Consulting Engineers
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold mt-4 leading-tight tracking-tight">
            Engineering Precision. Structural Integrity. Trusted Since 2016.
          </h1>

          <p className="mt-6 text-slate-300 max-w-3xl text-lg leading-8">
            VN Consultant delivers structurally optimized, safe and economical
            engineering solutions for residential, commercial and industrial
            developments across Maharashtra.
          </p>

        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* IMAGES */}
          <div>
            <img
              src={office1}
              className="rounded-2xl shadow-lg h-[420px] w-full object-cover"
            />

            <div className="grid grid-cols-3 gap-3 mt-4">
              {[office2, office3, office4].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="h-28 w-full object-cover rounded-xl shadow-sm"
                />
              ))}
            </div>
          </div>

          {/* CONTENT */}
          <div>

            <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
              Company Overview
            </p>

            <h2 className="text-4xl font-semibold mt-3 leading-snug">
              Structural Engineering With Practical Intelligence
            </h2>

            <p className="mt-6 text-slate-600 leading-8 text-[15.5px]">
              Founded by Mr. Vaibhav Laxman Nimase in 2016, VN Consultant
              provides structural design consultancy focused on safety,
              optimization, and constructability.
            </p>

            <p className="mt-4 text-slate-600 leading-8 text-[15.5px]">
              We integrate codal compliance, advanced engineering tools, and
              real-world execution experience to deliver reliable design solutions.
            </p>

            {/* HIGHLIGHTS */}
            

          </div>

        </div>
      </section>

      {/* FOUNDER */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <p className="text-amber-500 uppercase tracking-[0.25em] text-xs font-semibold">
              Founder Profile
            </p>

            <h2 className="text-4xl font-semibold mt-3">
              Engineering Leadership Behind VN Consultant
            </h2>

          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-md grid lg:grid-cols-2">

            {/* IMAGE */}
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 flex justify-center items-end">
              <img
                src={founder}
                className="w-full max-w-[420px]"
              />
            </div>

            {/* DETAILS */}
            <div className="p-12">

              <h3 className="text-3xl font-semibold">
                Mr. Vaibhav Laxman Nimase
              </h3>

              <p className="text-slate-500 mt-2">
                B.E. Civil • M.E. Structure
              </p>

              <p className="mt-6 text-slate-600 leading-8 text-[15.5px]">
                Founder of VN Consultant, delivering structural engineering
                solutions across residential, commercial, industrial,
                hospitality, and educational sectors with strong focus on
                safety, durability, and value engineering.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <span className="bg-slate-100 px-4 py-2 rounded-full text-sm">
                  Ahmednagar
                </span>
                <span className="bg-slate-100 px-4 py-2 rounded-full text-sm">
                  Pune
                </span>
                <span className="bg-slate-100 px-4 py-2 rounded-full text-sm">
                  Since 2016
                </span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* EXPERTISE */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
            Expertise
          </p>

          <h2 className="text-4xl font-semibold mt-3">
            Sectors We Specialize In
          </h2>

          <div className="grid md:grid-cols-4 gap-4 mt-12">

            {[
              "Residential",
              "Commercial",
              "Industrial",
              "Steel Structures",
              "Educational",
              "Hospitality",
              "Retrofitting",
              "Bungalows",
            ].map((item) => (
              <div
                key={item}
                className="bg-white border border-slate-100 rounded-xl py-6 text-sm font-medium text-slate-700 hover:shadow-md hover:-translate-y-1 transition duration-300"
              >
                {item}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">

          <div className="bg-white p-10 rounded-2xl shadow-sm">
            <h3 className="text-3xl font-semibold">Our Mission</h3>
            <p className="mt-4 text-slate-600 leading-8 text-[15.5px]">
              To deliver safe, economical and innovative structural engineering
              solutions with strict adherence to codal compliance, quality,
              and constructability.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-sm">
            <h3 className="text-3xl font-semibold">Our Vision</h3>
            <p className="mt-4 text-slate-600 leading-8 text-[15.5px]">
              To be a trusted engineering consultancy recognized for precision,
              integrity, and technical excellence across Maharashtra.
            </p>
          </div>

        </div>
      </section>

      {/* SOFTWARE */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
            Tools & Technology
          </p>

          <h2 className="text-4xl font-semibold mt-3">
            Engineering Software Expertise
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">

            {[
              "STAAD Pro",
              "ETABS",
              "SAFE",
              "AutoCAD",
              "Revit",
              "SAP2000",
              "Tekla",
              "MS Project",
            ].map((tool) => (
              <div
                key={tool}
                className="bg-slate-50 border border-slate-100 rounded-xl py-6 font-medium text-slate-700 hover:border-amber-200 hover:bg-white transition duration-300"
              >
                {tool}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-semibold">
            Let’s Build Safe & Efficient Structures
          </h2>

          <p className="mt-6 text-slate-300 max-w-xl mx-auto leading-7">
            Connect with VN Consultant for professional structural engineering
            consultancy and reliable design solutions.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-block bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-xl font-semibold transition"
          >
            Contact Us
          </Link>

        </div>
      </section>

    </div>
  );
}

export default About;