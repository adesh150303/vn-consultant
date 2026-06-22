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
      title: "Experienced Engineers",
      description:
        "Professional expertise in structural engineering and consultancy services.",
    },
    {
      icon: ShieldCheck,
      title: "Quality Assurance",
      description:
        "Commitment to quality, safety, and industry standards in every project.",
    },
    {
      icon: Building2,
      title: "Modern Engineering Tools",
      description:
        "Using advanced software and modern design methodologies.",
    },
    {
      icon: Calculator,
      title: "Cost Effective Solutions",
      description:
        "Practical and economical designs without compromising safety.",
    },
    {
      icon: Clock3,
      title: "Timely Delivery",
      description:
        "Projects completed within committed timelines and milestones.",
    },
    {
      icon: Users,
      title: "Client Focused Approach",
      description:
        "Building long-term relationships through trust and transparency.",
    },
  ];

  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white overflow-hidden">

      {/* subtle background glow */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.25),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 relative">

        {/* Header */}
        <div className="text-center mb-16">

          <span className="text-amber-500 uppercase tracking-widest font-semibold">
            Why Choose VN Consultant
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-slate-900">
            Engineering Excellence You Can Trust
          </h2>

          <p className="mt-4 text-slate-600 max-w-3xl mx-auto leading-7">
            We combine technical expertise, practical solutions,
            and client-focused service to deliver safe and efficient structural designs.
          </p>

        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative bg-white/70 backdrop-blur-xl border border-slate-200 rounded-2xl p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >

                {/* icon circle */}
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-amber-50 text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300 shadow-sm">
                  <Icon size={26} />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-6">
                  {item.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {item.description}
                </p>

                {/* subtle bottom accent */}
                <div className="w-0 group-hover:w-16 h-1 bg-amber-500 mt-6 rounded-full transition-all duration-300"></div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;