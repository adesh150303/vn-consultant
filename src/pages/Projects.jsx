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

import { MapPin } from "lucide-react";

function Projects() {
  const projects = [
    { title: "Residential & Commercial Project", image: Project1, category: "Residential", location: "Ahilyanagar" },
    { title: "Commercial Building Project", image: Project2, category: "Commercial", location: "Pune" },
    { title: "Residential Project", image: Project3, category: "Residential", location: "Ahilyanagar" },
    { title: "Hotel Project", image: Project4, category: "Hospitality", location: "Ahilyanagar" },
    { title: "Marriage Hall Project", image: Project5, category: "Commercial", location: "Ahilyanagar" },
    { title: "Row House Project", image: Project6, category: "Residential", location: "Ahilyanagar" },
    { title: "Residential Township Planning", image: Project7, category: "Residential", location: "Ahilyanagar" },
    { title: "Residential Bungalows", image: Project8, category: "Residential", location: "Ahilyanagar" },
    { title: "Steel Structure Project", image: Project9, category: "Industrial", location: "Ahilyanagar" },
    { title: "Structural Consultancy Project", image: Project10, category: "Engineering", location: "Ahilyanagar" },
    { title: "Retrofitting Strengthening Project", image: Project11, category: "Retrofitting", location: "Pune Region" },
    { title: "Steel Structure Design", image: Project12, category: "Steel Structures", location: "Ahilyanagar" },
    { title: "Row Bungalows", image: Project13, category: "Residential", location: "Ahilyanagar" },
  ];

  const stats = [
    { number: "2016", label: "Established" },
    { number: "100+", label: "Projects Delivered" },
    { number: "10+", label: "Years Experience" },
    { number: "100%", label: "Client Satisfaction Focus" },
  ];

  return (
    <div className="bg-white text-slate-900">

      {/* HERO */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">

          <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
            VN Consulting Engineers
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold mt-4 leading-tight">
            Engineering Excellence Delivered Through Every Project
          </h1>

          <p className="mt-6 text-slate-300 max-w-3xl text-lg leading-8">
            A curated portfolio of structural engineering, design consultancy,
            and project execution support across residential, commercial,
            industrial, and infrastructure developments since 2016.
          </p>

        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition border border-slate-100"
              >
                <h3 className="text-4xl font-semibold text-amber-500">
                  {stat.number}
                </h3>
                <p className="mt-3 text-slate-600 text-sm">
                  {stat.label}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          {/* heading */}
          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
              Portfolio
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-3">
              Selected Engineering Projects
            </h2>

            <p className="mt-5 text-slate-600 max-w-3xl mx-auto leading-7">
              Each project reflects our commitment to structural safety,
              cost efficiency, and practical engineering solutions.
            </p>

          </div>

          {/* grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((project) => (
              <div
                key={project.title}
                className="group rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition duration-300 bg-white"
              >

                {/* image */}
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                {/* content */}
                <div className="p-7">

                  <span className="inline-block bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-semibold">
                    {project.category}
                  </span>

                  <h3 className="text-xl font-semibold mt-4 leading-snug">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-2 mt-3 text-slate-500 text-sm">
                    <MapPin size={15} />
                    {project.location}
                  </div>

                  

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-semibold">
            Let’s Build Your Next Project With Confidence
          </h2>

          <p className="mt-6 text-slate-300 leading-7">
            Partner with VN Consulting Engineers for reliable structural design,
            consultancy, and engineering support services.
          </p>

          <a
            href="/contact"
            className="inline-block mt-8 bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-xl font-semibold transition"
          >
            Contact Us
          </a>

        </div>
      </section>

    </div>
  );
}

export default Projects;