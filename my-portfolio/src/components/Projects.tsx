import { motion } from "framer-motion";
import { FaBuilding } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      id: 1,
      company: "LOGICAL HUNT TECHNOLOGY LLP",
      title: "SLNG (Singapore Liquefied Natural Gas)",
      subtitle: "LNG Operations Management System",
      period: "08/2025 - Present",
      description:
        "Developed a web-based SLNG management system to monitor LNG operations, inventory management, and distribution workflows.",

      features: [
        "Developed secure REST APIs using ASP.NET Core.",
        "Designed SQL Server database schemas based on business requirements.",
        "Implemented optimized Stored Procedures and SQL queries.",
        "Built modules for operational data management and reporting."
      ],

      technologies: [
        "React.js",
        "ASP.NET Core",
        "C#",
        "SQL Server",
        "REST API"
      ],

      color: "from-cyan-500 to-blue-500"
    },

    {
      id: 2,
      company: "LOGICAL HUNT TECHNOLOGY LLP",
      title: "ALCBT (Asia Low Carbon Buildings Transition)",
      subtitle: "Enterprise Web Application",
      period: "01/2025 - 08/2025",

      description:
        "Developed enterprise application modules with responsive React UI and ASP.NET Core backend services.",

      features: [
        "Developed reusable React components.",
        "Built secure REST APIs using ASP.NET Core.",
        "Implemented business logic using C#.",
        "Designed MySQL database tables and optimized SQL queries."
      ],

      technologies: [
        "React.js",
        "ASP.NET Core",
        "C#",
        "MySQL",
        "REST API"
      ],

      color: "from-pink-500 to-purple-500"
    }
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Key <span className="gradient-text">Projects</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mt-4 rounded-full"></div>
        </motion.div>

        {/* Cards */}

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
              className="bg-[#172235] rounded-2xl border border-white/10 overflow-hidden hover:border-blue-500/40 transition-all duration-300"
            >

              {/* Top Border */}

              <div className={`h-1 bg-gradient-to-r ${project.color}`}></div>

              <div className="p-8">

                {/* Company */}

                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-400 mb-5">
                  <FaBuilding />
                  {project.company}
                </div>

                {/* Title */}

                <h3 className="text-3xl font-bold text-blue-400 mb-2">
                  {project.title}
                </h3>

                <p className="text-lg text-gray-300 mb-2">
                  {project.subtitle}
                </p>

                <p className="text-sm text-gray-500 mb-6">
                  {project.period}
                </p>

                {/* Description */}

                <p className="text-gray-400 leading-8 mb-6">
                  {project.description}
                </p>

                {/* Features */}

                <div className="border-l-4 border-blue-500 pl-5 mb-8">

                  <ul className="space-y-3">

                    {project.features.map((feature, i) => (
                      <li
                        key={i}
                        className="text-gray-300 leading-7"
                      >
                        • {feature}
                      </li>
                    ))}

                  </ul>

                </div>

                {/* Tech */}

                <div className="flex flex-wrap gap-3">

                  {project.technologies.map((tech, i) => (

                    <span
                      key={i}
                      className="px-4 py-2 rounded-lg text-sm bg-slate-700/60 border border-slate-600 text-gray-300 hover:border-blue-400 transition"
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