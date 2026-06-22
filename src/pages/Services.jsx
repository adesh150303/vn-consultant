import {
  Building2,
  HardHat,
  Factory,
  ClipboardCheck,
  Ruler,
  ShieldCheck,
} from "lucide-react";

function Services() {
  const services = [
    {
      title: "Structural Design & Analysis",
      desc: "Advanced structural design and analysis for residential, commercial, and industrial buildings ensuring safety, stability, codal compliance, and cost optimization.",
      icon: <Building2 size={34} />,
    },
    {
      title: "RCC Design",
      desc: "Efficient reinforced concrete structural design with optimized material usage, durability focus, and practical execution feasibility.",
      icon: <Ruler size={34} />,
    },
    {
      title: "Structural Audit & Assessment",
      desc: "Detailed structural health evaluation, inspection, and safety analysis for existing buildings with compliance-based recommendations.",
      icon: <ShieldCheck size={34} />,
    },
    {
      title: "Industrial Structures",
      desc: "Design consultancy for factories, warehouses, sheds, steel structures, and heavy load industrial infrastructure systems.",
      icon: <Factory size={34} />,
    },
    {
      title: "Project Consultancy",
      desc: "End-to-end engineering consultancy from planning to execution ensuring optimized structural solutions and technical clarity.",
      icon: <ClipboardCheck size={34} />,
    },
    {
      title: "Site Supervision & Support",
      desc: "On-site technical guidance ensuring execution matches approved design, quality standards, and structural safety requirements.",
      icon: <HardHat size={34} />,
    },
  ];

  return (
    <div className="bg-white text-slate-900">

      {/* HERO */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">

          <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
            VN Consulting Engineers
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold mt-4 leading-tight">
            Structural Engineering Services Built on Precision & Trust
          </h1>

          <p className="mt-6 text-slate-300 max-w-3xl text-lg leading-8">
            Established in 2016, VN Consultant delivers reliable structural engineering
            and consultancy services across residential, commercial, industrial,
            and infrastructure projects with a focus on safety, economy, and performance.
          </p>

          <p className="mt-4 text-slate-400 text-sm">
            B.E. Civil • M.E. Structure | Led by Mr. Vaibhav Laxman Nimase
          </p>

        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          {/* heading */}
          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.25em] text-xs font-semibold">
              Our Expertise
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-3">
              Engineering Services We Provide
            </h2>

            <p className="mt-5 text-slate-600 max-w-3xl mx-auto leading-7">
              Delivering technically sound, economically optimized, and
              code-compliant structural engineering solutions for modern construction needs.
            </p>

          </div>

          {/* grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service) => (
              <div
                key={service.title}
                className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition duration-300 border border-slate-100"
              >

                <div className="text-amber-500 mb-5 group-hover:scale-105 transition">
                  {service.icon}
                </div>

                <h3 className="text-xl font-semibold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {service.desc}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* WHY CHOOSE US STRIP */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">

          <div>
            <p className="text-3xl font-semibold text-amber-500">2016</p>
            <p className="text-slate-600 mt-2">Established</p>
          </div>

          <div>
            <p className="text-3xl font-semibold text-amber-500">100+</p>
            <p className="text-slate-600 mt-2">Projects Delivered</p>
          </div>

          <div>
            <p className="text-3xl font-semibold text-amber-500">100%</p>
            <p className="text-slate-600 mt-2">Client Commitment</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-semibold">
            Let’s Build Safe & Efficient Structures Together
          </h2>

          <p className="mt-6 text-slate-300 leading-7">
            Connect with VN Consulting Engineers for professional structural
            design consultancy tailored to your project requirements.
          </p>

          <a
            href="/contact"
            className="inline-block mt-8 bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-xl font-semibold transition"
          >
            Contact Us
          </a>

        </div>
      </section>

    </div>
  );
}

export default Services;