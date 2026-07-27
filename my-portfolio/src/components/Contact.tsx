import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedinIn,
  FaArrowRight,
  FaDownload,
  FaGlobe,
  FaPassport,
} from "react-icons/fa";

const contactItems = [
  {
    title: "EMAIL",
    value: "sanketghule27@gmail.com",
    href: "mailto:sanketghule27@gmail.com",
    icon: <FaEnvelope />,
  },
  {
    title: "PHONE",
    value: "+91 7038994698",
    href: "tel:+917038994698",
    icon: <FaPhoneAlt />,
  },
  {
    title: "LOCATION",
    value: "Pune, Maharashtra, India",
    href: "#",
    icon: <FaMapMarkerAlt />,
  },
  {
    title: "LINKEDIN",
    value: "linkedin.com/in/sanket-ghule",
    href: "https://linkedin.com/in/sanket-ghule",
    icon: <FaLinkedinIn />,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050B1A] py-28"
    >
      {/* Background Glow */}

      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-sky-500/10 blur-[130px]" />
      </div>

      <div className="container-max relative z-10 px-6 lg:px-20">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 text-sm font-medium">
            GET IN TOUCH
          </p>

          <h2 className="mt-4 text-5xl md:text-6xl font-bold text-white">
            Let's{" "}
            <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-sky-500" />

          <p className="mt-8 max-w-3xl mx-auto text-gray-400 leading-8 text-lg">
            I'm a Full Stack .NET Developer passionate about building scalable,
            secure, and modern web applications using ASP.NET Core, React,
            Angular, SQL Server, and Azure.
            <br />
            Let's discuss how I can contribute to your team.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-7 md:grid-cols-2">

          {contactItems.map((item, index) => (

            <motion.a
              key={index}
              href={item.href}
              target={item.title === "LINKEDIN" ? "_blank" : ""}
              rel="noreferrer"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .5,
                delay: index * .1,
              }}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl px-7 py-6 transition duration-300 hover:border-cyan-400/40 hover:bg-white/[0.05]"
            >

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400 text-xl transition group-hover:bg-cyan-500 group-hover:text-white">

                    {item.icon}

                  </div>

                  <div>

                    <p className="text-xs tracking-[4px] uppercase text-gray-500">

                      {item.title}

                    </p>

                    <h3 className="mt-2 text-lg font-medium text-white break-all">

                      {item.value}

                    </h3>

                  </div>

                </div>

                <FaArrowRight className="text-gray-500 transition group-hover:text-cyan-400 group-hover:-translate-y-1 group-hover:translate-x-1" />

              </div>

            </motion.a>

          ))}

        </div>

        {/* Availability */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mt-14 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-[#0a1730] to-[#081426] px-8 py-6"
        >

          <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-white">

            <div className="flex items-center gap-3">

              <FaGlobe className="text-cyan-400" />

              <span className="text-gray-300">

                Open to:

              </span>

              <strong>

                On-site, Hybrid, Remote

              </strong>

            </div>

            <div className="hidden md:block h-5 w-px bg-white/20" />

            <div className="flex items-center gap-3">

              <FaPassport className="text-cyan-400" />

              <span className="text-gray-300">

                Experience:

              </span>

              <strong>

                2+ Years Full Stack .NET

              </strong>

            </div>

          </div>

        </motion.div>
                {/* Action Buttons */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          {/* Hire Me */}

          <a
            href="mailto:sanketghule27@gmail.com"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-500 px-10 py-4 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/40"
          >
            <FaEnvelope className="text-lg transition-transform duration-300 group-hover:scale-110" />

            Hire Me
          </a>

          {/* Resume */}

          <a
            href="/resume.pdf"
            download
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-10 py-4 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-cyan-400 hover:bg-white/[0.05] hover:-translate-y-1"
          >
            <FaDownload className="transition-transform duration-300 group-hover:-translate-y-1" />

            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}