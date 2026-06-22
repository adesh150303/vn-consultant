import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
} from "lucide-react";

function Contact() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">

          <span className="text-amber-500 uppercase tracking-widest font-semibold">
            Contact VN Consultant
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-4">
            Let's Discuss Your Project
          </h1>

          <p className="mt-6 text-slate-300 max-w-3xl text-lg leading-8">
            Get in touch with our team for structural design,
            structural audits, retrofitting solutions, industrial
            structures, and engineering consultancy services.
          </p>

        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-14">

            {/* Left Side */}
            <div>

              <span className="text-amber-500 uppercase tracking-widest font-semibold">
                Professional Consultation
              </span>

              <h2 className="text-4xl font-bold mt-3">
                Engineering Solutions You Can Trust
              </h2>

              <p className="mt-6 text-slate-600 leading-8">
                Whether you're planning a residential building,
                commercial complex, industrial facility, or require
                structural strengthening services, our experienced
                team is ready to assist.
              </p>

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-3">
                  <CheckCircle
                    size={20}
                    className="text-amber-500"
                  />
                  <span>Structural Design Consultancy</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle
                    size={20}
                    className="text-amber-500"
                  />
                  <span>Structural Audits & Health Monitoring</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle
                    size={20}
                    className="text-amber-500"
                  />
                  <span>Retrofitting & Strengthening Works</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle
                    size={20}
                    className="text-amber-500"
                  />
                  <span>Industrial & Commercial Structures</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle
                    size={20}
                    className="text-amber-500"
                  />
                  <span>Peer Review & Value Engineering</span>
                </div>

              </div>

              {/* Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">

                <a
                  href="tel:+919970024034"
                  className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold text-center transition"
                >
                  Call Now
                </a>

                <a
                  href="https://wa.me/919970024034"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-slate-300 px-8 py-4 rounded-xl font-semibold text-center hover:bg-slate-100 transition"
                >
                  WhatsApp Us
                </a>

              </div>

            </div>

            {/* Right Side */}
            <div className="bg-slate-50 rounded-3xl p-8 shadow-lg">

              <h2 className="text-3xl font-bold mb-8">
                Contact Information
              </h2>

              <div className="space-y-8">

                <div className="flex gap-4">

                  <MapPin
                    size={24}
                    className="text-amber-500 mt-1 shrink-0"
                  />

                  <div>
                    <h3 className="font-bold text-lg">
                      Office Address
                    </h3>

                    <p className="text-slate-600 leading-7 mt-2">
                      Devgiri Heights,
                      <br />
                      Nagar-Kalyan Road,
                      <br />
                      Near Jadhav Petroleum,
                      <br />
                      Nepti Suburban,
                      <br />
                      Ahilyanagar - 414001,
                      Maharashtra, India
                    </p>
                  </div>

                </div>

                <div className="flex gap-4">

                  <Phone
                    size={24}
                    className="text-amber-500 mt-1 shrink-0"
                  />

                  <div>
                    <h3 className="font-bold text-lg">
                      Phone
                    </h3>

                    <a
                      href="tel:+919970024034"
                      className="text-slate-600 hover:text-amber-500"
                    >
                      +91 9970024034
                    </a>
                  </div>

                </div>

                <div className="flex gap-4">

                  <Mail
                    size={24}
                    className="text-amber-500 mt-1 shrink-0"
                  />

                  <div>
                    <h3 className="font-bold text-lg">
                      Email
                    </h3>

                    <a
                      href="mailto:vnconsultant@rediffmail.com"
                      className="text-slate-600 hover:text-amber-500"
                    >
                      vnconsultant@rediffmail.com
                    </a>
                  </div>

                </div>

                <div className="flex gap-4">

                  <Clock
                    size={24}
                    className="text-amber-500 mt-1 shrink-0"
                  />

                  <div>
                    <h3 className="font-bold text-lg">
                      Working Hours
                    </h3>

                    <p className="text-slate-600">
                      Monday - Saturday
                      <br />
                      9:00 AM - 6:00 PM
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Map */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-10">

            <span className="text-amber-500 uppercase tracking-widest font-semibold">
              Location
            </span>

            <h2 className="text-4xl font-bold mt-3">
              Visit Our Office
            </h2>

          </div>

          <div className="overflow-hidden rounded-3xl shadow-xl">

            <iframe
              title="VN Consultant Location"
              src="https://maps.google.com/maps?q=VAIBHAV%20NIMASE%20STRUCTURAL%20CONSULTANT%20Ahmednagar&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="500"
              style={{ border: 0 }}
              loading="lazy"
            />

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white py-16 md:py-20">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold">
            Need Structural Engineering Expertise?
          </h2>

          <p className="mt-6 text-slate-300 text-lg">
            Connect with VN Consultant for reliable, safe,
            and cost-effective structural engineering solutions.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

            <a
              href="tel:+919970024034"
              className="bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-xl font-semibold transition"
            >
              Call +91 9970024034
            </a>

            <a
              href="https://wa.me/919970024034?text=Hello%20V%20N%20Consultant,%20I%20would%20like%20to%20know%20more%20about%20your%20structural%20engineering%20and%20consultancy%20services."
              target="_blank"
              rel="noreferrer"
              className="border border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-slate-900 transition"
            >
              WhatsApp Us
            </a>

          </div>

        </div>

      </section>
    </div>
  );
}

export default Contact;