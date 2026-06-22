import {
  Building2,
  Factory,
  ClipboardCheck,
  Ruler,
} from "lucide-react";

function ServicesPreview() {
  const services = [
    {
      title: "Structural Design",
      icon: Building2,
      desc: "Safe and efficient structural designs for residential and commercial buildings.",
    },
    {
      title: "RCC Design",
      icon: Ruler,
      desc: "Reinforced concrete design solutions optimized for strength and durability.",
    },
    {
      title: "Structural Audit",
      icon: ClipboardCheck,
      desc: "Detailed inspection and assessment of existing structures for safety compliance.",
    },
    {
      title: "Industrial Structures",
      icon: Factory,
      desc: "Heavy-duty industrial structural design for factories and infrastructure projects.",
    },
  ];

  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white overflow-hidden">

      {/* soft glow background */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.25),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 relative">

        {/* Header */}
        <div className="text-center mb-16">

          <span className="text-amber-500 uppercase tracking-widest font-semibold">
            Our Services
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-slate-900">
            Engineering Solutions We Deliver
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Comprehensive structural engineering services designed for safety,
            efficiency, and long-term reliability.
          </p>

        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, i) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group relative bg-white/70 backdrop-blur-xl border border-slate-200 rounded-2xl p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >

                {/* icon badge */}
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-amber-50 text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300 shadow-sm">
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-slate-600 leading-7">
                  {service.desc}
                </p>

                {/* hover underline effect */}
                <div className="w-0 group-hover:w-16 h-1 bg-amber-500 mt-6 rounded-full transition-all duration-300"></div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default ServicesPreview;