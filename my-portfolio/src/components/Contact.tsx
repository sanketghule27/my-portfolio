import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedinIn,
  FaArrowRight,
  FaDownload,
  FaGlobe,
  FaServer,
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
    value: "linkedin.com/in/sanket-ghule-6437a8291",
    href: "https://linkedin.com/in/sanket-ghule-6437a8291",
    icon: <FaLinkedinIn />,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#060d1a] pt-28 pb-24 md:pt-36 md:pb-32 px-6 md:px-12"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[150px]" />
      </div>

      <div className="container-max relative z-10 flex flex-col gap-12 md:gap-16">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 text-sm font-semibold mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Happy to{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
              Connect!
            </span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-sky-500" />

          <p className="mt-6 max-w-3xl mx-auto text-gray-300 leading-relaxed text-base md:text-lg">
            I'm a Full Stack .NET Developer with hands-on experience building over <span className="text-cyan-300 font-semibold">35+ production RESTful APIs</span> and enterprise web applications using ASP.NET Core Web API, EF Core, React.js, Angular, SQL Server, and Docker.
            <br className="hidden md:inline" />
            Whether you have a new opportunity, project, or technical discussion, I'm always happy to connect!
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {contactItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              target={item.title === "LINKEDIN" ? "_blank" : "_self"}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="group rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl px-8 py-7 transition-all duration-300 hover:border-cyan-400/50 hover:bg-slate-900 shadow-xl flex items-center justify-between"
            >
              <div className="flex items-center gap-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-xl transition-all duration-300 group-hover:bg-cyan-500 group-hover:text-white flex-shrink-0">
                  {item.icon}
                </div>

                <div>
                  <p className="text-[11px] tracking-[3px] font-bold uppercase text-slate-400">
                    {item.title}
                  </p>
                  <h3 className="mt-1 text-base md:text-lg font-semibold text-white break-all group-hover:text-cyan-300 transition duration-300">
                    {item.value}
                  </h3>
                </div>
              </div>

              <FaArrowRight className="text-slate-500 transition duration-300 group-hover:text-cyan-400 group-hover:translate-x-1 flex-shrink-0" />
            </motion.a>
          ))}
        </div>

        {/* Availability & Deliverables Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-slate-900 via-[#071428] to-slate-900 px-8 py-8 backdrop-blur-xl shadow-xl"
        >
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-14 text-slate-300 text-sm text-center md:text-left">
            <div className="flex items-center gap-3">
              <FaGlobe className="text-cyan-400 text-lg flex-shrink-0" />
              <span>Work Availability: <strong className="text-white font-semibold">On-site, Hybrid, Remote</strong></span>
            </div>

            <div className="hidden md:block h-6 w-px bg-slate-800" />

            <div className="flex items-center gap-3">
              <FaServer className="text-cyan-400 text-lg flex-shrink-0" />
              <span>Track Record: <strong className="text-cyan-300 font-semibold">35+ RESTful APIs & Clean Architecture</strong></span>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4"
        >
          <a
            href="mailto:sanketghule27@gmail.com"
            className="w-full sm:w-auto text-center group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-500 px-10 py-4 font-bold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:shadow-cyan-500/40 hover:scale-[1.02]"
          >
            <FaEnvelope className="text-base transition-transform duration-300 group-hover:scale-110" />
            Say Hello / Hire Me
          </a>

          <a
            href="/Sanket_Ghule_Resume.pdf"
            download
            className="w-full sm:w-auto text-center group inline-flex items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-900/90 px-10 py-4 font-bold text-slate-200 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400 hover:text-white hover:scale-[1.02]"
          >
            <FaDownload className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            Download Resume
          </a>
        </motion.div>

      </div>
    </section>
  );
}




