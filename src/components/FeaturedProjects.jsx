import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";

import project3 from "../assets/projects/Project3.jpg";
import project2 from "../assets/projects/Project2.jpg";
import project5 from "../assets/projects/Project5.jpg";

function FeaturedProjects() {
  const projects = [
    {
      number: "PROJECT 01",
      title: "Residential Township Project",
      image: project3,
      category: "Residential",
      location: "Ahilyanagar",
      description:
        "Complete structural design consultancy for a modern residential township with safe and economical engineering solutions.",
    },
    {
      number: "PROJECT 02",
      title: "Commercial Building",
      image: project2,
      category: "Commercial",
      location: "Pune",
      description:
        "Structural analysis and design of a commercial building with optimized RCC framing and practical execution support.",
    },
    {
      number: "PROJECT 03",
      title: "Marriage Hall Project",
      image: project5,
      category: "Commercial",
      location: "Ahilyanagar",
      description:
        "Comprehensive structural consultancy for a large-span commercial facility designed for safety and durability.",
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-white to-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
            Featured Projects
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold mt-4">
            Projects That Reflect Engineering Excellence
          </h2>

          <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8 text-lg">
            Every project demonstrates our commitment to structural safety,
            innovative engineering, and cost-effective design solutions across
            residential, commercial, and industrial developments.
          </p>

        </div>

        {/* Projects */}

        <div className="grid lg:grid-cols-3 gap-8">

          {projects.map((project) => (

            <div
              key={project.title}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500"
            >

              {/* Image */}

              <div className="relative overflow-hidden h-80">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/20 to-transparent"></div>

              </div>

              {/* Content */}

              <div className="p-7">

                <p className="text-xs uppercase tracking-[0.25em] text-slate-400 font-semibold">
                  {project.number}
                </p>

                <div className="mt-4 flex items-center justify-between">

                  <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-semibold">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-1 text-slate-500 text-sm">

                    <MapPin size={15} />

                    {project.location}

                  </div>

                </div>

                <h3 className="text-2xl font-semibold mt-5 leading-snug">
                  {project.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7 text-[15px]">
                  {project.description}
                </p>

                <div className="mt-6 flex items-center justify-between">

                  <div className="h-[2px] w-12 bg-amber-500 group-hover:w-20 transition-all duration-300"></div>

                  <ArrowUpRight
                    size={22}
                    className="text-slate-400 group-hover:text-amber-500 group-hover:-translate-y-1 group-hover:translate-x-1 transition duration-300"
                  />

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* CTA */}

        <div className="text-center mt-16">

          <Link
            to="/projects"
            className="inline-flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white px-9 py-4 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1 shadow-lg"
          >
            View Our Complete Portfolio

            <ArrowUpRight size={20} />

          </Link>

        </div>

      </div>

    </section>
  );
}

export default FeaturedProjects;