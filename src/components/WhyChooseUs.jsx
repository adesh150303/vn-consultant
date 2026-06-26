import {
  ShieldCheck,
  HardHat,
  Clock3,
  Calculator,
  Building2,
  Users,
} from "lucide-react";

function WhyChooseUs() {
  const features = [
    {
      icon: HardHat,
      title: "Experienced Structural Consultants",
      description:
        "Led by Mr. Vaibhav Laxman Nimase (B.E. Civil, M.E. Structure) with expertise in structural engineering since 2016.",
    },
    {
      icon: ShieldCheck,
      title: "Safe & Code-Compliant Designs",
      description:
        "Every project is designed in accordance with relevant Indian Standards and modern engineering practices.",
    },
    {
      icon: Building2,
      title: "Wide Project Experience",
      description:
        "Successfully delivering structural consultancy for residential, commercial, industrial and institutional developments.",
    },
    {
      icon: Calculator,
      title: "Economical Engineering Solutions",
      description:
        "Optimized structural systems that balance safety, performance and construction cost.",
    },
    {
      icon: Clock3,
      title: "Timely Project Delivery",
      description:
        "Efficient planning and responsive coordination help us deliver quality engineering within committed timelines.",
    },
    {
      icon: Users,
      title: "Client-Centric Approach",
      description:
        "We believe in transparent communication, practical guidance and long-term professional relationships.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-amber-500 uppercase tracking-[0.25em] text-sm font-semibold">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Trusted Structural Engineering Expertise
          </h2>

          <p className="mt-6 text-slate-600 leading-8">
            Since 2016, VN Consulting Engineers has been delivering
            dependable structural engineering consultancy with a strong
            focus on safety, quality, innovation, and long-term value.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center group-hover:bg-amber-500 transition">
                  <Icon
                    size={30}
                    className="text-amber-500 group-hover:text-white transition"
                  />
                </div>

                <h3 className="mt-7 text-2xl font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {item.description}
                </p>

                <div className="mt-6 h-1 w-14 rounded-full bg-amber-500 group-hover:w-24 transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Highlight */}
        <div className="mt-20 bg-slate-900 rounded-3xl p-10 md:p-14 text-center text-white">
          <h3 className="text-3xl font-semibold">
            Engineering Solutions Built on Experience & Integrity
          </h3>

          <p className="mt-5 text-slate-300 max-w-3xl mx-auto leading-8">
            From structural design consultancy and peer review to
            retrofitting, strengthening, and site quality inspections,
            we provide comprehensive engineering solutions tailored to
            every project's unique requirements.
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;