import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaAward,
} from "react-icons/fa";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "A.P.C.O.E.R. (Akhil Bharatiya Maratha Shikshan Parishad's College of Engineering & Research)",
    location: "Pune, Maharashtra",
    duration: "Aug 2023 - Jun 2025",
    percentage: "CGPA: 7.49",
  },
  {
    degree: "Bachelor of Computer Science (BCS)",
    institute: "SMBST College",
    location: "Sangamner, Maharashtra",
    duration: "Jul 2020 - May 2023",
    percentage: "CGPA: 7.81",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institute: "SMBST College",
    location: "Sangamner, Maharashtra",
    duration: "Jun 2018 - Jun 2020",
    percentage: "59.08%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institute: "MRD Malpani Vidyalaya",
    location: "Sangamner, Maharashtra",
    duration: "Jun 2017 - Jun 2018",
    percentage: "68.20%",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#060d1a] py-20 md:py-28 px-6 md:px-12"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      <div className="container-max relative z-10 flex flex-col gap-10 md:gap-14">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 text-sm font-semibold mb-3">
            ACADEMIC BACKGROUND
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Academic{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />

          <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
            Strong academic foundation in computer applications, database management, and modern web application development.
          </p>
        </motion.div>

        {/* Achievement (Final Year Topper) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto w-full max-w-3xl"
        >
          <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-slate-900/90 p-6 backdrop-blur-xl flex items-center gap-4 shadow-xl">
            <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 text-2xl flex-shrink-0">
              <FaAward />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-cyan-400 font-semibold">Academic Achievement</p>
              <h4 className="text-lg text-white font-bold">Final Year Topper (MCA 2025)</h4>
              <p className="text-gray-300 text-sm mt-0.5">Secured top position in final year examinations — CGPA 7.49</p>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-1 bg-cyan-500/20 -translate-x-1/2 rounded-full"></div>

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className={`relative mb-12 flex ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-5 md:left-1/2 top-8 h-4 w-4 rounded-full bg-cyan-400 border-4 border-[#060d1a] -translate-x-1/2 z-20 shadow-[0_0_12px_rgba(56,189,248,0.8)]"></div>

              <div className="ml-14 md:ml-0 w-full md:w-[46%] rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl p-7 hover:border-cyan-400/40 transition duration-300 shadow-xl">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-xl flex-shrink-0">
                    <FaGraduationCap />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white leading-snug">
                      {item.degree}
                    </h3>
                    <p className="text-cyan-400 text-sm font-medium mt-1">
                      {item.institute}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 text-sm text-gray-300 pt-4 border-t border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <FaCalendarAlt className="text-cyan-400 text-xs" />
                    <span>{item.duration}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <FaMapMarkerAlt className="text-cyan-400 text-xs" />
                    <span>{item.location}</span>
                  </div>

                  <div className="inline-block mt-1 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 font-semibold text-xs border border-cyan-500/30">
                    {item.percentage}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
