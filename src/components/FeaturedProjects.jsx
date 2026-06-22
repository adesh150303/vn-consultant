import { Link } from "react-router-dom";

import project3 from "../assets/projects/Project3.jpg";
import project2 from "../assets/projects/Project2.jpg";
import project5 from "../assets/projects/Project5.jpg";

function FeaturedProjects() {
  const projects = [
    {
      title: "Residential Development",
      image: project3,
      category: "Residential",
    },
    {
      title: "Commercial Infrastructure",
      image: project2,
      category: "Commercial",
    },
    {
      title: "Industrial Engineering",
      image: project5,
      category: "Industrial",
    },
  ];

  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-b from-white to-slate-50 overflow-hidden">

      {/* background glow */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.25),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 relative">

        {/* Heading */}
        <div className="text-center mb-16">

          <span className="text-amber-500 uppercase tracking-widest font-semibold">
            Featured Projects
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4">
            Engineering Excellence In Action
          </h2>

          <p className="mt-5 text-slate-600 max-w-3xl mx-auto text-lg leading-8">
            A curated selection of structural engineering projects showcasing
            our expertise in design, analysis, consultancy, and execution.
          </p>

        </div>

        {/* Projects */}
        <div className="grid lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-white"
            >

              {/* Image */}
              <div className="relative h-80 overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transform group-hover:scale-110 transition duration-700"
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition" />

                {/* hover content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-6 group-hover:translate-y-0 transition duration-500">

                  <span className="inline-block bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {project.category}
                  </span>

                  <h3 className="text-xl font-bold text-white mt-3">
                    {project.title}
                  </h3>

                  <p className="text-slate-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition duration-500">
                    Structural design, planning, consultancy, and engineering execution.
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* CTA */}
        <div className="text-center mt-14">

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-9 py-4 rounded-xl font-semibold shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            View Complete Portfolio
            <span className="text-amber-400">→</span>
          </Link>

        </div>

      </div>
    </section>
  );
}

export default FeaturedProjects;