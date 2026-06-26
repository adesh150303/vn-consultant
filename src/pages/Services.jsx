import {
  Building2,
  HardHat,
  Factory,
  ClipboardCheck,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

function Services() {

  const services = [
    {
      title: "Structural Design Consultancy",
      desc: "Comprehensive structural design solutions for residential, commercial, industrial and institutional buildings with complete compliance to engineering standards.",
      icon: <Building2 size={34} />,
    },
    {
      title: "Retrofitting & Strengthening",
      desc: "Structural rehabilitation, alteration and strengthening of existing buildings to improve safety, durability and long-term performance.",
      icon: <ShieldCheck size={34} />,
    },
    {
      title: "Structural Peer Review",
      desc: "Independent review of structural drawings, calculations and designs to ensure quality, safety and engineering accuracy.",
      icon: <ClipboardCheck size={34} />,
    },
    {
      title: "Value Engineering",
      desc: "Optimization of structural systems to achieve economical and practical solutions without compromising structural integrity.",
      icon: <Ruler size={34} />,
    },
    {
      title: "Earth & Liquid Retention Structures",
      desc: "Engineering solutions for retaining walls, underground tanks, water retaining structures and specialized infrastructure projects.",
      icon: <Factory size={34} />,
    },
    {
      title: "Quality Inspection During Execution",
      desc: "Regular structural inspections and technical guidance during construction to maintain quality and adherence to approved drawings.",
      icon: <HardHat size={34} />,
    },
    {
      title: "Structural Health Monitoring",
      desc: "Condition assessment, structural audit and monitoring services to evaluate the health and performance of existing buildings.",
      icon: <ShieldCheck size={34} />,
    },
    {
      title: "Engineering Consultancy",
      desc: "Complete structural consultancy from planning and analysis to construction support for projects of every scale.",
      icon: <ClipboardCheck size={34} />,
    },
  ];

  return (
    <div className="bg-white text-slate-900">

      {/* HERO */}

      <section className="bg-slate-950 text-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-amber-500 uppercase tracking-[0.35em] text-xs font-semibold">
            VN Consulting Engineers
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold mt-4 leading-tight max-w-5xl">
            Professional Structural Engineering & Consultancy Services
          </h1>

          <p className="mt-8 max-w-3xl text-slate-300 leading-8 text-lg">

            Since 2016, VN Consulting Engineers has been delivering
            technically sound, economical and code-compliant structural
            engineering solutions across residential, commercial,
            industrial and infrastructure developments throughout Maharashtra.

          </p>

        </div>

      </section>

      {/* SERVICES */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
              Our Services
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-4">
              Complete Structural Engineering Solutions
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8">
              We provide comprehensive engineering consultancy backed by
              advanced analysis, practical experience and modern design
              methodologies for projects of every scale.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {services.map((service) => (

              <div
                key={service.title}
                className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-amber-400 hover:shadow-xl transition-all duration-300 group"
              >

                <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition">

                  {service.icon}

                </div>

                <h3 className="text-xl font-semibold mt-7">
                  {service.title}
                </h3>

                <p className="mt-5 text-slate-600 leading-7 text-[15px]">
                  {service.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>
            {/* ================= ENGINEERING PROCESS ================= */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
              Our Process
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-4">
              How We Deliver Every Project
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8">
              Every project follows a systematic engineering approach,
              ensuring structural safety, quality, economy and timely
              execution.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              {
                no: "01",
                title: "Requirement Discussion",
                desc: "Understanding project requirements, client expectations and architectural intent."
              },
              {
                no: "02",
                title: "Site Study",
                desc: "Reviewing site conditions, structural constraints and project feasibility."
              },
              {
                no: "03",
                title: "Structural Analysis",
                desc: "Performing detailed analysis using modern engineering software."
              },
              {
                no: "04",
                title: "Design & Drawings",
                desc: "Preparing optimized structural designs and detailed construction drawings."
              },
              {
                no: "05",
                title: "Technical Review",
                desc: "Internal quality checks and codal compliance verification before delivery."
              },
              {
                no: "06",
                title: "Construction Support",
                desc: "Providing technical assistance, inspections and guidance during execution."
              }
            ].map((step) => (

              <div
                key={step.no}
                className="bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-xl transition duration-300"
              >

                <div className="text-5xl font-bold text-amber-500 opacity-80">
                  {step.no}
                </div>

                <h3 className="text-2xl font-semibold mt-5">
                  {step.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {step.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= INDUSTRIES ================= */}

      <section className="bg-slate-50 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
              Industries We Serve
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-4">
              Diverse Engineering Experience
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8">
              Our engineering expertise spans a broad spectrum of
              infrastructure sectors, enabling us to deliver reliable,
              efficient and practical structural solutions.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              "Residential Buildings",
              "Commercial Complexes",
              "Office Buildings",
              "Educational Institutions",
              "Hospitality Projects",
              "Industrial Structures",
              "Steel Structures",
              "Shopping Malls",
              "Multiplexes",
              "Auditoriums",
              "Public Buildings",
              "Mixed-Use Developments",
            ].map((item) => (

              <div
                key={item}
                className="bg-white border border-slate-200 rounded-2xl px-6 py-7 text-center font-medium hover:border-amber-400 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >

                {item}

              </div>

            ))}

          </div>

        </div>

      </section>
            {/* ================= CALL TO ACTION ================= */}

      <section className="bg-slate-950 text-white py-24">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
            Let's Build Together
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold mt-4 leading-tight">
            Looking For Professional Structural Engineering Consultancy?
          </h2>

          <p className="mt-6 text-slate-300 max-w-3xl mx-auto leading-8 text-lg">
            Whether you're planning a residential home, commercial complex,
            industrial facility, institutional building, or structural
            strengthening project, our experienced engineering team is ready
            to provide safe, economical and technically sound solutions.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">

            <Link
              to="/contact"
              className="bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-xl font-semibold transition"
            >
              Request Consultation
            </Link>

            <a
              href="https://wa.me/919970024034?text=Hello%20VN%20Consulting%20Engineers,%20I%20would%20like%20to%20discuss%20my%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white hover:bg-white hover:text-slate-950 px-8 py-4 rounded-xl font-semibold transition"
            >
              Chat on WhatsApp
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Services;