import { motion } from "framer-motion";
import { FaBuilding, FaCheckCircle, FaCalendarAlt, FaCode } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      id: 1,
      company: "LOGICAL HUNT TECHNOLOGY LLP",
      title: "SLNG (Singapore Liquefied Natural Gas)",
      subtitle: "LNG Operations & Terminal Workflow System",
      period: "08/2025 - Present",
      metricsBadge: "REST API & Inventory Backend",
      description:
        "A web-based industrial monitoring system built to manage LNG terminal operations, inventory movements, distribution logs, and operational reports.",
      features: [
        "Implemented secure ASP.NET Core REST APIs for operational inventory tracking.",
        "Designed relational SQL Server database tables and data audit procedures.",
        "Engineered reusable React UI components with responsive grid control."
      ],
      technologies: [
        "React.js",
        "ASP.NET Core Web API",
        "C#",
        "SQL Server",
        "REST API",
        "Bootstrap"
      ],
      color: "from-cyan-400 via-teal-400 to-emerald-400"
    },
    {
      id: 2,
      company: "LOGICAL HUNT TECHNOLOGY LLP",
      title: "ALCBT (Asia Low Carbon Buildings Transition)",
      subtitle: "Sustainability & Carbon Metrics Platform",
      period: "01/2025 - 08/2025",
      metricsBadge: "Core Service Layer & React UI",
      description:
        "Enterprise web application focused on monitoring energy usage metrics, building carbon emissions, and compliance reporting across Asian building projects.",
      features: [
        "Developed responsive React user interface components with dynamic filtering.",
        "Built core ASP.NET Core Web APIs integrated with MySQL databases.",
        "Applied Clean Architecture principles to enforce business logic encapsulation."
      ],
      technologies: [
        "React.js",
        "ASP.NET Core Web API",
        "C#",
        "MySQL",
        "REST API",
        "Tailwind CSS"
      ],
      color: "from-purple-500 via-indigo-400 to-cyan-400"
    }
  ];

  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-[#050b18]">
      {/* Background Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-10 left-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="container-max relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 text-sm font-semibold mb-2">
            Portfolio Showcase
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Key <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">Projects</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
            Enterprise web platforms built with <span className="text-cyan-400 font-semibold">ASP.NET Core Web API, React.js, and SQL Server</span>.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="bg-slate-900/90 rounded-3xl border border-slate-800 overflow-hidden hover:border-cyan-500/40 transition-all duration-300 shadow-2xl flex flex-col justify-between"
            >
              <div>
                {/* Top Accent Gradient Line */}
                <div className={`h-1.5 bg-gradient-to-r ${project.color}`}></div>

                <div className="p-7 md:p-8">

                  {/* Company & Date Header */}
                  <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-slate-400 mb-4 pb-3 border-b border-slate-800">
                    <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                      <FaBuilding />
                      {project.company}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <FaCalendarAlt />
                      {project.period}
                    </span>
                  </div>

                  {/* Title & Badge */}
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-2">
                      {project.metricsBadge}
                    </span>

                    <h3 className="text-2xl font-bold text-white leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm font-medium text-cyan-400 mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Features / Highlights */}
                  <div className="bg-slate-950/70 rounded-2xl p-4 border border-slate-800/80 mb-6">
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
                      <FaCode className="text-cyan-400" /> Key Features & Contributions
                    </h4>

                    <ul className="space-y-2.5">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                          <FaCheckCircle className="text-cyan-400 text-xs mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>

              {/* Footer Tech Stack */}
              <div className="px-7 md:px-8 pb-7 pt-0 border-t border-slate-800/80 mt-auto">
                <div className="flex flex-wrap gap-2 pt-4">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg text-xs font-medium border bg-slate-800/80 border-slate-700 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

