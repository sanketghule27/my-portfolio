import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaCalendar,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaServer,
  FaCodeBranch,
} from "react-icons/fa";

export default function Experience() {
  const experiences = [
    {
      company: "Logical Hunt Technology LLP",
      position: "Full Stack .NET Developer",
      period: "08/2024 - Present",
      location: "Wakad, Pune, India",
      summary: "Spearheaded the development of 30+ production REST APIs and scalable enterprise UI modules for workforce management, timesheets, and energy analytics.",
      description: [
        "Architected and implemented 30+ secure RESTful APIs using ASP.NET Core Web API, featuring JWT authentication, role-based authorization, and Clean Architecture.",
        "Built responsive, interactive web application interfaces in React.js & Angular, including Timesheet Entry, Add Task Popup, Initiative Task Hours, and Leave Table modules.",
        "Designed and maintained complex SQL Server database schemas, writing optimized stored procedures, triggers, functions, and views for high-performance data processing.",
        "Engineered business logic following SOLID principles and Repository Pattern to maintain code testability and clean domain separation.",
        "Managed application staging & production deployments on IIS Web Servers with automated build configurations and Postman API validation.",
        "Collaborated with cross-functional teams using Git version control and GitHub workflow practices for continuous feature integration."
      ],
      technologies: [
        "30+ REST APIs",
        "ASP.NET Core Web API",
        "C# / .NET 8",
        "React.js",
        "TypeScript",
        "Angular",
        "SQL Server",
        "MySQL",
        "IIS Server",
        "Git / GitHub"
      ]
    }
  ];

  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden bg-gradient-to-b from-[#060d1a] via-[#081224] to-[#050b18]"
    >
      {/* Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="container-max relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 text-sm font-semibold mb-2">
            Career Journey
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Professional <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">Experience</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
            Full Stack .NET Developer with a track record of implementing over <span className="text-cyan-400 font-semibold">30+ REST APIs</span> and enterprise web modules across React, Angular, and ASP.NET Core environments.
          </p>
        </motion.div>

        {/* Highlight Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 p-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-transparent backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-2xl flex-shrink-0">
              <FaServer />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">
                30+ Production REST APIs Successfully Implemented
              </h4>
              <p className="text-sm text-gray-300 mt-1">
                Built backend services, business logic, stored procedures & IIS deployment workflows.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-sm font-semibold whitespace-nowrap">
              Production Verified
            </span>
          </div>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Guide Line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-600 -translate-x-1/2 rounded-full"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-12 gap-8 items-start relative mb-12"
            >
              {/* Left / Main Experience Card */}
              <div className="md:col-span-12">
                <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-7 md:p-10 hover:border-cyan-500/40 transition-all duration-300 shadow-2xl backdrop-blur-xl">

                  {/* Header Row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-2xl flex-shrink-0">
                        <FaBriefcase />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white">
                          {exp.position}
                        </h3>
                        <p className="text-lg text-cyan-400 font-semibold">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                      <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
                        <FaCalendar className="text-cyan-400" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
                        <FaMapMarkerAlt className="text-cyan-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities List */}
                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <FaCodeBranch className="text-cyan-400" /> Key Contributions & Achievements
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {exp.description.map((item, i) => (
                        <div
                          key={i}
                          className="flex gap-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 hover:border-cyan-500/30 transition duration-300"
                        >
                          <FaCheckCircle className="text-cyan-400 mt-1 flex-shrink-0 text-sm" />
                          <span className="text-slate-300 text-sm leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="mt-8 pt-6 border-t border-slate-800">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">
                      Technologies & Tools Utilized
                    </h4>

                    <div className="flex flex-wrap gap-2.5">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${tech === "30+ REST APIs"
                            ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm"
                            : "bg-slate-800/80 border-slate-700 text-slate-300 hover:border-cyan-400 hover:text-white"
                            }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
