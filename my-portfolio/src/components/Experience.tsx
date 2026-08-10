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
      company: "LogicalHunt Technology LLP",
      position: "Full Stack .NET Developer",
      period: "08/2024 - Present",
      location: "Pune, India",
      summary: "Spearheaded the development of 35+ production RESTful APIs and scalable enterprise web applications across SLNG and ALCBT platforms.",
      description: [
        "Developed and maintained 35+ RESTful APIs using ASP.NET Core Web API and Entity Framework Core, powering core business modules across 2+ production applications (SLNG, ALCBT).",
        "Built enterprise web applications end-to-end using React.js and Angular, integrating frontend UI with backend APIs to ship production-ready features.",
        "Designed and developed reusable UI component libraries, reducing new-screen development time and improving frontend consistency across projects.",
        "Implemented business logic following Clean Architecture principles, delivering maintainable, testable, and scalable backend services.",
        "Designed relational database schemas and authored complex SQL Server stored procedures, functions, and views to support core business operations.",
        "Optimized SQL queries and indexing strategies, improving report generation and page-load performance on high-traffic modules.",
        "Built automated email reminder jobs using Quartz.NET, with configurable business rules and audit-trail logging via Serilog.",
        "Implemented AES-based encryption and decryption for sensitive data fields to strengthen data security and compliance.",
        "Participated in code reviews (PR reviews) and Git-based branching workflows to maintain code quality and consistency across the team.",
        "Performed unit testing after each module completion to ensure functional accuracy and code quality."
      ],
      technologies: [
        "35+ REST APIs",
        "ASP.NET Core Web API",
        "Entity Framework Core",
        "C# / LINQ",
        "React.js",
        "Angular",
        "TypeScript",
        "SQL Server",
        "MySQL",
        "Quartz.NET",
        "Serilog",
        "AES Encryption",
        "IIS Server",
        "Git Workflows"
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
            Full Stack .NET Developer with a track record of implementing over <span className="text-cyan-400 font-semibold">35+ REST APIs</span> and enterprise web modules across React, Angular, and ASP.NET Core environments.
          </p>
        </motion.div>

        {/* Highlight Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 p-6 md:p-8 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-transparent backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-2xl flex-shrink-0">
              <FaServer />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">
                35+ Production REST APIs Successfully Implemented
              </h4>
              <p className="text-sm text-gray-300 mt-1">
                Built backend services, Quartz.NET jobs, stored procedures & IIS deployment workflows.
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
        <div className="relative mt-8 md:mt-12 pt-4 md:pt-6">
          {/* Vertical Guide Line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-600 -translate-x-1/2 rounded-full"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-12 gap-8 items-start relative mb-16"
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
                          className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${tech.includes("REST APIs")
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
