import office1 from "../assets/office/Office1.jpg";
import office2 from "../assets/office/Office2.jpg";
import office3 from "../assets/office/Office3.jpg";
import office4 from "../assets/office/Office4.jpg";
import founder from "../assets/images/founder.png";
import { Link } from "react-router-dom";
import {
  Building2,
  ShieldCheck,
  BadgeCheck,
  Landmark,
} from "lucide-react";

function About() {
  return (
    <div className="bg-white text-slate-900">

      {/* ================= HERO ================= */}

      <section className="bg-slate-950 text-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-amber-500 uppercase tracking-[0.35em] text-xs font-semibold">
            ABOUT VN CONSULTING ENGINEERS
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold mt-5 leading-tight max-w-5xl">
            Engineering Reliable Structures Through
            Technical Excellence & Practical Experience.
          </h1>

          <p className="mt-8 text-slate-300 max-w-3xl text-lg leading-8">
            Established in 2016, VN Consulting Engineers provides
            structural engineering consultancy for residential,
            commercial, industrial and infrastructure developments
            with an unwavering commitment to safety, quality,
            economy and innovation.
          </p>

        </div>

      </section>

      {/* ================= COMPANY OVERVIEW ================= */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-20 items-center">

            {/* LEFT */}

            <div>

              <img
                src={office1}
                alt="Office"
                className="rounded-3xl shadow-xl w-full h-[430px] object-cover"
              />

              <div className="grid grid-cols-3 gap-4 mt-5">

                {[office2, office3, office4].map((img, index) => (

                  <img
                    key={index}
                    src={img}
                    alt=""
                    className="rounded-xl h-28 w-full object-cover shadow-md hover:scale-105 transition duration-300"
                  />

                ))}

              </div>

            </div>

            {/* RIGHT */}

            <div>

              <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
                COMPANY OVERVIEW
              </p>

              <h2 className="text-4xl font-semibold mt-4 leading-tight">
                Delivering Safe,
                Economical &
                Sustainable Structural Solutions.
              </h2>

              <p className="mt-7 text-slate-600 leading-8">

                VN Consulting Engineers (formerly known as
                V N Consultant) is a professional structural
                engineering consultancy founded by
                <strong> Mr. Vaibhav Laxman Nimase</strong>,
                B.E. Civil & M.E. Structure.

              </p>

              <p className="mt-5 text-slate-600 leading-8">

                Since February 2016, the firm has successfully
                delivered engineering consultancy for residential
                towers, bungalows, commercial complexes,
                hospitality buildings, industrial facilities,
                educational institutions, steel structures and
                retrofitting projects across Maharashtra.

              </p>

              <p className="mt-5 text-slate-600 leading-8">

                Every project is developed with an emphasis on
                structural safety, optimized design,
                constructability and long-term durability while
                following Indian Standards and modern engineering
                practices.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= HIGHLIGHTS ================= */}

      <section className="pb-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">

            <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-lg transition">

              <Building2 className="text-amber-500 mb-5" size={34} />

              <h3 className="font-semibold text-xl">
                Since 2016
              </h3>

              <p className="text-slate-600 mt-3 leading-7 text-sm">
                Nearly a decade of structural engineering
                consultancy experience.
              </p>

            </div>

            <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-lg transition">

              <ShieldCheck className="text-amber-500 mb-5" size={34} />

              <h3 className="font-semibold text-xl">
                Safe Designs
              </h3>

              <p className="text-slate-600 mt-3 leading-7 text-sm">
                Designs prepared with safety,
                economy and codal compliance.
              </p>

            </div>

            <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-lg transition">

              <BadgeCheck className="text-amber-500 mb-5" size={34} />

              <h3 className="font-semibold text-xl">
                Modern Software
              </h3>

              <p className="text-slate-600 mt-3 leading-7 text-sm">
                Advanced structural analysis and
                BIM-enabled engineering workflows.
              </p>

            </div>

            <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-lg transition">

              <Landmark className="text-amber-500 mb-5" size={34} />

              <h3 className="font-semibold text-xl">
                Diverse Portfolio
              </h3>

              <p className="text-slate-600 mt-3 leading-7 text-sm">
                Residential, commercial,
                industrial and infrastructure projects.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= FOUNDER SECTION ================= */}
      <section className="py-24 bg-slate-50">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Founder Image */}

      <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl overflow-hidden shadow-lg">

        <img
          src={founder}
          alt="Mr. Vaibhav Laxman Nimase"
          className="w-full object-contain"
        />

      </div>

      {/* Founder Details */}

      <div>

        <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
          Founder & Structural Consultant
        </p>

        <h2 className="text-4xl font-semibold mt-4">
          Mr. Vaibhav Laxman Nimase
        </h2>

        <p className="mt-2 text-slate-500">
          B.E. Civil • M.E. Structure
        </p>

        <p className="mt-8 text-slate-600 leading-8">
          Mr. Vaibhav Nimase established VN Consulting Engineers
          in February 2016 with a vision of providing dependable,
          technically sound and economical structural engineering
          solutions for projects of every scale.
        </p>

        <p className="mt-5 text-slate-600 leading-8">
          Under his leadership, the firm has developed expertise
          in structural analysis, value engineering,
          retrofitting, peer review, structural health
          assessment and quality-focused engineering consultancy.
        </p>

        <div className="grid grid-cols-3 gap-5 mt-10">

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">

            <h3 className="text-3xl font-bold text-amber-500">
              2016
            </h3>

            <p className="text-sm mt-2 text-slate-600">
              Established
            </p>

          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">

            <h3 className="text-3xl font-bold text-amber-500">
              2
            </h3>

            <p className="text-sm mt-2 text-slate-600">
              Offices
            </p>

          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">

            <h3 className="text-3xl font-bold text-amber-500">
              1000+
            </h3>

            <p className="text-sm mt-2 text-slate-600">
              Projects
            </p>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

