import { Link } from "react-router-dom";

function AboutPreview() {
  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-b from-white to-slate-50 overflow-hidden">

      {/* soft background glow */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.25),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 relative">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image Side */}
          <div className="relative group">

            <div className="absolute -inset-4 bg-amber-200/20 rounded-3xl blur-2xl group-hover:blur-3xl transition"></div>

            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
              alt="building"
              className="relative rounded-3xl shadow-2xl transform group-hover:scale-[1.02] transition duration-500"
            />

            {/* floating badge */}
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-xl px-5 py-3 rounded-xl shadow-lg border border-slate-200">
              <p className="text-sm font-semibold text-slate-900">
                Structural Excellence
              </p>
              <p className="text-xs text-slate-500">
                Safe • Reliable • Certified Design
              </p>
            </div>

          </div>

          {/* Content Side */}
          <div>

            <span className="text-amber-500 font-semibold uppercase tracking-wider">
              About VN Consultant
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 leading-tight">
              Trusted Structural Engineering Partner
            </h2>

            <p className="mt-6 text-slate-600 leading-8">
              VN Consultant is a structural engineering consultancy dedicated
              to delivering safe, economical, and sustainable solutions for
              residential, commercial, and industrial projects.
            </p>

            <p className="mt-4 text-slate-600 leading-8">
              Using modern engineering practices and advanced design tools,
              we help clients transform ideas into structurally sound realities
              with precision and reliability.
            </p>

            {/* CTA */}
            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-10 bg-slate-900 text-white px-7 py-3 rounded-xl hover:bg-slate-800 transition shadow-lg hover:shadow-xl"
            >
              Learn More
              <span className="text-amber-400">→</span>
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutPreview;