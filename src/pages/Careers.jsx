import {
  Briefcase,
  GraduationCap,
  Users,
  Building2,
} from "lucide-react";

function Careers() {
  const jobs = [
    {
      title: "Structural Engineer",
      type: "Full Time",
      location: "Ahilyanagar",
    },
    {
      title: "Site Engineer",
      type: "Full Time",
      location: "Ahilyanagar",
    },
    {
      title: "CAD Designer",
      type: "Full Time",
      location: "Ahilyanagar",
    },
    {
      title: "Engineering Internship",
      type: "Internship",
      location: "Ahilyanagar",
    },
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
            Build Your Future in Structural Engineering
          </h1>

          <p className="mt-6 text-slate-300 max-w-3xl text-lg leading-8">
            Join VN Consultant (est. 2016) and work on real-world structural
            engineering projects across residential, commercial, and industrial sectors.
            Grow with hands-on experience and technical excellence.
          </p>

        </div>
      </section>

      {/* WHY JOIN */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.25em] text-xs font-semibold">
              Why Join Us
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-3">
              Grow With Real Engineering Experience
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              {
                icon: <GraduationCap size={34} />,
                title: "Learning Culture",
                desc: "Hands-on exposure to structural design and real project execution.",
              },
              {
                icon: <Building2 size={34} />,
                title: "Live Projects",
                desc: "Work on residential, commercial, and industrial structures.",
              },
              {
                icon: <Users size={34} />,
                title: "Expert Team",
                desc: "Collaborate with experienced structural engineering professionals.",
              },
              {
                icon: <Briefcase size={34} />,
                title: "Career Growth",
                desc: "Build long-term career opportunities in structural consultancy.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition border border-slate-100"
              >
                <div className="text-amber-500">{item.icon}</div>

                <h3 className="text-xl font-semibold mt-5">
                  {item.title}
                </h3>

                <p className="mt-3 text-slate-600 leading-7">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* JOBS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.25em] text-xs font-semibold">
              Open Positions
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-3">
              Current Opportunities
            </h2>

            <p className="mt-5 text-slate-600 max-w-3xl mx-auto leading-7">
              Explore career opportunities at VN Consultant and be part of a
              structural engineering team focused on quality and precision.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {jobs.map((job) => (
              <div
                key={job.title}
                className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl transition duration-300"
              >

                <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600">
                  <Briefcase size={22} />
                </div>

                <h3 className="text-xl font-semibold mt-6">
                  {job.title}
                </h3>

                <div className="mt-4 flex flex-col gap-2 text-sm text-slate-600">

                  <span className="inline-block bg-slate-100 px-3 py-1 rounded-full w-fit">
                    {job.type}
                  </span>

                  <span>📍 {job.location}</span>

                </div>

                <div className="mt-6 h-[2px] w-10 bg-amber-500 group-hover:w-16 transition-all duration-300"></div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-semibold">
            Start Your Engineering Career With Us
          </h2>

          <p className="mt-6 text-slate-300 leading-7">
            Send your resume to VN Consulting Engineers and become part of a
            growing structural engineering consultancy delivering real-world impact.
          </p>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=vnconsultant@rediffmail.com&su=Career%20Application%20-%20VN%20Consultant"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-8 bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-xl font-semibold transition"
          >
            Apply Now
          </a>

        </div>
      </section>

    </div>
  );
}

export default Careers;