{/* ================= ENGINEERING PHILOSOPHY ================= */}

<section className="py-24">

  <div className="max-w-5xl mx-auto px-6 text-center">

    <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
      Engineering Philosophy
    </p>

    <h2 className="text-4xl font-semibold mt-4">
      Every Structure Begins With Sound Engineering
    </h2>

    <p className="mt-8 text-slate-600 leading-8">

      At VN Consulting Engineers, we believe every successful
      project starts with thoughtful planning, accurate
      structural analysis and practical engineering decisions.

      Our objective is not simply designing structures,
      but creating safe, durable and economical solutions
      that perform efficiently throughout their life cycle.

    </p>

  </div>

</section>

{/* ================= OUR EXPERTISE ================= */}

<section className="bg-slate-50 py-24">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center">

      <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
        Our Expertise
      </p>

      <h2 className="text-4xl font-semibold mt-4">
        Engineering Across Diverse Sectors
      </h2>

      <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8">
        Our experience spans multiple infrastructure sectors,
        enabling us to deliver technically optimized structural
        solutions for projects of varying complexity.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7 mt-16">

      {[
        "Residential Buildings",
        "Commercial Complexes",
        "Industrial Structures",
        "Educational Buildings",
        "Hospitality Projects",
        "Steel Structures",
        "Retrofitting & Strengthening",
        "Infrastructure Projects",
      ].map((item) => (

        <div
          key={item}
          className="bg-white rounded-2xl border border-slate-200 p-8 hover:border-amber-400 hover:shadow-xl transition-all duration-300"
        >

          <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 text-lg font-bold mb-5">

            ✓

          </div>

          <h3 className="font-semibold text-lg leading-7">
            {item}
          </h3>

        </div>

      ))}

    </div>

  </div>

</section>
      {/* ================= MISSION & VISION ================= */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
              Our Values
            </p>

            <h2 className="text-4xl font-semibold mt-4">
              Driven By Excellence & Integrity
            </h2>

          </div>

          <div className="grid md:grid-cols-2 gap-10">

            {/* Mission */}

            <div className="bg-white border border-slate-200 rounded-3xl p-10 shadow-sm hover:shadow-lg transition">

              

              <h3 className="text-3xl font-semibold">
                Our Mission
              </h3>

              <p className="mt-6 text-slate-600 leading-8">

                To deliver safe, economical and technically
                optimized structural engineering solutions
                through innovation, engineering excellence,
                quality assurance and complete client satisfaction.

              </p>

            </div>

            {/* Vision */}

            <div className="bg-white border border-slate-200 rounded-3xl p-10 shadow-sm hover:shadow-lg transition">

              

              <h3 className="text-3xl font-semibold">
                Our Vision
              </h3>

              <p className="mt-6 text-slate-600 leading-8">

                To become one of India's most trusted structural
                engineering consultancies by consistently
                delivering innovative, reliable and sustainable
                engineering solutions.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SOFTWARE ================= */}

      <section className="bg-slate-50 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
              Technology
            </p>

            <h2 className="text-4xl font-semibold mt-4">
              Modern Engineering Software
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8">
              We utilize advanced structural analysis and design
              software to improve precision, optimize designs
              and ensure compliance with national and
              international engineering standards.
            </p>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">

            {[
              "STAAD.Pro",
              "ETABS",
              "SAFE",
              "SAP2000",
              "AutoCAD",
              "Revit",
              "Tekla",
              "MS Project",
            ].map((software) => (

              <div
                key={software}
                className="bg-white rounded-2xl p-8 text-center border border-slate-200 hover:border-amber-400 hover:-translate-y-1 hover:shadow-lg transition duration-300"
              >

                <h3 className="font-semibold text-lg">
                  {software}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="bg-slate-950 text-white py-24">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="text-amber-500 uppercase tracking-widest text-xs font-semibold">
            Let's Work Together
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold mt-4 leading-tight">

            Looking For Reliable Structural Engineering Consultancy?

          </h2>

          <p className="mt-8 text-slate-300 max-w-3xl mx-auto leading-8">

            Whether you're planning a residential bungalow,
            commercial development, industrial facility or
            infrastructure project, our experienced engineering
            team is ready to help you build with confidence.

          </p>

          <Link
            to="/contact"
            className="inline-block mt-10 bg-amber-500 hover:bg-amber-600 px-9 py-4 rounded-xl font-semibold transition duration-300"
          >
            Contact Our Team
          </Link>

        </div>

      </section>

    </div>
  );
}

export default About;