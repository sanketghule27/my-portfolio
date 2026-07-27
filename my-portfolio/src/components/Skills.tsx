import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Languages",
    color: "border-blue-500/30",
    dot: "bg-blue-400",
    text: "text-blue-400",
    skills: [
      "C#",
      "JavaScript",
      "TypeScript",
      "SQL",
    ],
  },

  {
    title: "Backend / APIs",
    color: "border-cyan-500/30",
    dot: "bg-cyan-400",
    text: "text-cyan-400",
    skills: [
      "ASP.NET Core",
      ".NET Web API",
      "REST APIs",
      "Entity Framework Core",
      "JWT Authentication",
      "Clean Architecture",
      "Repository Pattern",
      "LINQ",
    ],
  },

  {
    title: "Frontend",
    color: "border-violet-500/30",
    dot: "bg-violet-400",
    text: "text-violet-400",
    skills: [
      "React.js",
      "TypeScript",
      "Angular",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },

  {
    title: "Databases",
    color: "border-pink-500/30",
    dot: "bg-pink-400",
    text: "text-pink-400",
    skills: [
      "SQL Server",
      "MySQL",
      "Stored Procedures",
      "Views",
      "Functions",
      "Triggers",
      "Query Optimization",
    ],
  },

  {
    title: "Tools",
    color: "border-yellow-500/30",
    dot: "bg-yellow-400",
    text: "text-yellow-400",
    skills: [
      "Visual Studio",
      "VS Code",
      "Git",
      "GitHub",
      "Postman",
      "Swagger",
      "IIS",
      "Expo",
    ],
  },

  {
    title: "Cloud & DevOps",
    color: "border-orange-500/30",
    dot: "bg-orange-400",
    text: "text-orange-400",
    skills: [
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "Azure Basics",
    ],
  },

  {
    title: "Architecture",
    color: "border-indigo-500/30",
    dot: "bg-indigo-400",
    text: "text-indigo-400",
    skills: [
      "MVC",
      "N-Tier",
      "Repository Pattern",
      "Dependency Injection",
      "SOLID Principles",
      "REST Architecture",
    ],
  },

  {
    title: "Others",
    color: "border-emerald-500/30",
    dot: "bg-emerald-400",
    text: "text-emerald-400",
    skills: [
      "React Query",
      "Redux Toolkit",
      "Axios",
      "React Hook Form",
      "Zod",
      "Ag Grid",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-28 overflow-hidden bg-[#07111f]"
    >
      {/* Background Blur */}

      <div className="absolute inset-0">

        <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      </div>

      <div className="container-max relative z-10 px-6 lg:px-20">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mb-20"
        >
          <p className="uppercase tracking-[5px] text-sky-400 text-sm">
            Technical Skills
          </p>

          <h2 className="text-5xl font-bold mt-2">

            Tech Stack &
            <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">
              {" "}Expertise
            </span>

          </h2>

          <div className="mt-5 h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
        </motion.div>

        {/* Cards */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

          {skillCategories.map((category, index) => (

            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .5,
                delay: index * .08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              className={`rounded-2xl border ${category.color} bg-slate-900/70 backdrop-blur-xl p-6`}
            >

              <div className="flex items-center gap-3 mb-5">

                <div
                  className={`w-3 h-3 rounded-full ${category.dot}`}
                />

                <h3
                  className={`uppercase tracking-wider font-semibold ${category.text}`}
                >
                  {category.title}
                </h3>

              </div>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill) => (

                  <span
                    key={skill}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-white"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: .3 }}
          className="mt-20 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-10"
        >
          <h3 className="text-3xl font-bold mb-4">
            Full Stack .NET Developer
          </h3>

          <p className="text-gray-300 leading-8 max-w-4xl">
            Experienced in developing scalable enterprise web applications
            using ASP.NET Core, React.js, Angular, SQL Server and REST APIs.
            Strong understanding of Clean Architecture, Repository Pattern,
            Authentication, Entity Framework Core, database optimization,
            responsive UI development, Git workflows and deployment using IIS.
          </p>
        </motion.div>

      </div>
    </section>
  );
}