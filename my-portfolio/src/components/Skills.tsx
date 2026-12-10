import { motion } from "framer-motion";
import { FaCheckCircle, FaServer } from "react-icons/fa";

const skillCategories = [
  {
    title: "Backend & APIs",
    color: "border-cyan-500/30",
    dot: "bg-cyan-400",
    text: "text-cyan-400",
    skills: [
      "ASP.NET Core Web API",
      "ASP.NET Web API",
      ".NET 10",
      "C#",
      "Entity Framework Core",
      "Dapper",
      "LINQ",
      "RESTful API Design",
      "Clean Architecture",
      "Quartz.NET Job Automation",
      "Serilog Audit Trails",
      "AES Field Encryption",
      "JWT Auth & Refresh Tokens",
      "xUnit Testing",
    ],
  },
  {
    title: "Frontend & Mobile",
    color: "border-blue-500/30",
    dot: "bg-blue-400",
    text: "text-blue-400",
    skills: [
      "React.js",
      "React Native / Expo",
      "TypeScript",
      "JavaScript",
      "HTML5 / CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Reusable UI Libraries",
    ],
  },
  {
    title: "Database Engineering",
    color: "border-purple-500/30",
    dot: "bg-purple-400",
    text: "text-purple-400",
    skills: [
      "SQL Server (T-SQL)",
      "MySQL",
      "PostgreSQL",
      "SQLite (Offline Sync)",
      "Database Schema Design",
      "Stored Procedures",
      "Functions & Views",
      "Query Optimization",
      "Indexing Strategies",
      "Normalization",
    ],
  },
  {
    title: "DevOps, Cloud & Tools",
    color: "border-sky-500/30",
    dot: "bg-sky-400",
    text: "text-sky-400",
    skills: [
      "Docker (Containerizing)",
      "CI/CD (Azure DevOps / GitHub Actions)",
      "Azure Container Apps & Static Web Apps",
      "IIS Web Server Hosting",
      "Git Branching & PR Reviews",
      "Visual Studio & VS Code",
      "SSMS, Postman, Swagger",
      "Mantis",
      "Agile / Scrum",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative section-padding overflow-hidden bg-[#060d1a]"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 h-80 w-80 rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]" />
      </div>

      <div className="container-max relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 text-sm font-semibold mb-2">
            Technical Stack
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Core Tech &{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>

          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        {/* Skills Category Grid */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-12 md:mb-16">

          {skillCategories.map((category, index) => (

            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -6,
              }}
              className={`rounded-3xl border ${category.color} bg-slate-900/80 backdrop-blur-xl p-6 md:p-7 hover:border-cyan-400/50 transition-all duration-300 shadow-xl flex flex-col justify-between`}
            >

              <div>
                <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-800">
                  <div
                    className={`w-3 h-3 rounded-full ${category.dot} animate-pulse`}
                  />
                  <h3
                    className={`uppercase tracking-wider font-bold text-sm ${category.text}`}
                  >
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${skill === "ASP.NET Core Web API"
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 font-semibold"
                        : "border-slate-800 bg-slate-950/80 text-slate-300 hover:border-cyan-400 hover:text-white"
                        }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>

          ))}

        </div>

        {/* Highlight Summary Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 md:mt-12 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-blue-900/30 via-slate-900/90 to-cyan-900/30 p-8 md:p-10 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-14 shadow-xl"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 text-2xl flex items-center justify-center flex-shrink-0">
              <FaServer />
            </div>
            <div >
              <h3 className="text-2xl font-bold text-white mb-2 ">
                Proven Backend & REST API Engineering
              </h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl">
                Hands-on experience delivering <strong className="text-cyan-300">production RESTful APIs</strong> using ASP.NET Core Web API & EF Core, integrated with React.js frontends. Proficient in Clean Architecture, Dapper, Quartz.NET, AES encryption and SQL indexing, with hands-on Docker and CI/CD experience.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold text-white text-sm shadow-lg shadow-cyan-500/20 hover:scale-105 transition duration-300"
            >
              <FaCheckCircle /> Let's Work Together
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
