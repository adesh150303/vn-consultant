import project1 from "../assets/projects/Project1.jpg";
import project2 from "../assets/projects/Project2.jpg";
import project3 from "../assets/projects/Project3.jpg";
import project4 from "../assets/projects/Project4.jpg";
import project5 from "../assets/projects/Project5.jpg";
import project6 from "../assets/projects/Project6.jpg";
import project7 from "../assets/projects/Project7.jpg";
import project8 from "../assets/projects/Project8.jpg";
import project9 from "../assets/projects/Project9.jpg";
import project10 from "../assets/projects/Project10.jpg";

function Gallery() {
  const images = [
    project1,
    project2,
    project3,
    project4,
    project5,
    project6,
    project7,
    project8,
    project9,
    project10,
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold">
            Project Gallery
          </h1>

          <p className="mt-6 text-slate-300 max-w-3xl text-lg">
            Explore our completed structural engineering,
            consultancy, and construction projects across
            residential, commercial, and industrial sectors.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <span className="text-amber-500 uppercase tracking-widest font-semibold">
              Our Work
            </span>

            <h2 className="text-4xl font-bold mt-3">
              Completed Projects
            </h2>

            <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
              A glimpse of the projects successfully delivered
              by V N Consultant with a commitment to quality,
              safety, and engineering excellence.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {images.map((image, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition duration-300"
              >
                <img
                  src={image}
                  alt={`Project ${index + 1}`}
                  className="w-full h-72 object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="p-5">
                  <h3 className="font-bold text-lg text-slate-900">
                    Project {index + 1}
                  </h3>

                  <p className="text-slate-600 mt-2 text-sm">
                    Structural Engineering & Consultancy
                  </p>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>
    </div>
  );
}

export default Gallery;