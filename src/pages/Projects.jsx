import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

import Project1 from "../assets/projects/Project1.jpg";
import Project2 from "../assets/projects/Project2.jpg";
import Project3 from "../assets/projects/Project3.jpg";
import Project4 from "../assets/projects/Project4.jpg";
import Project5 from "../assets/projects/Project5.jpg";
import Project6 from "../assets/projects/Project6.jpg";
import Project7 from "../assets/projects/Project7.jpg";
import Project8 from "../assets/projects/Project8.jpg";
import Project9 from "../assets/projects/Project9.jpg";
import Project10 from "../assets/projects/Project10.jpg";
import Project11 from "../assets/projects/Project11.jpeg";
import Project12 from "../assets/projects/Project12.jpeg";
import Project13 from "../assets/projects/Project13.jpeg";

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const projects = [
    {
      title: "Residential & Commercial Project",
      image: Project1,
      category: "Residential",
      location: "Ahilyanagar",
      service: "RCC Structural Design",
    },
    {
      title: "Commercial Building Project",
      image: Project2,
      category: "Commercial",
      location: "Pune",
      service: "Commercial Structural Design",
    },
    {
      title: "Residential Project",
      image: Project3,
      category: "Residential",
      location: "Ahilyanagar",
      service: "Residential Design",
    },
    {
      title: "Hotel Project",
      image: Project4,
      category: "Hospitality",
      location: "Ahilyanagar",
      service: "Hotel Structure Design",
    },
    {
      title: "Marriage Hall Project",
      image: Project5,
      category: "Commercial",
      location: "Ahilyanagar",
      service: "Public Building Design",
    },
    {
      title: "Row House Project",
      image: Project6,
      category: "Residential",
      location: "Ahilyanagar",
      service: "Row House Design",
    },
    {
      title: "Residential Township Planning",
      image: Project7,
      category: "Residential",
      location: "Ahilyanagar",
      service: "Township Planning",
    },
    {
      title: "Educational Building",
      image: Project8,
      category: "Commercial",
      location: "Ahilyanagar",
      service: "Educational Infrastructure",
    },
    {
      title: "Steel Structure Project",
      image: Project9,
      category: "Industrial",
      location: "Ahilyanagar",
      service: "Steel Structure Design",
    },
    {
      title: "Structural Consultancy Project",
      image: Project10,
      category: "Engineering",
      location: "Ahilyanagar",
      service: "Structural Consultancy",
    },
    {
      title: "Retrofitting Strengthening Project",
      image: Project11,
      category: "Retrofitting",
      location: "Pune Region",
      service: "Structural Strengthening",
    },
    {
      title: "Steel Structure Design",
      image: Project12,
      category: "Industrial",
      location: "Ahilyanagar",
      service: "Industrial Steel Design",
    },
    {
      title: "Row Bungalows",
      image: Project13,
      category: "Residential",
      location: "Ahilyanagar",
      service: "Residential Planning",
    },
  ];

  const stats = [
    {
      number: "2016",
      label: "Established",
    },
    {
      number: "1000+",
      label: "Projects Delivered",
    },
    {
      number: "2",
      label: "Office Locations",
    },
    {
      number: "10+",
      label: "Years Experience",
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const categories = [
    "All",
    "Residential",
    "Commercial",
    "Industrial",
    "Hospitality",
    "Engineering",
    "Retrofitting",
  ];

  return (
    <div className="bg-white">

      {/* HERO */}

      <section className="bg-slate-950 text-white py-28">

        <div className="max-w-7xl mx-auto px-6">

          <p className="uppercase tracking-[0.35em] text-amber-500 text-sm font-semibold">

            OUR PROJECTS

          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-5 leading-tight max-w-5xl">

            Delivering Engineering Excellence Across Every Project

          </h1>

          <p className="mt-8 text-slate-300 text-lg max-w-3xl leading-8">

            Since 2016, VN Consulting Engineers has successfully delivered
            structural engineering consultancy for residential,
            commercial, industrial and infrastructure developments across Maharashtra.

          </p>

        </div>

      </section>

      {/* STATS */}

      <section className="py-20 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {stats.map((stat) => (

              <div
                key={stat.label}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center hover:shadow-xl transition"
              >

                <h3 className="text-4xl font-bold text-amber-500">

                  {stat.number}

                </h3>

                <p className="mt-3 text-slate-600">

                  {stat.label}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* FOUNDER QUOTE */}

      <section className="py-20">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="text-3xl italic leading-relaxed text-slate-700">

            "Every structure we design reflects our commitment
            to safety, precision and engineering excellence."

          </p>

          <div className="mt-10">

            <h3 className="text-2xl font-semibold">

              Mr. Vaibhav Laxman Nimase

            </h3>

            <p className="text-slate-500 mt-2">

              Founder & Structural Consultant

            </p>

          </div>

        </div>

      </section>

      {/* PROJECTS */}

      <section className="pb-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <p className="uppercase tracking-[0.3em] text-amber-500 text-sm font-semibold">

              PORTFOLIO

            </p>

            <h2 className="text-5xl font-bold mt-4">

              Featured Engineering Projects

            </h2>

            <p className="mt-6 max-w-3xl mx-auto text-slate-600 leading-8">

              Every project demonstrates our commitment to structural safety,
              technical excellence and practical engineering solutions.

            </p>

          </div>
                    {/* CATEGORY FILTERS */}

          <div className="flex flex-wrap justify-center gap-3 mt-14 mb-14">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-amber-500 text-white shadow-lg"
                    : "bg-slate-100 text-slate-700 hover:bg-amber-100 hover:text-amber-700"
                }`}
              >
                {category}
              </button>

            ))}

          </div>

          {/* PROJECT COUNT */}

          <div className="mb-10 text-center">

            <p className="text-slate-500">

              Showing
              <span className="font-semibold text-slate-900">
                {" "}{filteredProjects.length}{" "}
              </span>
              project{filteredProjects.length !== 1 ? "s" : ""}

            </p>

          </div>

          {/* PROJECT GRID */}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredProjects.map((project) => (

              <div
                key={project.title}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >

                {/* IMAGE */}

                <div className="relative overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-80 object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

                </div>

                {/* CONTENT */}

                <div className="p-7">

                  <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700">

                    {project.category}

                  </span>

                  <h3 className="mt-5 text-2xl font-semibold leading-snug">

                    {project.title}

                  </h3>

                  <div className="mt-4 flex items-center gap-2 text-slate-500">

                    <MapPin size={16} />

                    <span className="text-sm">

                      {project.location}

                    </span>

                  </div>

                  <hr className="my-6 border-slate-200" />

                  <div>

                    <p className="text-xs uppercase tracking-wider text-slate-400">

                      Service

                    </p>

                    <p className="mt-2 text-sm font-medium text-slate-700">

                      {project.service}

                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>
            {/* CTA */}

      <section className="bg-slate-950 text-white py-24">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="uppercase tracking-[0.3em] text-amber-500 text-sm font-semibold">

            LET'S BUILD TOGETHER

          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">

            Planning Your Next Engineering Project?

          </h2>

          <p className="mt-8 text-slate-300 text-lg leading-8 max-w-3xl mx-auto">

            Whether you're developing a residential bungalow,
            commercial complex, industrial facility, educational
            institution, or infrastructure project, our experienced
            structural engineering team is ready to deliver safe,
            economical, and code-compliant design solutions.

          </p>

          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">

            <Link
              to="/contact"
              className="bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-xl font-semibold transition duration-300"
            >
              Request Consultation
            </Link>

            <a
              href="tel:+919970024034"
              className="border border-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-xl font-semibold transition duration-300"
            >
              Call +91 9970024034
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Projects;