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
      className="relative bg-[#050B1A] py-28 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      <div className="container-max relative z-10 px-6 lg:px-20">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 text-sm font-semibold">
            EDUCATION
          </p>

          <h2 className="mt-4 text-5xl md:text-6xl font-bold text-white">
            Academic{" "}
            <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />

          <p className="mt-8 text-gray-400 max-w-3xl mx-auto leading-8">
            My academic journey provided a strong foundation in software
            engineering, programming, database management, and modern web
            technologies.
          </p>
        </motion.div>

        {/* Achievement (Final Year Topper) */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-3xl mb-12"
        >
          <div className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#07121f]/60 to-[#041022]/40 p-6 backdrop-blur-lg flex items-center gap-4">
            <div className="h-12 w-12 flex items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300 text-xl">
              <FaAward />
            </div>
            <div>
              <p className="text-sm text-gray-300">Achievement</p>
              <h4 className="text-lg text-white font-semibold">Final Year Topper (MCA 2025)</h4>
              <p className="text-gray-400 text-sm mt-1">Secured top position in final year examinations — CGPA 7.49</p>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}

        <div className="relative">

          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-1 bg-cyan-500/20 -translate-x-1/2"></div>

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              className={`relative mb-12 flex ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              }`}
            >
              {/* Dot */}

              <div className="absolute left-5 md:left-1/2 top-10 h-5 w-5 rounded-full bg-cyan-400 border-4 border-[#050B1A] -translate-x-1/2 z-20"></div>

              <div className="ml-16 md:ml-0 w-full md:w-[45%] rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-cyan-400/40 transition duration-300">

                <div className="flex items-center gap-4">

                  <div className="h-14 w-14 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-400 text-xl">
                    <FaGraduationCap />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {item.degree}
                    </h3>

                    <p className="text-cyan-400 mt-1">
                      {item.institute}
                    </p>
                  </div>

                </div>

                <div className="mt-6 space-y-3 text-gray-300">

                  <div className="flex items-center gap-3">
                    <FaCalendarAlt className="text-cyan-400" />
                    <span>{item.duration}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-cyan-400" />
                    <span>{item.location}</span>
                  </div>

                  <div className="font-semibold text-white">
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