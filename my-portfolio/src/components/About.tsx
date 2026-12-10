import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaDatabase,
  FaServer,
  FaCheckCircle,
  FaCogs,
  FaCloudUploadAlt,
} from "react-icons/fa";

const expertise = [
  {
    icon: <FaServer />,
    title: "Backend & API Engineering",
    skills: "ASP.NET Core Web API, C#, RESTful APIs, Entity Framework Core, Dapper, LINQ, Clean Architecture, Quartz.NET, Serilog",
  },
  {
    icon: <FaLaptopCode />,
    title: "Modern Frontend Development",
    skills: "React.js, TypeScript, React Native, Reusable UI Libraries, Tailwind CSS, HTML5/CSS3",
  },
  {
    icon: <FaDatabase />,
    title: "Database Engineering & Tuning",
    skills: "SQL Server (T-SQL), MySQL, Stored Procedures, Views, Functions, Query Optimization & Indexing Strategies",
  },
  {
    icon: <FaCloudUploadAlt />,
    title: "DevOps & Cloud Practices",
    skills: "Docker (containerizing .NET apps), Azure DevOps & GitHub Actions CI/CD, IIS Deployment, Git",
  },
];

const achievements = [
  "Production RESTful APIs Across 2 Enterprise Platforms",
  "Built Jijau: Offline-First, Multi-Tenant Dairy SaaS",
  "Automated Job Workflows with Quartz.NET & Serilog Logging",
  "AES-based Data Field Encryption & Security Compliance",
  "2+ Years Professional Full Stack .NET Experience",
  "Relational DB Schema Design & SQL Indexing Strategies",
  "Docker & CI/CD Pipelines (Hands-on Learning)",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative section-padding overflow-hidden bg-[#060d1a]"
    >
      {/* Background Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/3 w-96 h-96 rounded-full bg-blue-500/10 blur-[150px]" />
        <div className="absolute right-0 bottom-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[150px]" />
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
            Get To Know Me
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            About{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column - Biography */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold leading-snug text-white">
              Full Stack .NET Developer building{" "}
              <span className="text-cyan-400">secure REST APIs</span>, enterprise web modules and my own SaaS product.
            </h3>

            <p className="text-gray-300 leading-relaxed text-base md:text-lg">
              I am <span className="text-white font-semibold">Sanket Santosh Ghule</span>, a Full Stack .NET Developer based in Pune, India, with <span className="text-cyan-300 font-semibold">2+ years of experience</span> building and deploying enterprise web applications. I am comfortable owning a feature end-to-end, from schema design through API implementation and frontend UI to IIS deployment.
            </p>

            <p className="text-gray-300 leading-relaxed text-base md:text-lg">
              My technical expertise spans across designing <span className="text-white font-medium">RESTful APIs using ASP.NET Core, Entity Framework Core, Dapper & LINQ</span>, building dynamic React.js applications (such as SLNG LNG Management & ALCBT Carbon Transition systems), authoring optimized SQL Server stored procedures, and implementing automated Quartz.NET email jobs with Serilog logging.
            </p>

            <p className="text-gray-300 leading-relaxed text-base md:text-lg">
              I prioritize clean architecture principles, AES field encryption for security, and high performance. Outside work, I built <span className="text-white font-medium">Jijau</span>, a Marathi + English dairy farm management SaaS with an offline-first React Native app, a React admin panel and a .NET 10 API on PostgreSQL, shipped through Docker, GitHub Actions and Azure. I work in Agile teams with Git-based workflows and code reviews, and speak English, Marathi and Hindi.
            </p>

            {/* Achievement Checkbox Grid */}
            <div className="pt-4">
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <FaCogs className="text-cyan-400" /> Key Highlights & Deliverables
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {achievements.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 bg-slate-900/60 border border-slate-800 p-3 rounded-xl hover:border-cyan-500/30 transition duration-300"
                  >
                    <FaCheckCircle className="text-cyan-400 mt-1 flex-shrink-0 text-sm" />
                    <span className="text-slate-300 text-sm font-medium leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Right Column - Expertise Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-5"
          >
            {expertise.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl p-6 hover:border-cyan-500/40 transition-all duration-300 shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 text-xl flex items-center justify-center flex-shrink-0 border border-cyan-500/20">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.skills}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Experience & API Banner Card */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="rounded-2xl p-7 bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-500 text-white shadow-xl flex items-center justify-between gap-4 mt-8"
            >
              <div>
                <h3 className="text-3xl font-extrabold">Full Stack .NET</h3>
                <p className="mt-1 text-sm font-medium text-cyan-100">
                  Enterprise APIs, Web Apps & My Own SaaS
                </p>
              </div>
              <div className="text-right border-l border-white/20 pl-6 hidden sm:block">
                <span className="text-3xl font-extrabold">2+ Years</span>
                <p className="text-xs text-cyan-100">Professional Exp</p>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}