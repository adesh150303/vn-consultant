import { Link } from "react-router-dom";

function CTASection() {
  return (
    <section className="relative py-16 md:py-20 bg-slate-900 overflow-hidden">

      {/* background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.25),transparent_60%)] opacity-40" />

      <div className="max-w-5xl mx-auto px-6 text-center relative">

        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
          Ready To Discuss Your Project?
        </h2>

        <p className="mt-6 text-slate-300 text-lg leading-8 max-w-2xl mx-auto">
          Connect with V N Consultant for reliable structural engineering,
          design consultancy, and construction support tailored to your needs.
        </p>

        {/* CTA button */}
        <div className="mt-10 flex justify-center">

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 rounded-xl font-semibold shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            Get Consultation
            <span className="text-white">→</span>
          </Link>

        </div>

      </div>

    </section>
  );
}

export default CTASection;