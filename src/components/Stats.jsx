import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Counter({ end }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return <span>{count}+</span>;
}

function Stats() {
  const stats = [
    { number: 1000, label: "Projects Completed" },
    { number: 10, label: "Years Experience" },
    { number: 1000, label: "Consultations Delivered" },
    { number: 1000, label: "Client Satisfaction" },
  ];

  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-b from-white to-slate-50 overflow-hidden">

      {/* subtle background glow */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.25),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >

          <span className="text-amber-500 uppercase tracking-widest font-semibold">
            Our Achievements
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-slate-900">
            Engineering Excellence That Speaks in Numbers
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Delivering safe, innovative and cost-effective structural solutions
            across Maharashtra and beyond.
          </p>

        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">

          {/* Stats Cards */}
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="backdrop-blur-xl bg-white/70 border border-slate-200 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-amber-500">
                <Counter end={stat.number} />
              </h2>

              <div className="w-10 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>

              <p className="mt-4 text-slate-700 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}

          {/* Since 2016 Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-900 text-white rounded-2xl p-8 text-center shadow-2xl flex flex-col justify-center items-center hover:-translate-y-2 transition-all"
          >

            <span className="text-amber-400 text-sm uppercase tracking-widest font-semibold">
              Established
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-2">
              2016
            </h2>

            <div className="w-10 h-1 bg-amber-400 mx-auto mt-4 rounded-full"></div>

            <p className="mt-4 text-slate-300 font-medium">
              Trusted Since
            </p>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Stats;