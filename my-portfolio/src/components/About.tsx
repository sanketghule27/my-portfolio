import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaDatabase,
  FaServer,
  FaCheckCircle,
} from "react-icons/fa";

const expertise = [
  {
    icon: <FaLaptopCode />,
    title: "Frontend Development",
    skills: "React.js, Angular, TypeScript, HTML5, CSS3",
  },
  {
    icon: <FaServer />,
    title: "Backend Development",
    skills: "C#, ASP.NET Core, REST APIs, Clean Architecture",
  },
  {
    icon: <FaDatabase />,
    title: "Database",
    skills: "SQL Server, MySQL, Stored Procedures, Query Optimization",
  },
];

const achievements = [
  "2+ Years of Professional Experience",
  "Enterprise Web Application Development",
  "REST API Design & Development",
  "SQL Server Database Design",
  "Complex Stored Procedure Development",
  "IIS Deployment",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 overflow-hidden"
    >
      {/* Background */}

      <div className="absolute inset-0">
        <div className="absolute left-0 top-40 w-80 h-80 rounded-full bg-blue-500/10 blur-[140px]" />
        <div className="absolute right-0 bottom-20 w-80 h-80 rounded-full bg-violet-500/10 blur-[140px]" />
      </div>

      <div className="container-max relative">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[4px] text-blue-400 mb-3">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold">
            About
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}Me
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

            <h3 className="text-3xl font-bold leading-relaxed mb-8">
              Full Stack .NET Developer building secure and scalable
              enterprise applications.
            </h3>

            <p className="text-gray-400 leading-8 text-lg mb-6">
              I'm <span className="text-white font-semibold">Sanket Santosh Ghule</span>,
              a Full Stack .NET Developer with over <span className="text-blue-400 font-semibold">2 years of professional experience</span>
              in designing and developing enterprise web applications using
              ASP.NET Core, React.js, Angular, SQL Server and MySQL.
            </p>

            <p className="text-gray-400 leading-8 text-lg mb-6">
              My expertise includes developing secure REST APIs,
              implementing business logic, designing relational databases,
              optimizing SQL queries and stored procedures, and deploying
              applications on IIS servers. I enjoy solving complex business
              problems with clean, maintainable code.
            </p>

            {/* Achievement List */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">

              {achievements.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-blue-400" />

                  <span className="text-gray-300">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            className="space-y-6"
          >

            {expertise.map((item, index) => (

              <motion.div
                key={item.title}
                whileHover={{
                  y: -8,
                }}
                className="rounded-2xl border border-slate-700 bg-slate-900/70 backdrop-blur-lg p-8"
              >

                <div className="flex items-start gap-5">

                  <div className="w-14 h-14 rounded-xl bg-blue-500/10 text-blue-400 text-2xl flex items-center justify-center">

                    {item.icon}

                  </div>

                  <div>

                    <h4 className="text-2xl font-semibold mb-3">
                      {item.title}
                    </h4>

                    <p className="text-gray-400 leading-7">
                      {item.skills}
                    </p>

                  </div>

                </div>

              </motion.div>

            ))}

            {/* Experience Card */}

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl p-8 bg-gradient-to-r from-blue-600 to-cyan-500"
            >

              <h2 className="text-5xl font-bold">
                2+
              </h2>

              <p className="mt-2 text-lg">
                Years of Professional Experience
              </p>

            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}