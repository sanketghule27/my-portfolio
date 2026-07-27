import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaCalendar,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Experience() {
  const experiences = [
    {
      company: "Logical Hunt Technology LLP",
      position: "Full Stack Developer",
      period: "08/2024 - Present",
      location: "Wakad, Pune, India",
      description: [
        "Developed enterprise web applications using React.js and Angular.",
        "Designed reusable UI components to improve development productivity.",
        "Developed RESTful APIs using ASP.NET Core Web API.",
        "Implemented business logic following Clean Architecture principles.",
        "Designed relational database schemas based on business requirements.",
        "Developed complex SQL Server stored procedures for business operations.",
        "Optimized SQL queries to improve application performance.",
        "Performed IIS deployment for staging and production environments."
      ],
      technologies: [
        "ASP.NET Core Web API",
        "C#",
        "React.js",
        "Angular",
        "JavaScript",
        "TypeScript",
        "SQL Server",
        "MySQL",
        "REST API",
        "IIS",
        "Git"
      ]
    }
  ];

  return (
    <section
      id="experience"
      className="section-padding bg-gradient-to-b from-transparent to-slate-900/50"
    >
      <div className="container-max">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>

          <p className="mt-6 text-gray-400 max-w-3xl mx-auto">
            Full Stack .NET Developer with experience building enterprise web
            applications using ASP.NET Core Web API, React.js, Angular, SQL
            Server, and MySQL.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-600 -translate-x-1/2 rounded-full"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-10 items-center"
            >
              {/* Experience Card */}
              <div>
                <div className="bg-glass rounded-2xl border border-blue-500/20 p-8 hover:border-blue-500/40 transition-all duration-300 shadow-lg">
                  {/* Header */}
                  <div className="flex gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-2xl">
                      <FaBriefcase />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-blue-400">
                        {exp.position}
                      </h3>

                      <p className="text-lg text-purple-400 font-semibold">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-2 mb-6 text-gray-400">
                    <div className="flex items-center gap-2">
                      <FaCalendar className="text-blue-400" />
                      {exp.period}
                    </div>

                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-blue-400" />
                      {exp.location}
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <h4 className="text-lg font-semibold text-white mb-4">
                    Responsibilities
                  </h4>

                  <ul className="space-y-3 mb-8">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-gray-300 leading-relaxed"
                      >
                        <span className="text-blue-400 mt-1">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <h4 className="text-lg font-semibold text-white mb-4">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-3">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-sm font-medium hover:bg-blue-500/25 transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline Dot */}
              <div className="hidden md:flex justify-center">
                <div className="w-8 h-8 rounded-full bg-blue-500 border-4 border-slate-900 shadow-[0_0_25px_rgba(59,130,246,0.6)]"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}