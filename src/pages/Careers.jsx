import {
  Briefcase,
  GraduationCap,
  Users,
  Building2,
  CheckCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

function Careers() {
  const benefits = [
    {
      icon: <GraduationCap size={34} />,
      title: "Continuous Learning",
      desc: "Work on challenging structural engineering projects and continuously enhance your technical knowledge.",
    },
    {
      icon: <Building2 size={34} />,
      title: "Real Engineering Projects",
      desc: "Gain practical experience across residential, commercial, industrial and infrastructure developments.",
    },
    {
      icon: <Users size={34} />,
      title: "Experienced Mentorship",
      desc: "Learn from experienced structural engineers and improve your design and execution skills.",
    },
    {
      icon: <Briefcase size={34} />,
      title: "Professional Growth",
      desc: "Build a rewarding career in structural engineering through innovation, quality and responsibility.",
    },
  ];

  const opportunities = [
    "Structural Engineer",
    "Civil Engineer",
    "Site Engineer",
    "AutoCAD Draftsman",
    "Project Engineer",
    "Engineering Intern",
  ];

  return (
    <div className="bg-white text-slate-900">

      {/* ================= HERO ================= */}

      <section className="bg-slate-950 text-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-amber-500 uppercase tracking-[0.35em] text-xs font-semibold">
            Careers at VN Consulting Engineers
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold mt-4 leading-tight max-w-5xl">
            Build Your Career With A Team That Designs Tomorrow's Structures
          </h1>

          <p className="mt-8 text-lg leading-8 text-slate-300 max-w-3xl">
            Join VN Consulting Engineers and become part of a team committed
            to delivering safe, economical and innovative structural
            engineering solutions across Maharashtra.
          </p>

        </div>

      </section>

      {/* ================= WHY JOIN ================= */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
              Why Join Us
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-4">
              Grow With Real Engineering Experience
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8">
              At VN Consulting Engineers, you'll work on meaningful projects,
              collaborate with experienced professionals and continuously
              develop your engineering expertise.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {benefits.map((item) => (

              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-amber-400 hover:shadow-xl transition-all duration-300"
              >

                <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500">
                  {item.icon}
                </div>

                <h3 className="text-xl font-semibold mt-6">
                  {item.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {item.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= CAREER OPPORTUNITIES ================= */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
              Career Opportunities
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-4">
              We're Always Looking For Talented Engineers
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8">
              Even if there isn't a suitable opening today, we encourage
              passionate professionals and fresh graduates to share their
              resumes. We regularly review applications for upcoming
              opportunities.
            </p>

          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {opportunities.map((job) => (

              <div
                key={job}
                className="border border-slate-200 rounded-2xl p-6 bg-white hover:border-amber-400 hover:shadow-lg transition-all duration-300 flex items-center gap-4"
              >

                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <CheckCircle size={22} />
                </div>

                <h3 className="font-semibold text-lg">
                  {job}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </section>
            {/* ================= HIRING PROCESS ================= */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
              Hiring Process
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-4">
              Our Recruitment Process
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8">
              We follow a transparent and professional recruitment process
              focused on identifying talented engineers who share our
              commitment to quality, innovation and technical excellence.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">

            {[
              {
                no: "01",
                title: "Apply",
                desc: "Submit your resume through email or WhatsApp.",
              },
              {
                no: "02",
                title: "Resume Review",
                desc: "Our engineering team reviews your profile and experience.",
              },
              {
                no: "03",
                title: "Technical Discussion",
                desc: "Shortlisted candidates are invited for a technical interaction.",
              },
              {
                no: "04",
                title: "Interview",
                desc: "Discuss your skills, projects and career aspirations.",
              },
              {
                no: "05",
                title: "Offer & Joining",
                desc: "Selected candidates receive an offer and onboarding details.",
              },
            ].map((step) => (

              <div
                key={step.no}
                className="bg-white rounded-3xl border border-slate-200 p-8 text-center hover:border-amber-400 hover:shadow-xl transition-all duration-300"
              >

                <div className="text-5xl font-bold text-amber-500">
                  {step.no}
                </div>

                <h3 className="text-xl font-semibold mt-5">
                  {step.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7 text-sm">
                  {step.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= WHO CAN APPLY ================= */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
              Who Can Apply
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold mt-4">
              We're Looking For
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8">
              We welcome enthusiastic professionals and fresh graduates who
              are passionate about structural engineering, design and
              construction.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {[
              "B.E. Civil Engineers",
              "M.E. Structure Engineers",
              "Diploma Civil Engineers",
              "Structural Design Engineers",
              "Site Engineers",
              "AutoCAD Draftsmen",
              "Project Engineers",
              "Engineering Interns",
              "Fresh Graduates",
              "Experienced Professionals",
              "Revit / STAAD Pro Users",
              "Passionate Learners",
            ].map((item) => (

              <div
                key={item}
                className="bg-white border border-slate-200 rounded-2xl px-6 py-5 hover:border-amber-400 hover:shadow-lg transition-all duration-300 flex items-center gap-3"
              >

                <CheckCircle
                  size={20}
                  className="text-amber-500 flex-shrink-0"
                />

                <span className="font-medium text-slate-700">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= WHY ENGINEERS LOVE WORKING HERE ================= */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="bg-white border border-slate-200 rounded-3xl p-10 md:p-14">

            <div className="text-center">

              <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
                Work Culture
              </p>

              <h2 className="text-4xl font-semibold mt-4">
                Why Engineers Enjoy Working With Us
              </h2>

            </div>

            <div className="grid md:grid-cols-2 gap-10 mt-14">

              <ul className="space-y-5">

                {[
                  "Exposure to diverse structural engineering projects",
                  "Supportive and collaborative work environment",
                  "Opportunity to work with experienced professionals",
                  "Focus on innovation and practical engineering",
                ].map((point) => (

                  <li
                    key={point}
                    className="flex gap-3"
                  >
                    <CheckCircle
                      size={22}
                      className="text-amber-500 mt-1 flex-shrink-0"
                    />

                    <span className="text-slate-600 leading-7">
                      {point}
                    </span>

                  </li>

                ))}

              </ul>

              <ul className="space-y-5">

                {[
                  "Hands-on experience on live construction projects",
                  "Professional growth and continuous learning",
                  "Transparent and ethical work culture",
                  "Long-term career development opportunities",
                ].map((point) => (

                  <li
                    key={point}
                    className="flex gap-3"
                  >
                    <CheckCircle
                      size={22}
                      className="text-amber-500 mt-1 flex-shrink-0"
                    />

                    <span className="text-slate-600 leading-7">
                      {point}
                    </span>

                  </li>

                ))}

              </ul>

            </div>

          </div>

        </div>

      </section>
            {/* ================= CTA ================= */}

      <section className="bg-slate-950 text-white py-24">

        <div className="max-w-4xl mx-auto text-center px-6">

          <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold">
            Join Our Team
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold mt-4">
            Ready to Build Your Engineering Career?
          </h2>

          <p className="mt-6 text-slate-300 leading-8 max-w-2xl mx-auto">
            Whether you're an experienced professional or a passionate fresher,
            we'd love to hear from you. Send us your resume and become part of
            a team dedicated to delivering excellence in structural engineering.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=vnconsultant@rediffmail.com&su=Career%20Application%20-%20VN%20Consulting%20Engineers"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-xl font-semibold transition duration-300"
            >
              Apply by Email
            </a>

            <a
              href="https://wa.me/919970024034?text=Hello%20VN%20Consulting%20Engineers,%20I%20would%20like%20to%20apply%20for%20career%20opportunities.%20Please%20let%20me%20know%20the%20next%20steps."
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-xl font-semibold transition duration-300"
            >
              Send Resume on WhatsApp
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Careers;