import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function CTASection() {
  return (
    <section className="relative py-20 bg-slate-950 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.18),transparent_65%)]" />

      <div className="relative max-w-5xl mx-auto px-6 text-center">

        <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
          Let's Work Together
        </p>

        <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white leading-tight">
          Ready to Build Your Next Project?
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-300 max-w-3xl mx-auto">
          Whether you're planning a residential, commercial, industrial,
          or institutional project, our experienced structural engineers
          are ready to deliver safe, efficient, and cost-effective
          engineering solutions.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold transition duration-300 hover:-translate-y-1 shadow-lg"
          >
            Get Free Consultation
            <ArrowRight size={18} />
          </Link>

          <a
            href="tel:+919970024034"
            className="inline-flex items-center justify-center border border-slate-600 hover:border-amber-500 hover:bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold transition duration-300"
          >
            Call +91 9970024034
          </a>

        </div>

      </div>
    </section>
  );
}

export default CTASection;